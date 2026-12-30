import {
	Component,
	debounce,
	Notice,
	type TAbstractFile,
} from "obsidian";
import { setIcon } from "./glyphs";
import { emptyState, resetCardBody, setCardRedraw } from "./cardbodies";
import { deferRedrawWhileTyping } from "./cardfocus";
import { gateCardMotionOnVisibility } from "./motion";
import { confirmAction } from "./ui";
import { t } from "./i18n";
import type { BoardHost } from "./cardhost";
import {
	createVaultEventHub,
	scopedVaultEventHub,
	type VaultEvent,
	type VaultEventHub,
	watchedCardReactsToKind,
} from "./cardevents";
import {
	activeViewCard,
	applyDefaultViewSwitcher,
	cardViews,
	detachView,
	hasViews,
	mergeCards,
	removeView,
	resolveViewSwitcher,
	setActiveViewIndex,
	splitForNarrow,
	splitViews,
	stepViewIndex,
	stripFrame,
	type SwitcherHeader,
} from "./cardviews";
import type { CardTemplateDef } from "./cards/definition";
import {
	enableViewRotation,
	enableViewSwipe,
	syncViewSwitcher,
	type ViewSwitcherHandle,
	viewIdentity,
} from "./viewswitcher";
import { cardClasses, cardDefinition, cardFromTemplate, cloneCard, resolveCardDesign } from "./cards";
import { openCardPicker } from "./cardpicker";
import { openGallery } from "./gallerybrowse";
import { galleryConfigured } from "./gallery";
import { openDashboardSettings } from "./dashboards";
import { moveStacked, stackedCards, stackedHeight } from "./narrow";
import { CardSettingsModal } from "./editors";
import { stateDesign } from "./uidesign";
import { renderSingleCardEmpty } from "./singlecard";
import {
	activeCards,
	activeDashboard,
	cardsForBoard,
	type Dashboard,
	type DashboardCard,
	type HomeSettings,
	effectiveArrangeButtonVisibility,
	effectiveCardBorderWidth,
	effectiveCardOpacity,
	effectiveCardRadius,
	effectiveColumns,
	effectiveFitToPage,
	effectiveMaxWidth,
	effectiveRowHeight,
	isSingleCardBoard,
	frostPausesOnMotion,
	performanceTier,
	removeCard,
	renderCards,
	resolveCardBlur,
	resolveCardBorderWidth,
	setCardPinned,
	timersAllowed,
} from "./types";
import {
	applyCardPosition,
	applyEdgeMerging,
	applyFitLayout,
	enableDragResize,
	enableStackedResize,
	ensureFreeform,
	ensureLayout,
	type GridLayout,
	GRID_GAP,
	layoutHeight,
	placeFreeform,
	ROW_HEIGHT,
} from "./grid";

/** How long the board has to be still after a resize or drag before the
 * frosted layers are rebuilt (#462). Long enough to bridge the gap between
 * animation frames, short enough that the frost is back as the motion ends. */
const FROST_PAUSE_RESUME_MS = 140;

/** Renders the dashboard toolbar and the positioned grid of cards. In arrange
 * mode cards can be moved, resized, added, removed and re-targeted on the
 * snap-to-grid layout. */
