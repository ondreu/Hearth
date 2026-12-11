import {
	type App,
	Component,
	ItemView,
	Platform,
	type ViewStateResult,
	type WorkspaceLeaf,
} from "obsidian";
import type HearthPlugin from "./main";
import { renderHeader } from "./header";
import { renderDashboard } from "./dashboard";
import {
	prunePluginBoards,
	releasePluginBoards,
	renderPluginBoard,
	renderPluginBoardActions,
} from "./pluginboard";
import { renderDashboardSwitcher } from "./dashboards";
import { renderSingleCardActions } from "./singlecard";
import { renderMobileActionBar } from "./mobileactions";
import { isNarrowWidth, observeNarrowWidth, PHONE_PREVIEW_WIDTH } from "./narrow";
import { applyBackground, renderBanner } from "./background";
import { deferRedrawWhileTyping } from "./cardfocus";
import { gateMotionOnWindow } from "./motion";
import {
	createScrollRestore,
	driveScrollRestore,
	pruneScrollMemory,
	readScrollMemory,
	SCROLL_STATE_KEY,
	type ScrollMemory,
	type ScrollRestore,
	writeScrollMemory,
} from "./scrollmemory";
import {
	activeIsPluginBoard,
	activeIsSingleCardBoard,
	bannerActive,
	effectiveCardDesign,
	effectiveDensity,
	effectiveFitToPage,
	effectiveFullWidth,
	effectiveMaxWidth,
	effectiveNarrowWidth,
	effectiveShowSearch,
	effectiveShowTitle,
	effectiveStackOnNarrow,
	frostAllowed,
	motionAllowed,
	renderCards,
	terminalModeActive,
} from "./types";
import { tabIconIdFor, tabTitleFor } from "./icon";
import { hearthLeafIsNavigable } from "./opener";
import { t } from "./i18n";
import { stateDesign } from "./uidesign";
import { PANE_STATE_KEY, paneCard, paneCardIdFromState } from "./cardpanestate";
import { renderCardPane, renderCardPaneMissing } from "./cardpane";
import { TuiViewState } from "./tui/state";
import type { TuiBoard } from "./tui/board";
import { clearTerminalView, renderTerminalView } from "./tui/screen";

export const VIEW_TYPE_HOME = "hearth-home-view";

/** Root classes of the graphical build that terminal mode must not inherit
 * from a previous render. */
const TERMINAL_EXCLUDED_CLASSES = [
	"hearth-compact",
	"hearth-flush",
	"hearth-x-ui",
	"hearth-no-motion",
	"hearth-no-frost",
	"hearth-hide-header",
	"hearth-mobile-only",
	"hearth-plugin-view",
	"hearth-single-card-view",
	"hearth-empty-board",
	"hearth-has-banner",
];

/**
 * Take every open Hearth view out of arrange mode.
 *
 * Arrange mode is how a board is *edited*: it puts a title field and a row of
 * actions on every card and a toolbar above them. None of that is the board.
 * Two callers want it gone — opening the gallery, and photographing a board to
 * publish it — because the way into both runs through arrange mode, so without
 * this most published pictures would be of somebody mid-edit.
 *
 * Returns whether anything changed, because a caller about to photograph the
 * board has to know it just triggered a re-render: cards that mount lazily
 * (`leafview.ts`, the markdown editors) come back asynchronously, and a picture
 * taken two frames later would catch them blank.
 */
export function leaveArrangeMode(app: App): boolean {
	let changed = false;
	for (const leaf of app.workspace.getLeavesOfType(VIEW_TYPE_HOME)) {
		const view = leaf.view;
		if (!(view instanceof HomeView)) continue;
		if (!view.arrangeMode && !view.phonePreview) continue;
		view.arrangeMode = false;
		// The phone-preview clamp lives in the arrange toolbar and nowhere else,
		// so leaving arrange mode with it on strands the board at phone width
		// with no control to undo it. The toolbar's own toggle clears it for the
		// same reason.
		view.phonePreview = false;
		view.render();
		changed = true;
	}
	return changed;
}

