import { type Component, Setting, TFile } from "obsidian";
import type { CardHost } from "../cardhost";
import { setIcon } from "../glyphs";
import { emptyState } from "../cardbodies";
import { addResetButton } from "../editors";
import { FILE_TYPE_GROUPS, fileTypeLabel, FOLDERS_GROUP_ID, groupForFile } from "../filetypes";
import { t } from "../i18n";
import {
	clampRecentCount,
	RECENT_COUNT_DEFAULT,
	RECENT_COUNT_MIN,
	RECENT_HISTORY_MAX,
	recentFilePaths,
} from "../recentfiles";
import { byModifiedDesc } from "../recentmodified";
import { type DashboardCard } from "../types";
import { type CardDefinition, type CardEditorContext } from "./definition";
import { displayTitleSetting, fitItemsToBody, fileViewSetting, renderFileItems } from "./fileview";

/**
 * The two file-history cards share one shape — a capped list of the vault's
 * files, newest first, with the same editor — and differ only in where the
 * list comes from:
 *
 * - {@link renderRecent} reads Hearth's own open history ({@link recentFilePaths}):
 *   what the user opened, whether or not they changed anything.
 * - {@link renderRecentlyModified} reads `vault.getFiles()` sorted by
 *   `stat.mtime`: what actually changed, newest first — opening a note to read
 *   it does not move it (#531).
 *
 * Both are the same kind of card so the editor, the type filter and the
 * count/fit-to-height settings exist exactly once (`recentEditorFor`); the
 * modified card adds no settings of its own beyond its own strings.
 */

/** The editor strings both cards share, plus how the count describes its ceiling. */
interface RecentEditorStrings {
	display: string;
	displayDesc: string;
	displayList: string;
	displayTiles: string;
	titleAdvanced: string;
	titleAdvancedDesc: string;
	titleProperty: string;
	titlePropertyDesc: string;
	titlePropertyPlaceholder: string;
	fit: string;
	fitDesc: string;
	count: string;
	countDesc: string;
	types: string;
	typesDesc: string;
}

/** Apply the shared file-type filter and count cap to an ordered file list. */
function recentFiles(
	files: TFile[],
	card: DashboardCard,
	count: number,
): TFile[] {
	const types = card.recentTypes && card.recentTypes.length > 0 ? new Set(card.recentTypes) : null;
	return files
		.filter((f) => {
			if (!types) return true;
			const group = groupForFile(f);
			return group != null && types.has(group.id);
		})
		.slice(0, count);
}

function renderFileHistory(
	view: CardHost,
	card: DashboardCard,
	body: HTMLElement,
	component: Component | undefined,
	files: TFile[],
	emptyText: string,
): void {
	// "Fit to card height" asks for everything the source can give and then
	// hides whatever doesn't fit, so the row count follows the card's size. A
	// fixed count is clamped to what the card can honour, so the card shows
	// the number the editor accepted (#228).
	const auto = card.recentAuto === true;
	const count = auto ? RECENT_HISTORY_MAX : clampRecentCount(card.count);
	// The filter is applied before the count is capped, so the card shows the N
	// most relevant files of the chosen types rather than the N most recent
	// overall.
	const shown = recentFiles(files, card, count);

	if (shown.length === 0) {
		emptyState(body, "history", emptyText);
		return;
	}

	const container = renderFileItems(view, card, body, shown.map((file) => ({ file })));
	if (auto) fitItemsToBody(body, container, component);
}

// ---- Recent files -------------------------------------------------------

export function renderRecent(
	view: CardHost,
	card: DashboardCard,
	body: HTMLElement,
	component?: Component,
): void {
	const files = recentFilePaths(view.app)
		.map((p) => view.app.vault.getAbstractFileByPath(p))
		.filter((f): f is TFile => f instanceof TFile);
	renderFileHistory(view, card, body, component, files, t().cards.empty.recentEmpty);
}

// ---- Recently modified ----------------------------------------------------