export function renderDashboard(
	view: BoardHost,
	container: HTMLElement,
	component: Component,
	/** The board to draw. Every caller but a sidebar card pane (#492) draws the
	 * active one; a pane names its own board, so it shows its card whatever
	 * dashboard the main tab is on. */
	board: Dashboard = activeDashboard(view.plugin.settings),
): void {
	const s = view.plugin.settings;
	const cards = cardsForBoard(board, s);
	// A narrow board reflows into one full-width column (see src/narrow.ts).
	// Everything the stacked layout does is render-only: `stackedCards` reads
	// the free-form geometry to derive an order and never writes to it, so a
	// board opened on a phone comes back to the desktop exactly as it was left.
	const stacked = view.isStacked();
	// A single-card board draws its one card over the whole fitted board rather
	// than at its stored place on the grid (see src/singlecard.ts). The stored
	// geometry is still seeded and kept, so switching back to cards puts it back
	// where it was.
	const single = isSingleCardBoard(board);
	const columns = effectiveColumns(s);
	const rowHeight = effectiveRowHeight(s);

	// Seed placement for new/older cards on the reference grid, then convert to
	// the continuous free-form coordinates the board actually renders with.
	const seeded = ensureLayout(cards, columns);
	const freed = ensureFreeform(
		cards,
		columns,
		rowHeight || ROW_HEIGHT,
		GRID_GAP,
		effectiveMaxWidth(s),
	);
	if (seeded || freed) void view.plugin.saveData(s);

	// Nothing to arrange on a board of one card; its actions ride on the
	// switcher row instead, as a plugin board's do.
	if (!single) renderToolbar(view, container);

	const grid = container.createDiv("hearth-grid");
	grid.toggleClass("is-single", single);
	grid.toggleClass("is-arranging", view.arrangeMode);
	grid.toggleClass("is-stacked", stacked);
	// Board-level defaults; per-card overrides are set in the render loop below.
	grid.style.setProperty("--card-opacity", String(effectiveCardOpacity(s)));
	// Board-wide corner radius (px). Every card reads this via CSS; the frost
	// mask in grid.ts reads the resolved value back off the grid so its rounding
	// matches. Merged-edge corners still flatten to 0 regardless (see styles.css).
	grid.style.setProperty("--hearth-card-radius", `${effectiveCardRadius(s)}px`);
	grid.style.setProperty("--card-border-width", `${effectiveCardBorderWidth(s)}px`);
	// Fit-to-page locks the board to one screen, which a stacked board — a list
	// that is meant to run past the bottom — cannot be; the view drops the class
	// for the same reason, so read it as off here too.
	// A single card fills the fitted board through CSS, so there is no layout
	// to squeeze into it.
	const fit = effectiveFitToPage(s) && !stacked && !single;
	// In fit-to-page mode the board is locked to one screen, so leave the
	// min-height to CSS (which clips the overflow). Otherwise grow the board
	// to fit its cards — except when stacked, where the cards are in normal flow
	// and the column is already exactly as tall as they make it.
	if (!fit && !stacked && !single) grid.style.minHeight = `${layoutHeight(cards) + GRID_GAP}px`;

	// An empty board is left blank — no placeholder text or icon. The Arrange
	// toolbar (with "Add card") is still available above.
	// A single-card board without its card is the exception: the board is
	// nothing but that card, so say so and offer to add one.
	if (cards.length === 0) {
		if (single) renderSingleCardEmpty(view, grid);
		return;
	}

	const commit = () => void view.plugin.saveData(s);

	// Shared vault-event fan-out for every card on this board (see
	// createVaultEventHub). Lives on the render component, torn down with it.
	const events = createVaultEventHub(view.app, (ref) => component.registerEvent(ref));

	// Shared layout state for the drag engine (magnetic alignment to siblings).
	const gridLayout: GridLayout = {
		cards,
		elements: new Map(),
	};

	// While arranging a stacked board the hidden cards are shown too, greyed out
	// and inert, because hiding one is otherwise a one-way door: the only control
	// that brings it back lives on the board it was just taken off, so a card
	// hidden on a phone could only be restored from a desktop. Outside arrange
	// mode the rendered board is unchanged — hidden stays hidden.
	const arrangingStack = stacked && view.arrangeMode;

	/**
	 * Draw one card. `part` is set only when a card with views is split across
	 * the narrow column (see below): it is the view this element shows, with no
	 * switcher. Otherwise the card shows whichever of its views is on show and,
	 * when it has views, a switcher between them (#385).
	 */
	const drawCard = (card: DashboardCard, part: DashboardCard | null): void => {
		// A card asked to collapse gets a title row and nothing else until someone
		// taps it — which is the whole point of the option: an expensive card
		// costs one row on a phone instead of a screenful, and its body is never
		// built at all unless it is opened. Only in the stacked layout, where
		// vertical space is the scarce thing.
		const collapsed = stacked && card.mobile?.collapsed === true;
		// A card only on screen because the board is being arranged: shown as a
		// greyed header with its kind for a label, and never built. Hiding a card
		// is most often exactly because it is expensive or needs width, and
		// arranging it back into view must not be the thing that runs it.
		const hidden = arrangingStack && card.mobile?.hidden === true;

		const el = grid.createDiv("hearth-card");
		el.toggleClass("is-mobile-hidden", hidden);
		// The drag engine and the fitted layout place one element per card. A
		// split card's further parts only ever appear in the stacked column,
		// which neither of them touches.
		if (part === null || part === card) gridLayout.elements.set(card, el);
		// Stacked cards are in normal flow: full width from CSS, and only as tall
		// as the stacked layout says — bar a collapsed one, which is as tall as
		// its own header until it is opened. Everywhere else they are placed
		// absolutely from their stored geometry.
		// A single card fills the whole board (`.hearth-grid.is-single` in
		// styles.css) and takes none of these: any inline size would override it.
		if (!single) {
			if (!stacked) applyCardPosition(el, card);
			else if (!collapsed && !hidden) el.style.height = `${stackedHeight(card)}px`;
		}

		if (card.pinned) el.addClass("is-pinned");
		if (card.accent) {
			el.style.setProperty("--card-accent", card.accent);
			el.addClass("has-accent");
		}
		if (card.background) el.style.setProperty("--card-bg", card.background);
		if (card.cardOpacity != null) {
			el.style.setProperty("--card-opacity", String(card.cardOpacity));
		}
		// Per-card border width overrides the board-level variable set on the grid.
		if (card.cardBorderWidth != null) {
			el.style.setProperty(
				"--card-border-width",
				`${resolveCardBorderWidth(s, card)}px`,
			);
		}

		// Everything about the frame that follows the *kind* on show rather than
		// the card. On a card with views it is redone on every switch, since the
		// views can be of different kinds; `kindClasses` remembers what the last
		// call added so the next can take it off again.
		let kindClasses: string[] = [];
		const dress = (shown: DashboardCard): void => {
			// The card's kind, on the element. Only a couple of kinds contribute a
			// `cardClass`, so this is the one place a reader of the rendered board
			// can ask what a card *is* — which the gallery's snapshot does, to leave
			// a clock alone and censor everything that holds somebody's notes.
			el.dataset.kind = shown.kind;
			if (kindClasses.length) el.removeClass(...kindClasses);
			kindClasses = cardClasses(shown);
			if (kindClasses.length) el.addClass(...kindClasses);
			const design = resolveCardDesign(s, shown);
			// The frame follows the card's design whatever its kind: an Expressive
			// card sits on a tonal, opaque surface with Material's large corners
			// (see "The Expressive card frame" in styles.css). The body's own
			// Expressive drawing is only for kinds that have one.
			el.toggleClass("is-x-frame", design === "expressive");
			el.toggleClass("is-expressive", !!cardDefinition(shown).expressive && design === "expressive");
			// Stated whether or not the kind draws an Expressive body, so a dialog
			// or menu opened from the card takes the card's design (src/uidesign.ts).
			stateDesign(el, design);
			// Cards whose resolved blur is > 0 feed the shared frost layer (see
			// updateFrostLayers / the .hearth-frost note in styles.css). The value is
			// stashed on the element so the frost rebuild can group cards by blur
			// without re-reading settings, and blur-off cards never enter a layer.
			// A seamless card paints no surface of its own, so frosting the wallpaper
			// behind it would leave a blurred rectangle floating on the board with no
			// card on it. Such a card never joins a frost layer.
			// An Expressive frame is opaque, so there is nothing behind it to frost.
			const cardBlur =
				kindClasses.includes("is-seamless") || design === "expressive" ? 0 : resolveCardBlur(s, card);
			el.toggleClass("has-blur", cardBlur > 0);
			if (cardBlur > 0) el.dataset.blur = String(cardBlur);
			else delete el.dataset.blur;
		};
		const firstShown = part ?? activeViewCard(card);
		dress(firstShown);

		const head = el.createDiv("hearth-card-head");
		// A split part is headed by its view's label: the column shows them one
		// under another, and the card's one title over each would say nothing.
		const heading = part ? viewIdentity(view, part).label : (card.title ?? "");
		const named = heading.trim();
		if (view.arrangeMode) {
			renderCardControls(view, card, head, commit, stacked ? cards : null);
		} else {
			head.toggleClass("is-untitled", !named);
			const titleEl = head.createDiv({ cls: "hearth-card-title", text: heading });
			// An untitled card is headerless on a normal board, so collapsing one
			// would leave a blank bar with nothing to tap and nothing to read.
			// Fall back to the card kind's own name — "Tasks", "Calendar".
			if (collapsed && !named) {
				head.removeClass("is-untitled");
				titleEl.setText(t().editors.kinds[card.kind]);
			}
		}

		const body = el.createDiv("hearth-card-body");
		if (card.background) body.addClass("has-bg");

		// A hidden card names its kind and stops there: nothing is mounted, so
		// there is no title on an untitled card and no content to recognise it by.
		if (hidden) {
			body.addClass("is-hidden-note");
			body.createSpan({ text: t().editors.kinds[card.kind] });
			return;
		}

		// One mount for both paths, so a card expanded on a phone is built exactly
		// as it would have been had it never been collapsed — its switcher
		// included.
		const mount = () => {
			// The body is mounted under a component of the card's own, so a card
			// with views can swap one body for another without the whole board
			// being rebuilt: the swapped-out body's children, timers and vault
			// subscriptions all end with its component.
			let bodyComponent = component.addChild(new Component());
			// The body as it is before any kind draws into it, so a switch can
			// put it back before the next view draws: a kind leaves its marks on
			// the body (and overlay buttons on the card) for its own CSS, and the
			// next view must not inherit them.
			const bodyBase = body.className;
			const mountShown = (shown: DashboardCard) => {
				resetCardBody(body, bodyBase);
				mountCardBody(view, shown, body, bodyComponent, scopedVaultEventHub(events, bodyComponent));
			};
			mountShown(firstShown);
			// A split part, a card without views, and every card while arranging
			// (where the header holds the title editor) get no switcher.
			if (part || !hasViews(card) || view.arrangeMode) return;

			let switcher: ViewSwitcherHandle | null = null;
			// A seamless kind hides the header outside arranging, so a header
			// switcher on it would have nowhere to show — and no frame to
			// replace. Switching views can change that, so the state is asked
			// for again on every switch (syncViewSwitcher redraws the switcher
			// when it changed).
			const headerState = (): SwitcherHeader =>
				el.hasClass("is-seamless") ? "none" : named ? "titled" : "untitled";
			function syncSwitcher(): ViewSwitcherHandle | null {
				return syncViewSwitcher(
					{ view, card, cardEl: el, head, header: headerState(), select },
					switcher,
				);
			}
			const select = (index: number) => {
				if (setActiveViewIndex(card, index)) commit();
				const shown = activeViewCard(card);
				const blurBefore = el.dataset.blur;
				component.removeChild(bodyComponent);
				bodyComponent = component.addChild(new Component());
				dress(shown);
				mountShown(shown);
				switcher = syncSwitcher();
				el.toggleClass("has-views", !!switcher);
				// A view of another kind can change whether the card is frosted;
				// the frost layers are rebuilt with the edge merge.
				if (!stacked && el.dataset.blur !== blurBefore) applyEdgeMerging(grid);
			};
			switcher = syncSwitcher();
			if (!switcher) return;
			el.addClass("has-views");
			const step = (delta: number) => select(stepViewIndex(card, delta));
			if (switcher.settings.swipe) enableViewSwipe(body, component, step);
			if (timersAllowed(s)) enableViewRotation(el, component, switcher.settings.rotateSec, () => step(1));
		};

		if (collapsed) {
			el.addClass("is-collapsed");
			enableCollapseToggle(view, card, el, head, mount);
		} else {
			mount();
		}

		// Dragging and resizing are how the free-form layout is edited. A stacked
		// card owns only its height — width is the column's and position is the
		// order — so it gets a bottom-edge grip for that one dimension, and the
		// order is moved from the card header. A collapsed card is as tall as its
		// own title row and has no height to set.
		if (view.arrangeMode && !stacked) {
			enableDragResize(view, el, grid, card, gridLayout, component, commit, (target) =>
				mergeByDrop(view, target, card),
			);
		} else if (view.arrangeMode) {
			// A shield over the card body, so arranging a stacked board can't tick a
			// task or follow a link by accident — the same protection the free-form
			// board gets from its drag overlay. Deliberately NOT that overlay: it
			// carries `touch-action: none` to claim the drag gesture, which on a
			// column that has to be scrolled with a finger would make the board
			// unscrollable. This one lets a vertical scroll through and swallows
			// everything else.
			el.createDiv("hearth-card-shield");
			if (!collapsed) enableStackedResize(el, card, component, () => persistAndRender(view));
		}
	};

	for (const card of stacked
		? stackedCards(cards, { includeHidden: arrangingStack })
		: cards) {
		// A card with views that asked to be split on a narrow board is drawn as
		// one card per view, one under another. Render-only, like the rest of the
		// stacked layout; and not while arranging, where the card is moved and
		// sized as the one card it is.
		const split =
			stacked && !view.arrangeMode && hasViews(card) && resolveViewSwitcher(card, "titled").narrow === "split";
		if (split) for (const part of splitForNarrow(card)) drawCard(card, part);
		else drawCard(card, null);
	}

	// Hold each card's animation while that card is off screen — below the fold
	// on a scrolling board, or clipped away by a fit-to-page board. One observer
	// for the whole grid; see src/motion.ts.
	gateCardMotionOnVisibility(view, grid, component);

	// Frosted glass is paused while the board is moving — below the Full tier
	// (#462): a sidebar opening or closing animates the pane width frame by
	// frame, and every backdrop-filter layer is re-filtered against the
	// changing backdrop on each of those frames. With per-card blur values that
	// is one layer per card, and the compositor drops a frame — the whole
	// window blanks white. The layers are switched off by `is-frost-paused`
	// (styles.css) while the size changes and are rebuilt once the board has
	// been still for a moment; the same settle re-merges edges, which the old
	// window-resize listener missed for a pane animation entirely. Full keeps
	// the blur on throughout: that tier promises everything on.
	const resumeFrost = debounce(() => {
		grid.removeClass("is-frost-paused");
		if (grid.isConnected) applyEdgeMerging(grid);
	}, FROST_PAUSE_RESUME_MS, true);
	const pauseFrost = (): void => {
		if (!frostPausesOnMotion(view.plugin.settings)) return;
		grid.addClass("is-frost-paused");
		resumeFrost();
	};
	component.register(() => resumeFrost.cancel());

	// Sharpen touching corners between neighbouring cards so adjacent cards
	// read as one merged tile. Recomputed after every drag/resize commit and
	// on viewport resize (handled below) since card positions reflow.
	//
	// Skipped when stacked: edge merging is about cards that share an edge, and
	// a single spaced column has no two cards touching.
	if (!stacked) {
		applyEdgeMerging(grid);

		// Recompute edge merging whenever the board reflows (pane resize, zoom,
		// dashboard switch) — fractional widths shift which edges touch. The
		// window event covers a window resize; the board's own width also
		// changes when a sidebar opens or closes, which fires no window resize,
		// so a ResizeObserver covers that (fit mode has its own below and takes
		// the same pause there).
		component.registerDomEvent(window, "resize", pauseFrost);
		if (!fit && typeof ResizeObserver === "function") {
			let lastWidth: number | null = null;
			const observer = new ResizeObserver(() => {
				if (!grid.isConnected) return;
				const width = grid.clientWidth;
				if (!width) return;
				// The first report is the width the board was just drawn at.
				if (lastWidth === null) {
					lastWidth = width;
					return;
				}
				if (width === lastWidth) return;
				lastWidth = width;
				pauseFrost();
			});
			observer.observe(grid);
			component.register(() => observer.disconnect());
		}
	}

	// In fit-to-page mode the board is locked to one screen, so cards taller than
	// the board would spill below the fold. Proportionally squeeze the vertical
	// layout so everything fits, matching how the horizontal axis already scales
	// with the pane width (fx/fw are board-width fractions).
	//
	// This is purely visual — it never writes back to the stored geometry. An
	// earlier version clamped and persisted against the measured board height,
	// but on a PC start, plugin update or full sync the workspace restores panes
	// before they reach their final size. The board was briefly short, cards got
	// clamped to that too-small height, and the upward-shifted positions were
	// saved — permanently pushing the whole board up (and compounding, since the
	// true positions were overwritten). Re-fitting on layout changes without
	// persisting means a transient/too-small measurement can't corrupt anything:
	// once the pane reaches its real height the next call repositions every card
	// from its untouched stored geometry, so the board self-heals.
	if (fit) {
		const refit = () => {
			if (!grid.isConnected) return;
			// One shared scale keeps relative spacing intact, so cards never
			// overlap when the window is made short (clamping each card on its own
			// piled them at the top). Ending a drag re-runs the very same helper, so
			// an arranged card is never left in a different space from its neighbours.
			applyFitLayout(grid, gridLayout);
			applyEdgeMerging(grid);
		};
		// Apply the fit synchronously on the next frame, before the browser
		// paints, so cards never flash at their unscaled (taller) positions first.
		// That unscaled first frame is what made every existing card visibly jump
		// when a new card was added: the board briefly rendered at full height and
		// then snapped back once the debounced observer squeezed it. Fitting up
		// front means the very first painted frame is already the final layout.
		window.requestAnimationFrame(refit);
		// A fitted card is placed in whole pixels, not in the percentages a
		// scrolling board uses, so it does not follow a resize on its own: until
		// the refit runs it keeps the width of the pane it was fitted to. The
		// debounce resets on every call, so during a drag of the pane edge the
		// refit waited for the pointer to stop and the cards then jumped into
		// place all at once (#326).
		//
		// On the full tier the cards are therefore re-placed on every observer
		// callback. That callback runs after layout and before paint, once a
		// frame, and placing cards cannot resize the grid it observes (they are
		// absolutely positioned and a fitted grid has no min-height), so it
		// follows the pane frame for frame without looping. Only the edge merge
		// — which measures every card and rebuilds the frosted glass — stays
		// debounced, exactly as it is on a scrolling board. The lower tiers keep
		// the single refit once the resize settles: a jump at the end of a drag
		// is the price of not re-laying out the board sixty times a second.
		const onResize =
			performanceTier(view.plugin.settings) === "full"
				? (() => {
						const remerge = debounce(() => {
							if (grid.isConnected) applyEdgeMerging(grid);
						}, 120, true);
						return () => {
							if (!grid.isConnected) return;
							applyFitLayout(grid, gridLayout);
							remerge();
						};
					})()
				: debounce(refit, 60, true);
		let firstReport = true;
		const observer = new ResizeObserver(() => {
			if (firstReport) firstReport = false;
			else if (grid.isConnected) pauseFrost();
			onResize();
		});
		observer.observe(grid);
		component.register(() => observer.disconnect());
	}
}