export class HomeView extends ItemView {
	plugin: HearthPlugin;
	/**
	 * Whether the dashboard is a navigable pane (the base `View` default is
	 * `false`). A non-navigable leaf is treated like the file explorer or
	 * calendar: Obsidian won't reuse it to open a file, so clicking a note in
	 * the file explorer while the dashboard is focused spawns a *new* tab and
	 * leaves the file explorer's selection stuck on that note (#84). With
	 * navigation enabled, opening a file replaces the dashboard in place — the
	 * dashboard behaves like any editor tab and the selection tracks correctly.
	 *
	 * That is still the default, but it is now the user's call: it is also the
	 * only lever over opens Hearth never sees (#106), so `render()` keeps it in
	 * step with the "Notes opened from outside Hearth" setting.
	 */
	navigation = true;
	/** Whether the dashboard is in layout/arrange mode (drag & resize). */
	arrangeMode = false;
	/** In arrange mode, optionally hide the per-card headers (title input +
	 * actions) so each card's full body is visible. Toggled from the Arrange
	 * toolbar; resets when the view reopens. */
	hideHeaderInArrange = false;
	/**
	 * In arrange mode, constrain the board to phone width so the narrow layout
	 * can be built and checked without a phone in hand. Forces the narrow
	 * layout on regardless of the real pane width — the point is to see what a
	 * phone sees. Toggled from the Arrange toolbar; resets when the view
	 * reopens, since it is a way of looking at a board, not a property of one.
	 */
	phonePreview = false;
	/** The narrow state the current render was built for, so the width observer
	 * can tell a real crossing from a resize that changes nothing. */
	private narrowAtRender = false;
	/** Per-render child component so embeds/markdown get cleaned up on re-render. */
	private renderChild: Component | null = null;
	/** {@link liveRender}'s focus-held re-render, built on first use (the
	 * listener it registers lives on `contentEl`, which outlives every render). */
	private heldLiveRender: (() => void) | null = null;
	/**
	 * Where this tab is scrolled to, per dashboard — the memory behind #276.
	 * Held on the view (and persisted with the leaf, see {@link getState}) rather
	 * than in settings, because it describes one tab and not the vault. See
	 * src/scrollmemory.ts for why it is keyed and stored the way it is.
	 */
	private scrollMemory: ScrollMemory = {};
	/** The card this tab is a sidebar pane for (#492), or null for an ordinary
	 * board. Read from the leaf state, and persisted in it: like the scroll
	 * memory below, it describes this tab rather than the vault. */
	cardPaneId: string | null = null;
	/** The current render's scroll area, so state arriving after the render has
	 * something to act on. */
	private scrollEl: HTMLElement | null = null;
	/** The restore chasing the remembered offset while this render's content
	 * fills in, if one is still running. */
	private scrollRestore: ScrollRestore | null = null;
	/** What terminal mode remembers about this tab between renders: which card
	 * has the keyboard, what is selected, each card's own state. */
	readonly tui = new TuiViewState();
	/** Terminal mode's board on this render, when terminal mode is on. */
	tuiBoard: TuiBoard | null = null;
	/** Put a message on terminal mode's status line (set by each terminal
	 * render; absent in the graphical design). */
	tuiSay: ((message: string) => void) | null = null;

	constructor(leaf: WorkspaceLeaf, plugin: HearthPlugin) {
		super(leaf);
		this.plugin = plugin;
	}

	getViewType(): string {
		return VIEW_TYPE_HOME;
	}

	getDisplayText(): string {
		if (this.cardPaneId) {
			const card = paneCard(this.plugin.settings, this.cardPaneId);
			if (card) return card.title?.trim() || t().editors.kinds[card.kind];
		}
		return tabTitleFor(this.plugin.settings.tabTitle, t().view.displayName);
	}

	/**
	 * Show another card in this pane (#492) — what a pane does when the card it
	 * showed has been deleted. Renders at once and asks Obsidian to persist the
	 * new leaf state, so the choice survives a restart.
	 */
	setPaneCard(cardId: string): void {
		this.cardPaneId = cardId;
		this.render();
		void this.app.workspace.requestSaveLayout();
	}

	getIcon(): string {
		const s = this.plugin.settings;
		return tabIconIdFor(s.themeColorTarget, s.tabIcon);
	}