/**
 * Files whose content changed most recently, vault-wide (#531). `stat.mtime`
 * is Obsidian's content-modification timestamp: opening a note to read it does
 * not touch it, so — unlike the open history — this list reflects work
 * actually done, and picking up where you left off means starting at the top.
 */
export function renderRecentlyModified(
	view: CardHost,
	card: DashboardCard,
	body: HTMLElement,
	component?: Component,
): void {
	// `byModifiedDesc` reads a flat `{name, mtime}` — map the vault's nested
	// `stat` onto it here, where the Obsidian types live, rather than widening
	// the pure helper.
	const files = byModifiedDesc(
		view.app.vault.getFiles().map((file) => ({ file, name: file.path, mtime: file.stat.mtime })),
	).map((e) => e.file);
	renderFileHistory(view, card, body, component, files, t().cards.empty.recentModifiedEmpty);
}

// ---- Editors ---------------------------------------------------------------

function recentEditorFor(
	ctx: CardEditorContext,
	containerEl: HTMLElement,
	strings: RecentEditorStrings,
): void {
	const card = ctx.card;

	fileViewSetting(ctx, containerEl, strings);

	// Fit-to-height and a fixed count are the same decision, so only one of them
	// is on screen at a time.
	const fit = new Setting(containerEl)
		.setName(strings.fit)
		.setDesc(strings.fitDesc);
	fit.addToggle((tg) => {
		tg.setValue(card.recentAuto === true).onChange((v) => {
			card.recentAuto = v ? true : undefined;
			ctx.opts.save();
			ctx.requestRender();
		});
	});

	if (card.recentAuto !== true) {
		const recent = new Setting(containerEl)
			.setName(strings.count)
			.setDesc(strings.countDesc);
		recent.addText((txt) => {
			txt.setValue(String(card.count ?? RECENT_COUNT_DEFAULT)).onChange((v) => {
				const n = parseInt(v, 10);
				// Clamped on the way in, not on the way out: a card must never store
				// a number it cannot honour, or the setting silently means something
				// other than what it says (#228).
				card.count = Number.isNaN(n) ? undefined : clampRecentCount(n);
				ctx.opts.save();
			});
			txt.inputEl.type = "number";
			txt.inputEl.min = String(RECENT_COUNT_MIN);
			txt.inputEl.max = String(RECENT_HISTORY_MAX);
			txt.inputEl.addClass("hearth-count-input");
		});
		addResetButton(ctx, recent, t().settings.resetField, () => {
			card.count = undefined;
		});
	}

	recentTypesEditor(ctx, containerEl, card, strings);

	// Last, because it is the one setting most vaults never open (#399).
	displayTitleSetting(ctx, containerEl, strings);
}

export function recentEditor(ctx: CardEditorContext, containerEl: HTMLElement): void {
	const s = t().editors.recent;
	recentEditorFor(ctx, containerEl, {
		display: s.display,
		displayDesc: s.displayDesc,
		displayList: s.displayList,
		displayTiles: s.displayTiles,
		titleAdvanced: s.titleAdvanced,
		titleAdvancedDesc: s.titleAdvancedDesc,
		titleProperty: s.titleProperty,
		titlePropertyDesc: s.titlePropertyDesc,
		titlePropertyPlaceholder: s.titlePropertyPlaceholder,
		fit: s.fit,
		fitDesc: s.fitDesc,
		count: s.count,
		countDesc: s.countDesc(RECENT_HISTORY_MAX),
		types: s.types,
		typesDesc: s.typesDesc,
	});
}

export function recentModifiedEditor(ctx: CardEditorContext, containerEl: HTMLElement): void {
	const s = t().editors.recentModified;
	recentEditorFor(ctx, containerEl, {
		display: s.display,
		displayDesc: s.displayDesc,
		displayList: s.displayList,
		displayTiles: s.displayTiles,
		titleAdvanced: s.titleAdvanced,
		titleAdvancedDesc: s.titleAdvancedDesc,
		titleProperty: s.titleProperty,
		titlePropertyDesc: s.titlePropertyDesc,
		titlePropertyPlaceholder: s.titlePropertyPlaceholder,
		fit: s.fit,
		fitDesc: s.fitDesc,
		count: s.count,
		countDesc: s.countDesc(RECENT_HISTORY_MAX),
		types: s.types,
		typesDesc: s.typesDesc,
	});
}