/** Render a card's body. Each (re)draw renders under a fresh child component so
 * markdown/iframe embeds are torn down and rebuilt cleanly without leaking the
 * previous render.
 *
 * Liveness is per kind:
 * - web cards keep the optional polling refresh (refreshSec);
 * - embed/daily cards redraw from vault events. A create/delete/rename of the
 *   tracked file always redraws (it flips between the content and the
 *   "missing file" state); for content edits (modify) read-only cards redraw
 *   while editable cards sync their textarea in place so the cursor is kept. */
export function mountCardBody(
	view: BoardHost,
	card: DashboardCard,
	body: HTMLElement,
	parent: Component,
	events: VaultEventHub,
	/** Draws the body in place of the kind's own `render` — how terminal mode
	 * puts its text renderers under the same liveness as the graphical board
	 * (src/tui/board.ts). */
	renderBody?: (child: Component) => void,
): () => void {
	const def = cardDefinition(card);
	let child: Component | null = null;
	// The classes the body carries before any card has drawn into it — its own,
	// plus `has-bg`. A render adds its own marks on top and `empty()` leaves
	// them there, so each draw restores this snapshot (see `resetCardBody`).
	const baseClasses = body.className;
	const draw = () => {
		if (child) parent.removeChild(child);
		child = new Component();
		parent.addChild(child);
		resetCardBody(body, baseClasses);
		try {
			if (renderBody) renderBody(child);
			else def.render(view, card, body, child);
		} catch (err) {
			// A card kind must not be able to take the board down with it. This
			// call is *synchronous* inside renderDashboard's per-card loop, and
			// the arrange-mode drag overlay and resize grips are attached after
			// it — so an exception here doesn't merely leave one card half-drawn,
			// it leaves that card unmovable and unresizable and abandons every
			// card after it in the loop. Same intent as cardDefinition()'s inert
			// fallback for an unknown kind, one level down: contain the failure
			// to the one card and say so on its face, with the real error on the
			// console for a bug report.
			console.error(`Hearth: the ${card.kind} card failed to render`, err);
			// Clear whatever the half-finished render left behind — its marks on
			// the body included — so the failure notice draws in a plain card.
			resetCardBody(body, baseClasses);
			emptyState(body, "alert-triangle", t().cards.empty.renderFailed);
		}
	};
	// Registered before the first draw: a card can resolve something
	// asynchronously and ask for a redraw from inside that very draw.
	setCardRedraw(body, draw);
	draw();

	const live = def.liveness;
	if (live.mode === "poll") {
		// The minimal tier suppresses the timer (not the first draw): a web card
		// keeps showing what it loaded, it just stops reloading on a clock.
		const configured = card.refreshSec && card.refreshSec > 0 ? card.refreshSec : 0;
		const every = timersAllowed(view.plugin.settings) ? configured : 0;
		// registerInterval ties the timer to the view's render lifecycle, so it
		// is cleared on the next full rebuild (and on view close).
		if (every) parent.registerInterval(window.setInterval(draw, every * 1000));
		return draw;
	}

	// Redraws the vault asks for are held while a field inside the card body has
	// focus, and run once after focus leaves (#212). `editableInPlace` below
	// covers only the card's *own* textarea; a card also renders focusable
	// content it doesn't own — anything a plugin puts inside an embed — and that
	// content is typically what writes the file the card watches, so typing into
	// it schedules the redraw that destroys it. The returned `draw` stays
	// un-held: a redraw the user asked for must still be immediate.
	//
	// A factory (rather than one shared value) so only the card kinds that
	// actually redraw from events register the focusout listener — static and
	// poll cards never call it.
	const createLiveDraw = () => deferRedrawWhileTyping(body, draw, parent);

	if (live.mode === "watch-file") {
		// Editable cards sync content edits in their textarea, so don't redraw on
		// modify (it would drop the cursor) — but still redraw on existence changes.
		// An embed can switch between a read-only and an editable view, so this is
		// evaluated per event against whichever view is currently shown.
		watchCardFile(view, card, events, createLiveDraw(), () => !live.editableInPlace(card), live.watchedPath);
		return draw;
	}

	// Data-driven cards derive their content from the vault as a whole (tasks,
	// counts, daily-note existence, query matches, edit timestamps), so redraw
	// them — debounced — whenever the vault or its metadata changes.
	if (live.mode === "vault") {
		const shouldRedraw = live.shouldRedraw;
		// Held the same way: a dataview/search card can host a plugin's input
		// just as an embed can. The hold is inside the debounce so it is decided
		// when the redraw fires, not when it was scheduled.
		const redraw = debounce(createLiveDraw(), 400, true);
		events.subscribe((ev) => {
			// A folder-scoped tasks card reads nothing outside its folders, so
			// events that provably can't change its content are skipped instead
			// of redrawing (and instead of resetting the debounce timer).
			if (!shouldRedraw || shouldRedraw(card, ev)) redraw();
		});
	}
	return draw;
}