	/**
	 * The state Obsidian persists with this tab: the remembered scroll offsets,
	 * so a scrolled board comes back scrolled after a reload — per tab, because
	 * this is the tab's own state.
	 *
	 * Pruned on the way out so offsets for deleted dashboards don't accumulate
	 * in `workspace.json`, and omitted entirely when there is nothing to
	 * remember, so a board sitting at the top adds no state at all.
	 */
	getState(): Record<string, unknown> {
		const base = super.getState();
		// What this tab *is* comes first: a sidebar pane's card is not optional
		// state, and it is stated even when the device-local-state setting keeps
		// the scroll memory out of workspace.json — without it the pane would
		// come back from a reload empty (#492).
		const pane: Record<string, unknown> = this.cardPaneId
			? { [PANE_STATE_KEY]: this.cardPaneId }
			: {};
		// Device-local state (#392): offsets stay in memory, out of workspace.json.
		if (this.plugin.settings.deviceLocalState) return { ...base, ...pane };
		const memory = pruneScrollMemory(
			this.scrollMemory,
			this.plugin.settings.dashboards.map((d) => d.id),
		);
		if (Object.keys(memory).length === 0) return { ...base, ...pane };
		return { ...base, ...pane, [SCROLL_STATE_KEY]: memory };
	}

	/**
	 * Take the offsets back from persisted state — a reloaded workspace, or a
	 * step back through this tab's history.
	 *
	 * A `setViewState` that carries no offsets (Hearth taking over an empty tab,
	 * the ribbon opening a new one) correctly clears the memory: that is a board
	 * this tab has never scrolled, and it should open at the top.
	 */
	async setState(state: unknown, result: ViewStateResult): Promise<void> {
		await super.setState(state, result);
		// A pane's card arrives with the state, and the state can land either
		// side of the first render — so a tab that was built before it knew
		// which card it shows is redrawn here rather than left blank (#492).
		const paneId = paneCardIdFromState(state);
		const paneChanged = paneId !== this.cardPaneId;
		this.cardPaneId = paneId;
		if (paneChanged && this.contentEl.isConnected) this.render();
		// With device-local state on, getState never hands the offsets out, so a
		// state without them is this tab's own coming back (history, a layout
		// reload) — not a reason to forget where it was.
		const persisted = readScrollMemory(state);
		if (!this.plugin.settings.deviceLocalState || Object.keys(persisted).length > 0) {
			this.scrollMemory = persisted;
		}
		// State can land either side of the first render, depending on how the
		// leaf was created. If the board is already built, move it now; if it
		// isn't, the render coming up will read the memory itself.
		if (this.scrollEl?.isConnected) this.restoreScroll(this.scrollEl);
	}

	async onOpen(): Promise<void> {
		this.render();
		this.trackViewport();
		this.trackFieldFocus();
		this.trackWidth();
		this.maybeFocusSearch();
	}

	/**
	 * Rebuild the view when the board crosses the narrow threshold, in either
	 * direction — the stacked and free-form layouts are different renders, not
	 * a stylesheet apart. Only a crossing rebuilds: this observes an element
	 * inside the view it rebuilds, so reacting to every resize would be a loop.
	 */
	private trackWidth(): void {
		this.register(observeNarrowWidth(
			this.contentEl,
			// Re-read per resize, not captured: the threshold is a setting, and a
			// board sitting at a width the new value calls narrow is re-rendered by
			// the settings save itself — but the *next* resize has to be judged
			// against the new number, not the one in force when the tab opened.
			(width) => isNarrowWidth(width, effectiveNarrowWidth(this.plugin.settings)),
			(narrow) => {
				// The phone preview pins the layout narrow, so a pane resize behind
				// it changes nothing until it is switched off. The observer reports
				// every resize, so this is also the guard that keeps a rebuild from
				// re-triggering itself: only a crossing gets a render.
				if (this.phonePreview || narrow === this.narrowAtRender) return;
				this.render();
			},
		));
	}

	/** Whether this render uses the narrow layout: the measured board width
	 * against the board's threshold, or the Arrange phone preview forcing it
	 * on. */
	isNarrow(): boolean {
		return (
			this.phonePreview ||
			isNarrowWidth(
				this.contentEl.clientWidth,
				effectiveNarrowWidth(this.plugin.settings),
			)
		);
	}