/** File-type filter for the file-history cards: a row of toggleable chips
 * mirroring the search filter's types. Any combination may be selected; an
 * empty selection means every type is shown. */
export function recentTypesEditor(
	ctx: CardEditorContext,
	containerEl: HTMLElement,
	card: DashboardCard,
	strings: Pick<RecentEditorStrings, "types" | "typesDesc"> = t().editors.recent,
): void {
	const setting = new Setting(containerEl)
		.setName(strings.types)
		.setDesc(strings.typesDesc);
	addResetButton(ctx, setting, t().settings.resetField, () => {
		card.recentTypes = undefined;
	});

	const selected = new Set(card.recentTypes ?? []);
	const row = containerEl.createDiv("hearth-type-filter");
	// Folders can never appear in either history, so offer every
	// search-filter type except that one.
	const groups = FILE_TYPE_GROUPS.filter((g) => g.id !== FOLDERS_GROUP_ID);
	for (const group of groups) {
		const chip = row.createDiv("hearth-type-filter-chip");
		chip.toggleClass("is-active", selected.has(group.id));
		setIcon(chip.createDiv("hearth-type-filter-icon"), group.icon);
		chip.createDiv({ cls: "hearth-type-filter-label", text: fileTypeLabel(group) });
		chip.setAttribute("role", "button");
		chip.setAttribute("tabindex", "0");
		chip.setAttribute("aria-pressed", String(selected.has(group.id)));
		const toggle = () => {
			if (selected.has(group.id)) selected.delete(group.id);
			else selected.add(group.id);
			const on = selected.has(group.id);
			chip.toggleClass("is-active", on);
			chip.setAttribute("aria-pressed", String(on));
			card.recentTypes = selected.size > 0 ? Array.from(selected) : undefined;
			ctx.opts.save();
			ctx.opts.rerender();
		};
		chip.addEventListener("click", toggle);
		chip.addEventListener("keydown", (e) => {
			if (e.key === "Enter" || e.key === " ") {
				e.preventDefault();
				toggle();
			}
		});
	}
}

/** Recently opened files, filtered by type. */
export const recentCard: CardDefinition<"recent"> = {
	kind: "recent",
	templates: [
		{ id: "recent", name: "Recent files", icon: "history", build: () => ({ kind: "recent", title: "Recent", count: 8, w: 4, h: 3 }) },
	],
	render: (view, card, body, component) => renderRecent(view, card, body, component),
	renderEditor: (container, ctx) => recentEditor(ctx, container),
	expressive: true,
	liveness: { mode: "static" },
};

/**
 * Recently modified files, vault-wide (#531): the same card as Recent files
 * with the source swapped — `stat.mtime` order instead of open history.
 * Liveness is `vault` where Recent files is `static`: a save or a new note is
 * exactly the event this card exists to show (a rename doesn't change any
 * mtime, but the row's name has to follow it), and the hub debounces the
 * redraw, so editing a note re-sorts the list under you. ("meta" events —
 * frontmatter reparses — don't change mtimes, so they skip the redraw.)
 */
export const recentModifiedCard: CardDefinition<"recent-modified"> = {
	kind: "recent-modified",
	templates: [
		{
			id: "recent-modified",
			name: "Recently modified",
			icon: "file-clock",
			build: () => ({ kind: "recent-modified", title: "Recently modified", count: 8, w: 4, h: 3 }),
		},
	],
	render: (view, card, body, component) => renderRecentlyModified(view, card, body, component),
	renderEditor: (container, ctx) => recentModifiedEditor(ctx, container),
	expressive: true,
	liveness: {
		mode: "vault",
		shouldRedraw: (_card, ev) => ev.kind !== "meta",
	},
};