/** Redraw a tracked-file (embed/daily) card's body when the file it tracks
 * changes on disk. create/delete/rename always redraw; modify only when
 * `redrawOnModify` (a predicate, re-evaluated per event so an embed that
 * switches between a read-only and an editable view is handled correctly). */
function watchCardFile(
	view: BoardHost,
	card: DashboardCard,
	events: VaultEventHub,
	draw: () => void,
	redrawOnModify: () => boolean,
	watchedPath: (view: BoardHost, card: DashboardCard) => string | null,
): void {
	// Coalesce bursts of writes (e.g. an editor autosaving) into one redraw.
	const redraw = debounce(draw, 150, true);
	const affects = (file: TAbstractFile, oldPath?: string): boolean => {
		const path = watchedPath(view, card);
		return path != null && (file.path === path || oldPath === path);
	};
	events.subscribe((ev: VaultEvent) => {
		// Tracked-file cards key off disk events only (see watchedCardReactsToKind:
		// a metadata reparse is ignored, a content edit is ignored while the card
		// is edited in place); then only the tracked file's own path redraws.
		if (!watchedCardReactsToKind(ev.kind, redrawOnModify())) return;
		if (affects(ev.file, ev.oldPath)) redraw();
	});
}

/** Save the current settings and rebuild the view (used after structural
 * changes like adding, removing or re-targeting a card). */