	/** Whether the board reflows into a single stacked column — narrow, and the
	 * setting left on. Narrow without stacking keeps the free-form layout,
	 * scaled down as it always was. A single-card board never stacks: its one
	 * card already fills the board at any width. */
	isStacked(): boolean {
		// A pane draws one card at whatever width the sidebar has; stacking it
		// would be a column of one, and it would lose the single-card fill.
		if (this.cardPaneId) return false;
		if (activeIsSingleCardBoard(this.plugin.settings)) return false;
		return this.isNarrow() && effectiveStackOnNarrow(this.plugin.settings);
	}

	/**
	 * Move keyboard focus into the board's search field, if it has one. This is
	 * what the *Focus board search* command calls once it has brought the view
	 * up (#446), so it ignores `focusSearchOnOpen` and the mobile guard on
	 * purpose: a pressed hotkey is an explicit request for the field, while the
	 * startup focus is a convenience that must not pop a phone's keyboard on
	 * every open.
	 *
	 * Returns whether there was a field to focus. A board with its search field
	 * switched off has none, and the command is then a no-op rather than an
	 * error.
	 */
	focusSearch(): boolean {
		const input = this.contentEl.querySelector<HTMLInputElement>(".hearth-search-input");
		if (!input) return false;
		input.focus();
		return true;
	}

	/** Whether the cursor is currently in this board's search field. Read by
	 * {@link render} before the rebuild empties the element it is in. */
	private searchHadFocus(): boolean {
		const input = this.contentEl.querySelector<HTMLInputElement>(".hearth-search-input");
		return !!input && input === this.contentEl.ownerDocument.activeElement;
	}

	/**
	 * When enabled, move keyboard focus into the search field as the view opens
	 * so a freshly-opened Hearth tab is ready to type into (#115). Only runs from
	 * onOpen — not on every re-render — so a background refresh never steals focus
	 * while the user is working. Desktop only: focusing an input on mobile pops
	 * the on-screen keyboard, which would be jarring on every open.
	 */
	private maybeFocusSearch(): void {
		if (!this.plugin.settings.focusSearchOnOpen || Platform.isMobile) return;
		this.focusSearch();
	}

	/**
	 * On mobile the on-screen keyboard overlays the window without resizing the
	 * leaf, so the lower UI ends up hidden behind it. Track the real visible area
	 * (visualViewport) and, while the keyboard is up, cap the scroll area to it
	 * and allow scrolling so everything stays reachable. Cleaned up on close.
	 */
	private trackViewport(): void {
		const vv = window.visualViewport;
		if (!vv || !Platform.isMobile) return;

		const update = () => {
			// getBoundingClientRect is visual-viewport relative, so the visible
			// height left for the view is vv.height minus that top. Adding
			// vv.offsetTop would count the panned distance twice: harmless at
			// OT=0 (e.g. the search field pinned to the top), but once the
			// browser pans the visual viewport to reveal a focused field deep
			// in the board the variable overshoots by exactly that pan (#417).
			const top = this.contentEl.getBoundingClientRect().top;
			this.contentEl.style.setProperty(
				"--hearth-vh",
				`${Math.max(0, Math.round(vv.height - top))}px`,
			);
			// Keyboard up when the visual viewport is meaningfully shorter than
			// the layout viewport.
			this.contentEl.toggleClass(
				"hearth-kbd-open",
				vv.height < window.innerHeight - 120,
			);
		};

		vv.addEventListener("resize", update);
		vv.addEventListener("scroll", update);
		this.register(() => {
			vv.removeEventListener("resize", update);
			vv.removeEventListener("scroll", update);
		});
		update();
	}