export function persistAndRender(view: BoardHost): void {
	void view.plugin.saveData(view.plugin.settings);
	view.render();
}

/**
 * Wire a collapsed stacked card's header as the control that opens it.
 *
 * The body is mounted on the first expand and never before, so a card someone
 * has collapsed genuinely costs nothing until they ask for it — no query runs,
 * no iframe loads, no timer starts. Expanding is per-session and is deliberately
 * not written back to the card: `mobile.collapsed` says how the card *starts*
 * on a phone, and tapping one open shouldn't quietly re-author the board.
 *
 * The chevron is always a control of its own so the header still works while
 * arranging, where the header is a text field that must keep its own clicks.
 */
function enableCollapseToggle(
	view: BoardHost,
	card: DashboardCard,
	el: HTMLElement,
	head: HTMLElement,
	mount: () => void,
): void {
	const chevron = head.createEl("button", {
		cls: "hearth-card-expand",
		attr: {
			"aria-label": t().dashboard.expandCard,
			"aria-expanded": "false",
			type: "button",
		},
	});
	setIcon(chevron, "chevron-down");
	chevron.addEventListener("pointerdown", (e) => e.stopPropagation());

	let mounted = false;
	const toggle = () => {
		const opening = el.hasClass("is-collapsed");
		el.toggleClass("is-collapsed", !opening);
		chevron.setAttribute("aria-expanded", String(opening));
		chevron.setAttribute(
			"aria-label",
			opening ? t().dashboard.collapseCard : t().dashboard.expandCard,
		);
		// The stacked height is only meaningful once the card is open; a collapsed
		// card is as tall as its header, which CSS decides.
		el.style.height = opening ? `${stackedHeight(card)}px` : "";
		if (opening && !mounted) {
			mounted = true;
			mount();
		}
	};

	chevron.addEventListener("click", (e) => {
		e.stopPropagation();
		toggle();
	});
	// Outside arrange mode the whole row is the target — a chevron-sized tap
	// area is not what a thumb is aiming at.
	if (!view.arrangeMode) {
		head.addClass("is-collapsible");
		head.addEventListener("click", toggle);
	}
}

/** The editable card header shown in arrange mode: an inline title field plus
 * actions to open the card's settings and to remove the card. */
function renderCardControls(
	view: BoardHost,
	card: DashboardCard,
	head: HTMLElement,
	commit: () => void,
	/** The board's cards when it is stacked, which is what the reorder buttons
	 * renumber; null on a free-form board, where a card is moved by dragging it
	 * and there is nothing to reorder. */
	stack: DashboardCard[] | null,
): void {
	head.addClass("is-editing");

	const title = head.createEl("input", {
		cls: "hearth-card-title-input",
		attr: { type: "text", placeholder: "Title", spellcheck: "false" },
	});
	title.value = card.title ?? "";
	// Don't let typing/clicking in the field start a card drag.
	title.addEventListener("pointerdown", (e) => e.stopPropagation());
	title.addEventListener("input", () => {
		card.title = title.value;
	});
	title.addEventListener("change", commit);
	title.addEventListener("blur", commit);

	const actions = head.createDiv("hearth-card-actions");

	// A stacked board has no free geometry to drag, so its one layout question
	// — what comes before what — is answered here instead. The buttons write
	// `mobile.order`, the same field the card's own Mobile settings expose.
	if (stack) {
		const move = (delta: -1 | 1) => {
			// The arrange stack is the one with the hidden cards in it, so the
			// renumbering has to count them too — otherwise moving a card past a
			// hidden one on screen would leave it where it started.
			if (!moveStacked(stack, card, delta, { includeHidden: true })) return;
			persistAndRender(view);
		};
		for (const [delta, icon, label] of [
			[-1, "arrow-up", t().dashboard.moveCardUp],
			[1, "arrow-down", t().dashboard.moveCardDown],
		] as const) {
			const btn = actions.createEl("button", {
				cls: "hearth-card-action",
				attr: { "aria-label": label, type: "button" },
			});
			setIcon(btn, icon);
			btn.addEventListener("pointerdown", (e) => e.stopPropagation());
			btn.addEventListener("click", () => move(delta));
		}

		// The way back from a hidden card. `mobile.hidden` is also a toggle in the
		// card's own settings, but that is a desktop-shaped answer to a phone-shaped
		// problem: on the board where the card is hidden it isn't rendered, so its
		// settings can't be reached from it. Arranging shows it greyed out with
		// this button on it, so hiding is reversible from the phone that did it.
		const hidden = card.mobile?.hidden === true;
		const vis = actions.createEl("button", {
			cls: "hearth-card-action",
			attr: {
				"aria-label": hidden ? t().dashboard.showOnNarrow : t().dashboard.hideOnNarrow,
				"aria-pressed": String(hidden),
				type: "button",
			},
		});
		setIcon(vis, hidden ? "eye-off" : "eye");
		vis.addEventListener("pointerdown", (e) => e.stopPropagation());
		vis.addEventListener("click", () => {
			card.mobile = { ...card.mobile, hidden: !hidden };
			persistAndRender(view);
		});
	}

	// A card with views shows one at a time while arranging too; this steps
	// through them, so each can be checked against the card's size.
	if (hasViews(card)) {
		const views = cardViews(card);
		const next = views[stepViewIndex(card, 1)];
		const cycle = actions.createEl("button", {
			cls: "hearth-card-action",
			attr: { "aria-label": t().views.nextViewAria(viewIdentity(view, next).label), type: "button" },
		});
		setIcon(cycle, "layers");
		cycle.addEventListener("pointerdown", (e) => e.stopPropagation());
		cycle.addEventListener("click", () => {
			if (setActiveViewIndex(card, stepViewIndex(card, 1))) commit();
			view.render();
		});
	}

	const settingsBtn = actions.createEl("button", {
		cls: "hearth-card-action",
		attr: { "aria-label": t().dashboard.cardSettings },
	});
	setIcon(settingsBtn, "settings-2");
	settingsBtn.addEventListener("pointerdown", (e) => e.stopPropagation());
	settingsBtn.addEventListener("click", () => openCardSettings(view, card));

	const remove = actions.createEl("button", {
		cls: "hearth-card-action is-danger",
		attr: { "aria-label": t().dashboard.removeCard },
	});
	setIcon(remove, "trash-2");
	remove.addEventListener("pointerdown", (e) => e.stopPropagation());
	remove.addEventListener("click", () => confirmRemoveCard(view, card));
}

/**
 * Make `other` a view of `host` (#385): `other` leaves the board — or the
 * pinned row — and comes back as the next view(s) of `host`, which then shows
 * the first of them so the merge is visible. Shared by drop-to-merge and the
 * card editor's "Merge a card into this one".
 */