	/**
	 * The search field's keyboard handling (scroll into view + a focus class
	 * that doesn't depend on the visualViewport size heuristic) generalised to
	 * every other text field on the board (#417). Card editors — the jot-down
	 * textarea, the editable embed, a hosted Live Preview editor, a Bases view —
	 * sit deep inside the scroll area, so the browser's own scroll-into-view on
	 * focus pans the visual viewport and the board jumps behind the keyboard,
	 * while the header search (pinned to the top) never moves. Re-settle the
	 * focused field once the keyboard has animated up, and flag the view so CSS
	 * keeps the scroll area capped even where the size heuristic misfires.
	 * The search input keeps its own handling and is left out.
	 */
	private trackFieldFocus(): void {
		if (!Platform.isMobile) return;
		const root = this.contentEl;
		const isField = (el: Element | null): el is HTMLElement =>
			el instanceof HTMLElement &&
			!el.closest(".hearth-search-input") &&
			el.matches("input, textarea, select, [contenteditable]:not([contenteditable='false'])") &&
			root.contains(el);
		const onFocusIn = (e: FocusEvent) => {
			const target = e.target as Element | null;
			if (!isField(target)) return;
			const field = target;
			root.addClass("hearth-field-active");
			// Let the viewport settle first, as the search field does — the
			// keyboard is still animating and an immediate scroll fights the
			// browser's own scroll-into-view on focus.
			window.setTimeout(() => {
				if (root.ownerDocument.activeElement === field && field.isConnected) {
					field.scrollIntoView({ block: "nearest" });
				}
			}, 300);
		};
		const onFocusOut = () => {
			// Delay like the search blur handler: focus moving between two
			// fields (or onto a search result) must not drop the flag between.
			window.setTimeout(() => {
				if (!isField(root.ownerDocument.activeElement)) {
					root.removeClass("hearth-field-active");
				}
			}, 200);
		};
		root.addEventListener("focusin", onFocusIn);
		root.addEventListener("focusout", onFocusOut);
		this.register(() => {
			root.removeEventListener("focusin", onFocusIn);
			root.removeEventListener("focusout", onFocusOut);
		});
	}

	/**
	 * Keep this render's scroll area in step with the tab's remembered offset:
	 * record where the user scrolls to, and put the board back where it was.
	 *
	 * The listeners hang off the per-render component, so they go away with the
	 * element they watch.
	 */
	private trackScroll(scroll: HTMLElement, child: Component): void {
		this.scrollEl = scroll;

		child.registerDomEvent(scroll, "scroll", () => {
			// A restore is itself scrolling the board, and the offsets it moves
			// through are not places the user chose — recording them would
			// overwrite the very position being restored to. Its final write
			// counts as its own too: the `scroll` event for it can arrive after
			// the restore has finished, and a restore that had to settle short of
			// its offset (content still loading) would otherwise erase the deeper
			// position it was reaching for.
			const restore = this.scrollRestore;
			if (restore && (!restore.done() || restore.applied() === scroll.scrollTop)) return;
			this.rememberScroll(scroll.scrollTop);
		}, { passive: true });

		// A restore reaches for its offset over a second or two while content
		// arrives, so the user has to be able to win: any deliberate scroll ends
		// it, and from then on their position is the one that gets remembered —
		// dropping the restore entirely, so nothing filters their scrolling.
		for (const event of ["wheel", "touchstart", "pointerdown", "keydown"] as const) {
			child.registerDomEvent(scroll, event, () => this.dropScrollRestore(), {
				passive: true,
			});
		}

		this.restoreScroll(scroll);
	}

	/** Record an offset for the board on screen, and ask Obsidian to persist the
	 * layout when it actually changed. `requestSaveLayout` is itself debounced,
	 * so a scroll gesture costs one write after the user stops. */
	private rememberScroll(top: number): void {
		const next = writeScrollMemory(
			this.scrollMemory,
			this.plugin.settings.activeDashboardId,
			top,
		);
		if (next === this.scrollMemory) return;
		this.scrollMemory = next;
		if (!this.plugin.settings.deviceLocalState) void this.app.workspace.requestSaveLayout();
	}

	/** Stop and forget any restore in flight — the scroller is the user's now. */
	private dropScrollRestore(): void {
		this.scrollRestore?.cancel();
		this.scrollRestore = null;
	}

	/** Start a restore towards the offset remembered for the board on screen,
	 * replacing any restore still running from an earlier render. */
	private restoreScroll(scroll: HTMLElement): void {
		this.dropScrollRestore();

		const target = this.scrollMemory[this.plugin.settings.activeDashboardId] ?? 0;
		if (target <= 0) return;

		const restore = createScrollRestore(target);
		this.scrollRestore = restore;
		driveScrollRestore(scroll, restore);
	}