export function mergeCardInto(view: BoardHost, host: DashboardCard, other: DashboardCard): void {
	if (host === other) return;
	const s = view.plugin.settings;
	const first = cardViews(host).length;
	removeCard(s, other);
	mergeCards(host, other);
	setActiveViewIndex(host, first);
	new Notice(t().views.merged);
	persistAndRender(view);
}

/** Drop-to-merge from the arrange board: dragged card `dragged` let go over
 * `target`. */
function mergeByDrop(view: BoardHost, target: DashboardCard, dragged: DashboardCard): void {
	mergeCardInto(view, target, dragged);
}

/** Put cards that were views back on the board next to where they came from:
 * each takes the first free slot, as a newly added card does, on the board (or
 * pinned row) its card is on. */
export function placeDetachedCards(view: BoardHost, host: DashboardCard, detached: DashboardCard[]): void {
	if (detached.length === 0) return;
	const s = view.plugin.settings;
	const pinned = s.pinnedCards.includes(host);
	const board = s.dashboards.find((d) => d.cards.includes(host)) ?? activeDashboard(s);
	for (const card of detached) {
		placeFreeform(
			card,
			[...board.cards, ...s.pinnedCards],
			effectiveMaxWidth(s),
			effectiveColumns(s),
			GRID_GAP,
			effectiveRowHeight(s) || ROW_HEIGHT,
		);
		if (pinned) {
			card.pinned = true;
			s.pinnedCards.push(card);
		} else {
			board.cards.push(card);
		}
	}
}

/** Open the full settings editor for a single card, driven entirely from the
 * board so nothing has to be configured in the plugin settings tab. */
export function openCardSettings(view: BoardHost, card: DashboardCard): void {
	const s = view.plugin.settings;
	new CardSettingsModal(view.app, card, {
		settings: s,
		favorites: s.favorites,
		isPinned: s.pinnedCards.includes(card),
		externalCallsDisabled: s.disableExternalCalls,
		setPinned: (pinned) => setCardPinned(s, card, pinned),
		save: () => void view.plugin.saveData(s),
		rerender: () => view.render(),
		remove: () => {
			removeCard(s, card);
			persistAndRender(view);
		},
		otherDashboards: s.dashboards
			.filter((d) => d.id !== s.activeDashboardId)
			.map((d) => ({ id: d.id, name: d.name })),
		copyToDashboard: (targetId) => {
			const target = s.dashboards.find((d) => d.id === targetId);
			if (!target) return;
			target.cards.push(cloneCard(card));
			void view.plugin.saveData(s);
		},
		viewLabel: (v) => viewIdentity(view, v).label,
		viewIcon: (v) => viewIdentity(view, v).icon,
		mergeCandidates: () =>
			mergeCandidates(s, card).map((c) => {
				const kind = t().editors.kinds[c.kind];
				const title = c.title?.trim();
				const count = cardViews(c).length;
				const name = title ? `${title} (${kind})` : kind;
				return { id: c.id, label: count > 1 ? t().views.editor.withViews(name, count) : name };
			}),
		mergeCard: (id) => {
			const other = mergeCandidates(s, card).find((c) => c.id === id);
			if (other) mergeCardInto(view, card, other);
		},
		addNewView: (onAdded) => {
			openCardPicker(view.app, {
				hearthVersion: view.plugin.manifest.version,
				onChoose: (template) => {
					const index = addViewFromTemplate(card, template);
					setActiveViewIndex(card, index);
					persistAndRender(view);
					onAdded(index);
				},
			});
		},
		detachView: (index) => {
			const detached = detachView(card, index);
			if (!detached) return;
			placeDetachedCards(view, card, [detached]);
			persistAndRender(view);
		},
		removeView: (index) => {
			if (removeView(card, index)) persistAndRender(view);
		},
		splitViews: () => {
			placeDetachedCards(view, card, splitViews(card));
			persistAndRender(view);
		},
	}).open();
}

/** The cards that can be merged into `card` from its editor: the others on
 * its board (the active one, for a pinned card) and the other pinned cards. */
function mergeCandidates(s: HomeSettings, card: DashboardCard): DashboardCard[] {
	const board = s.dashboards.find((d) => d.cards.includes(card)) ?? activeDashboard(s);
	return [...board.cards, ...s.pinnedCards].filter((c) => c !== card);
}

/** Add a fresh card made from `template` to `card` as its last view. Returns
 * the new view's index. */
function addViewFromTemplate(card: DashboardCard, template: CardTemplateDef): number {
	const fresh = stripFrame(cardFromTemplate(template));
	const taken = new Set(cardViews(card).map((c) => c.id));
	while (taken.has(fresh.id)) fresh.id = `${fresh.id}-x`;
	card.views = [...(card.views ?? []), fresh];
	applyDefaultViewSwitcher(card);
	return cardViews(card).length - 1;
}

/** Open the "Add card" picker and put the chosen card into a free slot on the
 * active board. Shared by the arrange toolbar and terminal mode's F7. The
 * gallery entry is offered only where the caller has room for it. */
export function openAddCard(view: BoardHost, withGallery: boolean, onAdded?: (card: DashboardCard) => void): void {
	openCardPicker(view.app, {
		hearthVersion: view.plugin.manifest.version,
		onGallery: withGallery && galleryConfigured(view.plugin) ? () => openGallery(view.plugin) : undefined,
		onChoose: (template) => {
			const s = view.plugin.settings;
			const card = cardFromTemplate(template);
			// Place the new card into a free slot in the current layout so
			// it never shifts the cards already on the board (placeFreeform).
			placeFreeform(
				card,
				renderCards(s),
				effectiveMaxWidth(s),
				effectiveColumns(s),
				GRID_GAP,
				effectiveRowHeight(s) || ROW_HEIGHT,
			);
			activeCards(s).push(card);
			onAdded?.(card);
			persistAndRender(view);
		},
	});
}

/** Confirm, then take `card` off the board. Shared by the arrange header's
 * remove button and terminal mode's card menu. */