	async onClose(): Promise<void> {
		// Hosted plugin-board views deliberately outlive the render component, so
		// they are released here rather than with it — this is the point at which
		// a board kept alive for a fast switch back has nothing left to switch
		// back to. See src/pluginboard.ts.
		releasePluginBoards(this);
		this.dropScrollRestore();
		this.cleanupChild();
	}

	private cleanupChild() {
		if (this.renderChild) {
			this.removeChild(this.renderChild);
			this.renderChild = null;
		}
	}

	/**
	 * The vault-driven re-render behind the "Live refresh on vault changes"
	 * setting. Identical to {@link render}, except that it is held while the user
	 * is typing into a field on the board and runs once after focus leaves
	 * (#212) — otherwise the board rebuild takes the focused input with it, one
	 * level above the same guard on each card's own redraw. Every other caller
	 * re-renders on something the user just did, so they keep calling `render`.
	 */
	liveRender(): void {
		this.heldLiveRender ??= deferRedrawWhileTyping(this.contentEl, () => this.render(), this);
		this.heldLiveRender();
	}

	/** Full rebuild of the view. Cheap enough to call on any settings change. */
	render(): void {
		// A rebuild replaces the input the cursor is in, and one lands *after*
		// the reveal that put this board on screen — `active-leaf-change` follows
		// the reveal, and its refresh on re-focus (#110) rebuilds the board. So a
		// search field the user was in is put back below instead of the cursor
		// falling to `body` (#446).
		const searchHadFocus = this.searchHadFocus();
		// Re-read on every render (which includes every settings save) so the
		// choice takes effect without reopening the tab. Obsidian reads this at
		// the moment it looks for a leaf to open a file in, so the current value
		// is the one that counts.
		this.navigation = hearthLeafIsNavigable(this.plugin.settings);

		// A plugin board has no cards to arrange and no reflow to preview, so both
		// of those modes are dropped on the way in rather than hidden: switching to
		// one while arranging must not leave the view in a mode with no controls.
		// A single-card board is the same: one card, drawn at full size.
		const pluginBoard = activeIsPluginBoard(this.plugin.settings);
		const singleBoard = activeIsSingleCardBoard(this.plugin.settings);
		if (pluginBoard || singleBoard) {
			this.arrangeMode = false;
			this.phonePreview = false;
		}

		this.cleanupChild();
		const child = new Component();
		this.addChild(child);
		this.renderChild = child;

		const root = this.contentEl;
		root.empty();
		root.addClass("hearth-view");

		// A sidebar pane is one card filling the tab (#492). It draws through
		// the ordinary board renderer, with a board of its own — and none of the
		// board furniture below (switcher, header, banner, wallpaper, terminal
		// mode, mobile bar) belongs around a card that *is* the whole tab.
		if (this.cardPaneId) {
			this.arrangeMode = false;
			this.phonePreview = false;
			// A pane is not a place to open files into: it shows one card, and
			// a link opened "in the same tab" would replace it (#492).
			this.navigation = false;
			const shown = paneCard(this.plugin.settings, this.cardPaneId);
			if (shown) renderCardPane(this, shown, root, child);
			else renderCardPaneMissing(this, root);
			gateMotionOnWindow(this, child);
			return;
		}

		// Terminal mode draws the whole view as text (src/tui/). It replaces
		// everything below — the wallpaper, the frosted glass, the graphical
		// board — rather than restyling it, so it takes its own path here.
		if (terminalModeActive(this.plugin.settings) && !pluginBoard) {
			for (const cls of TERMINAL_EXCLUDED_CLASSES) root.removeClass(cls);
			this.narrowAtRender = this.isNarrow();
			root.toggleClass("hearth-narrow", this.narrowAtRender);
			root.toggleClass("hearth-phone-preview", this.phonePreview);
			stateDesign(root, "classic");
			renderTerminalView(this, root, child);
			const tuiScroll = root.querySelector<HTMLElement>(".hearth-scroll");
			if (tuiScroll) this.trackScroll(tuiScroll, child);
			if (searchHadFocus) this.focusSearch();
			return;
		}
		clearTerminalView(this, root);
		this.tuiSay = null;
		// Flush is compact minus the side and bottom gutters (see "Flush spacing"
		// in styles.css), so it wears the compact class too and the flush block
		// only overrides what it means to be flush.
		const density = effectiveDensity(this.plugin.settings);
		root.toggleClass("hearth-compact", density !== "roomy");
		root.toggleClass("hearth-flush", density === "flush");
		// The board's furniture — the toolbar, the dashboard switcher, the card
		// buttons — in the board's design, and every dialog opened from the board
		// in it too (src/uidesign.ts). The cards state their own, one level down.
		const design = effectiveCardDesign(this.plugin.settings, undefined);
		root.toggleClass("hearth-x-ui", design === "expressive");
		stateDesign(root, design);
		// The two performance-tier flags CSS keys off. They are separate because
		// the tiers drop motion and frost at the same rung but for different
		// reasons, and because `hearth-no-motion` is also what the focus/visibility
		// gate toggles at runtime (see motion.ts) without touching the tier.
		// Everything with a setting behind it — the background, card opacity, the
		// blur radius, the refresh timers — is handled by the effective* resolvers
		// instead, so these classes only cover what has no setting to override.
		root.toggleClass("hearth-no-motion", !motionAllowed(this.plugin.settings));
		root.toggleClass("hearth-no-frost", !frostAllowed(this.plugin.settings));
		// Platform marker, not a state flag: it never changes for the life of the
		// app, and it is what scopes the vibrancy rule in styles.css (#272) to the
		// one platform that has a translucent window. The `is-translucent` half of
		// that rule is Obsidian's own body class, so the pair reacts on its own
		// when the user flips the setting — nothing here has to re-render.
		root.toggleClass("hearth-macos", Platform.isMacOS);
		// In arrange mode the user can hide the per-card headers to see each
		// card's full body. The class is only applied while arranging so the
		// headers come back automatically when arranging ends.
		root.toggleClass(
			"hearth-hide-header",
			this.arrangeMode && this.hideHeaderInArrange,
		);

		// Mobile-only mode: on a phone/tablet, collapse to just the search field.
		const mobileOnly = Platform.isMobile && this.plugin.settings.mobileSearchOnly;
		root.toggleClass("hearth-mobile-only", mobileOnly);

		// The narrow layout, from the measured board width rather than the
		// platform — see src/narrow.ts for why. Recorded on the view so the width
		// observer can tell a threshold crossing (which needs a rebuild) from an
		// ordinary resize (which the fractional layout already handles).
		const narrow = this.isNarrow();
		this.narrowAtRender = narrow;
		root.toggleClass("hearth-narrow", narrow);
		root.toggleClass("hearth-phone-preview", this.phonePreview);
		// The whole board is one hosted view: it fills the pane and scrolls itself,
		// on a single card surface instead of a grid of them.
		root.toggleClass("hearth-plugin-view", pluginBoard);
		// Likewise for a single card: it fills the fitted board instead of sitting
		// at its stored place on the grid.
		root.toggleClass("hearth-single-card-view", singleBoard);

		// With no cards to show (and not arranging), centre the search field
		// vertically so the page reads as a clean launcher.
		// `renderCards` is empty on a plugin board by definition, which is not the
		// "clean launcher" this centres the search for — that board is full.
		const emptyBoard =
			!mobileOnly &&
			!pluginBoard &&
			!singleBoard &&
			!this.arrangeMode &&
			renderCards(this.plugin.settings).length === 0;
		root.toggleClass("hearth-empty-board", emptyBoard);

		// The backdrop is painted one of two ways. As a wallpaper it goes behind
		// everything, so it is laid down before the scroll area; as a banner it is
		// a strip at the top of the content, so it is the scroll area's first
		// child and the board flows below it.
		//
		// Mobile-only mode is the one board with nothing for a banner to head: it
		// is a centred search field and nothing else, so the same background is
		// painted as a wallpaper there rather than as a strip floating above a
		// launcher.
		const banner = !mobileOnly && bannerActive(this.plugin.settings);
		root.toggleClass("hearth-has-banner", banner);
		if (!banner) applyBackground(this, root, child);

		const scroll = root.createDiv("hearth-scroll");
		// A stacked board is a list that runs off the bottom of the screen by
		// design, so fit-to-page — which locks the board to exactly one screen and
		// clips the rest — is not applied to it. The setting is untouched and
		// comes back with the free-form layout.
		const stacked = narrow && effectiveStackOnNarrow(this.plugin.settings);
		// A plugin board is always fitted, whatever the setting says and however
		// narrow the pane is: the hosted view has to be given a definite height to
		// fill and does its own scrolling inside it. Letting the page scroll
		// instead would give the board no height at all to hand over.
		scroll.toggleClass(
			"hearth-fit",
			pluginBoard ||
				singleBoard ||
				(effectiveFitToPage(this.plugin.settings) && !stacked),
		);

		if (banner) renderBanner(this, scroll, child);

		// The phone preview draws a device shell around the board. It is a wrapper
		// rather than styling on `.hearth-inner` itself, because the bezel has to
		// paint a surface and the screen has to keep showing the board's own
		// background through it — one element cannot do both. The screen width is
		// published as a variable so the shell can size itself around it and the
		// preview's width stays the one number that decides the layout.
		const frame = this.phonePreview ? scroll.createDiv("hearth-phone-frame") : null;
		frame?.style.setProperty("--hearth-phone-screen", `${PHONE_PREVIEW_WIDTH}px`);

		const inner = (frame ?? scroll).createDiv("hearth-inner");
		// The column is fluid either way — it is `width: 100%` centred in the
		// scroll area, so it already follows a narrow pane down. The setting only
		// decides how far it may grow: to a pixel ceiling, or to the pane itself.
		//
		// The narrow layout is not exempt from the ceiling: since the threshold
		// became a setting it can be raised above CONTENT_WIDTH_MIN (700px), so a
		// board can now be narrow and still wide enough for a max-width to bite.
		// Below that it costs nothing — a ceiling wider than the pane does not
		// apply itself — which is why there is no width clause here at all.
		// The phone preview is exempt, and stays so: its ceiling is the device
		// shell's width, not the board's.
		// Flush is the "use the whole pane" tier, so the ceiling must not apply
		// there: a centred 1600px column *is* the side margin flush exists to
		// remove (this is what `fullWidth` does, without the extra setting).
		const flush = effectiveDensity(this.plugin.settings) === "flush";
		if (!this.phonePreview && !flush && !effectiveFullWidth(this.plugin.settings)) {
			inner.style.maxWidth = `${effectiveMaxWidth(this.plugin.settings)}px`;
		}

		if (!mobileOnly) {
			const switcher = renderDashboardSwitcher(this, inner);
			// A plugin board has no toolbar of its own — its one action rides on
			// the switcher row, so the board below it starts at the next pixel.
			if (pluginBoard) renderPluginBoardActions(this, switcher);
			else if (singleBoard) renderSingleCardActions(this, switcher);
		}

		if (effectiveShowTitle(this.plugin.settings) || effectiveShowSearch(this.plugin.settings)) {
			const header = inner.createDiv("hearth-header");
			renderHeader(this, header, child);
		}

		// Hold every animation on this board while its window isn't the one being
		// used. Registered on the render component, so it re-reads the setting on
		// the next render and tears its listeners down with this one.
		gateMotionOnWindow(this, child);

		if (!mobileOnly) {
			const dashboard = inner.createDiv("hearth-dashboard");
			if (pluginBoard) renderPluginBoard(this, dashboard, child);
			else renderDashboard(this, dashboard, child);
		}

		// Nothing on this render claimed a hosted view — a cards board, or
		// mobile-only mode, which draws no board at all — so everything still
		// alive is off screen, and only what a board asked to keep survives.
		// (A plugin board prunes with its own view held; see pluginboard.ts.)
		if (!pluginBoard || mobileOnly) prunePluginBoards(this, null);

		if (mobileOnly && this.plugin.settings.showMobileActionBar) {
			// Pinned to the scroll area (not the flex flow shared with `inner`) so
			// it sits in the bottom quarter of the screen regardless of how the
			// centred header above it is sized.
			renderMobileActionBar(this, scroll);
		}

		// Last, once the board is built: hand this render's scroll area to the
		// tab's scroll memory, which records where the user scrolls to and puts
		// the board back where it was before this rebuild (#276).
		this.trackScroll(scroll, child);
		if (searchHadFocus) this.focusSearch();
	}
}