export function confirmRemoveCard(view: BoardHost, card: DashboardCard): void {
	confirmAction(view.app, {
		title: t().dashboard.removeCardTitle,
		message: t().dashboard.removeCardMessage(card.title?.trim() || t().dashboard.thisCard),
		confirmText: t().dashboard.removeCardConfirm,
		onConfirm: () => {
			removeCard(view.plugin.settings, card);
			persistAndRender(view);
		},
	});
}

function renderToolbar(view: BoardHost, container: HTMLElement): void {
	const bar = container.createDiv("hearth-toolbar");
	// Track arrange mode so the toolbar can switch between its compact and full controls.
	bar.toggleClass("is-arranging", view.arrangeMode);

	if (view.arrangeMode) {
		const add = bar.createEl("button", { cls: "hearth-tool-btn" });
		setIcon(add.createSpan("hearth-tool-icon"), "plus");
		add.createSpan({ cls: "hearth-tool-label", text: t().dashboard.addCard });
		add.setAttribute("aria-label", t().dashboard.addCardAria);
		add.addEventListener("click", () => openAddCard(view, true));

		// Beside "Add card", because they are the same question at two scales:
		// one card you place yourself, or a whole board somebody has already
		// arranged. Only shown when a gallery is configured — Hearth ships
		// pointing at none, and a button that only ever says "no gallery is set
		// up" is a button that has never done anything.
		if (galleryConfigured(view.plugin)) {
			const gallery = bar.createEl("button", { cls: "hearth-tool-btn" });
			setIcon(gallery.createSpan("hearth-tool-icon"), "layout-template");
			gallery.createSpan({
				cls: "hearth-tool-label",
				text: t().gallery.browse.openLabel,
			});
			gallery.setAttribute("aria-label", t().gallery.browse.openAria);
			gallery.addEventListener("click", () => openGallery(view.plugin));
		}

		// Same editor the dashboard switcher's right-click menu opens, surfaced
		// here so arrange mode is a self-contained way to configure the board.
		const dashSettings = bar.createEl("button", { cls: "hearth-tool-btn" });
		setIcon(dashSettings.createSpan("hearth-tool-icon"), "settings-2");
		dashSettings.createSpan({
			cls: "hearth-tool-label",
			text: t().dashboard.dashboardSettings,
		});
		dashSettings.setAttribute("aria-label", t().dashboard.dashboardSettingsAria);
		dashSettings.addEventListener("click", () => {
			openDashboardSettings(view, activeDashboard(view.plugin.settings));
		});

		// Toggle the per-card headers (title input + actions) off so each
		// card's full body is visible while arranging. Only available while
		// arranging; the headers come back automatically when arranging ends.
		const hideHdr = bar.createEl("button", { cls: "hearth-tool-btn" });
		hideHdr.toggleClass("is-active", view.hideHeaderInArrange);
		setIcon(
			hideHdr.createSpan("hearth-tool-icon"),
			view.hideHeaderInArrange ? "eye-off" : "eye",
		);
		hideHdr.createSpan({
			cls: "hearth-tool-label",
			text: view.hideHeaderInArrange
				? t().dashboard.showTitles
				: t().dashboard.hideTitles,
		});
		hideHdr.setAttribute(
			"aria-label",
			view.hideHeaderInArrange
				? t().dashboard.showCardHeaders
				: t().dashboard.hideCardHeaders,
		);
		hideHdr.addEventListener("click", () => {
			view.hideHeaderInArrange = !view.hideHeaderInArrange;
			view.render();
		});

		// Constrain the board to phone width so the narrow layout can be built
		// and checked from the desk it is being built at. Hearth's narrow layout
		// is chosen by measured width rather than by platform precisely so this
		// is possible: the preview is not a simulation of the phone layout, it is
		// the phone layout, at the width that triggers it.
		//
		// Not offered on a board already narrow enough to be stacked, where
		// clamping the width further would preview nothing new.
		if (!view.isNarrow() || view.phonePreview) {
			const phone = bar.createEl("button", { cls: "hearth-tool-btn" });
			phone.toggleClass("is-active", view.phonePreview);
			setIcon(phone.createSpan("hearth-tool-icon"), "smartphone");
			phone.createSpan({
				cls: "hearth-tool-label",
				text: view.phonePreview
					? t().dashboard.phonePreviewOff
					: t().dashboard.phonePreview,
			});
			phone.setAttribute(
				"aria-label",
				view.phonePreview
					? t().dashboard.phonePreviewOff
					: t().dashboard.phonePreview,
			);
			phone.setAttribute("aria-pressed", String(view.phonePreview));
			phone.addEventListener("click", () => {
				view.phonePreview = !view.phonePreview;
				view.render();
			});
		}
	}

	const arrangeZone = bar.createDiv("hearth-arrange-zone");
	arrangeZone.toggleClass(
		"is-auto-hide",
		!view.arrangeMode &&
			effectiveArrangeButtonVisibility(view.plugin.settings) === "hover",
	);
	const arrange = arrangeZone.createEl("button", { cls: "hearth-tool-btn" });
	arrange.toggleClass("is-active", view.arrangeMode);
	// Outside arrange mode keep it as a small, unobtrusive icon button; while
	// arranging, show the labelled "Done arranging" action.
	arrange.toggleClass("is-icon", !view.arrangeMode);
	setIcon(
		arrange.createSpan("hearth-tool-icon"),
		view.arrangeMode ? "check" : "move",
	);
	if (view.arrangeMode) {
		arrange.createSpan({
			cls: "hearth-tool-label",
			text: t().dashboard.doneArranging,
		});
	}
	arrange.setAttribute(
		"aria-label",
		view.arrangeMode ? t().dashboard.finishArranging : t().dashboard.moveResize,
	);
	arrange.addEventListener("click", () => {
		view.arrangeMode = !view.arrangeMode;
		// The phone preview is a way of looking at a board while building it, and
		// its only control lives in this toolbar. Leaving arrange mode with it
		// still on would strand the board at phone width with nothing on screen
		// to turn it off, so finishing puts the board back to its real width.
		if (!view.arrangeMode) view.phonePreview = false;
		view.render();
	});
}
