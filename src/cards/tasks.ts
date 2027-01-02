import {
	ButtonComponent,
	Component,
	ExtraButtonComponent,
	MarkdownView,
	Notice,
	Setting,
	TextComponent,
	TFile,
	type App,
	type Menu,
} from "obsidian";
import { glyphModeActive, setIcon } from "../glyphs";
import type { CardHost } from "../cardhost";
import { hearthMenu, HearthModal } from "../uidesign";
import { emptyState, moment } from "../cardbodies";
import { formatRelativeDate, parseNaturalDate } from "../dates";
import { addResetButton } from "../editors";
import { detectLanguage, isCjkLanguage, t } from "../i18n";
import {
	insertCardBlock,
	KANBAN_CARD_RE,
	type KanbanColumn,
	parseKanbanColumns,
} from "../kanbanboard";
import { openFile, openLink, targetLeaf } from "../opener";
import { FilePickerModal, FolderPickerModal } from "../pickers";
import {
	PRIORITY_EMOJI,
	priorityClass,
	priorityDisplayLabel,
	priorityKey,
	priorityRank,
	readPriorityEmoji,
} from "../priority";
import {
	activeTaskFields,
	allowsPriorityStyle,
	ambientOwner,
	builtinSource,
	builtinSourcesFor,
	defaultTaskFields,
	isPriorityStyle,
	DATE_RELATIONS,
	dateDisplay,
	dateRelation,
	displayValue,
	emptyFallbackKey,
	keyIsDate,
	keyStyle,
	fieldOpacity,
	fieldStyle,
	fileCacheTagValues,
	frontmatterSource,
	isAmbientStyle,
	isDateSource,
	isDescriptionSource,
	isKnownSource,
	newTaskField,
	presetColor,
	resolveTaskFields,
	sanitizeTaskFields,
	sourceBuiltin,
	sourceProperty,
	type TaskValueDisplay,
	TASK_COLOR_PRESETS,
	type TaskBuiltinSource,
	type TaskFieldSource,
	taskFieldValues,
} from "../taskfields";
import { inTaskScope, tasksEventRelevant } from "../taskscope";
import {
	cloneTaskMatrix,
	cssColorToHex,
	probeColorToHex,
	defaultTaskMatrix,
	groupByDeadlineQuadrant,
	groupByQuadrant,
	linePriorityValues,
	MATRIX_AXIS_LABELS,
	MATRIX_IMPORTANCE_GROUPS,
	matrixArrangement,
	matrixAxisLabels,
	MATRIX_NO_PRIORITY,
	MATRIX_QUADRANT_FALLBACK_COLORS,
	MATRIX_QUADRANT_THEME_VARS,
	type MatrixImportanceGroup,
	type MatrixPriorityOption,
	type MatrixSource,
	matrixMoveNeeded,
	matrixUrgentDays,
	matrixWriteValue,
	type ResolvedTaskMatrix,
	resolveMatrixImportance,
	resolveTaskMatrix,
	TASK_MATRIX_QUADRANTS,
	toggleMatrixImportance,
	toggleMatrixPriority,
	withQuadrantColor,
	withQuadrantLabel,
} from "../taskmatrix";
import { renderTaskMatrixFrame, type TaskMatrixFrame } from "../taskmatrixview";
import { hiddenTabs } from "../tabstrip";
import {
	clearTaskTabChoice,
	resolveTaskTabRows,
	setTaskTabChoice,
	taskTabRevealsDone,
	taskTabFacets,
	taskTabMask,
	TASK_TAB_ALL,
	TASK_TAB_MAX_ROWS,
	type ResolvedTaskTabRow,
	type TaskTabFacts,
} from "../tasktabs";
import { descriptionEditor, renderDescriptionLines } from "../taskdescriptionview";
import { createDestinationFolder } from "../newnote";
import { createNoteFromTemplate, isTemplaterAvailable, normalizeFolderPath, resolveTemplateFile } from "../templater";
import {
	CHECKBOX_MARKER,
	fencedLineMask,
	readEmojiField,
	readMetadataField,
	setCheckboxLineSymbol,
	splitTaskIds,
	stripTaskMetadata,
	TASK_EMOJI_CLASS,
	withDoneDate,
} from "../checkboxtasks";
import {
	applyInlineTags,
	filterHashtagLabel,
	filterTagLabel,
	formatTagInput,
	hitPriorityLevel,
	hitStatusValue,
	inlineTags,
	parseTagInput,
	stripInlineTags,
	withTypedTags,
	isTaskFilterActive,
	normalizeFilterTag,
	taskMatchesFilter,
	type TaskFilterHit,
} from "../taskfilter";
import {
	type DashboardCard,
	effectiveCardDesign,
	type HomeSettings,
	type TaskDueFilter,
	type TaskDateSortField,
	type TaskFieldDef,
	type TaskFieldKey,
	type TaskValueMap,
	type TaskFieldStyle,
	type TaskFilterConfig,
	type TaskMatrixAxisLabel,
	type TaskMatrixConfig,
	type TaskMatrixQuadrant,
	type TaskMeta,
	type TaskPriorityLevel,
	type TasksConfig,
	type TaskSortField,
	type TaskSortRule,
	type TaskTabFacet,
	type TaskTabRow,
} from "../types";
import { openInTaskNotes, readTaskNotesSetup, TASKNOTES_PLUGIN_ID } from "../tasknotes";
import {
	createTasksPluginTask,
	deleteTasksPluginTask,
	editTasksPluginTask,
	parseTasksPluginLine,
	tasksPluginEnabled,
	tasksPluginStatuses,
	tasksPluginTaskIndex,
	toggleTasksPluginTask,
} from "../tasksplugin";
import { confirmAction, dressModal, makeClickable } from "../ui";
import { type CardDefinition, type CardEditorContext } from "./definition";

/** Frontmatter key the Kanban plugin writes on every board note. Used both to
 * auto-detect a board when none is configured and to confirm a chosen file is
 * actually a Kanban board. */
const KANBAN_FRONTMATTER_KEY = "kanban-plugin";

// ---- Tasks ---------------------------------------------------------------

export interface TaskHit {
	file: TFile;
	/** Line index for checkbox tasks; -1 for TaskNotes tasks (whole-file, no
	 * single line to jump to or toggle in place). */
	line: number;
	text: string;
	done: boolean;
	due: string | null;
	/** The original due text as written (e.g. "tomorrow"), kept so the display
	 * can show the user's natural-language wording next to the parsed date. */
	dueRaw: string | null;
	/** TaskNotes "scheduled" date (frontmatter), used as a fallback for sorting
	 * when no due date is set. */
	scheduled: string | null;
	/** File creation time (epoch ms), the final sort tiebreaker. */
	created: number;
	/** TaskNotes recurrence rule (e.g. "FREQ=WEEKLY;INTERVAL=1" or an RRULE).
	 * When present the task is recurring; shown as a ↻ badge next to the due
	 * date so the date isn't mistaken for a one-off. */
	recurrence?: string;
	/** TaskNotes complete_instances: the YYYY-MM-DD dates already completed for
	 * a recurring task. Used to mark today's instance done and to reflect an
	 * already-checked checkbox without re-completing. */
	completeInstances?: string[];
	/** Raw TaskNotes status value, shown as a badge instead of a checkbox
	 * since it may not be a simple open/done binary. */
	status?: string;
	/** Raw TaskNotes priority value (e.g. high/normal/low), shown as an
	 * indicator dot + label. */
	priority?: string;
	/** Kanban source: the board column (heading) this card currently lives
	 * under. Used to group cards in the Kanban layout and as the status badge
	 * in the list layout. */
	boardColumn?: string;
	/** Tasks-plugin "start" date (🛫), a card can't be started before it. */
	start?: string | null;
	/** Tasks-plugin "done" date (✅), set when the card was completed. */
	doneDate?: string | null;
	/** Task description: the plain-text lines nested under the card or checkbox
	 * line, shown as sub-bullets. Joined with "\n"; empty when there are none.
	 * A Kanban card takes every nested line; a checkbox task stops at the first
	 * nested checkbox, which is a task of its own. */
	description?: string;
	/** Kanban card that is essentially a single link to a note (as produced by
	 * "Convert to note"): the linked note. When set, the card's metadata is read
	 * from that note's frontmatter and its description from the note body, and
	 * "open note" opens it. */
	linkedFile?: TFile | null;
	/** Checkbox source: the raw checkbox status symbol (the char inside `- [ ]`),
	 * used to group the task into its status column on the Kanban board. */
	checkboxStatus?: string;
	/** Checkbox source: the label of {@link checkboxStatus} (To do, In progress,
	 * …), the value the status filter and status sort compare. */
	checkboxLabel?: string;
	/** TaskNotes source: context tags from frontmatter (e.g. home, errands). */
	contexts?: string[];
	/** TaskNotes source: linked project names from frontmatter. */
	projects?: string[];
	/** Tags carried by the task, without their leading "#". TaskNotes reads the
	 * task note's own tags (frontmatter and inline); checkbox and Kanban tasks
	 * read the hashtags written in the task line itself. */
	tags?: string[];
	/** Tasks-plugin task id (🆔), when the line names one. */
	taskId?: string;
	/** Tasks-plugin task ids this one depends on (⛔), one entry per id. */
	dependsOn?: string[];
	/** Tasks-plugin on-completion behaviour (🏁 keep/delete), when the line names one. */
	onCompletion?: string;
	/** Tasks-plugin created date (➕), or null when absent/unparseable. */
	createdDate?: string | null;
	/** Tasks-plugin cancelled date (❌), or null when absent/unparseable. */
	cancelledDate?: string | null;
}

/** The default checkbox task states shown as Kanban columns when the card has
 * no custom set: To do ` `, In progress `/`, Done `x` (done). */
function defaultCheckboxStatuses(): { symbol: string; label: string; done?: boolean }[] {
	return [
		{ symbol: " ", label: t().cards.tasks.toDo },
		{ symbol: "/", label: t().cards.tasks.statusInProgress },
		{ symbol: "x", label: t().cards.tasks.done, done: true },
	];
}

/** The card's configured checkbox statuses, or the default set. Blank/malformed
 * entries are dropped; a status without a label falls back to its symbol. */
export function checkboxStatuses(cfg: TasksConfig): { symbol: string; label: string; done?: boolean }[] {
	const custom = (cfg.checkboxStatuses ?? [])
		.filter((s) => s && typeof s.symbol === "string" && s.symbol.length === 1)
		.map((s) => ({ symbol: s.symbol, label: (s.label || "").trim() || s.symbol, done: !!s.done }));
	return custom.length ? custom : defaultCheckboxStatuses();
}

/**
 * Which task cards are drawn in the Expressive design, keyed by the config the
 * card renders from — the one thing every dialog opener in this file already
 * holds — so a task, the filter or the sort opens looking like its card
 * without threading the card through every helper on the way.
 */
const expressiveConfigs = new WeakMap<TasksConfig, boolean>();

/** Whether dialogs opened for this config should wear the Expressive design. */
export function tasksExpressive(cfg: TasksConfig): boolean {
	return expressiveConfigs.get(cfg) === true;
}

export function renderTasks(
	view: CardHost,
	card: DashboardCard,
	body: HTMLElement,
	component?: Component,
): void {
	const cfg = card.tasks ?? {};
	expressiveConfigs.set(cfg, effectiveCardDesign(view.plugin.settings, card.design) === "expressive");
	const container = body.createDiv("hearth-tasks-wrap");
	// The strip owns a ResizeObserver and a pending frame; a card thrown away
	// without a redraw has to let them go.
	component?.register(() => disposeTaskTabStrip(container));
	const refresh = () => void loadAndRenderTasks(view, cfg, container, refresh);
	refresh();
}

/**
 * The missing-plugin empty state for a card reading from obsidian-tasks: what
 * is wrong and the way back to Markdown checkboxes.
 */
function renderTasksPluginMissing(
	view: CardHost,
	cfg: TasksConfig,
	container: HTMLElement,
	refresh: () => void,
): void {
	emptyState(container, "list-todo", t().cards.empty.tasksPluginEnable);
	const switcher = container.createDiv("hearth-tasks-plugin-missing-actions");
	const btn = switcher.createEl("button", {
		cls: "hearth-tasks-plugin-missing-switch",
		text: t().cards.empty.tasksPluginSwitch,
	});
	btn.addEventListener("click", () => {
		cfg.source = "checkbox";
		void view.plugin.saveData(view.plugin.settings);
		refresh();
	});
}

/** Resolve TaskNotes' "create new task" command id. Prefer a live lookup (the
 * plugin's command ids have shifted between versions) and fall back to the
 * conventional id. */
export function taskNotesCreateCommandId(view: CardHost): string {
	const commands = view.app.commands.listCommands();
	const match =
		commands.find((c) => /^tasknotes[:.]/i.test(c.id) && /create.*task/i.test(c.name)) ??
		commands.find((c) => /tasknotes/i.test(c.id) && /create.*task/i.test(c.name));
	return match?.id ?? "tasknotes:create-new-task";
}

/** The tab-row model's view of one task (#481): the values a row of tabs can
 * read off it, whatever source it came from. */
export function taskTabFacts(hit: TaskHit): TaskTabFacts {
	return {
		tags: hit.tags ?? [],
		projects: hit.projects ?? [],
		contexts: hit.contexts ?? [],
		priority: hit.priority,
		status: hitStatusValue(hit),
		done: hit.done,
	};
}

// ---- Rows of tabs above the list and the board (#481) ----------------------

/** The Lucide icon drawn in a row's caption, per facet. */
const TASK_TAB_FACET_ICONS: Record<TaskTabFacet, string> = {
	tag: "tag",
	project: "folder",
	context: "at-sign",
	priority: "flag",
	status: "circle-dot",
};

/** What a tab reads: the translated sentinels for "all"/"other"/a valueless
 * task, the value itself otherwise. */
function taskTabLabel(tab: ResolvedTaskTabRow["values"][number]): string {
	const strings = t().cards.tasks.tabs;
	if (tab.kind === "all") return strings.all;
	if (tab.kind === "other") return strings.other;
	if (tab.kind === "none") return strings.none;
	return tab.label;
}

/** A count as a tab shows it. */
function taskTabCountText(n: number): string {
	return n > 99 ? "99+" : String(n);
}

/**
 * The tasks the card's own Filter button keeps, as a mask parallel to `hits`.
 * Tab counts are computed against this; whether completed tasks count is the
 * rows' business — a done status tab reaches them, every other tab follows
 * the card's Show completed setting.
 */
export function taskTabBaseMask(hits: TaskHit[], cfg: TasksConfig, today: string): boolean[] {
	const filter = isTaskFilterActive(cfg.taskFilter) ? (cfg.taskFilter as TaskFilterConfig) : null;
	return hits.map((hit) => !filter || taskMatchesFilter(asTaskFilterHit(hit), filter, today));
}

/** The status order a row of status tabs follows: whatever orders the card's
 * own statuses — checkbox states, the Tasks plugin's registry, the board's
 * columns — in that source's display order. */
export function taskTabStatusOrder(view: CardHost, cfg: TasksConfig, boardColumns?: string[]): string[] {
	const source = cfg.source ?? "checkbox";
	if (source === "checkbox") return checkboxStatuses(cfg).map((s) => s.label);
	if (source === "obsidian-tasks") return tasksPluginStatuses(view.app).map((s) => s.label);
	if (source === "kanban") return [...(boardColumns ?? [])];
	return [];
}

/** Per-draw teardown for the tab strip (ResizeObservers, animation frames),
 * keyed by the card body it was drawn into. A redraw disconnects the old
 * strip's watchers before emptying its nodes. */
const taskTabStripDisposers = new WeakMap<HTMLElement, Array<() => void>>();

/** Which load a card body is waiting for. A slow load that lands after a newer
 * one has to leave the newer render alone. */
const taskRenderSeq = new WeakMap<HTMLElement, number>();

function disposeTaskTabStrip(container: HTMLElement): void {
	const pending = taskTabStripDisposers.get(container);
	if (!pending) return;
	taskTabStripDisposers.delete(container);
	for (const dispose of pending) {
		try {
			dispose();
		} catch {
			// Already torn down with its nodes; nothing to do.
		}
	}
}

/** Scroll positions a tab redraw preserves, so picking a tab doesn't lose the
 * list's (or the board's) place. */
interface TasksScroll {
	listTop: number;
	boardLeft: number;
	boardTop: number;
	columns: number[];
}

function captureTasksScroll(container: HTMLElement): TasksScroll {
	return {
		listTop: container.querySelector(".hearth-list")?.scrollTop ?? 0,
		boardLeft: container.querySelector(".hearth-kanban")?.scrollLeft ?? 0,
		boardTop: container.querySelector(".hearth-kanban")?.scrollTop ?? 0,
		columns: Array.from(container.querySelectorAll(".hearth-kanban-col-body"), (el) => el.scrollTop),
	};
}

function restoreTasksScroll(container: HTMLElement, scroll: TasksScroll): void {
	const list = container.querySelector(".hearth-list");
	if (list) list.scrollTop = scroll.listTop;
	const board = container.querySelector(".hearth-kanban");
	if (board) {
		board.scrollLeft = scroll.boardLeft;
		board.scrollTop = scroll.boardTop;
	}
	Array.from(container.querySelectorAll(".hearth-kanban-col-body")).forEach((el, i) => {
		if (i < scroll.columns.length) el.scrollTop = scroll.columns[i] ?? 0;
	});
}

/** Which of a row's tabs lie outside its visible window — the "+N" overflow —
 * from the same pure helper the RSS strip counts its hidden feeds with. */
function hiddenTaskTabs(list: HTMLElement, buttons: readonly HTMLElement[]): number[] {
	const box = list.getBoundingClientRect();
	return hiddenTabs(
		{ start: box.left, end: box.right },
		buttons.map((b) => {
			const r = b.getBoundingClientRect();
			return { start: r.left, end: r.right };
		}),
	);
}

/**
 * Draw the rows of tabs above a Tasks card's list or board (#481): one folder
 * tab per value, counts included, the active tab merged into the surface below
 * by the stylesheet. Pure DOM over already-resolved rows — picking a tab
 * reports back through `onPick` and never touches the vault itself.
 *
 * Returns a disposer for the strip's ResizeObservers and animation frames;
 * call it before the strip is redrawn or thrown away.
 */
export function renderTaskTabStrip(
	parent: HTMLElement,
	resolved: ResolvedTaskTabRow[],
	onPick: (row: TaskTabRow, id: string, refocusRow: number | null) => void,
): () => void {
	const disposers: Array<() => void> = [];
	const strings = t().cards.tasks.tabs;
	const host = parent.createDiv("hearth-tasktabs");
	host.setAttribute("role", "group");
	host.setAttribute("aria-label", strings.title);
	for (const entry of resolved) {
		const facetName = strings.facets[entry.row.facet] ?? entry.row.facet;
		const captionText = entry.row.label?.trim() || "";
		const rowEl = host.createDiv("hearth-tasktab-row");
		// The caption never scrolls with the tabs: icon always, label until
		// the card gets narrow (then the stylesheet keeps just the icon).
		const caption = rowEl.createDiv("hearth-tasktab-caption");
		setIcon(caption.createSpan("hearth-tasktab-caption-icon"), TASK_TAB_FACET_ICONS[entry.row.facet] ?? "tag");
		if (captionText) caption.createSpan({ cls: "hearth-tasktab-caption-label", text: captionText });
		caption.setAttribute("title", captionText ? `${captionText} · ${facetName}` : facetName);
		caption.setAttribute("aria-hidden", "true");

		// A group of toggle buttons, not a tablist: these filter one list that
		// carries no panel role, and "tab" without a tabpanel is a promise the
		// card cannot keep (APG). aria-pressed carries the state instead.
		const list = rowEl.createDiv("hearth-tasktab-list");
		list.setAttribute("role", "group");
		list.setAttribute("aria-label", captionText || facetName);
		const buttons: HTMLButtonElement[] = [];
		for (const tab of entry.values) {
			const label = taskTabLabel(tab);
			const active = tab.id === entry.active;
			const btn = list.createEl("button", {
				cls: `hearth-tasktab${active ? " is-active" : ""}`,
				attr: {
					type: "button",
					"aria-pressed": active ? "true" : "false",
					title: label,
				},
			});
			btn.createSpan({ cls: "hearth-tasktab-label", text: label });
			const count = btn.createSpan({ cls: "hearth-tasktab-count", text: taskTabCountText(tab.count) });
			// A zero count stays on the tab, dimmed — it says the tab would
			// show nothing, which is itself worth knowing.
			count.toggleClass("is-zero", tab.count === 0);
			btn.addEventListener("click", () => onPick(entry.row, tab.id, entry.index));
			buttons.push(btn);
		}

		// "+N": the tabs not fully in view, with a menu listing them, so one
		// is never more than two clicks away however narrow the card.
		const more = rowEl.createEl("button", {
			cls: "hearth-tasktab-more",
			attr: {
				type: "button",
				"aria-label": strings.more,
				"aria-haspopup": "menu",
				title: strings.more,
			},
		});
		setIcon(more.createSpan("hearth-tasktab-more-icon"), "chevron-down");
		const moreCount = more.createSpan("hearth-tasktab-more-count");
		more.addEventListener("click", (evt) => {
			const hidden = hiddenTaskTabs(list, buttons).map((i) => entry.values[i]);
			if (!hidden.length) return;
			const menu = hearthMenu();
			for (const tab of hidden) {
				const label = taskTabLabel(tab);
				menu.addItem((item) =>
					item
						.setTitle(tab.count > 0 ? `${label} (${taskTabCountText(tab.count)})` : label)
						.setChecked(tab.id === entry.active)
						.onClick(() => onPick(entry.row, tab.id, entry.index)),
				);
			}
			menu.showAtMouseEvent(evt);
		});

		// Arrow keys move selection inside the row (picking as they go, the
		// way tabs do); Home/End jump to the ends.
		list.addEventListener("keydown", (evt) => {
			if (
				evt.key !== "ArrowRight" &&
				evt.key !== "ArrowLeft" &&
				evt.key !== "ArrowDown" &&
				evt.key !== "ArrowUp" &&
				evt.key !== "Home" &&
				evt.key !== "End"
			) {
				return;
			}
			const at = buttons.indexOf(evt.target as HTMLButtonElement);
			const from = at >= 0 ? at : Math.max(0, buttons.findIndex((b) => b.hasClass("is-active")));
			let next = from;
			if (evt.key === "ArrowRight" || evt.key === "ArrowDown") next = Math.min(buttons.length - 1, from + 1);
			else if (evt.key === "ArrowLeft" || evt.key === "ArrowUp") next = Math.max(0, from - 1);
			else if (evt.key === "Home") next = 0;
			else next = buttons.length - 1;
			evt.preventDefault();
			const tab = entry.values[next];
			if (!tab) return;
			if (tab.id !== entry.active) onPick(entry.row, tab.id, entry.index);
			else buttons[next]?.focus();
		});

		// A vertical wheel scrolls the row sideways — but only while there is
		// somewhere to go, so the card's own list still scrolls past it.
		list.addEventListener(
			"wheel",
			(evt) => {
				if (Math.abs(evt.deltaY) <= Math.abs(evt.deltaX)) return;
				const max = list.scrollWidth - list.clientWidth;
				if (max <= 0) return;
				const next = Math.max(0, Math.min(max, list.scrollLeft + evt.deltaY));
				if (next === list.scrollLeft) return;
				list.scrollLeft = next;
				evt.preventDefault();
			},
			{ passive: false },
		);

		/** Show the button, its count and the edge fades for what is out of view. */
		const update = (): void => {
			if (!list.isConnected) return;
			const hidden = hiddenTaskTabs(list, buttons);
			more.toggleClass("is-shown", hidden.length > 0);
			moreCount.setText(hidden.length > 0 ? `+${hidden.length}` : "");
			list.toggleClass("is-fade-start", list.scrollLeft > 1);
			list.toggleClass("is-fade-end", list.scrollLeft + list.clientWidth < list.scrollWidth - 1);
		};
		list.addEventListener("scroll", update, { passive: true });

		// Once laid out: bring the active tab into view, then take stock.
		const reveal = (): void => {
			const active = buttons.find((b) => b.hasClass("is-active"));
			if (active) {
				// The list is the tabs' offset parent (it is positioned).
				const left = active.offsetLeft;
				const right = left + active.offsetWidth;
				if (left < list.scrollLeft) list.scrollLeft = left;
				else if (right > list.scrollLeft + list.clientWidth) list.scrollLeft = right - list.clientWidth;
			}
			update();
		};
		const frame =
			typeof window.requestAnimationFrame === "function" ? window.requestAnimationFrame(reveal) : (reveal(), 0);
		const observer = typeof ResizeObserver === "function" ? new ResizeObserver(update) : null;
		observer?.observe(list);
		disposers.push(() => {
			if (typeof window.cancelAnimationFrame === "function") window.cancelAnimationFrame(frame);
			observer?.disconnect();
		});
	}
	return () => {
		for (const dispose of disposers) dispose();
	};
}

/** A small "+" button that triggers TaskNotes' create-task command, appended to
 * `parent`. */
function taskNotesAddButton(view: CardHost, parent: HTMLElement): void {
	const btn = parent.createEl("button", {
		cls: "hearth-task-add",
		attr: { "aria-label": t().cards.tasks.createNewTask, title: t().cards.tasks.createNewTask },
	});
	setIcon(btn, "plus");
	btn.addEventListener("click", (e) => {
		e.stopPropagation();
		const id = taskNotesCreateCommandId(view);
		if (!view.app.commands.executeCommandById(id)) {
			new Notice(t().notices.taskNotesCreateFailed);
		}
	});
}

/** Places the list layout's controls: the filter/sort controls and a
 * source-appropriate add control (TaskNotes' create command, or a Kanban
 * quick-add into the first column). When the card has a title the controls dock
 * into its title header; otherwise they float over the card's top-right corner. */
/** Distinct filter values gathered from the card's full task set. */
export interface TaskFilterChoices {
	source: string;
	statuses: string[];
	/** Priority levels the card's tasks actually carry, in their own order.
	 * Empty means none was seen, and the editor offers every level. */
	priorities: TaskPriorityLevel[];
	/** Date fields at least one task actually carries, in menu order. Used to
	 * offer only the date sorts that can change the order: a card whose tasks
	 * have no scheduled date does not offer "Scheduled date". */
	dateFields: TaskDateSortField[];
	contexts: string[];
	projects: string[];
	tags: string[];
}

function renderTasksListHeader(
	view: CardHost,
	cfg: TasksConfig,
	filterChoices: TaskFilterChoices,
	boardColumns: string[] | undefined,
	container: HTMLElement,
	refresh: () => void,
): void {
	const actions = resolveTaskActionsHost(view, container);
	// Filter and sort controls for the whole list. Like the add control, they're
	// revealed on card hover (see styles.css) so the header stays uncluttered.
	renderTaskFilterControl(view, actions, cfg, filterChoices, refresh);
	renderTaskListSortControl(view, actions, cfg, filterChoices, refresh);
	if (filterChoices.source === "tasknotes") {
		// TaskNotes add is a single command button, so it sits with the controls.
		taskNotesAddButton(view, actions);
	} else if (filterChoices.source === "obsidian-tasks") {
		// The Tasks plugin's own create dialog, into the card's destination note.
		tasksPluginAddButton(view, cfg, actions);
	} else if (filterChoices.source === "kanban" && boardColumns && boardColumns.length) {
		// Kanban add expands into a form, so give it a full-width row below the
		// header; new cards go into the board's first column.
		const target = boardColumns[0];
		const addHost = container.createDiv("hearth-tasks-listadd");
		renderKanbanAddCard(view, cfg, target, addHost, refresh, {
			extended: cfg.kanbanExtended ?? false,
			markDone: (cfg.kanbanDoneColumns ?? []).includes(target.toLowerCase()),
		});
	}
}

/** Resolve where the list-layout controls (filter/sort/add) should live and
 * return the element to render them into.
 *
 * A titled card docks the controls at the right of its title header, reusing a
 * single host so a task refresh replaces — rather than stacks — them. An
 * untitled card, or any card while arranging (where the header holds the title
 * editor), floats them over the card's top-right corner instead. */
function resolveTaskActionsHost(view: CardHost, container: HTMLElement): HTMLElement {
	const head = view.arrangeMode
		? null
		: container.closest(".hearth-card")?.querySelector<HTMLElement>(".hearth-card-head");
	if (head && !head.classList.contains("is-untitled")) {
		const existing = head.querySelector<HTMLElement>(":scope > .hearth-tasks-headactions");
		if (existing) {
			existing.empty();
			return existing;
		}
		return head.createDiv("hearth-tasks-headactions hearth-tasks-listhead-actions");
	}
	// Untitled (or arranging): float the controls over the card's top-right
	// corner, revealed on hover — matching the add button and embed switcher on
	// headerless cards, and never reserving a row of its own.
	return container.createDiv("hearth-tasks-head hearth-tasks-listhead-actions");
}

/** A short, human-readable label for a recurrence rule (e.g. "FREQ=WEEKLY;
 * INTERVAL=2" → "Repeats weekly"). Returns null if the rule is empty or
 * unparseable. */
export function recurrenceLabel(rule: string | undefined): string | null {
	if (!rule) return null;
	const r = rule.replace(/^RRULE:/i, "");
	const freq = /FREQ=([A-Z]+)/i.exec(r)?.[1]?.toLowerCase();
	if (!freq) return t().recurrence.repeats;
	const interval = parseInt(/INTERVAL=(\d+)/i.exec(r)?.[1] ?? "1", 10);
	const units = t().recurrence.units;
	const unit =
		freq === "daily"
			? units.day
			: freq === "weekly"
				? units.week
				: freq === "monthly"
					? units.month
					: freq === "yearly"
						? units.year
						: freq;
	return interval > 1 ? t().recurrence.everyMany(interval, unit) : t().recurrence.everyOne(unit);
}

/** The date used for display/sorting — `due` wins, but recurring tasks use
 * `scheduled` (the next occurrence) since they have no fixed due date. */
export function effectiveDate(hit: TaskHit): string | null {
	return hit.due ?? hit.scheduled ?? null;
}

/** Format a due/next-occurrence date for display as a short, human-relative
 * label ("Today", "Tomorrow", "Yesterday", "Friday", "Next Friday", "Aug 15",
 * "Jan 5, 2027").
 * Recurring tasks append a ↻ symbol so the date isn't mistaken for a one-off
 * and the user knows it's the next occurrence. */
export function formatDueLabel(hit: TaskHit): string | null {
	const raw = hit.recurrence ? hit.due ?? hit.scheduled : hit.due;
	if (!raw) return hit.recurrence ? "↻" : null;
	const tail = hit.recurrence ? " ↻" : "";
	return `${formatRelativeDate(raw)}${tail}`;
}

/** Put a value's colour on a chip. It rides on a custom property rather than a
 * style attribute so the stylesheet decides what it tints — background, border
 * or dot — per chip style. */
function applyChipColor(el: HTMLElement, color: string | null): void {
	if (!color) return;
	el.addClass("is-colored");
	el.style.setProperty("--chip-color", color);
}

/** Draw one value: a filled chip, a bare coloured dot with the value in the
 * tooltip, or plain text. `extraCls` carries a field's long-standing class
 * names so existing stylesheet (and theme) rules keep applying underneath. */
function renderValueChip(
	parent: HTMLElement,
	opts: {
		text: string;
		style: TaskFieldStyle;
		color?: string | null;
		prefix?: string;
		title?: string;
		extraCls?: string;
	},
): HTMLElement {
	const cls = `hearth-task-chip is-${opts.style}${opts.extraCls ? ` ${opts.extraCls}` : ""}`;
	const el = parent.createDiv(cls);
	if (opts.style === "dot") {
		el.createDiv("hearth-task-chip-dot");
	} else {
		if (opts.prefix) el.createSpan({ cls: "hearth-task-chip-label", text: opts.prefix });
		el.createSpan({ cls: "hearth-task-chip-value", text: opts.text });
	}
	applyChipColor(el, opts.color ?? null);
	el.setAttribute("title", opts.title ?? opts.text);
	return el;
}

/**
 * A task's priority, in whichever form was asked for: the dot and its label
 * (`dotlabel`, what the fixed layout has always drawn), a filled chip, plain
 * text, or the bare dot a board card carries with the value in its tooltip.
 *
 * The element stays its own — the five level colours and any theme rule written
 * against them apply to every form — but the chip and text forms are shaped like
 * every other field's, so picking "Chip" gives a priority a chip rather than
 * something only a priority does. An explicit colour on a value overrides the
 * level colour, whichever form it is in.
 */
function renderPriorityChip(
	parent: HTMLElement,
	priority: string,
	style: TaskFieldStyle,
	color: string | null = null,
	label = priorityDisplayLabel(priority),
): HTMLElement {
	const chip = parent.createDiv(`hearth-task-priority is-${priorityClass(priority)} is-${style}`);
	// The historical class for the compact board form, kept so the existing
	// stylesheet rule (and any theme overriding it) still matches.
	if (style === "dot") chip.addClass("is-dot-only");
	// The dot belongs to the two forms built around it and to nothing else.
	if (style === "dot" || style === "dotlabel") chip.createDiv("hearth-task-priority-dot");
	if (style !== "dot") chip.createSpan({ cls: "hearth-task-priority-label", text: label });
	applyChipColor(chip, color);
	chip.setAttribute("title", `Priority: ${label}`);
	return chip;
}

/** A pill showing a TaskNotes task's raw status value. The list layout's
 * completion checkbox only says done/not-done, so the actual status (open,
 * in-progress, waiting, …) needs a chip of its own. Where it lands is the
 * caller's choice of host: the fixed layout puts it beside the title, so it
 * reads as part of the task rather than floating among the right-hand chips.
 *
 * Callers only reach here with a value in hand, so there is no empty case. */
function renderStatusChip(
	parent: HTMLElement,
	status: string,
	style: TaskFieldStyle,
	color: string | null,
	label = status.trim(),
): HTMLElement {
	const chip = parent.createDiv(`hearth-task-status hearth-task-statuschip is-${style}`);
	if (style === "dot") chip.createDiv("hearth-task-chip-dot");
	else chip.setText(label);
	applyChipColor(chip, color);
	chip.setAttribute("title", `Status: ${label}`);
	return chip;
}

/** The date a date source reads off a task. */
export function taskSourceDate(hit: TaskHit, id: TaskBuiltinSource): string | null {
	if (id === "start") return hit.start ?? null;
	if (id === "scheduled") return hit.scheduled;
	if (id === "doneDate") return hit.doneDate ?? null;
	return hit.due;
}

/** Render one of a task's date indicators: start (🛫), scheduled (⏳), the
 * due/next-occurrence label, or the done date (✅). The due label keeps its
 * recurrence/overdue treatment for every source. Renders nothing when the task
 * has no such date.
 *
 * `restrict` applies the fixed layout's two extra rules: start/scheduled/done
 * only on line-based tasks (checkbox + Kanban), and no scheduled chip on a
 * recurring card, whose scheduled date is already what the due label shows as
 * its next occurrence. A user-defined field asked for the key by name, so it
 * renders whatever the task actually holds — a TaskNotes task carries a real
 * `scheduled` date, and hiding it because the fixed layout never showed one
 * made the field silently do nothing (#157). */
function renderTaskDateChip(
	parent: HTMLElement,
	hit: TaskHit,
	id: TaskBuiltinSource,
	today: string,
	style: TaskFieldStyle,
	shown: TaskValueDisplay = { label: "", color: null },
	restrict = true,
): HTMLElement | null {
	const overdue = (d: string | null | undefined) => !hit.done && !!d && d.slice(0, 10) < today;

	if (id === "due") {
		const dueLabel = formatDueLabel(hit);
		if (!dueLabel) return null;
		// A relation label ("Overdue") replaces the date's own wording; the ↻ that
		// marks a recurring task's next occurrence stays either way.
		const text = shown.label ? `${shown.label}${hit.recurrence ? " ↻" : ""}` : dueLabel;
		const due = parent.createDiv({ cls: `hearth-task-due is-${style}` });
		// The dot form drops the wording and keeps only the colour — the relation
		// colour, or the overdue red when none was set — with the label moved into
		// the tooltip so nothing is lost.
		if (style === "dot") due.createDiv("hearth-task-chip-dot");
		else due.setText(text);
		// An explicit colour for the relation supersedes the built-in overdue red,
		// which is the point of being able to set one.
		if (shown.color) applyChipColor(due, shown.color);
		else due.toggleClass("is-overdue", overdue(effectiveDate(hit)));
		const recurrence = hit.recurrence
			? recurrenceLabel(hit.recurrence) ?? t().cards.tasks.recurring
			: null;
		if (recurrence) due.addClass("is-recurring");
		if (style === "dot") {
			const label = `${t().cards.tasks.dueDate}: ${text}`;
			due.setAttribute("title", recurrence ? `${label} · ${recurrence}` : label);
		} else if (recurrence) {
			due.setAttribute("title", recurrence);
		}
		return due;
	}

	if (restrict && hit.line < 0) return null;
	if (restrict && id === "scheduled" && hit.recurrence) return null;
	const date = taskSourceDate(hit, id);
	if (!date) return null;

	const emoji = id === "start" ? "🛫" : id === "scheduled" ? "⏳" : "✅";
	const title =
		id === "start"
			? t().cards.tasks.startDate
			: id === "scheduled"
				? t().cards.tasks.scheduledDate
				: t().cards.tasks.doneDate;
	// "done" rather than "doneDate" keeps the long-standing class name.
	const kind = id === "doneDate" ? "done" : id;
	const el = parent.createDiv({ cls: `hearth-task-meta hearth-task-meta-${kind} is-${style}` });
	// A dot stands for the whole thing: no emoji marker, no words. Which date it
	// is, and what it says, are in the tooltip every form carries anyway.
	if (style === "dot") {
		el.createDiv("hearth-task-chip-dot");
	} else {
		el.createSpan({ cls: "hearth-task-meta-emoji", text: emoji });
		el.appendText(shown.label || formatRelativeDate(date));
	}
	el.setAttribute("title", `${title}: ${date}`);
	if (shown.color) applyChipColor(el, shown.color);
	// A done date is history — it is never overdue.
	else if (id !== "doneDate") el.toggleClass("is-overdue", overdue(date));
	return el;
}

/** A date held in a frontmatter property the user marked as a date: the same
 * relative label and relation colouring as a built-in date, without the emoji
 * marker (which belongs to the Tasks-plugin fields, not to arbitrary keys). */
function renderCustomDateChip(
	parent: HTMLElement,
	date: string,
	today: string,
	style: TaskFieldStyle,
	shown: TaskValueDisplay,
	prefix: string | undefined,
	done: boolean,
): HTMLElement {
	const label = shown.label || formatRelativeDate(date);
	// A dot shows no words at all, so its tooltip carries what the chip would
	// have read — the field's name, the label, and the date behind it.
	const dotTitle = prefix ? `${prefix} ${label} (${date})` : `${label} (${date})`;
	const el = renderValueChip(parent, {
		text: label,
		style,
		color: shown.color,
		prefix,
		title: style === "dot" ? dotTitle : date,
		extraCls: "hearth-task-datechip",
	});
	if (!shown.color && !done && date.slice(0, 10) < today) el.addClass("is-overdue");
	return el;
}

// ---- Editing a value from the task itself ---------------------------------

/**
 * Whether a key's value can be changed by clicking its chip.
 *
 * Frontmatter is only writable when the task *is* a note — a TaskNotes task, or
 * a Kanban card converted to one. For a plain checkbox the frontmatter belongs
 * to whatever note the line happens to sit in, which is not the task's own
 * metadata, and writing there on a click would edit something the user never
 * pointed at.
 *
 * Of the built-ins only status and priority are values to pick from a list. A
 * date needs a date picker (the task's quick view has one), the board column is
 * changed by dragging the card, and the description is free text.
 */
function taskKeyEditable(hit: TaskHit, source: string): boolean {
	const builtin = sourceBuiltin(source);
	if (builtin === "doneDate") return false;
	if (builtin === "start") return hit.line >= 0;
	if (builtin === "due" || builtin === "scheduled") {
		// A recurring task's date is computed from its rule and rolls forward on
		// completion; setting it by hand would be undone by the next tick.
		return !hit.recurrence;
	}
	if (builtin) return builtin === "status" || builtin === "priority";
	if (!sourceProperty(source)) return false;
	return hit.line < 0 || !!hit.linkedFile;
}

/** Write a new value for a key onto a task, or clear it when `value` is null.
 * Returns false when the write couldn't be made. Tasks-plugin tasks are never
 * written this way — their lines keep the vault's task format and go through
 * the plugin's own toggle/edit modals — so this refuses for that source and
 * the board/matrix render read-only there. */
async function writeTaskFieldValue(
	view: CardHost,
	cfg: TasksConfig,
	hit: TaskHit,
	source: string,
	value: string | null,
): Promise<boolean> {
	if ((cfg.source ?? "checkbox") === "obsidian-tasks") return false;
	const builtin = sourceBuiltin(source);

	// A line-based task keeps its priority in the line's emoji marker, so it goes
	// through the same rewrite the metadata editor uses.
	if (builtin === "priority" && hit.line >= 0 && !hit.linkedFile) {
		const meta: TaskMeta = {
			priority: value ? priorityKey(value) : "",
			tags: hit.tags ?? [],
			recurrence: hit.recurrence ?? "",
			start: hit.start ?? "",
			scheduled: hit.scheduled ?? "",
			due: hit.dueRaw ?? hit.due ?? "",
		};
		return setKanbanCardMetadata(view, hit, meta, hit.description ?? "");
	}

	// A line-based task keeps its dates in the same emoji markers, written
	// through the same rewrite.
	if (builtin && isDateSource(source) && hit.line >= 0 && !hit.linkedFile) {
		const meta: TaskMeta = {
			priority: priorityKey(hit.priority ?? ""),
			tags: hit.tags ?? [],
			recurrence: hit.recurrence ?? "",
			start: hit.start ?? "",
			scheduled: hit.scheduled ?? "",
			due: hit.dueRaw ?? hit.due ?? "",
		};
		if (builtin === "start") meta.start = value ?? "";
		else if (builtin === "scheduled") meta.scheduled = value ?? "";
		else meta.due = value ?? "";
		return setKanbanCardMetadata(view, hit, meta, hit.description ?? "");
	}

	// Everything else is a frontmatter write on the task's own note.
	const s = view.plugin.settings;
	const property =
		builtin === "status"
			? taskNotesFieldName(s, cfg, "status", "status")
			: builtin === "priority"
				? taskNotesFieldName(s, cfg, "priority", "priority")
				: builtin === "due"
					? taskNotesFieldName(s, cfg, "due", "due")
					: builtin === "scheduled"
						? "scheduled"
						: sourceProperty(source);
	if (!property) return false;
	const file = fieldSourceFile(hit);
	try {
		await view.app.fileManager.processFrontMatter(file, (fm: Record<string, unknown>) => {
			if (value === null) delete fm[property];
			else fm[property] = value;
		});
		return true;
	} catch {
		return false;
	}
}

/**
 * A calendar for setting a task's date. The native date input is what puts a
 * real calendar on screen (and the platform's own one on mobile); the shortcuts
 * beside it cover what people actually pick — today, tomorrow, next week — and
 * Clear removes the date entirely.
 */
class TaskDatePickerModal extends HearthModal {
	private value: string;

	constructor(
		app: App,
		initial: string,
		private readonly onSubmit: (value: string | null) => void,
	) {
		super(app);
		// The stored value may carry a time or be natural-language wording; the
		// input only understands YYYY-MM-DD.
		this.value = /^\d{4}-\d{2}-\d{2}/.test(initial) ? initial.slice(0, 10) : "";
	}

	onOpen(): void {
		const { contentEl } = this;
		contentEl.addClass("hearth-taskdate-modal");
		contentEl.createEl("h3", { text: t().cards.tasks.dateTitle });

		const commit = (value: string | null) => {
			this.onSubmit(value);
			this.close();
		};

		let input: HTMLInputElement | null = null;
		new Setting(contentEl).setName(t().cards.tasks.dateOn).addText((txt) => {
			txt.inputEl.type = "date";
			txt.setValue(this.value).onChange((v) => (this.value = v));
			txt.inputEl.addEventListener("keydown", (e) => {
				if (e.key !== "Enter") return;
				e.preventDefault();
				commit(this.value || null);
			});
			input = txt.inputEl;
			window.setTimeout(() => txt.inputEl.focus(), 0);
		});

		const shortcuts = contentEl.createDiv("hearth-taskdate-shortcuts");
		const shortcut = (label: string, days: number) => {
			const btn = shortcuts.createEl("button", { cls: "hearth-taskfilter-chip", text: label });
			btn.addEventListener("click", () => {
				const date = moment().add(days, "days").format("YYYY-MM-DD");
				this.value = date;
				if (input) input.value = date;
			});
		};
		shortcut(t().cards.tasks.dateToday, 0);
		shortcut(t().cards.tasks.dateTomorrow, 1);
		shortcut(t().cards.tasks.dateNextWeek, 7);

		new Setting(contentEl)
			.addButton((b) =>
				b
					.setButtonText(t().cards.tasks.filterApply)
					.setCta()
					.onClick(() => commit(this.value || null)),
			)
			.addButton((b) => b.setButtonText(t().cards.tasks.dateClear).onClick(() => commit(null)))
			.addButton((b) => b.setButtonText(t().cards.tasks.cancel).onClick(() => this.close()));
	}

	onClose(): void {
		this.contentEl.empty();
	}
}

/** Ask for a value the vault hasn't seen yet — the only way to introduce, say,
 * a first "blocked" status without editing the note by hand. */
class TaskValuePromptModal extends HearthModal {
	private value: string;

	constructor(
		app: App,
		private readonly title: string,
		initial: string,
		private readonly onSubmit: (value: string) => void,
	) {
		super(app);
		this.value = initial;
	}

	onOpen(): void {
		const { contentEl } = this;
		contentEl.createEl("h3", { text: this.title });
		const commit = () => {
			const value = this.value.trim();
			if (!value) return;
			this.onSubmit(value);
			this.close();
		};
		new Setting(contentEl).addText((txt) => {
			txt.setValue(this.value).onChange((v) => (this.value = v));
			txt.inputEl.addEventListener("keydown", (e) => {
				if (e.key !== "Enter") return;
				e.preventDefault();
				commit();
			});
			window.setTimeout(() => txt.inputEl.focus(), 0);
		});
		new Setting(contentEl)
			.addButton((b) => b.setButtonText(t().cards.tasks.filterApply).setCta().onClick(commit))
			.addButton((b) => b.setButtonText(t().cards.tasks.cancel).onClick(() => this.close()));
	}

	onClose(): void {
		this.contentEl.empty();
	}
}

/**
 * The value picker opened by clicking a chip: the field's mapped values first
 * (under their own labels, so the menu reads the way the task does), then the
 * other values that key actually takes elsewhere in the vault, then a free
 * entry and a clear.
 *
 * Mapped-only would make a value you hadn't got round to mapping unreachable;
 * vault-only would lose the labels and colours the field was built around. The
 * two lists are shown in that order because the mapped ones are the vocabulary
 * the user chose, and the rest are what the vault happens to contain.
 */
async function openTaskValuePicker(
	view: CardHost,
	cfg: TasksConfig,
	hit: TaskHit,
	key: TaskFieldKey,
	current: string,
	position: { x: number; y: number },
	refresh: () => void,
): Promise<void> {
	const labels = t().cards.tasks;
	const set = (value: string | null) => {
		void writeTaskFieldValue(view, cfg, hit, key.source, value).then((ok) => {
			if (!ok) new Notice(t().notices.couldNotUpdateTaskStatus);
			refresh();
		});
	};

	// A date is picked from a calendar, not from a list of everything the vault
	// happens to contain.
	if (keyIsDate(key)) {
		dressModal(new TaskDatePickerModal(view.app, current, set), tasksExpressive(cfg)).open();
		return;
	}

	const mapped = (key.values ?? []).map((v) => v.match.trim()).filter(Boolean);
	const seen = new Set(mapped.map((v) => v.toLowerCase()));
	// The scan is a metadataCache read, not file I/O, but it still walks the
	// vault — so it happens on the click rather than on every render.
	const found = await discoverSourceValues(view, cfg, key.source);
	const rest = found.filter((v) => !seen.has(v.trim().toLowerCase()));

	const menu = hearthMenu();
	const item = (value: string, label: string) =>
		menu.addItem((mi) =>
			mi
				.setTitle(label)
				.setChecked(value.trim().toLowerCase() === current.trim().toLowerCase())
				.onClick(() => set(value)),
		);

	for (const value of mapped) item(value, displayValue(key, value).label);
	if (mapped.length && rest.length) menu.addSeparator();
	for (const value of rest) item(value, value);

	if (mapped.length || rest.length) menu.addSeparator();
	menu.addItem((mi) =>
		mi
			.setTitle(labels.valueCustom)
			.setIcon("pencil")
			.onClick(() => {
				dressModal(
					new TaskValuePromptModal(view.app, labels.valueCustomTitle, current, (v) => set(v)),
					tasksExpressive(cfg),
				).open();
			}),
	);
	menu.addItem((mi) =>
		mi
			.setTitle(labels.valueClear)
			.setIcon("x")
			.onClick(() => set(null)),
	);
	menu.showAtPosition(position);
}

/** The values one source takes across the card's scope, for the picker. */
async function discoverSourceValues(
	view: CardHost,
	cfg: TasksConfig,
	source: string,
): Promise<string[]> {
	const found = await discoverTaskFields(view.app, cfg, view.plugin.settings, [
		{ id: "probe", name: "", keys: [{ source }] },
	]);
	return found.values.get(source) ?? [];
}

/** Make a chip open its value picker on click. The row underneath opens the
 * task, so the click must not reach it. */
function makeChipEditable(
	el: HTMLElement,
	view: CardHost,
	cfg: TasksConfig,
	hit: TaskHit,
	key: TaskFieldKey,
	current: string,
	refresh: () => void,
): void {
	el.addClass("is-editable");
	el.setAttribute("aria-label", t().cards.tasks.valueChange);
	const stop = (e: Event) => e.stopPropagation();
	el.addEventListener("mousedown", stop);
	// Click, not pointerdown: stopping pointerdown also stops the board's
	// drag pickup from ever seeing the press, so cards could not be dragged
	// between columns (#559). Click still keeps the tap from opening the note.
	el.addEventListener("click", stop);
	el.addEventListener("click", (e) => {
		e.preventDefault();
		e.stopPropagation();
		void openTaskValuePicker(view, cfg, hit, key, current, { x: e.clientX, y: e.clientY }, refresh);
	});
}

/** Where each field is drawn. The list layout is a single row, so all three are
 * the same element and the configured order is the visual order. A Kanban card
 * is three stacked areas (title row, description block, meta row), so a dot
 * sits beside the title, the description gets the block, and the rest are chips
 * in the meta row — with the configured order applying within each. */
interface TaskFieldHosts {
	inline: HTMLElement;
	meta: HTMLElement;
	block: HTMLElement;
	/** The whole task — the list row, or the board card. An ambient field
	 * (`hue`/`glow`) colours this instead of adding anything to the others. */
	root: HTMLElement;
}

/** Colour the whole task. Applied at most once per task: a row has one
 * background and one ring, so the first ambient field that resolves a colour
 * takes them and any later one is ignored rather than fighting over them. */
function applyAmbientColor(
	root: HTMLElement,
	style: TaskFieldStyle,
	color: string,
	opacity: number,
): void {
	if (root.hasClass("is-hued") || root.hasClass("is-glowing")) return;
	root.addClass(style === "glow" ? "is-glowing" : "is-hued");
	root.style.setProperty("--hue-color", color);
	root.style.setProperty("--hue-alpha", String(opacity));
}

/** Draw a task's metadata: the fields the card defines, or — when field
 * customization is off — the fixed set the card has always rendered. */
function renderTaskFields(
	view: CardHost,
	cfg: TasksConfig,
	hit: TaskHit,
	hosts: TaskFieldHosts,
	today: string,
	layout: "list" | "kanban",
	refresh: () => void,
	omitPriority = false,
): void {
	const fields = activeTaskFields(cfg, view.plugin.settings, cfg.source ?? "checkbox");
	if (fields === null) renderLegacyTaskFields(view, cfg, hit, hosts, today, layout, omitPriority);
	else renderCustomTaskFields(view, cfg, hit, hosts, today, layout, fields, refresh, omitPriority);
}

/**
 * The metadata a task showed before any of this was configurable, and still
 * shows whenever field customization is off: the status chip and board column
 * beside the title, then priority, the dates in chronological order, and the
 * description.
 *
 * Kept as its own function rather than expressed as a default field list. It is
 * what the overwhelming majority of vaults render, it must not drift, and a
 * few of its rules (the priority dot only on a Kanban-source board, the status
 * chip aligning the title) are particular to it rather than general.
 */
function renderLegacyTaskFields(
	view: CardHost,
	cfg: TasksConfig,
	hit: TaskHit,
	hosts: TaskFieldHosts,
	today: string,
	layout: "list" | "kanban",
	omitPriority = false,
): void {
	const source = cfg.source ?? "checkbox";
	// The matrix says a task's priority by where it puts the task.
	const priority = omitPriority ? undefined : hit.priority;

	if (layout === "list") {
		// TaskNotes tasks: the status is free-form (open / in-progress / waiting /
		// …) and the checkbox can't express it, so show it right after the title.
		// Tasks-plugin tasks: custom statuses likewise need their own chip — the
		// checkbox only says done or not.
		if (hit.status && (source === "tasknotes" || source === "obsidian-tasks"))
			renderStatusChip(hosts.inline, hit.status, "pill", null);
		// Kanban cards show the board column they belong to as a small badge.
		if (hit.boardColumn) {
			hosts.inline.createDiv({
				cls: "hearth-task-status hearth-task-column",
				text: hit.boardColumn,
			});
		}
		// The list has room for the dot and its label (a bare dot is easy to
		// miss); board cards stay dot-only for compactness.
		if (priority) renderPriorityChip(hosts.meta, priority, "dotlabel");
	} else {
		// Kanban priority shows as a single coloured dot inline with the title;
		// the other sources keep their labelled chip in the meta row below.
		if (source === "kanban" && priority) {
			renderPriorityChip(hosts.inline, priority, "dot");
		}
		if (hit.description) renderTaskDescription(hosts.block, hit.description, view, hit.file.path);
		if (source !== "kanban" && priority) {
			renderPriorityChip(hosts.meta, priority, "dotlabel");
		}
	}

	for (const id of ["start", "scheduled", "due", "doneDate"] as const) {
		renderTaskDateChip(hosts.meta, hit, id, today, "text");
	}

	// Tags scraped out of the title come back as chips, so nothing the line said
	// is lost. Only where they were scraped: a plain-mode task keeps its tags in
	// its text, and a TaskNotes task never had them there, so neither gets a
	// second copy here. Tasks-plugin lines always have their metadata managed.
	if (source === "obsidian-tasks" || taskMetaEnabled(cfg, hit)) renderTaskTagChips(hosts.meta, hit);

	if (layout === "list" && hit.description) renderTaskDescription(hosts.block, hit.description, view, hit.file.path);
}

/** A task's tags as small chips (`#work`), in the order the line wrote them.
 * Draws nothing when the task has none. */
function renderTaskTagChips(host: HTMLElement, hit: TaskHit): void {
	for (const tag of hit.tags ?? []) {
		host.createDiv({ cls: "hearth-task-tag", text: `#${tag}` });
	}
}

/** The note a frontmatter key reads from: the task's own note for a TaskNotes
 * task, the linked note for a Kanban card converted to one, and otherwise the
 * note the task line lives in. */
function fieldSourceFile(hit: TaskHit): TFile {
	return hit.linkedFile ?? hit.file;
}

/** The raw values one of Hearth's own parsed sources holds for a task. Dates
 * and the description are drawn by their own renderers and never come through
 * here, and the note is drawn from the file itself rather than a value. */
function builtinSourceValues(hit: TaskHit, id: TaskBuiltinSource): string[] {
	switch (id) {
		case "status":
			return hit.status ? [hit.status] : [];
		case "column":
			return hit.boardColumn ? [hit.boardColumn] : [];
		case "priority":
			return hit.priority ? [hit.priority] : [];
		case "tags":
			return hit.tags ?? [];
		case "id":
			return hit.taskId ? [hit.taskId] : [];
		case "dependsOn":
			return hit.dependsOn ?? [];
		case "onCompletion":
			return hit.onCompletion ? [hit.onCompletion] : [];
		case "createdDate":
			return hit.createdDate ? [hit.createdDate] : [];
		case "cancelledDate":
			return hit.cancelledDate ? [hit.cancelledDate] : [];
		case "recurrence":
			return hit.recurrence ? [hit.recurrence] : [];
		default:
			return [];
	}
}

/** The raw values a key holds for a task, before any mapping. */
export function keyValues(view: CardHost, hit: TaskHit, source: string): string[] {
	const builtin = sourceBuiltin(source);
	if (builtin) return builtinSourceValues(hit, builtin);
	const property = sourceProperty(source);
	if (!property) return [];
	const frontmatter = view.app.metadataCache.getFileCache(fieldSourceFile(hit))?.frontmatter;
	return taskFieldValues(frontmatter?.[property]);
}

/**
 * Draw the fields the user defined, in order — and only those. Every key of a
 * field that holds a value renders; a value with no mapping renders as itself,
 * uncoloured, so nothing goes missing for want of having been mapped. A field
 * that drew nothing at all falls back to its first key's empty label, when one
 * names it — the mechanism behind, say, a "Normal" chip on an unmarked
 * priority. The note draws from the file itself rather than a value.
 */
function renderCustomTaskFields(
	view: CardHost,
	cfg: TasksConfig,
	hit: TaskHit,
	hosts: TaskFieldHosts,
	today: string,
	layout: "list" | "kanban",
	fields: TaskFieldDef[],
	refresh: () => void,
	omitPriority = false,
): void {
	for (const field of fields) {
		const display = fieldStyle(field);
		// Hidden keeps the field and its keys configured without drawing them.
		if (display === "hidden") continue;
		// An ambient field paints the whole task instead of adding to it, so it
		// needs the colour and nothing else.
		const ambient = isAmbientStyle(display);
		// Tasks-plugin tasks keep the vault's task format: Hearth never writes
		// their lines, so no chip opens a value picker — display only.
		const readOnly = (cfg.source ?? "checkbox") === "obsidian-tasks";
		const paint = (color: string | null) => {
			if (color) applyAmbientColor(hosts.root, display, color, fieldOpacity(field));
		};
		// A bare dot is compact enough to sit beside a board card's title; on a
		// list everything shares one row anyway.
		const host = display === "dot" && layout === "kanban" ? hosts.inline : hosts.meta;
		const prefix = field.showName && field.name.trim() ? `${field.name.trim()}:` : undefined;
		let drew = false;

		for (const key of field.keys) {
			if (isDescriptionSource(key.source)) {
				// A description is a block of text; there is no colour in it to take.
				if (!ambient && hit.description) {
					renderTaskDescription(hosts.block, hit.description, view, hit.file.path);
					drew = true;
				}
				continue;
			}
			// The dot-and-label form belongs to a priority; any other key in the
			// same field draws a chip rather than the styleless text it would
			// otherwise fall through to.
			const style = keyStyle(display, key.source);
			// The note is display-only: a chip naming the file the task lives in,
			// opening that note on click — never the value picker.
			if (sourceBuiltin(key.source) === "note") {
				if (!ambient) {
					drew = true;
					const file = fieldSourceFile(hit);
					const shown = displayValue(key, file.basename);
					const el = renderValueChip(host, {
						text: shown.label,
						style,
						color: shown.color,
						prefix,
						title: file.path,
						extraCls: "hearth-task-note",
					});
					el.addEventListener("click", (e) => {
						e.preventDefault();
						e.stopPropagation();
						void openFile(view, file, "card");
					});
				}
				continue;
			}
			// A date carries no discrete values to map, so it is labelled and
			// coloured by where it falls relative to today, and edited with a
			// calendar. The dot form keeps that colour and moves the wording into
			// the tooltip, the same as every other value drawn as a dot.
			if (keyIsDate(key)) {
				const id = sourceBuiltin(key.source);
				if (id && isDateSource(key.source)) {
					const date = id === "due" ? effectiveDate(hit) : taskSourceDate(hit, id);
					const shown = date
						? dateDisplay(key, dateRelation(date, today))
						: { label: "", color: null };
					// Colouring a whole row by how overdue it is — the reason to want
					// an ambient date in the first place.
					if (ambient) {
						paint(shown.color);
						continue;
					}
					const el = renderTaskDateChip(host, hit, id, today, style, shown, false);
					if (el) drew = true;
					if (el && date && !readOnly && taskKeyEditable(hit, key.source)) {
						makeChipEditable(el, view, cfg, hit, key, date, refresh);
					}
					continue;
				}
				for (const date of keyValues(view, hit, key.source)) {
					const shown = dateDisplay(key, dateRelation(date, today));
					if (ambient) {
						paint(shown.color);
						continue;
					}
					const el = renderCustomDateChip(
						host,
						date,
						today,
						style,
						shown,
						prefix,
						hit.done,
					);
					drew = true;
					if (!readOnly && taskKeyEditable(hit, key.source)) {
						makeChipEditable(el, view, cfg, hit, key, date, refresh);
					}
				}
				continue;
			}

			const builtin = sourceBuiltin(key.source);
			// The matrix places the task by priority, so its chip is omitted —
			// count it as drawn so the empty fallback doesn't draw one anyway.
			if (builtin === "priority" && omitPriority) {
				drew = true;
				continue;
			}
			const editable = !readOnly && taskKeyEditable(hit, key.source);
			for (const raw of keyValues(view, hit, key.source)) {
				// Resolved from the raw value: displayValue() tries its aliases itself,
				// so a mapping written against what the vault holds ("urgent") is found
				// before the level it folds onto ("high").
				const shown = displayValue(key, raw);
				if (ambient) {
					paint(shown.color);
					continue;
				}
				drew = true;
				// Priority and status keep their own elements so the five-level
				// colours and the theme rules written against them still apply.
				// A tag keeps its hash, so a chip reads like the line did.
				let el: HTMLElement;
				if (builtin === "priority") {
					el = renderPriorityChip(host, raw, style, shown.color, shown.label);
				} else if (builtin === "status") {
					el = renderStatusChip(host, raw, style, shown.color, shown.label);
				} else if (builtin === "tags") {
					el = renderValueChip(host, {
						text: `#${shown.label}`,
						style,
						color: shown.color,
						prefix,
						title: prefix ? `${prefix} #${shown.label}` : `#${shown.label}`,
					});
				} else {
					el = renderValueChip(host, {
						text: shown.label,
						style,
						color: shown.color,
						prefix,
						title: prefix ? `${prefix} ${shown.label}` : shown.label,
						extraCls: builtin === "column" ? "hearth-task-status hearth-task-column" : undefined,
					});
				}
				// Click the chip to change the value in place, rather than opening
				// the task to edit one field.
				if (editable) makeChipEditable(el, view, cfg, hit, key, raw, refresh);
			}
		}
		// Nothing held a value: fall back to the first key's empty label, when
		// one names it. Ambient and hidden fields colour rather than add, so
		// they never draw it — and neither does a description.
		if (!drew && !ambient) {
			const fallback = emptyFallbackKey(field);
			if (fallback?.emptyLabel) {
				renderValueChip(host, {
					text: fallback.emptyLabel.trim(),
					style: keyStyle(display, fallback.source),
					color: fallback.emptyColor?.trim() || null,
					prefix,
					title: prefix ? `${prefix} ${fallback.emptyLabel.trim()}` : fallback.emptyLabel.trim(),
				});
			}
		}
	}
}

/** Render a task's description as muted sub-bullets (one per line), with the
 * inline formatting a sub-bullet keeps (src/taskdescriptionview.ts). Links
 * open their target without also opening the task. */
function renderTaskDescription(
	parent: HTMLElement,
	description: string,
	view: CardHost | null = null,
	sourcePath = "",
): void {
	renderDescriptionLines(parent, description, (target, external, ev) => {
		if (!view) return;
		if (external) window.open(target, "_blank");
		else void openLink(view, target, sourcePath, "link", ev);
	});
}

/** Whether a line-based task's inline Tasks-plugin metadata (dates, priority,
 * repeat marks) is managed — parsed for display/sorting and written on edits.
 * Kanban cards (identified by `boardColumn`) follow `kanbanExtended` (off by
 * default); plain checkboxes follow `checkboxExtended` (on by default).
 * Tasks-plugin tasks always parse their metadata for display (the plugin's own
 * format), but Hearth never writes it back — toggles and edits go through the
 * plugin — so this stays true for them for display/tag purposes. */
export function taskMetaEnabled(cfg: TasksConfig, hit: TaskHit): boolean {
	if ((cfg.source ?? "checkbox") === "obsidian-tasks") return true;
	return hit.boardColumn ? (cfg.kanbanExtended ?? false) : (cfg.checkboxExtended ?? true);
}

/** Whether a source's own format makes a missing priority mean Normal.
 * Obsidian Tasks treats a task with no signifier as Normal; TaskNotes'
 * frontmatter and the generic checkbox source leave it unset, where "no
 * priority" is a real state and sorts last (#145). */
function unmarkedPriorityIsNormal(source: string | undefined): boolean {
	return source === "obsidian-tasks";
}

/** Compare two date strings; tasks missing a date sort after those that have
 * one. */
function compareDate(a: string | null | undefined, b: string | null | undefined): number {
	if (a && b) return a < b ? -1 : a > b ? 1 : 0;
	if (a) return -1;
	if (b) return 1;
	return 0;
}

/** The default "smart" ordering: due date → scheduled date → priority → created
 * date. Dates compare as strings (YYYY-MM-DD sorts lexically); tasks missing a
 * date sort after those that have one. `source` decides whether an unmarked
 * priority counts as Normal (Obsidian Tasks) or as "no priority" (the rest). */
function compareSmart(a: TaskHit, b: TaskHit, source?: string): number {
	const byDue = compareDate(a.due, b.due);
	if (byDue !== 0) return byDue;
	const byScheduled = compareDate(a.scheduled, b.scheduled);
	if (byScheduled !== 0) return byScheduled;
	const unmarkedAsNormal = unmarkedPriorityIsNormal(source);
	const pa = priorityRank(a.priority, unmarkedAsNormal);
	const pb = priorityRank(b.priority, unmarkedAsNormal);
	if (pa !== pb) return pa - pb;
	return a.created - b.created;
}

/** A chosen sort key + direction. An absent `key` means "smart" (the default
 * chain); an absent `reverse` means ascending. */
export type SortKey = NonNullable<TasksConfig["sortKey"]>;

export interface SortState {
	key?: SortKey;
	reverse?: boolean;
}

/** Sort a list of tasks in place by the given key and direction. Incomplete
 * tasks always come before completed ones (so "show completed" adds them below
 * rather than crowding out open work); within each group the chosen key
 * applies, and `reverse` flips that key (not the incomplete/complete grouping).
 *
 * A date key compares only its own field — `due` no longer falls back to
 * `scheduled`, so a task with a deadline always sorts ahead of one that only
 * has a scheduled date (#508). The fallback still applies to the due-date
 * *filter* and the overdue mark, which is a different question. */
export function sortHits(hits: TaskHit[], key: SortKey, reverse: boolean, source?: string): void {
	const compare = (a: TaskHit, b: TaskHit): number => {
		switch (key) {
			case "due":
				return compareDate(a.due, b.due) || compareSmart(a, b, source);
			case "scheduled":
				return compareDate(a.scheduled, b.scheduled) || compareSmart(a, b, source);
			case "start":
				return compareDate(a.start, b.start) || compareSmart(a, b, source);
			case "priority": {
				const unmarkedAsNormal = unmarkedPriorityIsNormal(source);
				const d = priorityRank(a.priority, unmarkedAsNormal) - priorityRank(b.priority, unmarkedAsNormal);
				return d !== 0 ? d : compareSmart(a, b, source);
			}
			case "created":
				return a.created - b.created;
			case "alpha":
				return (a.text || a.file.basename).localeCompare(b.text || b.file.basename);
			default:
				return compareSmart(a, b, source);
		}
	};
	hits.sort((a, b) => {
		if (a.done !== b.done) return a.done ? 1 : -1;
		const c = compare(a, b);
		return reverse ? -c : c;
	});
}

/** Compare two tasks on a single custom-sort field, ascending. Tasks missing a
 * value for the field sort after those that have one; ties return 0 so the
 * next rule (or the created-date backstop) decides. */
function compareByField(a: TaskHit, b: TaskHit, field: TaskSortField, source?: string): number {
	switch (field) {
		case "due":
			return compareDate(a.due, b.due);
		case "scheduled":
			return compareDate(a.scheduled, b.scheduled);
		case "start":
			return compareDate(a.start, b.start);
		case "priority": {
			const unmarkedAsNormal = unmarkedPriorityIsNormal(source);
			return priorityRank(a.priority, unmarkedAsNormal) - priorityRank(b.priority, unmarkedAsNormal);
		}
		case "created":
			return a.created - b.created;
		case "alpha":
			return (a.text || a.file.basename).localeCompare(b.text || b.file.basename);
		case "status": {
			const sa = (hitStatusValue(a) ?? "").toLowerCase();
			const sb = (hitStatusValue(b) ?? "").toLowerCase();
			return sa.localeCompare(sb);
		}
	}
	return 0;
}

/** Sort tasks in place by an ordered list of custom rules: each rule is applied
 * as a tiebreaker for the previous, with the file creation time as the final
 * backstop. Like the single-key sort, incomplete tasks always come first. */
function sortHitsByRules(hits: TaskHit[], rules: TaskSortRule[], source?: string): void {
	hits.sort((a, b) => {
		if (a.done !== b.done) return a.done ? 1 : -1;
		for (const rule of rules) {
			const c = compareByField(a, b, rule.field, source);
			if (c !== 0) return rule.reverse ? -c : c;
		}
		return a.created - b.created;
	});
}

/** Whether a custom-rules sort is configured (a non-empty rule list). */
function hasCustomSort(cfg: TasksConfig): boolean {
	return !!cfg.sortRules?.length;
}

/** Sort tasks by the card's persistent (whole-list) sort setting: the custom
 * rule list when set, otherwise the single sort key + direction. */
export function sortTasks(hits: TaskHit[], cfg: TasksConfig): void {
	const source = cfg.source ?? "checkbox";
	if (hasCustomSort(cfg)) sortHitsByRules(hits, cfg.sortRules as TaskSortRule[], source);
	else sortHits(hits, cfg.sortKey ?? "smart", !!cfg.sortReverse, source);
}

/** Available sort keys, in the order shown in the sort menu. */
export const TASK_SORT_KEYS: SortKey[] = ["smart", "due", "scheduled", "start", "priority", "created", "alpha"];

/** Whether a sort key/field is one of the date fields. */
export function isDateSortField(field: TaskSortField | SortKey): field is TaskDateSortField {
	return field === "due" || field === "scheduled" || field === "start";
}

/** A minimalistic sort control: a small button that opens a menu to pick a sort
 * key or reverse the direction. `compact` renders it icon-only (for Kanban
 * column headers, where each column sorts independently); otherwise it shows a
 * label too (the list header). `onChange` persists and refreshes. */
function renderTaskSortControl(
	parent: HTMLElement,
	current: SortState,
	compact: boolean,
	onChange: (next: SortState) => void,
): void {
	const active = current.key ?? "smart";
	const labels = t().cards.tasks.sortLabels;
	const btn = parent.createEl("button", {
		cls: compact ? "hearth-kanban-col-sort" : "hearth-tasks-sort",
		attr: { "aria-label": t().cards.tasks.sort, title: t().cards.tasks.sort },
	});
	setIcon(btn, "arrow-up-down");
	if (!compact) btn.createSpan({ cls: "hearth-tasks-sort-label", text: labels[active] });
	if (current.reverse) btn.addClass("is-reversed");
	if (active !== "smart" || current.reverse) btn.addClass("is-active");
	btn.addEventListener("click", (e) => {
		e.stopPropagation();
		const menu = hearthMenu();
		for (const key of TASK_SORT_KEYS) {
			menu.addItem((item) =>
				item
					.setTitle(labels[key])
					.setChecked(active === key)
					.onClick(() => onChange({ key: key === "smart" ? undefined : key, reverse: current.reverse })),
			);
		}
		menu.addSeparator();
		menu.addItem((item) =>
			item
				.setTitle(t().cards.tasks.sortReverse)
				.setChecked(!!current.reverse)
				.setIcon("arrow-down-up")
				.onClick(() => onChange({ key: current.key, reverse: current.reverse ? undefined : true })),
		);
		menu.showAtMouseEvent(e);
	});
}

/** Fields offered by the custom-sort modal, in menu order. */
const TASK_SORT_FIELDS: TaskSortField[] = ["due", "scheduled", "start", "priority", "created", "alpha", "status"];

/**
 * The list header's sort control. Like {@link renderTaskSortControl} it offers
 * the simple one-key sorts, but it also exposes a "Custom…" option that opens a
 * modal to build an ordered multi-rule sort (mirroring how the filter control
 * opens the filter modal). A custom sort supersedes the simple key; picking a
 * simple key clears it.
 */
function renderTaskListSortControl(
	view: CardHost,
	parent: HTMLElement,
	cfg: TasksConfig,
	choices: TaskFilterChoices,
	refresh: () => void,
): void {
	const custom = hasCustomSort(cfg);
	const active: SortKey = cfg.sortKey ?? "smart";
	const labels = t().cards.tasks.sortLabels;

	const btn = parent.createEl("button", {
		cls: "hearth-tasks-sort",
		attr: { "aria-label": t().cards.tasks.sort, title: t().cards.tasks.sort },
	});
	setIcon(btn, "arrow-up-down");
	btn.createSpan({
		cls: "hearth-tasks-sort-label",
		text: custom ? t().cards.tasks.sortCustom : labels[active],
	});
	if (!custom && cfg.sortReverse) btn.addClass("is-reversed");
	if (custom || active !== "smart" || cfg.sortReverse) btn.addClass("is-active");

	btn.addEventListener("click", (e) => {
		e.stopPropagation();
		taskSortMenu(view, cfg, choices, refresh).showAtMouseEvent(e);
	});
}

/** The sort keys the menu offers for a task set: date keys only when the tasks
 * carry that date somewhere (or when it is the key already in use, so the
 * current setting stays visible and can be changed), everything else always. */
function offeredSortKeys(choices: TaskFilterChoices, active: SortKey): SortKey[] {
	return TASK_SORT_KEYS.filter(
		(key) => !isDateSortField(key) || choices.dateFields.includes(key) || key === active,
	);
}

/** The list's sort menu: the simple sorts, reverse, and the custom-sort
 * dialog. Shared by the sort button and terminal mode's `s`. */
export function taskSortMenu(
	view: CardHost,
	cfg: TasksConfig,
	choices: TaskFilterChoices,
	refresh: () => void,
): Menu {
	const custom = hasCustomSort(cfg);
	const active: SortKey = cfg.sortKey ?? "smart";
	const labels = t().cards.tasks.sortLabels;
	const persist = () => {
		void view.plugin.saveData(view.plugin.settings);
		refresh();
	};
	const menu = hearthMenu();
	for (const key of offeredSortKeys(choices, active)) {
		menu.addItem((item) =>
			item
				.setTitle(labels[key])
				.setChecked(!custom && active === key)
				.onClick(() => {
					cfg.sortRules = undefined;
					cfg.sortKey = key === "smart" ? undefined : key;
					persist();
				}),
		);
	}
	// Reverse applies to the simple key sort; hidden while a custom sort (which
	// carries its own per-rule directions) is active.
	if (!custom) {
		menu.addSeparator();
		menu.addItem((item) =>
			item
				.setTitle(t().cards.tasks.sortReverse)
				.setChecked(!!cfg.sortReverse)
				.setIcon("arrow-down-up")
				.onClick(() => {
					cfg.sortReverse = cfg.sortReverse ? undefined : true;
					persist();
				}),
		);
	}
	menu.addSeparator();
	menu.addItem((item) =>
		item
			.setTitle(t().cards.tasks.sortCustomOption)
			.setChecked(custom)
			.setIcon("list-ordered")
			.onClick(() => {
				const modal = new TaskSortModal(
					view.app,
					cfg.sortRules ?? [],
					choices.statuses,
					choices.dateFields,
					(rules) => {
						cfg.sortRules = rules.length ? rules : undefined;
						persist();
					},
				);
				dressModal(modal, tasksExpressive(cfg)).open();
			}),
	);
	return menu;
}

/**
 * The custom-sort modal: an ordered list of rules (field + direction) applied
 * in sequence, plus add / reorder / remove controls. Mirrors the filter modal —
 * edits apply on "Apply", "Clear" empties the list, "Cancel" discards them.
 */
class TaskSortModal extends HearthModal {
	private rules: TaskSortRule[];
	private body: HTMLElement | null = null;

	constructor(
		app: App,
		initial: TaskSortRule[],
		private readonly availableStatuses: string[],
		private readonly availableDateFields: TaskDateSortField[],
		private readonly onSubmit: (rules: TaskSortRule[]) => void,
	) {
		super(app);
		// Clone so Cancel truly discards edits.
		this.rules = initial.map((r) => ({ ...r }));
	}

	/** Sort fields available in this context: status only when the source
	 * exposes status/column values (matching the filter modal), and a date field
	 * only when the tasks carry it — unless a rule already uses it, which must
	 * stay visible or the dropdown would show an empty value. */
	private fields(): TaskSortField[] {
		const used = new Set(this.rules.map((r) => r.field));
		return TASK_SORT_FIELDS.filter((f) => {
			if (f === "status") return this.availableStatuses.length > 0 || used.has(f);
			if (isDateSortField(f)) return this.availableDateFields.includes(f) || used.has(f);
			return true;
		});
	}

	onOpen(): void {
		const { contentEl } = this;
		contentEl.addClass("hearth-tasksort-modal");
		contentEl.createEl("h3", { text: t().cards.tasks.sortTitle });
		contentEl.createEl("p", { cls: "hearth-tasksort-hint", text: t().cards.tasks.sortHint });
		this.body = contentEl.createDiv("hearth-tasksort-body");
		this.renderBody();
		this.renderFooter(contentEl);
	}

	private renderBody(): void {
		const body = this.body;
		if (!body) return;
		body.empty();
		const labels = t().cards.tasks;
		const fieldLabels = labels.sortFields;
		const available = this.fields();

		this.rules.forEach((rule, index) => {
			const row = new Setting(body).setClass("hearth-tasksort-rule");
			row.setName(index === 0 ? labels.sortLevelFirst : labels.sortLevelNext);
			row.addDropdown((d) => {
				for (const f of available) d.addOption(f, fieldLabels[f]);
				d.setValue(rule.field).onChange((v) => {
					rule.field = v as TaskSortField;
				});
			});
			row.addDropdown((d) => {
				d.addOption("asc", labels.sortAscending);
				d.addOption("desc", labels.sortDescending);
				d.setValue(rule.reverse ? "desc" : "asc").onChange((v) => {
					rule.reverse = v === "desc" ? true : undefined;
				});
			});
			row.addExtraButton((b) =>
				b
					.setIcon("chevron-up")
					.setTooltip(labels.sortMoveUp)
					.setDisabled(index === 0)
					.onClick(() => {
						this.moveRule(index, index - 1);
					}),
			);
			row.addExtraButton((b) =>
				b
					.setIcon("chevron-down")
					.setTooltip(labels.sortMoveDown)
					.setDisabled(index === this.rules.length - 1)
					.onClick(() => {
						this.moveRule(index, index + 1);
					}),
			);
			row.addExtraButton((b) =>
				b
					.setIcon("trash-2")
					.setTooltip(labels.sortRemoveRule)
					.onClick(() => {
						this.rules.splice(index, 1);
						this.renderBody();
					}),
			);
		});

		if (!this.rules.length) {
			body.createDiv({ cls: "hearth-tasksort-empty", text: labels.sortEmpty });
		}

		new Setting(body).addButton((b) =>
			b
				.setButtonText(labels.sortAddRule)
				.setIcon("plus")
				.setDisabled(this.rules.length >= available.length)
				.onClick(() => {
					const used = new Set(this.rules.map((r) => r.field));
					const next = available.find((f) => !used.has(f)) ?? available[0];
					this.rules.push({ field: next });
					this.renderBody();
				}),
		);
	}

	private moveRule(from: number, to: number): void {
		if (to < 0 || to >= this.rules.length) return;
		const [item] = this.rules.splice(from, 1);
		this.rules.splice(to, 0, item);
		this.renderBody();
	}

	private renderFooter(parent: HTMLElement): void {
		new Setting(parent)
			.addButton((b) =>
				b
					.setButtonText(t().cards.tasks.filterApply)
					.setCta()
					.onClick(() => {
						this.onSubmit(this.rules);
						this.close();
					}),
			)
			.addButton((b) =>
				b.setButtonText(t().cards.tasks.filterClear).onClick(() => {
					this.rules = [];
					this.renderBody();
				}),
			)
			.addButton((b) => b.setButtonText(t().cards.tasks.cancel).onClick(() => this.close()));
	}

	onClose(): void {
		this.contentEl.empty();
	}
}

// ---- List filter ---------------------------------------------------------

/** Build distinct filter chip choices from every task the card loaded, so the
 * options don't shift as the filter narrows the visible list. `statusOrder`
 * lists status values in their configured order (checkbox states), so their
 * chips follow it instead of the order the tasks happen to be sorted in. */
export function collectTaskFilterChoices(hits: TaskHit[], source: string, statusOrder?: string[]): TaskFilterChoices {
	const statuses: string[] = [];
	const presentPriorities = new Set<TaskPriorityLevel>();
	const contexts: string[] = [];
	const projects: string[] = [];
	const tags: string[] = [];
	const seenStatus = new Set<string>();
	const seenContext = new Set<string>();
	const seenProject = new Set<string>();
	const seenTag = new Set<string>();
	for (const hit of hits) {
		presentPriorities.add(hitPriorityLevel(hit));
		const status = hitStatusValue(hit);
		if (status && !seenStatus.has(status.toLowerCase())) {
			seenStatus.add(status.toLowerCase());
			statuses.push(status);
		}
		// Tags are offered for every source: each one carries them, whether in a
		// task note's frontmatter or as a hashtag in the task line.
		for (const tag of hit.tags ?? []) {
			const key = normalizeFilterTag(tag);
			if (!key || seenTag.has(key)) continue;
			seenTag.add(key);
			tags.push(tag);
		}
		if (source !== "tasknotes") continue;
		for (const context of hit.contexts ?? []) {
			const key = normalizeFilterTag(context);
			if (!key || seenContext.has(key)) continue;
			seenContext.add(key);
			contexts.push(context);
		}
		for (const project of hit.projects ?? []) {
			const key = normalizeFilterTag(project);
			if (!key || seenProject.has(key)) continue;
			seenProject.add(key);
			projects.push(project);
		}
	}
	tags.sort((a, b) => a.localeCompare(b));
	if (statusOrder) {
		const rank = (v: string) => {
			const i = statusOrder.findIndex((s) => s.toLowerCase() === v.toLowerCase());
			return i < 0 ? statusOrder.length : i;
		};
		statuses.sort((a, b) => rank(a) - rank(b));
	}
	// Only the levels that occur, in the canonical highest→none order: a chip
	// that would match nothing is noise, and the row then follows the data.
	const priorities = TASK_PRIORITY_LEVELS.filter((l) => presentPriorities.has(l));
	// Date sorts follow the same rule: offer only a date field the tasks carry
	// somewhere, so a card without scheduled dates has no dead "Scheduled" entry.
	const dateFields: TaskDateSortField[] = [];
	if (hits.some((h) => h.due)) dateFields.push("due");
	if (hits.some((h) => h.scheduled)) dateFields.push("scheduled");
	if (hits.some((h) => h.start)) dateFields.push("start");
	return { source, statuses, priorities, dateFields, contexts, projects, tags };
}

/** A filter button styled like the sort control. Shows "active" when the card
 * carries a filter, and opens a modal to edit it (presets + custom criteria). */
function renderTaskFilterControl(
	view: CardHost,
	parent: HTMLElement,
	cfg: TasksConfig,
	filterChoices: TaskFilterChoices,
	refresh: () => void,
): void {
	const btn = parent.createEl("button", {
		cls: "hearth-tasks-filter",
		attr: { "aria-label": t().cards.tasks.filter, title: t().cards.tasks.filter },
	});
	setIcon(btn, "list-filter");
	btn.createSpan({ cls: "hearth-tasks-filter-label", text: t().cards.tasks.filter });
	if (isTaskFilterActive(cfg.taskFilter)) btn.addClass("is-active");
	btn.addEventListener("click", (e) => {
		e.stopPropagation();
		openTaskFilter(view, cfg, filterChoices, refresh);
	});
}

/** Open the filter dialog for a tasks card. Shared by the filter button and
 * terminal mode's `f`. */
export function openTaskFilter(view: CardHost, cfg: TasksConfig, filterChoices: TaskFilterChoices, refresh: () => void): void {
	const modal = new TaskFilterModal(view.app, cfg.taskFilter ?? {}, filterChoices, (next) => {
		cfg.taskFilter = isTaskFilterActive(next) ? next : undefined;
		void view.plugin.saveData(view.plugin.settings);
		refresh();
	});
	dressModal(modal, tasksExpressive(cfg)).open();
}

/** The order priority chips appear in the filter modal. */
const TASK_PRIORITY_LEVELS: TaskPriorityLevel[] = ["highest", "high", "medium", "low", "lowest", "none"];

/** Paint a filter chip as on or off, and say so for screen readers — the
 * accent fill is the only other cue that a chip is selected. */
function setChipState(chip: HTMLElement, on: boolean): void {
	chip.toggleClass("is-on", on);
	chip.setAttribute("aria-pressed", String(on));
}

/** The filter modal: quick presets across the top, then editable criteria
 * (due, priority, status, text). Edits are applied on "Apply"; "Cancel"
 * discards them and "Clear" empties every field. */
class TaskFilterModal extends HearthModal {
	private working: TaskFilterConfig;
	private body: HTMLElement | null = null;
	/** Re-reads each preset chip's on/off state from `working`. Kept so a chip
	 * or dropdown below can leave the presets showing the truth. */
	private presetSyncs: (() => void)[] = [];

	constructor(
		app: App,
		initial: TaskFilterConfig,
		private readonly filterChoices: TaskFilterChoices,
		private readonly onSubmit: (filter: TaskFilterConfig) => void,
	) {
		super(app);
		// Clone so Cancel truly discards edits.
		this.working = {
			statuses: [...(initial.statuses ?? [])],
			priorities: [...(initial.priorities ?? [])],
			contexts: [...(initial.contexts ?? [])],
			projects: [...(initial.projects ?? [])],
			tags: [...(initial.tags ?? [])],
			due: initial.due,
			text: initial.text,
		};
	}

	onOpen(): void {
		const { contentEl } = this;
		contentEl.addClass("hearth-taskfilter-modal");
		contentEl.createEl("h3", { text: t().cards.tasks.filterTitle });
		this.renderPresets(contentEl);
		this.body = contentEl.createDiv("hearth-taskfilter-body");
		this.renderBody();
		this.renderFooter(contentEl);
	}

	/** Preset chips that fill in the criteria below, then re-render the body.
	 * Each one reads as on while the criteria below still match it, and a
	 * second click takes it back off — a preset you can only apply, never
	 * undo, reads as broken. */
	private renderPresets(parent: HTMLElement): void {
		const labels = t().cards.tasks.filterPresets;
		const row = parent.createDiv("hearth-taskfilter-presets");
		this.presetSyncs = [];
		const preset = (label: string, isOn: () => boolean, apply: (on: boolean) => void) => {
			const chip = row.createDiv({
				cls: "hearth-taskfilter-chip",
				attr: { role: "button", tabindex: "0" },
				text: label,
			});
			const sync = () => setChipState(chip, isOn());
			sync();
			this.presetSyncs.push(sync);
			const activate = (e: Event) => {
				e.preventDefault();
				apply(!isOn());
				this.renderBody();
				this.syncPresets();
			};
			chip.addEventListener("click", activate);
			chip.addEventListener("keydown", (e: KeyboardEvent) => {
				if (e.key === "Enter" || e.key === " ") activate(e);
			});
		};
		const duePreset = (label: string, value: TaskDueFilter) =>
			preset(label, () => this.working.due === value, (on) => {
				this.working.due = on ? value : undefined;
			});
		duePreset(labels.overdue, "overdue");
		duePreset(labels.today, "today");
		duePreset(labels.week, "week");
		preset(
			labels.highPriority,
			() => {
				const levels = [...(this.working.priorities ?? [])].sort();
				return levels.length === 2 && levels[0] === "high" && levels[1] === "highest";
			},
			(on) => {
				this.working.priorities = on ? ["highest", "high"] : undefined;
			},
		);
		duePreset(labels.noDate, "noDate");
	}

	private syncPresets(): void {
		for (const sync of this.presetSyncs) sync();
	}

	/** The editable criteria; rebuilt whenever a preset or toggle changes them. */
	private renderBody(): void {
		const body = this.body;
		if (!body) return;
		body.empty();
		const labels = t().cards.tasks;

		// Date constraint (a dropdown; "" = any). Matches either of a task's
		// dates — see `taskMatchesFilter`.
		new Setting(body).setName(labels.filterDue).setDesc(labels.filterDueDesc).addDropdown((d) => {
			d.addOption("", labels.filterDueAny);
			d.addOption("overdue", labels.filterPresets.overdue);
			d.addOption("today", labels.filterPresets.today);
			d.addOption("week", labels.filterPresets.week);
			d.addOption("hasDate", labels.filterDueHasDate);
			d.addOption("noDate", labels.filterPresets.noDate);
			d.setValue(this.working.due ?? "");
			d.onChange((v) => {
				this.working.due = v ? (v as TaskDueFilter) : undefined;
				this.syncPresets();
			});
		});

		// Priority buckets (multi-select chips).
		const prioRow = new Setting(body).setName(labels.filterPriority).setClass("hearth-taskfilter-row");
		const prioHost = prioRow.controlEl.createDiv("hearth-taskfilter-chips");
		const levels = this.filterChoices.priorities.length
			? this.filterChoices.priorities
			: TASK_PRIORITY_LEVELS;
		for (const level of levels) {
			this.toggleChip(prioHost, labels.filterPriorityLevels[level], () => (this.working.priorities ?? []).includes(level), () => {
				const set = new Set(this.working.priorities ?? []);
				if (set.has(level)) set.delete(level);
				else set.add(level);
				this.working.priorities = set.size ? [...set] : undefined;
			});
		}

		// Status/column chips (only when the source exposes statuses).
		const statuses = this.chipOptions(this.filterChoices.statuses, this.working.statuses);
		if (statuses.length) {
			const statusRow = new Setting(body).setName(labels.filterStatus).setClass("hearth-taskfilter-row");
			const statusHost = statusRow.controlEl.createDiv("hearth-taskfilter-chips");
			for (const status of statuses) {
				this.toggleChip(statusHost, status, () => (this.working.statuses ?? []).some((s) => s.toLowerCase() === status.toLowerCase()), () => {
					const cur = this.working.statuses ?? [];
					const has = cur.some((s) => s.toLowerCase() === status.toLowerCase());
					const next = has ? cur.filter((s) => s.toLowerCase() !== status.toLowerCase()) : [...cur, status];
					this.working.statuses = next.length ? next : undefined;
				});
			}
		}

		if (this.filterChoices.source === "tasknotes") {
			const contexts = this.chipOptions(this.filterChoices.contexts, this.working.contexts);
			if (contexts.length) {
				const contextRow = new Setting(body).setName(labels.filterContexts).setClass("hearth-taskfilter-row");
				const contextHost = contextRow.controlEl.createDiv("hearth-taskfilter-chips");
				for (const context of contexts) {
					this.toggleTagChip(contextHost, context, () => this.working.contexts, (next) => {
						this.working.contexts = next;
					});
				}
			}

			const projects = this.chipOptions(this.filterChoices.projects, this.working.projects);
			if (projects.length) {
				const projectRow = new Setting(body).setName(labels.filterProjects).setClass("hearth-taskfilter-row");
				const projectHost = projectRow.controlEl.createDiv("hearth-taskfilter-chips");
				for (const project of projects) {
					this.toggleTagChip(projectHost, project, () => this.working.projects, (next) => {
						this.working.projects = next;
					});
				}
			}
		}

		// Tags present on the card's tasks. Offered for every source — TaskNotes
		// reads the task note's tags, checkbox and Kanban tasks their inline
		// hashtags.
		const tags = this.chipOptions(this.filterChoices.tags, this.working.tags);
		if (tags.length) {
			const tagRow = new Setting(body).setName(labels.filterTags).setClass("hearth-taskfilter-row");
			const tagHost = tagRow.controlEl.createDiv("hearth-taskfilter-chips");
			for (const tag of tags) {
				this.toggleTagChip(tagHost, tag, () => this.working.tags, (next) => {
					this.working.tags = next;
				}, filterHashtagLabel);
			}
		}

		// Free-text substring.
		new Setting(body).setName(labels.filterText).addText((txt) => {
			txt.setPlaceholder(labels.filterTextPlaceholder).setValue(this.working.text ?? "");
			txt.onChange((v) => (this.working.text = v.trim() || undefined));
		});
	}

	/** Values to offer as chips: those the card's tasks actually use, plus any
	 * the working filter still selects that no longer appear. Without the second
	 * group a filter kept from an earlier state would hide tasks with no chip
	 * left to switch it off. */
	private chipOptions(available: string[], selected: string[] | undefined): string[] {
		const out = [...available];
		const seen = new Set(out.map((v) => normalizeFilterTag(v)));
		for (const value of selected ?? []) {
			const key = normalizeFilterTag(value);
			if (seen.has(key)) continue;
			seen.add(key);
			out.push(value);
		}
		return out;
	}

	/** Multi-select chip for a multi-valued dimension — TaskNotes contexts and
	 * projects, or tags — matched wikilink- and "#"-insensitively. `labelOf`
	 * picks how the value reads on the chip (a project shows its note name, a
	 * tag its whole path). */
	private toggleTagChip(
		host: HTMLElement,
		value: string,
		read: () => string[] | undefined,
		write: (next: string[] | undefined) => void,
		labelOf: (value: string) => string = filterTagLabel,
	): void {
		const label = labelOf(value);
		const bare = value.trim().replace(/^#/, "").replace(/^\[\[/, "").replace(/\]\]$/, "").split("|")[0].trim();
		this.toggleChip(
			host,
			label,
			() => (read() ?? []).some((v) => normalizeFilterTag(v) === normalizeFilterTag(value)),
			() => {
				const cur = read() ?? [];
				const has = cur.some((v) => normalizeFilterTag(v) === normalizeFilterTag(value));
				const next = has
					? cur.filter((v) => normalizeFilterTag(v) !== normalizeFilterTag(value))
					: [...cur, value];
				write(next.length ? next : undefined);
			},
			label.replace(/^#/, "") !== bare ? bare : undefined,
		);
	}

	/** A single multi-select chip: reflects `isOn()` and flips it on click.
	 * Rendered as a `div[role=button]` rather than a real `<button>` so themes
	 * that restyle every `.modal button` (notably Prism's transparent
	 * non-CTA rule) cannot erase the selected fill. */
	private toggleChip(
		host: HTMLElement,
		label: string,
		isOn: () => boolean,
		flip: () => void,
		title?: string,
	): void {
		const chip = host.createDiv({
			cls: "hearth-taskfilter-chip",
			attr: {
				role: "button",
				tabindex: "0",
				...(title ? { title } : {}),
			},
			text: label,
		});
		setChipState(chip, isOn());
		const activate = (e: Event) => {
			e.preventDefault();
			e.stopPropagation();
			flip();
			setChipState(chip, isOn());
			this.syncPresets();
		};
		chip.addEventListener("click", activate);
		chip.addEventListener("keydown", (e: KeyboardEvent) => {
			if (e.key === "Enter" || e.key === " ") activate(e);
		});
	}

	private renderFooter(parent: HTMLElement): void {
		new Setting(parent)
			.addButton((b) =>
				b
					.setButtonText(t().cards.tasks.filterApply)
					.setCta()
					.onClick(() => {
						this.onSubmit(this.working);
						this.close();
					}),
			)
			.addButton((b) =>
				b.setButtonText(t().cards.tasks.filterClear).onClick(() => {
					this.working = {};
					this.renderBody();
					this.syncPresets();
				}),
			)
			.addButton((b) => b.setButtonText(t().cards.tasks.cancel).onClick(() => this.close()));
	}

	onClose(): void {
		this.contentEl.empty();
	}
}

/** What a tasks card has to show: its tasks and what came with them, or the
 * message explaining why it has none to show. Shared by the graphical card and
 * its terminal-mode text form. */
export type TaskLoad =
	| { kind: "message"; icon: string; text: string }
	| {
			kind: "ok";
			source: string;
			/** Every task, sorted, before the list's filter and cap. */
			hits: TaskHit[];
			/** The Kanban board's columns, in board order (Kanban source only). */
			boardColumns?: string[];
			filterChoices: TaskFilterChoices;
			today: string;
			/** The status a reopened TaskNotes task goes back to: the first open
			 * status present, else none. */
			openStatus: string;
	  };

/** Collect and sort a card's tasks from its source. */
export async function loadTasks(view: CardHost, cfg: TasksConfig): Promise<TaskLoad> {
	const source = cfg.source ?? "checkbox";

	if (source === "obsidian-tasks" && !tasksPluginEnabled(view.app)) {
		return { kind: "message", icon: "list-todo", text: t().cards.empty.tasksPluginEnable };
	}

	let hits: TaskHit[];
	let boardColumns: string[] | undefined;
	if (source === "tasknotes") {
		if (!view.app.plugins.enabledPlugins.has(TASKNOTES_PLUGIN_ID)) {
			return { kind: "message", icon: "list-todo", text: t().cards.empty.tasksEnable };
		}
		hits = collectTaskNotesTasks(view, cfg);
	} else if (source === "kanban") {
		const board = await collectKanbanTasks(view, cfg);
		if (!board.file) return { kind: "message", icon: "list-todo", text: t().cards.empty.kanbanNoBoard };
		hits = board.hits;
		boardColumns = board.columns.map((c) => c.heading);
	} else if (source === "obsidian-tasks") {
		hits = await collectTasksPluginTasks(view, cfg);
	} else {
		hits = await collectCheckboxTasks(view, cfg);
	}

	sortTasks(hits, cfg);

	const today: string = moment().format("YYYY-MM-DD");

	// Distinct filter values present, offered as chips (computed from all hits
	// so the choices don't shift as the filter narrows the list or the board).
	const filterChoices = collectTaskFilterChoices(
		hits,
		source,
		source === "checkbox"
			? checkboxStatuses(cfg).map((s) => s.label)
			: source === "obsidian-tasks"
				? tasksPluginStatuses(view.app).map((s) => s.label)
				: undefined,
	);

	// The card's "open" status for TaskNotes tasks: the first non-done status
	// value present. Used when a list checkbox reopens a completed task, so it
	// returns to a real open status (e.g. "open") rather than being cleared.
	// Falls back to empty (no status = open) when the card has none to offer.
	const openStatus = hits.find((h) => !h.done && h.status)?.status ?? "";
	return { kind: "ok", source, hits, boardColumns, filterChoices, today, openStatus };
}

/** The board layout's cards: every task, thinned by the card's filter. The
 * columns stay whatever the filter does, so a filter set in one layout still
 * means the same thing after switching to the other. */
export function boardTasks(cfg: TasksConfig, hits: TaskHit[], today: string, showDone?: boolean): TaskHit[] {
	const visible = cfg.showCompleted || showDone ? hits : hits.filter((h) => !h.done);
	return isTaskFilterActive(cfg.taskFilter)
		? visible.filter((h) => taskMatchesFilter(asTaskFilterHit(h), cfg.taskFilter as TaskFilterConfig, today))
		: visible;
}

/** The list layout's tasks: completed ones hidden unless asked for, the
 * card's filter applied, then capped to the card's count. */
export function listTasks(cfg: TasksConfig, hits: TaskHit[], today: string, showDone?: boolean): TaskHit[] {
	const limit = cfg.count && cfg.count > 0 ? cfg.count : 10;
	return matrixTasks(cfg, hits, today, showDone).slice(0, limit);
}

/** The list's tasks before its cap — completed ones hidden unless asked for,
 * the card's filter applied — which is exactly what the matrix shows: a
 * quadrant that silently lost tasks to a count meant for one list would
 * misreport itself. */
export function matrixTasks(cfg: TasksConfig, hits: TaskHit[], today: string, showDone?: boolean): TaskHit[] {
	let list = cfg.showCompleted || showDone ? hits : hits.filter((h) => !h.done);
	if (isTaskFilterActive(cfg.taskFilter)) {
		const filter = cfg.taskFilter as TaskFilterConfig;
		list = list.filter((h) => taskMatchesFilter(asTaskFilterHit(h), filter, today));
	}
	return list;
}

/** Whether a task's box is ticked: a recurring task shows today's occurrence,
 * every other task its own done state. */
export function taskChecked(cfg: TasksConfig, hit: TaskHit, today: string): boolean {
	// The same branches, in the same order, as the checkbox `renderTaskRow` draws.
	if (hit.linkedFile && hit.recurrence && taskMetaEnabled(cfg, hit)) return (hit.completeInstances ?? []).includes(today);
	if (hit.line >= 0 && hit.recurrence && taskMetaEnabled(cfg, hit)) return hit.doneDate === today;
	if (hit.line >= 0) return hit.done;
	if (hit.recurrence) return (hit.completeInstances ?? []).includes(today);
	return hit.done;
}

/**
 * Tick or untick a task the way its list checkbox does, whatever its source:
 * a Tasks-plugin task goes through the plugin's own toggle command (so
 * recurrence and done dates follow the vault's task format), a recurring task
 * completes (or reopens) today's occurrence, a line task toggles its checkbox
 * (keeping the ✅ date in step where metadata is managed), and a TaskNotes
 * task moves between its done status and `openStatus`.
 */
export function toggleTask(
	view: CardHost,
	cfg: TasksConfig,
	hit: TaskHit,
	today: string,
	openStatus: string,
	refresh: () => void,
): void {
	const onDisk = (ok: boolean) => {
		if (!ok) new Notice(t().notices.taskChangedOnDisk);
		refresh();
	};
	if ((cfg.source ?? "checkbox") === "obsidian-tasks" && hit.line >= 0) {
		void toggleTasksPluginTask(view, hit.file, hit.line, hit.text).then(onDisk);
		return;
	}
	if (hit.linkedFile && hit.recurrence && taskMetaEnabled(cfg, hit)) {
		const done = (hit.completeInstances ?? []).includes(today);
		void (done ? uncompleteRecurringInstance(view, hit, hit.linkedFile) : completeRecurringInstance(view, hit, hit.linkedFile)).then(refresh);
	} else if (hit.line >= 0 && hit.recurrence && taskMetaEnabled(cfg, hit)) {
		void setLineRecurringInstanceDone(view, hit, hit.doneDate !== today).then(onDisk);
	} else if (hit.line >= 0) {
		void setKanbanCardDone(view, hit, !hit.done, taskMetaEnabled(cfg, hit)).then(onDisk);
	} else if (hit.recurrence) {
		const done = (hit.completeInstances ?? []).includes(today);
		void (done ? uncompleteRecurringInstance(view, hit) : completeRecurringInstance(view, hit)).then(refresh);
	} else {
		const value = hit.done ? openStatus : doneWriteValue(view, cfg);
		void setTaskNotesStatus(view, cfg, hit, value).then(refresh);
	}
}

async function loadAndRenderTasks(
	view: CardHost,
	cfg: TasksConfig,
	container: HTMLElement,
	refresh: () => void,
): Promise<void> {
	// Two vault events can start two loads; only the last one may draw, or the
	// card ends up with two strips and one lost disposer.
	const seq = (taskRenderSeq.get(container) ?? 0) + 1;
	taskRenderSeq.set(container, seq);
	disposeTaskTabStrip(container);
	container.empty();
	const load = await loadTasks(view, cfg);
	if (taskRenderSeq.get(container) !== seq) return;
	if (load.kind === "message") {
		emptyState(container, load.icon, load.text);
		if ((cfg.source ?? "checkbox") === "obsidian-tasks") {
			renderTasksPluginMissing(view, cfg, container, refresh);
		}
		return;
	}
	renderTasksContent(view, cfg, container, refresh, load);
}

/**
 * Draw the card body from tasks already loaded: the tab strip (list and
 * kanban only) over the layout's own content. Tab clicks come back here with
 * the same `load` — no vault read, no saveData — so switching a tab only
 * re-resolves and redraws.
 */
function renderTasksContent(
	view: CardHost,
	cfg: TasksConfig,
	container: HTMLElement,
	refresh: () => void,
	load: Extract<TaskLoad, { kind: "ok" }>,
): void {
	const { source, hits, boardColumns, filterChoices, today, openStatus } = load;

	// Rows of tabs above the tasks (#481): resolved once per draw against the
	// hits already on hand, hiding what the rows don't let through before the
	// layout sees them. The matrix keeps its own priorities and ignores rows.
	const layout = cfg.layout ?? "list";
	// A row whose facet the source cannot answer (a project row on a checkbox
	// card after switching sources) would render as one meaningless "All" tab,
	// so it is left out until a supported facet is picked for it.
	const facets = taskTabFacets(cfg.source);
	const rows =
		layout === "matrix" ? undefined : cfg.tabRows?.filter((row) => facets.includes(row.facet));
	let tabsNarrow = false;
	// A done status tab is an explicit request for the completed tasks the
	// card hides by default.
	let showDone = false;
	let shown = hits;
	if (rows?.length) {
		const facts = hits.map(taskTabFacts);
		const resolved = resolveTaskTabRows(
			facts,
			rows,
			taskTabBaseMask(hits, cfg, today),
			taskTabStatusOrder(view, cfg, boardColumns),
			cfg.showCompleted === true,
		);
		const mask = taskTabMask(facts, resolved);
		tabsNarrow = resolved.some((entry) => entry.active !== TASK_TAB_ALL);
		showDone = taskTabRevealsDone(facts, resolved);
		shown = hits.filter((_, i) => mask[i] ?? false);
		const redraw = (row: TaskTabRow, id: string, refocus: number | null) => {
			// View state, not vault state: remember the choice and redraw from
			// the loaded hits without touching the vault or data.json.
			setTaskTabChoice(row, id);
			const scroll = captureTasksScroll(container);
			disposeTaskTabStrip(container);
			container.empty();
			renderTasksContent(view, cfg, container, refresh, load);
			restoreTasksScroll(container, scroll);
			if (refocus !== null) {
				const rowEl = container.querySelectorAll(".hearth-tasktab-row")[refocus];
				rowEl?.querySelector<HTMLElement>(".hearth-tasktab.is-active")?.focus();
			}
		};
		const dispose = renderTaskTabStrip(container, resolved, redraw);
		taskTabStripDisposers.set(container, [dispose]);
	}

	if (layout === "kanban") {
		// The filter control (and TaskNotes' quick-add) sit top-right over the
		// board, revealed on hover — as they are in the list layout. Sorting is
		// per column and handled inside renderTaskKanban.
		const actions = resolveTaskActionsHost(view, container);
		renderTaskFilterControl(view, actions, cfg, filterChoices, refresh);
		if (source === "tasknotes") taskNotesAddButton(view, actions);
		if (source === "obsidian-tasks") tasksPluginAddButton(view, cfg, actions);
		renderTaskKanban(view, cfg, boardTasks(cfg, shown, today, showDone), container, refresh, boardColumns);
		return;
	}

	if (layout === "matrix") {
		// The matrix sorts and filters like the list (it is a list split four
		// ways), so it gets the list's controls.
		renderTasksListHeader(view, cfg, filterChoices, boardColumns, container, refresh);
		renderTaskMatrix(view, cfg, matrixTasks(cfg, shown, today), container, refresh, today, openStatus);
		return;
	}

	const list = listTasks(cfg, shown, today, showDone);

	// The list's sort/filter/add controls — docked into the card's title header
	// when it has one, otherwise floating over the card's corner. Rendered even
	// when empty so the controls stay reachable.
	renderTasksListHeader(view, cfg, filterChoices, boardColumns, container, refresh);

	if (list.length === 0) {
		const empty =
			tabsNarrow || isTaskFilterActive(cfg.taskFilter)
				? t().cards.empty.tasksNoMatch
				: t().cards.empty.tasksEmpty;
		emptyState(container, "list-todo", empty);
		return;
	}

	const listEl = container.createDiv("hearth-list hearth-tasks");
	for (const hit of list) renderTaskRow(view, cfg, listEl, hit, today, refresh, openStatus);
}

/** The "+" control for a Tasks-plugin card: the plugin's own create dialog,
 * writing into the card's destination note. */
function tasksPluginAddButton(view: CardHost, cfg: TasksConfig, parent: HTMLElement): void {
	const btn = parent.createEl("button", {
		cls: "hearth-task-add",
		attr: { "aria-label": t().cards.tasks.createNewTask, title: t().cards.tasks.createNewTask },
	});
	setIcon(btn, "plus");
	btn.addEventListener("click", (e) => {
		e.stopPropagation();
		void createTasksPluginTask(view, cfg);
	});
}

function renderTaskRow(
	view: CardHost,
	cfg: TasksConfig,
	listEl: HTMLElement,
	hit: TaskHit,
	today: string,
	refresh: () => void,
	openStatus: string,
): void {
	const row = listEl.createDiv("hearth-list-item hearth-task");
	row.toggleClass("is-done", hit.done);

	const isTasksPlugin = (cfg.source ?? "checkbox") === "obsidian-tasks";
	if (isTasksPlugin && hit.line >= 0) {
		// The plugin owns the toggle semantics (custom statuses, recurrence,
		// done dates in the vault's task format): the checkbox goes through it.
		const check = row.createEl("input", {
			cls: "hearth-task-check",
			attr: { type: "checkbox" },
		});
		check.checked = hit.done;
		check.addEventListener("click", (e) => e.stopPropagation());
		check.addEventListener("change", () => {
			void toggleTasksPluginTask(view, hit.file, hit.line, hit.text).then((ok) => {
				if (!ok) new Notice(t().notices.taskChangedOnDisk);
				refresh();
			});
		});
	} else if (hit.linkedFile && hit.recurrence && taskMetaEnabled(cfg, hit)) {
		// Recurring card linked to a note: complete per-occurrence in the note's
		// frontmatter (complete_instances + next scheduled), TaskNotes-style.
		renderRecurringCheckbox(view, hit, today, row, refresh, hit.linkedFile);
	} else if (hit.line >= 0 && hit.recurrence && taskMetaEnabled(cfg, hit)) {
		// Recurring checkbox / Kanban task: complete per-occurrence (stamp today's
		// ✅ and roll the date forward), resetting to open on its next date rather
		// than retiring the line.
		renderLineRecurringCheckbox(view, hit, today, row, refresh);
	} else if (hit.line >= 0) {
		const check = row.createEl("input", {
			cls: "hearth-task-check",
			attr: { type: "checkbox" },
		});
		check.checked = hit.done;
		check.addEventListener("click", (e) => e.stopPropagation());
		check.addEventListener("change", () => {
			// Keep the ✅ done date in sync only when metadata is managed for this
			// task (checkbox tasks by default, Kanban cards in extended mode); a
			// plain task stays plain.
			const done = check.checked;
			const ext = taskMetaEnabled(cfg, hit);
			void setKanbanCardDone(view, hit, done, ext).then((ok) => {
				if (!ok) new Notice(t().notices.taskChangedOnDisk);
				refresh();
			});
		});
	} else if (hit.recurrence) {
		// Recurring TaskNotes tasks complete per-occurrence (complete_instances +
		// next scheduled), not by flipping status — a checkbox does that without
		// needing a status column to drag into.
		renderRecurringCheckbox(view, hit, today, row, refresh);
	} else {
		// Non-recurring TaskNotes task: a completion checkbox, matching the
		// recurring case so the list reads consistently instead of mixing
		// checkboxes with text status badges (#111). Checking sets the done
		// status; unchecking restores the card's open status — mirroring how
		// completing a TaskNotes task moves it to the next/done status.
		renderTaskNotesCheckbox(view, cfg, hit, row, refresh, openStatus);
	}

	// Two groups on the one row: the title (with whatever sits beside it) holds
	// the left and is the only part allowed to shrink, and every other chip
	// gathers at the right edge. Grouping them is what keeps a task to a single
	// line — a long title ellipsizes instead of pushing the chips onto a line of
	// their own (#156). The card's configured field order still reads
	// left-to-right, since a list draws all its chips into the one meta group.
	const main = row.createDiv("hearth-task-main");
	const meta = row.createDiv("hearth-task-metas");
	const label = main.createDiv({ cls: "hearth-list-label hearth-task-text" });
	fillTaskText(view, label, hit.text || hit.file.basename, hit.file.path);
	// The description is the one field that gets its own line, so it goes to the
	// row itself rather than into either group.
	renderTaskFields(view, cfg, hit, { inline: main, meta, block: row, root: row }, today, "list", refresh);

	const open = () => void openTask(view, cfg, hit, refresh);
	row.addEventListener("click", open);
	makeClickable(row, open, hit.text || hit.file.basename);
	// Line-based tasks (Kanban cards and plain checkboxes) get the right-click
	// menu; checkboxes get the edit-details item, Kanban also convert/delete.
	// Tasks-plugin tasks get the plugin's own edit dialog instead of Hearth's
	// metadata editor, so the note keeps the vault's task format.
	if (hit.line >= 0) {
		if (isTasksPlugin) attachTasksPluginCardMenu(view, cfg, hit, row, refresh);
		else attachKanbanCardMenu(view, cfg, hit, row, refresh);
	}
}

/** A Kanban board: tasks grouped into status columns, draggable between them.
 * For checkbox tasks the columns are To do / Done; for TaskNotes they're the
 * distinct status values (plus the configured "done" value). Dropping a task in
 * a column writes the new state back to the file. */
/** One column of a tasks board. */
export interface TaskBoardColumn {
	key: string;
	label: string;
	hits: TaskHit[];
	statusSymbol?: string;
	statusDone?: boolean;
}

/**
 * A tasks card's board: its columns — board headings, checkbox statuses or
 * TaskNotes statuses, in the user's order and with their cards sorted — and
 * everything that can be done to them. Built once per draw; shared by the
 * graphical board and terminal mode's text board, so both move a card, hide a
 * column or mark a done column the same way.
 */
export interface TaskBoard {
	source: string;
	/** Every column, hidden ones included, in display order. */
	columns: TaskBoardColumn[];
	/** The columns shown. */
	visible: TaskBoardColumn[];
	/** Kanban-source columns that complete the cards landing in them. */
	doneColumns: Set<string>;
	/** Move a card into a column and write the change back. */
	moveTo: (hit: TaskHit, col: TaskBoardColumn) => void;
	/** Put column `fromKey` where `toKey` is. */
	reorder: (fromKey: string, toKey: string) => void;
	hideColumn: (key: string) => void;
	toggleDoneColumn: (col: TaskBoardColumn) => void;
	/** A column's own sort override, when it has one. */
	columnSort: (col: TaskBoardColumn) => SortState;
	setColumnSort: (col: TaskBoardColumn, next: SortState) => void;
}

export function taskBoard(
	view: CardHost,
	cfg: TasksConfig,
	hits: TaskHit[],
	refresh: () => void,
	boardColumns?: string[],
): TaskBoard {

	const source = cfg.source ?? "checkbox";
	const doneValue = taskNotesDoneValue(view.plugin.settings, cfg);

	// Build the ordered list of columns and assign each hit to one.
	type Column = TaskBoardColumn;
	const columns: Column[] = [];
	const columnFor = new Map<string, Column>();
	const ensure = (key: string, label: string): Column => {
		let col = columnFor.get(key);
		if (!col) {
			col = { key, label, hits: [] };
			columnFor.set(key, col);
			columns.push(col);
		}
		return col;
	};

	if (source === "kanban") {
		// Columns are the board's own headings, kept in board order — including
		// empty lanes, so a card can be dragged into a column that has no cards
		// yet. Cards whose heading somehow isn't listed fall into "No status".
		for (const heading of boardColumns ?? []) ensure(heading.toLowerCase(), heading);
		for (const hit of hits) {
			const key = (hit.boardColumn ?? "").trim().toLowerCase();
			const col = columnFor.get(key) ?? ensure(t().cards.tasks.noStatus.toLowerCase(), t().cards.tasks.noStatus);
			col.hits.push(hit);
		}
	} else if (source === "checkbox" || source === "obsidian-tasks") {
		// One column per status: the card's configured set for plain checkboxes,
		// the plugin's own registry (built-ins plus custom statuses) for the
		// Tasks-plugin source. Cards whose symbol isn't in the set fall into a
		// column of their own so nothing is hidden.
		const statuses =
			source === "obsidian-tasks"
				? tasksPluginStatuses(view.app)
				: checkboxStatuses(cfg).map((s) => ({ symbol: s.symbol, label: s.label, done: !!s.done }));
		for (const s of statuses) {
			const col = ensure(s.symbol.toLowerCase(), s.label);
			col.statusSymbol = s.symbol;
			col.statusDone = !!s.done;
		}
		for (const hit of hits) {
			const sym = hit.checkboxStatus ?? (hit.done ? "x" : " ");
			let col = columnFor.get(sym.toLowerCase());
			if (!col) {
				col = ensure(sym.toLowerCase(), sym === " " ? t().cards.tasks.toDo : sym);
				col.statusSymbol = sym;
				col.statusDone = hit.done;
			}
			col.hits.push(hit);
		}
	} else {
		// Collect the statuses actually present, then make sure a "done" column
		// exists so tasks can be completed by dragging.
		for (const hit of hits) {
			const status = (hit.status ?? "").trim() || t().cards.tasks.noStatus;
			ensure(status.toLowerCase(), status).hits.push(hit);
		}
		if (!columnFor.has(doneValue.toLowerCase())) ensure(doneValue.toLowerCase(), doneValue);
		// Keep the done column last.
		columns.sort((a, b) => {
			const ad = a.key === doneValue.toLowerCase() ? 1 : 0;
			const bd = b.key === doneValue.toLowerCase() ? 1 : 0;
			return ad - bd || a.label.localeCompare(b.label);
		});
	}

	// Apply the user's saved column order (unlisted keys keep their default
	// position after the listed ones, since sort is stable).
	const order = cfg.kanbanOrder;
	if (order && order.length) {
		const rank = (k: string) => {
			const i = order.indexOf(k);
			return i < 0 ? Number.MAX_SAFE_INTEGER : i;
		};
		columns.sort((a, b) => rank(a.key) - rank(b.key));
	}

	const persist = () => void view.plugin.saveData(view.plugin.settings);
	const hidden = new Set(cfg.kanbanHidden ?? []);
	const visible = columns.filter((c) => !hidden.has(c.key));
	// Columns that auto-complete cards landing in them (Kanban source only).
	const doneColumns = new Set(cfg.kanbanDoneColumns ?? []);
	const extended = cfg.kanbanExtended ?? false;

	// Reorder columns by dragging their headers; persists the full key order.
	const reorder = (fromKey: string, toKey: string) => {
		if (fromKey === toKey) return;
		const keys = columns.map((c) => c.key);
		const fi = keys.indexOf(fromKey);
		const ti = keys.indexOf(toKey);
		if (fi < 0 || ti < 0) return;
		keys.splice(ti, 0, keys.splice(fi, 1)[0]);
		cfg.kanbanOrder = keys;
		persist();
		refresh();
	};

	const hideColumn = (key: string) => {
		cfg.kanbanHidden = [...new Set([...(cfg.kanbanHidden ?? []), key])];
		persist();
		refresh();
	};

	// Toggle a column as a "done column". Turning it on also completes the cards
	// already sitting in it (one batched write); future drops/adds complete
	// automatically via moveTo/addKanbanCard.
	const toggleDoneColumn = (col: Column) => {
		const set = new Set(cfg.kanbanDoneColumns ?? []);
		const turningOn = !set.has(col.key);
		if (turningOn) set.add(col.key);
		else set.delete(col.key);
		cfg.kanbanDoneColumns = set.size ? [...set] : undefined;
		persist();
		const undone = col.hits.filter((h) => !h.done);
		if (turningOn && undone.length) {
			void markCardsDone(view, undone, extended ? moment().format("YYYY-MM-DD") : undefined).then(refresh);
		} else refresh();
	};

	const today: string = moment().format("YYYY-MM-DD");

	// Move a dragged task into a target column and persist the change.
	const moveTo = (hit: TaskHit, col: Column) => {
		if (source === "obsidian-tasks") {
			// Read-only board: dragging between statuses would need to rewrite
			// the line through the plugin (whose toggle only flips done state),
			// so the board offers no move — columns group, they don't accept.
			return;
		}
		if (source === "kanban") {
			// Relocate the card's checkbox line under the target heading in the
			// board note. A card's done state normally stays as-is (column and
			// completion are independent), but a column marked as a "done column"
			// completes the card as it lands.
			if ((hit.boardColumn ?? "") === col.label) return;
			const markDone = doneColumns.has(col.key) || undefined;
			const doneDate = markDone && extended ? today : undefined;
			void moveKanbanCard(view, hit, col.label, markDone, doneDate).then((ok) => {
				if (!ok) new Notice(t().notices.taskChangedOnDisk);
				refresh();
			});
		} else if (source === "checkbox") {
			// Write the target column's status symbol onto the checkbox; stamp/clear
			// the ✅ done date to match when metadata is managed.
			const symbol = col.statusSymbol ?? (col.statusDone ? "x" : " ");
			if ((hit.checkboxStatus ?? (hit.done ? "x" : " ")) === symbol) return;
			void setCheckboxSymbol(view, hit, symbol, !!col.statusDone, cfg.checkboxExtended ?? true).then((ok) => {
				if (!ok) new Notice(t().notices.taskChangedOnDisk);
				refresh();
			});
		} else {
			// Recurring TaskNotes tasks complete per-occurrence, not by status:
			// dragging one into the "done" column marks today's instance done and
			// advances its scheduled date instead of setting status=done (which
			// would wrongly retire the whole recurring task).
			if (hit.recurrence && col.key === doneValue.toLowerCase()) {
				void completeRecurringInstance(view, hit).then(refresh);
				return;
			}
			const value = col.label === t().cards.tasks.noStatus ? "" : col.label;
			void setTaskNotesStatus(view, cfg, hit, value).then(refresh);
		}
	};

	// Each column sorts independently from its own header, falling back to the
	// card's global sort when it has no override of its own.
	const globalKey: SortKey = cfg.sortKey ?? "smart";
	const globalReverse = !!cfg.sortReverse;
	for (const col of visible) {
		const colSort = cfg.kanbanColumnSort?.[col.key] ?? {};
		// A column with its own override sorts by that; otherwise it follows the
		// card's global sort — the custom rule list when set, else the simple key.
		if (colSort.key || colSort.reverse) {
			sortHits(col.hits, colSort.key ?? globalKey, colSort.reverse ?? globalReverse, source);
		} else {
			sortTasks(col.hits, cfg);
		}
	}

	return {
		source,
		columns,
		visible,
		doneColumns,
		moveTo,
		reorder,
		hideColumn,
		toggleDoneColumn,
		columnSort: (col) => cfg.kanbanColumnSort?.[col.key] ?? {},
		setColumnSort: (col, next) => {
			const map = { ...(cfg.kanbanColumnSort ?? {}) };
			if (!next.key && !next.reverse) delete map[col.key];
			else map[col.key] = next;
			cfg.kanbanColumnSort = Object.keys(map).length ? map : undefined;
			persist();
			refresh();
		},
	};
}

function renderTaskKanban(
	view: CardHost,
	cfg: TasksConfig,
	hits: TaskHit[],
	container: HTMLElement,
	refresh: () => void,
	boardColumns?: string[],
): void {
	const model = taskBoard(view, cfg, hits, refresh, boardColumns);
	const { source, visible, doneColumns, moveTo, reorder, hideColumn, toggleDoneColumn } = model;
	const today: string = moment().format("YYYY-MM-DD");
	// The Tasks-plugin board groups by the plugin's statuses but accepts no
	// drops: moving a task would need the plugin's own write path (its toggle
	// only flips done state), so columns group — they don't take cards.
	const readOnlyBoard = source === "obsidian-tasks";
	const board = container.createDiv("hearth-kanban");
	if (readOnlyBoard) board.addClass("is-readonly");

	for (const col of visible) {
		const colSort = model.columnSort(col);

		const colEl = board.createDiv("hearth-kanban-col");
		colEl.toggleClass("is-done-col", doneColumns.has(col.key) || !!col.statusDone);
		const head = colEl.createDiv("hearth-kanban-col-head");
		const titleEl = head.createSpan({ cls: "hearth-kanban-col-title", text: col.label });
		// Kanban source: double-click the title to rename the board column.
		if (source === "kanban") {
			titleEl.setAttribute("title", t().cards.tasks.renameColumnHint);
			titleEl.addEventListener("dblclick", (e) => {
				e.preventDefault();
				e.stopPropagation();
				startColumnRename(view, cfg, head, titleEl, col.label, refresh);
			});
		}
		head.createSpan({ cls: "hearth-kanban-col-count", text: String(col.hits.length) });
		// Per-column sort control (icon-only). Writes into kanbanColumnSort under
		// this column's key; clearing back to Smart/forward removes the override.
		renderTaskSortControl(head, colSort, true, (next) => model.setColumnSort(col, next));
		// Kanban source: toggle whether this column auto-completes its cards.
		if (source === "kanban") {
			const isDoneCol = doneColumns.has(col.key);
			const doneBtn = head.createEl("button", {
				cls: "hearth-kanban-col-done",
				attr: {
					"aria-label": isDoneCol
						? t().cards.tasks.unsetDoneColumn(col.label)
						: t().cards.tasks.setDoneColumn(col.label),
				},
			});
			doneBtn.toggleClass("is-active", isDoneCol);
			setIcon(doneBtn, "circle-check-big");
			doneBtn.addEventListener("click", (e) => {
				e.stopPropagation();
				toggleDoneColumn(col);
			});
		}
		const hideBtn = head.createEl("button", {
			cls: "hearth-kanban-col-hide",
			attr: { "aria-label": t().cards.tasks.hideColumn(col.label) },
		});
		setIcon(hideBtn, "eye-off");
		hideBtn.addEventListener("click", (e) => {
			e.stopPropagation();
			hideColumn(col.key);
		});

		// Drag the header to reorder columns (distinct from dragging task cards).
		// Read-only boards (Tasks plugin) keep their order fixed: no dead drag.
		if (!readOnlyBoard) {
			head.setAttribute("draggable", "true");
			head.addEventListener("dragstart", (e) => {
				e.dataTransfer?.setData("application/hearth-col", col.key);
				colEl.addClass("is-dragging");
			});
			head.addEventListener("dragend", () => colEl.removeClass("is-dragging"));
			head.addEventListener("dragover", (e) => {
				if (e.dataTransfer?.types.includes("application/hearth-col")) {
					e.preventDefault();
					colEl.addClass("is-col-drop-target");
				}
			});
			head.addEventListener("dragleave", () => colEl.removeClass("is-col-drop-target"));
			head.addEventListener("drop", (e) => {
				const fromKey = e.dataTransfer?.getData("application/hearth-col");
				colEl.removeClass("is-col-drop-target");
				if (fromKey) {
					e.preventDefault();
					e.stopPropagation();
					reorder(fromKey, col.key);
				}
			});
		}

		const colBody = colEl.createDiv("hearth-kanban-col-body");
		if (!readOnlyBoard) {
			colBody.addEventListener("dragover", (e) => {
				// Only task-card drags target the column body (not header reorders).
				if (e.dataTransfer?.types.includes("application/hearth-col")) return;
				e.preventDefault();
				colBody.addClass("is-drop-target");
			});
			colBody.addEventListener("dragleave", () => colBody.removeClass("is-drop-target"));
			colBody.addEventListener("drop", (e) => {
				colBody.removeClass("is-drop-target");
				const raw = e.dataTransfer?.getData("text/plain") ?? "";
				if (!raw) return; // header reorder, handled on the header
				e.preventDefault();
				const idx = parseInt(raw, 10);
				const hit = Number.isNaN(idx) ? null : hits[idx];
				if (hit) moveTo(hit, col);
			});
		}

		for (const hit of col.hits) {
			const idx = hits.indexOf(hit);
			const cardEl = colBody.createDiv("hearth-kanban-card");
			cardEl.toggleClass("is-done", hit.done);
			if (!readOnlyBoard) {
				cardEl.setAttribute("draggable", "true");
				cardEl.addEventListener("dragstart", (e) => {
					e.dataTransfer?.setData("text/plain", String(idx));
					cardEl.addClass("is-dragging");
				});
				cardEl.addEventListener("dragend", () => cardEl.removeClass("is-dragging"));
				// Highlight the task card a dragged task would land on (the card
				// being hovered), with the same dashed outline as column drop.
				cardEl.addEventListener("dragover", (e) => {
					if (e.dataTransfer?.types.includes("application/hearth-col")) return;
					e.preventDefault();
					e.stopPropagation();
					cardEl.addClass("is-drop-target");
				});
				cardEl.addEventListener("dragleave", () => cardEl.removeClass("is-drop-target"));
				cardEl.addEventListener("drop", (e) => {
					cardEl.removeClass("is-drop-target");
					if (e.dataTransfer?.types.includes("application/hearth-col")) return;
					const raw = e.dataTransfer?.getData("text/plain") ?? "";
					if (!raw) return;
					e.preventDefault();
					e.stopPropagation();
					const fromIdx = parseInt(raw, 10);
					if (Number.isNaN(fromIdx)) return;
					const from = hits[fromIdx];
					if (!from) return;
					if (from === hit) return;
					if (from.status === hit.status) {
						// Same column: reorder within it. No fine-grained order is
						// stored (tasks sort by due), so just move to the same col.
					}
					moveTo(from, col);
				});
			}
		// Recurring TaskNotes tasks get a per-occurrence completion checkbox
		// inline with the task text (in a row), in addition to drag: checking
		// it completes today's instance and advances scheduled without
		// retiring the task.
		const textRow = cardEl.createDiv("hearth-kanban-card-row");
		if (source === "obsidian-tasks" && hit.line >= 0) {
			// The plugin owns the toggle: the board checkbox goes through it.
			const check = textRow.createEl("input", {
				cls: "hearth-task-check",
				attr: { type: "checkbox" },
			});
			check.checked = hit.done;
			const stop = (e: Event) => e.stopPropagation();
			check.addEventListener("click", stop);
			check.addEventListener("mousedown", stop);
			check.addEventListener("pointerdown", stop);
			check.addEventListener("change", () => {
				void toggleTasksPluginTask(view, hit.file, hit.line, hit.text).then((ok) => {
					if (!ok) new Notice(t().notices.taskChangedOnDisk);
					refresh();
				});
			});
		} else if (source === "tasknotes" && hit.recurrence) {
			renderRecurringCheckbox(view, hit, today, textRow, refresh);
		} else if (source === "kanban" && hit.linkedFile && hit.recurrence && taskMetaEnabled(cfg, hit)) {
			// Recurring card linked to a note: complete per-occurrence in the note's
			// frontmatter (complete_instances + next scheduled), TaskNotes-style.
			renderRecurringCheckbox(view, hit, today, textRow, refresh, hit.linkedFile);
		} else if (source === "kanban" && hit.line >= 0 && hit.recurrence && taskMetaEnabled(cfg, hit)) {
			// Recurring Kanban card: complete per-occurrence (stamp ✅ today, roll
			// the date forward) rather than retiring the card.
			renderLineRecurringCheckbox(view, hit, today, textRow, refresh);
		} else if (source === "kanban" && hit.line >= 0) {
			// Kanban cards are Markdown checkboxes: a checkbox toggles the card's
			// done state in place, independent of which column it's in.
			const check = textRow.createEl("input", {
				cls: "hearth-task-check",
				attr: { type: "checkbox" },
			});
			check.checked = hit.done;
			const stop = (e: Event) => e.stopPropagation();
			check.addEventListener("click", stop);
			check.addEventListener("mousedown", stop);
			check.addEventListener("pointerdown", stop);
			check.addEventListener("change", () => {
				void setKanbanCardDone(view, hit, check.checked, taskMetaEnabled(cfg, hit)).then((ok) => {
					if (!ok) new Notice(t().notices.taskChangedOnDisk);
					refresh();
				});
			});
			} else if (source === "tasknotes") {
				// Non-recurring TaskNotes card: a checkbox that advances the card to
				// the next swimlane (status column) on tick — stepping through the
				// statuses and eventually into the done column — and back to the
				// first column on untick, mirroring how a task progresses its status
				// (#111). moveTo writes the target column's status to the note.
				const check = textRow.createEl("input", {
					cls: "hearth-task-check",
					attr: { type: "checkbox" },
				});
				check.checked = hit.done;
				const stop = (e: Event) => e.stopPropagation();
				check.addEventListener("click", stop);
				check.addEventListener("mousedown", stop);
				check.addEventListener("pointerdown", stop);
				check.addEventListener("change", () => {
					const idx = visible.indexOf(col);
					const target = check.checked ? visible[idx + 1] : visible[0];
					if (target && target !== col) moveTo(hit, target);
					else refresh();
				});
		}
		const cardText = textRow.createDiv({ cls: "hearth-kanban-card-text" });
		fillTaskText(view, cardText, hit.text || hit.file.basename, hit.file.path);
			// A board card is three stacked areas, so the hosts are created up front
			// and each field lands in the one its style suits: a bare dot fits beside
			// the title, the description is its own block, everything else is a chip
			// in the meta row (where the configured order applies).
			const block = cardEl.createDiv("hearth-kanban-card-block");
			const meta = cardEl.createDiv("hearth-kanban-card-meta");
			renderTaskFields(view, cfg, hit, { inline: textRow, meta, block, root: cardEl }, today, "kanban", refresh);
			const open = () => void openTask(view, cfg, hit, refresh);
			// A real board/checkbox line (not a note-linked card) can have its title
			// edited inline: double-click swaps the text for an input. Single click
			// still opens the card, so the open is deferred just long enough for a
			// following double-click to cancel it and start editing instead.
			// Tasks-plugin cards keep the vault's task format: no inline title
			// edit, a click opens the plugin's own edit dialog instead.
			const canEditTitle = hit.line >= 0 && !hit.linkedFile && !readOnlyBoard;
			if (canEditTitle) {
				let clickTimer: number | null = null;
				cardEl.addEventListener("click", () => {
					if (clickTimer != null) return;
					clickTimer = window.setTimeout(() => {
						clickTimer = null;
						open();
					}, 220);
				});
				cardEl.addEventListener("dblclick", (e) => {
					e.preventDefault();
					e.stopPropagation();
					if (clickTimer != null) {
						window.clearTimeout(clickTimer);
						clickTimer = null;
					}
					startCardTitleEdit(view, cfg, hit, textRow, cardText, cardEl, refresh);
				});
			} else {
				cardEl.addEventListener("click", open);
			}
			makeClickable(cardEl, open, hit.text || hit.file.basename);
			// Line-based cards (Kanban cards and plain checkboxes) get the
			// right-click menu: edit title/metadata, plus convert/delete for Kanban.
			// Tasks-plugin cards get the plugin's own edit dialog instead.
			if (hit.line >= 0) {
				if (readOnlyBoard) attachTasksPluginCardMenu(view, cfg, hit, cardEl, refresh);
				else attachKanbanCardMenu(view, cfg, hit, cardEl, refresh);
			}
		}

		// Kanban source: a per-column "add card" affordance that appends a new
		// `- [ ]` item under this column's heading in the board note.
		if (source === "kanban") {
			renderKanbanAddCard(view, cfg, col.label, colBody, refresh, {
				extended: cfg.kanbanExtended ?? false,
				markDone: doneColumns.has(col.key),
			});
		}
	}
}

// ---- Eisenhower matrix ---------------------------------------------------

/** The source a card's priorities are compared as. */
function matrixSource(cfg: TasksConfig): MatrixSource {
	return cfg.source ?? "checkbox";
}

/**
 * The priorities a card's tasks can carry, highest first, with the names the
 * editor shows: the Tasks plugin's five levels for checkbox and Kanban tasks,
 * TaskNotes' own configured priorities (most important first) for task notes.
 * "No priority" comes last; it is what the unsorted strip holds unless a
 * quadrant claims it.
 */
export function matrixPriorityOptions(app: App, cfg: TasksConfig): MatrixPriorityOption[] {
	const tt = t().cards.tasks;
	let options: MatrixPriorityOption[];
	if (matrixSource(cfg) === "tasknotes") {
		const defined = [...readTaskNotesSetup(app).priorities]
			.filter((p) => p.value.trim().toLowerCase() !== MATRIX_NO_PRIORITY)
			.sort((a, b) => b.weight - a.weight);
		options = defined.length
			? defined.map((p) => ({ value: p.value, label: p.label || p.value }))
			: ["high", "normal", "low"].map((value) => ({ value, label: value }));
	} else {
		const names: Record<string, string> = {
			highest: tt.priorityHighest,
			high: tt.priorityHigh,
			medium: tt.priorityMedium,
			low: tt.priorityLow,
			lowest: tt.priorityLowest,
		};
		options = linePriorityValues().map((value) => ({ value, label: names[value] ?? value }));
	}
	return [...options, { value: MATRIX_NO_PRIORITY, label: tt.priorityNone }];
}

/** The built-in quadrant names. */
function matrixQuadrantLabels(): Record<TaskMatrixQuadrant, string> {
	const m = t().cards.tasks.matrix;
	return { do: m.do, schedule: m.schedule, delegate: m.delegate, eliminate: m.eliminate };
}

/** The built-in names of the axis ends and the unsorted strip. */
function matrixAxisDefaults(): Record<TaskMatrixAxisLabel, string> {
	const m = t().cards.tasks.matrix;
	return { urgent: m.urgent, notUrgent: m.notUrgent, important: m.important, notImportant: m.notImportant, unsorted: m.unsorted };
}

/** What a quadrant's settings colour picker shows: its own colour when one is
 * stored, else the theme's lane colour read off the body (a theme skipped the
 * variable, or a host without computed styles, falls back to a fixed hex). */
function matrixQuadrantPickerValue(id: TaskMatrixQuadrant, stored: string | undefined): string {
	const trimmed = stored?.trim();
	if (trimmed) {
		// A stored colour the direct parser cannot read (a named colour, an
		// `hsl()`, a `var()` the theme defines) still tints the card, so
		// resolve it through a probe element instead of falling back.
		const own = cssColorToHex(trimmed) ?? probeColorToHex(trimmed, activeDocument);
		if (own) return own;
	}
	try {
		const body = activeDocument?.body;
		const raw = body ? getComputedStyle(body).getPropertyValue(MATRIX_QUADRANT_THEME_VARS[id]) : "";
		const hex = raw.trim() ? cssColorToHex(raw) : undefined;
		if (hex) return hex;
	} catch {
		// No computed styles here (headless tests): use the fallback below.
	}
	return MATRIX_QUADRANT_FALLBACK_COLORS[id];
}

/** The axis and strip names this card shows: its own, else the built-in. */
export function matrixNames(cfg: TasksConfig): Record<TaskMatrixAxisLabel, string> {
	return matrixAxisLabels(cfg.matrix, matrixAxisDefaults());
}

/** The card's matrix with its defaults filled in. */
export function resolvedMatrix(app: App, cfg: TasksConfig): ResolvedTaskMatrix {
	const values = matrixPriorityOptions(app, cfg)
		.map((o) => o.value)
		.filter((v) => v !== MATRIX_NO_PRIORITY);
	return resolveTaskMatrix(cfg.matrix, values, matrixQuadrantLabels(), matrixSource(cfg));
}

/** Whether the card's matrix takes urgency from deadlines instead of from the
 * priority each quadrant holds. */
export function matrixDeadlineMode(cfg: TasksConfig): boolean {
	return cfg.matrix?.urgencyFrom === "deadline";
}

/** The card's priority-to-importance mapping, used only in deadline mode. */
export function matrixImportance(app: App, cfg: TasksConfig): Record<MatrixImportanceGroup, string[]> {
	return resolveMatrixImportance(cfg.matrix, resolvedMatrix(app, cfg), matrixSource(cfg));
}

/**
 * The card's tasks grouped into the matrix, whichever model the card uses:
 * by priority alone (the classic matrix) or by importance crossed with each
 * task's deadline. The grid renderer and the terminal draw the same grouping.
 */
export function groupedMatrixTasks(
	app: App,
	cfg: TasksConfig,
	hits: readonly TaskHit[],
	today: string,
): { quadrants: Record<TaskMatrixQuadrant, TaskHit[]>; unsorted: TaskHit[] } {
	if (matrixDeadlineMode(cfg)) {
		const { quadrants, unsorted } = groupByDeadlineQuadrant(
			hits,
			(h) => h.priority,
			(h) => effectiveDate(h),
			matrixImportance(app, cfg),
			matrixSource(cfg),
			today,
			matrixUrgentDays(cfg.matrix),
		);
		return { quadrants, unsorted };
	}
	const { quadrants, unsorted } = groupByQuadrant(hits, (h) => h.priority, resolvedMatrix(app, cfg), matrixSource(cfg));
	return { quadrants, unsorted };
}

/** Whether a card's tasks carry a priority the matrix can read and write. A
 * Kanban board or a checkbox card read as plain text has no priority marks.
 * Tasks-plugin tasks always parse theirs, but the matrix stays read-only for
 * them (rewriting a priority would need Hearth's own line rewrite, which would
 * convert the vault's task format) — reading is what matters here. */
export function matrixReadsPriorities(cfg: TasksConfig): boolean {
	const source = matrixSource(cfg);
	if (source === "kanban") return cfg.kanbanExtended ?? false;
	if (source === "checkbox") return cfg.checkboxExtended ?? true;
	if (source === "obsidian-tasks") return true;
	return true;
}

/**
 * Put a task into quadrant `target` (null: the unsorted strip) by writing the
 * quadrant's priority onto it — the same write the priority chip's picker
 * makes, so it lands as the Tasks-plugin emoji on a line and as the priority
 * property on a task note. A task already in the quadrant is left alone.
 */
export function moveTaskToQuadrant(
	view: CardHost,
	cfg: TasksConfig,
	matrix: ResolvedTaskMatrix,
	hit: TaskHit,
	target: TaskMatrixQuadrant | null,
	refresh: () => void,
): void {
	// Read-only for Tasks-plugin tasks: grouping, not moving. Hearth never
	// rewrites their lines (that would convert the vault's task format).
	if (matrixSource(cfg) === "obsidian-tasks") return;
	// Deadline mode: a quadrant is a date fact crossed with a priority group,
	// so a drop would have to invent a deadline. The card stays read-only.
	if (matrixDeadlineMode(cfg)) return;
	const source = matrixSource(cfg);
	if (!matrixMoveNeeded(hit.priority, matrix, target, source)) return;
	const value = target ? matrixWriteValue(matrix, target) : null;
	if (value === undefined) return;
	void writeTaskFieldValue(view, cfg, hit, builtinSource("priority"), value).then((ok) => {
		if (!ok) new Notice(t().notices.taskChangedOnDisk);
		refresh();
	});
}

/** The matrix's right-click menu for a task: move it to another quadrant (the
 * way to do it without dragging, which touch screens can't), followed by the
 * line task's own items. Tasks-plugin tasks stay where the plugin puts them:
 * no move is offered, only the task's own items. */
export function matrixTaskMenu(
	view: CardHost,
	cfg: TasksConfig,
	matrix: ResolvedTaskMatrix,
	hit: TaskHit,
	refresh: () => void,
): Menu {
	const menu = hearthMenu();
	const source = matrixSource(cfg);
	const tm = t().cards.tasks.matrix;
	if (source !== "obsidian-tasks" && !matrixDeadlineMode(cfg)) {
		for (const id of TASK_MATRIX_QUADRANTS) {
			if (matrixWriteValue(matrix, id) === undefined) continue;
			const here = !matrixMoveNeeded(hit.priority, matrix, id, source);
			menu.addItem((item) =>
				item
					.setTitle(tm.moveTo(matrix[id].label))
					.setIcon(here ? "check" : "move")
					.setDisabled(here)
					.onClick(() => moveTaskToQuadrant(view, cfg, matrix, hit, id, refresh)),
			);
		}
		if (matrix.showUnsorted && matrixMoveNeeded(hit.priority, matrix, null, source)) {
			menu.addItem((item) =>
				item
					.setTitle(tm.moveTo(matrixNames(cfg).unsorted))
					.setIcon("inbox")
					.onClick(() => moveTaskToQuadrant(view, cfg, matrix, hit, null, refresh)),
			);
		}
	}
	if (hit.line >= 0) {
		if (source === "obsidian-tasks") tasksPluginMenu(view, hit, refresh, menu);
		else taskMenu(view, cfg, hit, refresh, menu);
	}
	return menu;
}

/** One task inside a quadrant: drawn as a board card, with the list's
 * checkbox (which ticks any source's task the same way the list does). */
function renderMatrixCard(
	view: CardHost,
	cfg: TasksConfig,
	matrix: ResolvedTaskMatrix,
	hit: TaskHit,
	host: HTMLElement,
	today: string,
	openStatus: string,
	refresh: () => void,
): HTMLElement {
	const cardEl = host.createDiv("hearth-kanban-card hearth-matrix-card");
	cardEl.toggleClass("is-done", hit.done);
	const textRow = cardEl.createDiv("hearth-kanban-card-row");
	const check = textRow.createEl("input", {
		cls: hit.recurrence ? "hearth-task-check hearth-task-check-recurring" : "hearth-task-check",
		attr: { type: "checkbox" },
	});
	check.checked = taskChecked(cfg, hit, today);
	if (hit.recurrence) check.setAttribute("aria-label", t().cards.tasks.markOccurrence);
	const stop = (e: Event) => e.stopPropagation();
	check.addEventListener("click", stop);
	check.addEventListener("mousedown", stop);
	check.addEventListener("pointerdown", stop);
	check.addEventListener("change", () => toggleTask(view, cfg, hit, today, openStatus, refresh));
	const cardText = textRow.createDiv({ cls: "hearth-kanban-card-text" });
	fillTaskText(view, cardText, hit.text || hit.file.basename, hit.file.path);
	const block = cardEl.createDiv("hearth-kanban-card-block");
	const meta = cardEl.createDiv("hearth-kanban-card-meta");
	renderTaskFields(view, cfg, hit, { inline: textRow, meta, block, root: cardEl }, today, "kanban", refresh, true);
	const open = () => void openTask(view, cfg, hit, refresh);
	cardEl.addEventListener("click", open);
	makeClickable(cardEl, open, hit.text || hit.file.basename);
	cardEl.addEventListener("contextmenu", (e) => {
		e.preventDefault();
		e.stopPropagation();
		matrixTaskMenu(view, cfg, matrix, hit, refresh).showAtMouseEvent(e);
	});
	return cardEl;
}

/**
 * The matrix layout: the card's tasks in a cross of four quadrants by
 * priority, with whatever no quadrant claims in a strip below. Dragging a task
 * between them rewrites its priority.
 */
function renderTaskMatrix(
	view: CardHost,
	cfg: TasksConfig,
	hits: TaskHit[],
	container: HTMLElement,
	refresh: () => void,
	today: string,
	openStatus: string,
): void {
	if (!matrixReadsPriorities(cfg)) {
		emptyState(container, "grid-2x2", t().cards.empty.matrixNeedsPriorities);
		return;
	}
	const matrix = resolvedMatrix(view.app, cfg);
	const source = matrixSource(cfg);
	const deadlineMode = matrixDeadlineMode(cfg);
	// Read-only for Tasks-plugin tasks (Hearth never rewrites their lines) and
	// for deadline urgency (a drop would have to invent a date).
	const readOnlyMatrix = source === "obsidian-tasks" || deadlineMode;
	const { quadrants, unsorted } = groupedMatrixTasks(view.app, cfg, hits, today);
	const tm = t().cards.tasks.matrix;
	const names = matrixNames(cfg);
	const arrangement = matrixArrangement(cfg.matrix);
	const frame = {} as TaskMatrixFrame<TaskHit>["quadrants"];
	for (const id of TASK_MATRIX_QUADRANTS) {
		const color = cfg.matrix?.quadrants?.[id]?.color;
		frame[id] = {
			label: matrix[id].label,
			items: quadrants[id],
			// Read-only for Tasks-plugin tasks: grouping, not dropping.
			droppable: !readOnlyMatrix && matrixWriteValue(matrix, id) !== undefined,
			...(color ? { color } : {}),
		};
	}
	renderTaskMatrixFrame<TaskHit>(container, {
		quadrants: frame,
		// Drawn even when empty: dropping a task on it is how its priority is
		// cleared.
		unsorted: matrix.showUnsorted ? unsorted : null,
		cells: arrangement.cells,
		across: [
			{ id: arrangement.across[0], label: names[arrangement.across[0]] },
			{ id: arrangement.across[1], label: names[arrangement.across[1]] },
		],
		down: [
			{ id: arrangement.down[0], label: names[arrangement.down[0]] },
			{ id: arrangement.down[1], label: names[arrangement.down[1]] },
		],
		labels: {
			unsorted: names.unsorted,
			unsortedHint: readOnlyMatrix ? tm.empty : tm.unsortedHint,
			empty: tm.empty,
			rename: tm.renameHint,
		},
		renderItem: (hit, host) => renderMatrixCard(view, cfg, matrix, hit, host, today, openStatus, refresh),
		onDrop: (hit, target) => moveTaskToQuadrant(view, cfg, matrix, hit, target, refresh),
		onRename: (id, label) => {
			cfg.matrix = withQuadrantLabel(cfg.matrix, id, label);
			void view.plugin.saveData(view.plugin.settings);
			refresh();
		},
	});
	// Read-only for Tasks-plugin tasks: nothing drags. Quadrants already render
	// locked (not droppable); cards must not start a drag either, or the locked
	// quadrants would be dead drop targets.
	if (readOnlyMatrix) {
		for (const el of Array.from(container.querySelectorAll<HTMLElement>(".hearth-matrix-item"))) {
			el.setAttribute("draggable", "false");
		}
		container.querySelector(".hearth-matrix")?.addClass("is-readonly");
	}
}

/** Render a compact "+ Add card" control at the bottom of a Kanban column. On
 * click it swaps to a small form: a text input plus, in extended mode, a due
 * date and priority picker whose values are written onto the card as
 * Tasks-plugin metadata (📅 / ⏫🔼🔽). Enter or clicking away commits, Escape
 * cancels. When the column is a "done column" the new card is added completed. */
function renderKanbanAddCard(
	view: CardHost,
	cfg: TasksConfig,
	heading: string,
	colBody: HTMLElement,
	refresh: () => void,
	opts: { extended: boolean; markDone: boolean },
): void {
	const addBtn = colBody.createDiv({ cls: "hearth-kanban-add" });
	setIcon(addBtn.createSpan("hearth-kanban-add-icon"), "plus");
	addBtn.createSpan({ cls: "hearth-kanban-add-label", text: t().cards.tasks.addCard });
	addBtn.addEventListener("click", (e) => {
		e.stopPropagation();
		addBtn.hide();
		const form = colBody.createDiv({ cls: "hearth-kanban-add-form" });
		const input = form.createEl("textarea", {
			cls: "hearth-kanban-add-input",
			attr: { rows: "1", placeholder: t().cards.tasks.addCardPlaceholder },
		});

		// Extended mode: dates and priority fields for the new card (the body /
		// description is handled separately below so it can preview the template).
		const readMeta = opts.extended
			? buildTaskDetailFields(form, emptyMeta(), "", false)
			: () => ({ meta: emptyMeta(), description: "" });

		// "Create as note" toggle (per-add; defaults to the card's setting).
		const noteLabel = form.createEl("label", { cls: "hearth-kanban-add-note" });
		const noteToggle = noteLabel.createEl("input", { attr: { type: "checkbox" } });
		noteToggle.checked = !!cfg.newTaskAsNote;
		noteLabel.createSpan({ text: t().cards.tasks.createAsNote });

		// Body / description field. When creating as a note it's the note body,
		// prefilled from the configured template so it's visible and editable
		// before the note is created; otherwise it's the card's inline description.
		const bodyWrap = form.createDiv({ cls: "hearth-taskdetail" });
		const bodyRow = bodyWrap.createDiv({ cls: "hearth-taskdetail-row is-description" });
		const bodyLabel = bodyRow.createSpan({ cls: "hearth-taskdetail-label" });
		const bodyEditor = descriptionEditor(bodyRow, "");
		const bodyArea = bodyEditor.area;

		let prefillText = "";
		const applyPrefill = () => {
			bodyLabel.setText(noteToggle.checked ? t().cards.tasks.noteBody : t().cards.tasks.description);
			// A note body is a whole note, where any Markdown goes.
			bodyEditor.setGuided(!noteToggle.checked);
			bodyArea.placeholder = noteToggle.checked ? "" : t().cards.tasks.descriptionPlaceholder;
			// Keep the body field out of the way for a plain (non-extended) checkbox
			// add until the user opts into notes or extended metadata.
			if (opts.extended || noteToggle.checked) bodyWrap.show();
			else bodyWrap.hide();
			if (!prefillText) return;
			if (noteToggle.checked && !bodyArea.value.trim()) bodyArea.value = prefillText;
			else if (!noteToggle.checked && bodyArea.value === prefillText) bodyArea.value = "";
		};
		noteToggle.addEventListener("change", applyPrefill);
		applyPrefill();
		// Load the template body (if any) to preview it in the field.
		const templatePath = cfg.convertNoteTemplate?.trim();
		if (templatePath) {
			const tpl =
				view.app.vault.getAbstractFileByPath(templatePath) ??
				view.app.vault.getAbstractFileByPath(`${templatePath}.md`);
			if (tpl instanceof TFile) {
				void view.app.vault.read(tpl).then((raw) => {
					prefillText = substituteConvertDateTime(raw);
					applyPrefill();
				});
			}
		}

		input.focus();
		let committed = false;
		const cancel = () => {
			if (committed) return;
			form.remove();
			addBtn.show();
		};
		const commit = () => {
			if (committed) return;
			const text = input.value.trim();
			if (!text) return cancel();
			committed = true;
			const meta = readMeta().meta;
			const body = bodyArea.value;
			const asNote = noteToggle.checked;
			const doneDate = opts.markDone && opts.extended ? moment().format("YYYY-MM-DD") : undefined;
			// "Create as note": create the card as its own note (a link) right away
			// instead of an inline checkbox.
			const add = asNote
				? addKanbanCardAsNote(view, cfg, heading, text, meta, body, opts.markDone, doneDate)
				: addKanbanCard(
						view,
						cfg,
						heading,
						withTypedTags(text, meta.tags ?? []) + buildMetadataSuffix(meta),
						opts.markDone,
						doneDate,
						body,
					);
			void add.then((ok) => {
				if (!ok) new Notice(t().notices.couldNotAddKanbanCard);
				refresh();
			});
		};
		input.addEventListener("keydown", (ke) => {
			if (ke.key === "Enter" && !ke.shiftKey) {
				ke.preventDefault();
				commit();
			} else if (ke.key === "Escape") {
				ke.preventDefault();
				cancel();
			}
		});
		// Commit when focus truly leaves the form; cancel if nothing was typed.
		// Deferred so moving between the text/date/priority fields (and the
		// native date picker returning focus) doesn't commit early.
		form.addEventListener("focusout", () => {
			window.setTimeout(() => {
				if (committed || form.contains(form.ownerDocument.activeElement)) return;
				if (input.value.trim()) commit();
				else cancel();
			}, 0);
		});
		form.addEventListener("click", (ce) => ce.stopPropagation());
	});
}

/** An empty metadata set. */
function emptyMeta(): TaskMeta {
	return { priority: "", tags: [], recurrence: "", start: "", scheduled: "", due: "" };
}

/** Build the Tasks-plugin metadata tail for a card (e.g. " ⏫ 🔁 every week 🛫
 * 2024-01-10 ⏳ 2024-01-12 📅 2024-01-15"). Emits markers in the Tasks-plugin's
 * conventional order; omits any blank field. */
function buildMetadataSuffix(meta: TaskMeta): string {
	const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v);
	let s = "";
	if (meta.priority && PRIORITY_EMOJI[meta.priority]) s += ` ${PRIORITY_EMOJI[meta.priority]}`;
	if (meta.recurrence.trim()) s += ` 🔁 ${meta.recurrence.trim()}`;
	if (isDate(meta.start)) s += ` 🛫 ${meta.start}`;
	if (isDate(meta.scheduled)) s += ` ⏳ ${meta.scheduled}`;
	if (isDate(meta.due)) s += ` 📅 ${meta.due}`;
	return s;
}

/** The repeat units offered by the deterministic recurrence picker, mapped to
 * the singular word the Tasks plugin expects ("every day/week/month/year"). */
const RECURRENCE_UNITS = ["day", "week", "month", "year"] as const;

/** Parse a Tasks-plugin recurrence string into the picker's {unit, interval}.
 * Handles "every day", "every week", "every 2 weeks", etc. Unknown/empty rules
 * yield unit "" (no recurrence). */
function parseRecurrence(rule: string): { unit: string; interval: number } {
	const m = /every\s+(\d+)?\s*(day|week|month|year)s?/i.exec(rule.trim());
	if (!m) return { unit: "", interval: 1 };
	return { unit: m[2].toLowerCase(), interval: Math.max(1, parseInt(m[1] ?? "1", 10) || 1) };
}

/** Build a Tasks-plugin recurrence string from the picker's {unit, interval}
 * (e.g. "every week", "every 2 weeks"). Empty unit means no recurrence. */
function buildRecurrence(unit: string, interval: number): string {
	if (!unit) return "";
	const n = Math.max(1, interval || 1);
	return n > 1 ? `every ${n} ${unit}s` : `every ${unit}`;
}

/** Build the shared task-detail fields (priority, repeat, and start/scheduled/
 * due dates) into `parent`, prefilled from `meta`, and return a getter for the
 * current values. Repeat and the dates are mutually exclusive: setting one
 * disables and clears the other. Used by both the Kanban add-card form and the
 * edit dialog. */
function buildTaskDetailFields(
	parent: HTMLElement,
	meta: TaskMeta,
	description: string,
	allowDescription = true,
): () => { meta: TaskMeta; description: string } {
	const grid = parent.createDiv({ cls: "hearth-taskdetail" });

	const row = (labelText: string) => {
		const r = grid.createDiv({ cls: "hearth-taskdetail-row" });
		r.createSpan({ cls: "hearth-taskdetail-label", text: labelText });
		return r;
	};

	const prioRow = row(t().cards.tasks.priority);
	const prio = prioRow.createEl("select", { cls: "hearth-taskdetail-input", attr: { "aria-label": t().cards.tasks.priority } });
	for (const [value, label] of [
		["", t().cards.tasks.priorityNone],
		["highest", t().cards.tasks.priorityHighest],
		["high", t().cards.tasks.priorityHigh],
		["medium", t().cards.tasks.priorityMedium],
		["low", t().cards.tasks.priorityLow],
		["lowest", t().cards.tasks.priorityLowest],
	] as const)
		prio.createEl("option", { value, text: label });
	prio.value = meta.priority;

	// Repeat: unit dropdown + interval number (deterministic, no free text).
	const parsed = parseRecurrence(meta.recurrence);
	const repeatRow = row(t().cards.tasks.recurrenceLabel);
	const repeatUnit = repeatRow.createEl("select", { cls: "hearth-taskdetail-input", attr: { "aria-label": t().cards.tasks.recurrenceLabel } });
	repeatUnit.createEl("option", { value: "", text: t().cards.tasks.recurrenceNever });
	for (const u of RECURRENCE_UNITS)
		repeatUnit.createEl("option", { value: u, text: t().cards.tasks.recurrenceUnits[u] });
	repeatUnit.value = parsed.unit;
	const repeatEvery = repeatRow.createSpan({ cls: "hearth-taskdetail-every", text: t().cards.tasks.recurrenceEvery });
	const repeatInterval = repeatRow.createEl("input", {
		cls: "hearth-taskdetail-interval",
		attr: { type: "number", min: "1", "aria-label": t().cards.tasks.recurrenceInterval },
	});
	repeatInterval.value = String(parsed.interval);

	const dateField = (emoji: string, label: string, value: string) => {
		const r = grid.createDiv({ cls: "hearth-taskdetail-row" });
		// The Tasks plugin's emoji name the field outside terminal mode, which
		// draws no emoji.
		r.createSpan({ cls: "hearth-taskdetail-label", text: glyphModeActive() ? label : `${emoji} ${label}` });
		const inp = r.createEl("input", { cls: "hearth-taskdetail-input", attr: { type: "date", "aria-label": label } });
		inp.value = value;
		return inp;
	};
	const start = dateField("🛫", t().cards.tasks.startDate, meta.start);
	const scheduled = dateField("⏳", t().cards.tasks.scheduledDate, meta.scheduled);
	const due = dateField("📅", t().cards.tasks.dueDate, meta.due);
	// A repeating card is anchored by its scheduled date only; a fixed start/due
	// date is mutually exclusive with repeating. Don't show stale start/due
	// values beside an existing repeat.
	if (parsed.unit) {
		start.value = "";
		due.value = "";
	}

	const sync = () => {
		const repeating = repeatUnit.value !== "";
		const hasFixed = start.value !== "" || due.value !== "";
		start.disabled = repeating;
		due.disabled = repeating;
		repeatUnit.disabled = hasFixed;
		repeatInterval.disabled = hasFixed || !repeating;
		repeatEvery.toggleClass("is-disabled", hasFixed || !repeating);
	};
	repeatUnit.addEventListener("change", () => {
		if (repeatUnit.value !== "") {
			start.value = "";
			due.value = "";
		}
		sync();
	});
	[start, due].forEach((d) =>
		d.addEventListener("input", () => {
			if (d.value !== "") {
				repeatUnit.value = "";
				repeatInterval.value = "1";
			}
			sync();
		}),
	);
	sync();

	// Tags: free text, one field for the whole set (`#work #home`). Typed rather
	// than picked from chips because a task's first use of a tag has to be
	// possible — a picker could only ever offer tags that already exist.
	const tagRow = row(t().cards.tasks.tags);
	const tagInput = tagRow.createEl("input", {
		cls: "hearth-taskdetail-input",
		attr: { type: "text", placeholder: t().cards.tasks.tagsPlaceholder, "aria-label": t().cards.tasks.tags },
	});
	tagInput.value = formatTagInput(meta.tags ?? []);

	// Description: plain multiline text, one sub-bullet per line under the task's
	// own line. Offered wherever those nested lines are Hearth's to rewrite — a
	// Kanban card or a checkbox — but not for a task that lives in its own note.
	let descArea: HTMLTextAreaElement | null = null;
	if (allowDescription) {
		const descRow = grid.createDiv({ cls: "hearth-taskdetail-row is-description" });
		descRow.createSpan({ cls: "hearth-taskdetail-label", text: t().cards.tasks.description });
		descArea = descriptionEditor(descRow, description).area;
	}

	return () => {
		const repeating = repeatUnit.value !== "";
		return {
			meta: {
				priority: prio.value,
				tags: parseTagInput(tagInput.value),
				recurrence: repeating ? buildRecurrence(repeatUnit.value, parseInt(repeatInterval.value, 10)) : "",
				start: repeating ? "" : start.value,
				scheduled: scheduled.value,
				due: repeating ? "" : due.value,
			},
			description: descArea ? descArea.value : description,
		};
	};
}

/** A modal to edit a Kanban card's dates, priority and description via {@link
 * buildTaskDetailFields}, prefilled from the card; submits the new values. */
class TaskMetadataModal extends HearthModal {
	private read: (() => { meta: TaskMeta; description: string }) | null = null;
	constructor(
		app: App,
		private readonly initial: TaskMeta,
		private readonly initialDescription: string,
		private readonly allowDescription: boolean,
		private readonly onSubmit: (meta: TaskMeta, description: string) => void,
	) {
		super(app);
	}
	onOpen(): void {
		const { contentEl } = this;
		contentEl.addClass("hearth-taskdetail-modal");
		contentEl.createEl("h3", { text: t().cards.tasks.editMetadata });
		this.read = buildTaskDetailFields(contentEl, this.initial, this.initialDescription, this.allowDescription);
		new Setting(contentEl)
			.addButton((b) =>
				b
					.setButtonText(t().cards.tasks.save)
					.setCta()
					.onClick(() => {
						if (this.read) {
							const r = this.read();
							this.onSubmit(r.meta, r.description);
						}
						this.close();
					}),
			)
			.addButton((b) => b.setButtonText(t().cards.tasks.cancel).onClick(() => this.close()));
	}
	onClose(): void {
		this.contentEl.empty();
	}
}

/** Where the quick view's "Create note" puts the note, for its tooltip. */
function createNoteTooltip(cfg: TasksConfig): string {
	const tt = t().cards.tasks;
	const folder = normalizeFolderPath(cfg.convertNoteFolder ?? "") || tt.createNoteDefaultFolder;
	const template = cfg.convertNoteTemplate?.trim();
	return template ? tt.createNoteTooltipTemplate(folder, template) : tt.createNoteTooltip(folder);
}

/** A compact quick-view for a line-based task, opened by clicking it: shows the
 * task title, its Tasks-plugin metadata and (for Kanban cards) description, and
 * offers to open the full note or delete the task. When the task's metadata is
 * managed (checkbox extended / Kanban extended) the fields are editable and a
 * Save button writes them back; otherwise the metadata is shown read-only. */
class TaskDetailModal extends HearthModal {
	private read: (() => { meta: TaskMeta; description: string }) | null = null;
	/** For a linked card, the editable description textarea (its content is
	 * written back to the note body on save). */
	private linkedDescArea: HTMLTextAreaElement | null = null;
	/** For an editable line-based card, the title input (its value is written
	 * back onto the card line on save). */
	private titleInput: HTMLTextAreaElement | null = null;
	/** Description editor shown for Kanban cards when metadata isn't managed
	 * (non-extended mode); saved as sub-bullets under the card, or — for a linked
	 * card — into its note body. Null when the extended-mode fields own it. */
	private descArea: HTMLTextAreaElement | null = null;
	constructor(
		private readonly view: CardHost,
		private readonly cfg: TasksConfig,
		private readonly hit: TaskHit,
		private readonly refresh: () => void,
	) {
		super(view.app);
	}
	onOpen(): void {
		const { contentEl } = this;
		const { view, cfg, hit } = this;
		contentEl.addClass("hearth-taskdetail-modal");
		const isKanban = !!hit.boardColumn;
		const editable = taskMetaEnabled(cfg, hit);
		// A card linked to a note stores its metadata in that note's frontmatter
		// (edited here, written back there) and its description inside the note
		// body (edited in a textarea below the metadata, written back to the note).
		const linked = !!hit.linkedFile;
		// A real board/checkbox line (not a note-linked card) can have its title
		// rewritten here; a linked card's title is its note, so it stays read-only.
		const canEditTitle = hit.line >= 0 && !linked;

		if (canEditTitle) {
			const titleInput = contentEl.createEl("textarea", {
				cls: "hearth-taskdetail-title-edit",
				attr: { rows: "1", "aria-label": t().cards.tasks.editTitle, placeholder: t().cards.tasks.titlePlaceholder },
			});
			titleInput.value = hit.text || "";
			this.titleInput = titleInput;
		} else {
			const title = contentEl.createEl("h3", { cls: "hearth-taskdetail-title" });
			fillTaskText(view, title, hit.text || hit.file.basename, hit.file.path);
		}

		if (editable) {
			const current: TaskMeta = {
				priority: priorityKey(hit.priority),
				// A linked card's metadata (tags included) lives in its note's
				// frontmatter, which is also where a save writes them back.
				tags: linked && hit.linkedFile ? noteFrontmatterTags(view.app, hit.linkedFile) : (hit.tags ?? []),
				recurrence: hit.recurrence ?? "",
				start: hit.start ?? "",
				scheduled: hit.scheduled ?? "",
				due: hit.due ?? "",
			};
			// The description is edited here for any task whose lines Hearth owns —
			// a Kanban card and a plain checkbox alike. A linked card keeps its in the
			// note, so it gets the separate textarea below instead.
			this.read = buildTaskDetailFields(contentEl, current, hit.description ?? "", canEditTitle);
			if (linked && hit.linkedFile) {
				// Description lives inside the linked note — edit it in its own
				// textarea, prefilled from the note body once it loads.
				const descWrap = contentEl.createDiv({ cls: "hearth-taskdetail" });
				const descRow = descWrap.createDiv({ cls: "hearth-taskdetail-row is-description" });
				descRow.createSpan({ cls: "hearth-taskdetail-label", text: t().cards.tasks.description });
				const area = descriptionEditor(descRow, "").area;
				this.linkedDescArea = area;
				void readNoteDescription(view, hit.linkedFile).then((desc) => {
					// Don't clobber edits the user already started typing.
					if (!area.value) {
						area.value = desc;
						area.dispatchEvent(new Event("input"));
					}
				});
			}
		} else {
			// Read-only summary of whatever metadata the task carries (from the card
			// or, for a linked card, its note's frontmatter) — metadata editing stays
			// behind the "Dates & priorities" toggle. The description, however, is
			// editable here for Kanban cards even with that toggle off.
			const today: string = moment().format("YYYY-MM-DD");
			const chips = contentEl.createDiv("hearth-taskdetail-readonly");
			// The quick view is the task's detail sheet, so it shows every piece of
			// metadata in its default style — independent of which fields the card
			// it was opened from happens to display.
			if (hit.priority) renderPriorityChip(chips, hit.priority, "dotlabel");
			for (const id of ["start", "scheduled", "due", "doneDate"] as const) {
				renderTaskDateChip(chips, hit, id, today, "text");
			}
			if (!chips.childNodes.length)
				chips.createSpan({ cls: "hearth-taskdetail-empty", text: t().cards.tasks.noMetadata });
			if (isKanban || canEditTitle) {
				// A line-based task: an editable description (sub-bullets under the card
				// or checkbox, or the note body for a linked card).
				const descWrap = contentEl.createDiv({ cls: "hearth-taskdetail" });
				const descRow = descWrap.createDiv({ cls: "hearth-taskdetail-row is-description" });
				descRow.createSpan({ cls: "hearth-taskdetail-label", text: t().cards.tasks.description });
				const area = descriptionEditor(descRow, linked ? "" : (hit.description ?? "")).area;
				this.descArea = area;
				if (linked && hit.linkedFile) {
					void readNoteDescription(view, hit.linkedFile).then((desc) => {
						// Don't clobber edits the user already started typing.
						if (!area.value) {
							area.value = desc;
							area.dispatchEvent(new Event("input"));
						}
					});
				}
			} else if (hit.description) {
				// A task note's description isn't Hearth's to rewrite — show it as it is.
				renderTaskDescription(contentEl, hit.description, view, hit.file.path);
			}
		}

		const actions = new Setting(contentEl);
		if (editable || canEditTitle || this.descArea) {
			actions.addButton((b) =>
				b
					.setButtonText(t().cards.tasks.save)
					.setCta()
					.onClick(() => {
						const r = this.read?.();
						const linkedDescArea = this.linkedDescArea;
						const ownDescArea = this.descArea;
						// The title write replaces the card's whole text, so the tags
						// the metadata write just synced have to be carried into it —
						// otherwise saving a new tag and a new title in one go would
						// write the tag and then immediately overwrite it away.
						const typed = this.titleInput?.value.trim();
						const newTitle = typed && r ? applyInlineTags(typed, r.meta.tags ?? []) : typed;
						void (async () => {
							// Write metadata first (it also rewrites the description
							// sub-bullets and preserves the card's current title), then the
							// title — that order keeps each write's stored-line guard matching.
							if (r) {
								const ok = await setKanbanCardMetadata(view, hit, r.meta, r.description);
								if (!ok) new Notice(t().notices.taskChangedOnDisk);
							} else if (ownDescArea && !hit.linkedFile) {
								// Non-extended card or checkbox: description-only write (no
								// metadata managed, so the line's markers are left untouched).
								const ok = await setTaskDescription(view, hit, ownDescArea.value);
								if (!ok) new Notice(t().notices.taskChangedOnDisk);
							}
							if (canEditTitle && newTitle && newTitle !== (hit.text || "")) {
								const ok = await setKanbanCardText(view, hit, newTitle, editable);
								if (!ok) new Notice(t().notices.taskChangedOnDisk);
							}
							// A linked card's description is written back to the note body,
							// whichever mode edited it.
							const linkedDesc = linkedDescArea ?? ownDescArea;
							if (hit.linkedFile && linkedDesc) await writeNoteDescription(view, hit.linkedFile, linkedDesc.value);
							this.refresh();
						})();
						this.close();
					}),
			);
		}
		actions.addButton((b) =>
			b
				.setButtonText(t().cards.tasks.openNote)
				.setIcon("file-symlink")
				.onClick(() => {
					this.close();
					void openTaskFile(view, hit);
				}),
		);
		// A line task can be made into a note of its own, in the folder and from
		// the template the card names; the task becomes a link to it. A card that
		// already links to a note is one.
		if (hit.line >= 0 && !isNoteTask(view, hit)) {
			// The conversion rewrites the task's line from what is on disk, so edits
			// still sitting in this sheet would be lost (or trip its changed-on-disk
			// guard): they have to be saved first.
			let dirty = false;
			contentEl.addEventListener("input", () => (dirty = true));
			contentEl.addEventListener("change", () => (dirty = true));
			actions.addButton((b) =>
				b
					.setButtonText(t().cards.tasks.createNote)
					.setIcon("file-plus")
					.setTooltip(createNoteTooltip(cfg))
					.onClick(() => {
						if (dirty) {
							new Notice(t().cards.tasks.createNoteSaveFirst);
							return;
						}
						this.close();
						void convertTaskToNote(view, cfg, hit).then((note) => {
							this.refresh();
							if (note) void openFile(view, note, "card");
						});
					}),
			);
		}
		actions.addExtraButton((b) =>
			b
				.setIcon("trash-2")
				.setTooltip(t().cards.tasks.deleteTask)
				.onClick(() => {
					confirmAction(view.app, {
						title: t().cards.tasks.deleteTask,
						message: t().cards.tasks.deleteTaskConfirm,
						confirmText: t().cards.tasks.deleteTask,
						expressive: tasksExpressive(cfg),
						onConfirm: () => {
							void deleteKanbanCard(view, hit).then((ok) => {
								if (!ok) new Notice(t().notices.taskChangedOnDisk);
								this.refresh();
								this.close();
							});
						},
					});
				}),
		);
	}
	onClose(): void {
		this.contentEl.empty();
	}
}

/** Scan plain Markdown `- [ ]`/`- [x]` checkboxes in every in-scope note,
 * reading the full obsidian-tasks emoji metadata (priority, repeat, and the
 * start/scheduled/due/done dates) off each line — the same set the Kanban
 * source understands — so plain checkboxes get the same indicators, sorting and
 * editing. The metadata is stripped from the displayed text. When the card's
 * "Dates & priorities" toggle is off, checkboxes are read as plain text: the
 * emoji stay in the visible text and no dates/priority are parsed. */
async function collectCheckboxTasks(view: CardHost, cfg: TasksConfig): Promise<TaskHit[]> {
	const extended = cfg.checkboxExtended ?? true;
	const statuses = checkboxStatuses(cfg);
	// Symbols recognised as tasks: the configured ones, plus the always-valid
	// blank/done marks. Anything else inside `- [ ]` is left alone (so a stray
	// `- [1]` reference isn't mistaken for a task).
	const known = new Map(statuses.map((s) => [s.symbol.toLowerCase(), s]));
	const files = view.app.vault.getMarkdownFiles().filter((f) => inTaskScope(f.path, cfg));
	const hits: TaskHit[] = [];
	for (const file of files) {
		// Obsidian's metadata cache already indexes which list items are tasks
		// (`listItems[].task`), so a note with none can be skipped without the
		// read + per-line regex scan — the dominant cost when the scope holds
		// many task-free notes. Only skip when the cache is actually present:
		// if a file isn't indexed yet (cache == null, e.g. right after
		// creation) fall back to the full scan so its tasks still show, healing
		// on the metadataCache "changed" redraw once indexing catches up.
		const cache = view.app.metadataCache.getFileCache(file);
		if (cache && !cache.listItems?.some((li) => li.task !== undefined)) continue;
		const content = await view.app.vault.cachedRead(file);
		const lines = content.split("\n");
		// Checkboxes inside fenced code blocks are examples, not tasks (issue #400).
		const fenced = fencedLineMask(lines);
		lines.forEach((line, i) => {
			if (fenced[i]) return;
			const match = /^\s*[-*+]\s\[(.)\]\s*(.*)$/.exec(line);
			if (!match) return;
			const symbol = match[1];
			const st = known.get(symbol.toLowerCase());
			// Only known status symbols (or the built-in blank/done marks) count.
			if (!st && !/[ xX]/.test(symbol)) return;
			const raw = match[2].trim();
			if (!raw) return; // ignore empty checkboxes ("- [ ]")
			const done = st ? !!st.done : symbol.toLowerCase() === "x";
			// A blank/done mark missing from a custom status set still gets a label.
			const checkboxLabel = st ? st.label : done ? t().cards.tasks.done : t().cards.tasks.toDo;
			// Lines nested under the task are its description, shown as sub-bullets
			// exactly as a Kanban card's are. Structure, not metadata, so it is read
			// in plain mode too.
			const { descLines } = checkboxBlockRange(lines, i);
			const description = descLines.length ? descLines.join("\n") : undefined;
			if (!extended) {
				// Plain mode: keep the line's text verbatim, no metadata parsing.
				hits.push({
					file,
					line: i,
					text: raw,
					done,
					checkboxStatus: symbol,
					checkboxLabel,
					due: null,
					dueRaw: null,
					scheduled: null,
					start: null,
					doneDate: null,
					created: file.stat.ctime,
					description,
					tags: inlineTags(raw),
				});
				return;
			}
			// The due date accepts natural-language wording (today, next friday,
			// in 3 days, …) which we resolve to a date; the rest are ISO dates.
			const dueExpr = readEmojiField(raw, "📅");
			let due: string | null = null;
			let dueRaw: string | null = null;
			if (dueExpr) {
				dueRaw = dueExpr;
				due = resolveDate(dueExpr);
			}
			hits.push({
				file,
				line: i,
				// Tags are managed metadata here (the Tags field edits them), so —
				// like the emoji markers — they come out of the title and are shown
				// as their own chips rather than left sitting in the text.
				text: stripInlineTags(stripTaskMetadata(raw)),
				done,
				checkboxStatus: symbol,
				checkboxLabel,
				due,
				dueRaw,
				scheduled: readEmojiDate(raw, "⏳") || null,
				start: readEmojiDate(raw, "🛫") || null,
				doneDate: readEmojiDate(raw, "✅") || null,
				created: file.stat.ctime,
				recurrence: readEmojiField(raw, "🔁") ?? undefined,
				priority: readPriorityEmoji(raw),
				taskId: readMetadataField(raw, "🆔") ?? undefined,
				dependsOn: splitTaskIds(readMetadataField(raw, "⛔")),
				onCompletion: readMetadataField(raw, "🏁") ?? undefined,
				createdDate: readMetadataDate(raw, "➕") || null,
				cancelledDate: readMetadataDate(raw, "❌") || null,
				description,
				tags: inlineTags(raw),
			});
		});
	}
	return hits;
}

/**
 * Scan the vault for the tasks the obsidian-tasks plugin claims: any checkbox
 * line whose status symbol the plugin knows (its built-ins plus the user's
 * custom statuses, read live from its registry), with the vault's task format
 * parsed off each line (Emoji and Dataview inline fields). Done-ness and the
 * status label are the plugin's own, so custom workflows sort and filter the
 * way the plugin means them.
 */
async function collectTasksPluginTasks(view: CardHost, cfg: TasksConfig): Promise<TaskHit[]> {
	const statuses = tasksPluginStatuses(view.app);
	const known = new Map(statuses.map((s) => [s.symbol.toLowerCase(), s]));
	// The plugin's global filter is the only thing that says which of these
	// checkboxes it counts as a task; its cache is that answer. Null means the
	// cache isn't readable, and the status symbols above are the best guess.
	const index = tasksPluginTaskIndex(view.app);
	const files = view.app.vault.getMarkdownFiles().filter((f) => inTaskScope(f.path, cfg));
	const hits: TaskHit[] = [];
	for (const file of files) {
		const cache = view.app.metadataCache.getFileCache(file);
		if (cache && !cache.listItems?.some((li) => li.task !== undefined)) continue;
		const content = await view.app.vault.cachedRead(file);
		const lines = content.split("\n");
		const fenced = fencedLineMask(lines);
		lines.forEach((line, i) => {
			if (fenced[i]) return;
			const match = /^\s*[-*+]\s\[(.)\]\s*(.*)$/.exec(line);
			if (!match) return;
			const symbol = match[1];
			const st = known.get(symbol.toLowerCase());
			// Only the plugin's own symbols count — a stray `- [1]` reference is
			// not a task to it either.
			if (!st) return;
			if (index && !index.has(`${file.path}:${i}`)) return;
			const raw = match[2].trim();
			if (!raw) return;
			const parsed = parseTasksPluginLine(raw);
			const { descLines } = checkboxBlockRange(lines, i);
			const description = descLines.length ? descLines.join("\n") : undefined;
			hits.push({
				file,
				line: i,
				text: parsed.text,
				done: !!st.done,
				checkboxStatus: symbol,
				checkboxLabel: st.label,
				status: st.label,
				due: parsed.due,
				dueRaw: parsed.dueRaw,
				scheduled: parsed.scheduled,
				start: parsed.start,
				doneDate: parsed.doneDate,
				created: file.stat.ctime,
				recurrence: parsed.recurrence ?? undefined,
				priority: parsed.priority || undefined,
				taskId: parsed.id ?? undefined,
				dependsOn: parsed.dependsOn,
				onCompletion: parsed.onCompletion ?? undefined,
				createdDate: parsed.createdDate,
				cancelledDate: parsed.cancelledDate,
				description,
				tags: parsed.tags,
			});
		});
	}
	return hits;
}

/** Read TaskNotes task notes directly via frontmatter (see TasksConfig.source
 * doc for why: no stable public API, and field names are user-remappable).
 * Only files that actually have the configured status field are treated as
 * tasks, so unrelated notes with a `due` or `priority` property aren't
 * mistaken for one. */
/**
 * The TaskNotes frontmatter field a card reads for one of the three mapped
 * properties.
 *
 * A card may carry its own mapping (the setup wizard writes one, read from
 * TaskNotes itself, so a vault that renamed its fields gets a working card
 * without a global setting being changed for every other board too); otherwise
 * the global mapping from Settings → Hearth applies, and an empty global falls
 * back to whatever the caller knows — TaskNotes' own live setting where it has
 * been read, or the stock field name.
 */
function taskNotesFieldName(
	settings: HomeSettings,
	cfg: TasksConfig | null,
	key: "status" | "due" | "priority",
	fallback: string,
): string {
	const own = (
		key === "status"
			? cfg?.taskNotesStatusField
			: key === "due"
				? cfg?.taskNotesDueField
				: cfg?.taskNotesPriorityField
	)?.trim();
	if (own) return own;
	const global = (
		key === "status"
			? settings.taskNotesStatusField
			: key === "due"
				? settings.taskNotesDueField
				: settings.taskNotesPriorityField
	).trim();
	return global || fallback;
}

/** The single status value counted as complete: the card's own override, then
 * the global done value, then "done". Only consulted when the card lists no
 * `taskNotesDoneStatuses` of its own. */
export function taskNotesDoneValue(settings: HomeSettings, cfg: TasksConfig | null): string {
	return cfg?.taskNotesDoneValue?.trim() || settings.taskNotesDoneValue.trim() || "done";
}

/** Build a predicate deciding whether a TaskNotes status value counts as
 * complete. If the card lists its own complete statuses (`taskNotesDoneStatuses`,
 * e.g. "done" + "canceled") those win; otherwise the single global done value
 * (Settings → Hearth) is used. Comparison is case-insensitive. */
function doneStatusMatcher(cfg: TasksConfig, globalDoneValue: string): (status: string) => boolean {
	const custom = (cfg.taskNotesDoneStatuses ?? [])
		.map((v) => v.trim().toLowerCase())
		.filter(Boolean);
	const done = custom.length ? new Set(custom) : new Set([globalDoneValue.trim().toLowerCase() || "done"]);
	return (status: string) => done.has(status.trim().toLowerCase());
}

/** Coerce a frontmatter scalar to a string, treating missing, empty, or
 * non-scalar (object/array) values as absent. Guards against a YAML object
 * being rendered as the literal "[object Object]" in task metadata. */
function scalarField(v: unknown): string | undefined {
	if (typeof v === "string") return v || undefined;
	if (typeof v === "number" || typeof v === "boolean" || typeof v === "bigint") return String(v);
	return undefined;
}

/** A string list from frontmatter: YAML arrays become entries; a scalar becomes
 * one entry. Duplicate values (case-insensitive, wikilink-normalized) collapse. */
function listField(v: unknown): string[] {
	const raw: string[] = [];
	if (Array.isArray(v)) {
		for (const item of v) {
			const s = scalarField(item);
			if (s) raw.push(s);
		}
	} else {
		const s = scalarField(v);
		if (s) raw.push(s);
	}
	const out: string[] = [];
	const seen = new Set<string>();
	for (const entry of raw) {
		const key = normalizeFilterTag(entry);
		if (!key || seen.has(key)) continue;
		seen.add(key);
		out.push(entry);
	}
	return out;
}

function asTaskFilterHit(hit: TaskHit): TaskFilterHit {
	return {
		text: hit.text,
		fileBasename: hit.file.basename,
		done: hit.done,
		due: hit.due,
		scheduled: hit.scheduled,
		status: hit.status,
		boardColumn: hit.boardColumn,
		checkboxLabel: hit.checkboxLabel,
		priority: hit.priority,
		contexts: hit.contexts,
		projects: hit.projects,
		tags: hit.tags,
	};
}

/** Just a note's frontmatter tags, without their leading "#". This is the set
 * the editor round-trips for a note-linked card: {@link writeMetadataFrontmatter}
 * writes the whole `tags` key, so offering the note's body tags for editing
 * would quietly hoist them into frontmatter on the next save. */
function noteFrontmatterTags(app: App, file: TFile): string[] {
	const raw: unknown = app.metadataCache.getFileCache(file)?.frontmatter?.tags;
	const values = Array.isArray(raw) ? raw : typeof raw === "string" ? raw.split(/[,\s]+/) : [];
	const out: string[] = [];
	const seen = new Set<string>();
	for (const value of values) {
		if (typeof value !== "string") continue;
		const tag = value.trim().replace(/^#/, "");
		if (!tag || seen.has(tag.toLowerCase())) continue;
		seen.add(tag.toLowerCase());
		out.push(tag);
	}
	return out;
}

/** Every tag on a note — frontmatter and inline — without its leading `#`.
 * Used for the TaskNotes source, where a task is a note of its own. */
function noteTagValues(app: App, file: TFile): string[] {
	return fileCacheTagValues(app.metadataCache.getFileCache(file));
}

function collectTaskNotesTasks(view: CardHost, cfg: TasksConfig): TaskHit[] {
	const s = view.plugin.settings;
	const setup = readTaskNotesSetup(view.app);
	const statusField = taskNotesFieldName(s, cfg, "status", setup.fields.status);
	const dueField = taskNotesFieldName(s, cfg, "due", setup.fields.due);
	const priorityField = taskNotesFieldName(s, cfg, "priority", setup.fields.priority);
	const contextsField = setup.fields.contexts;
	const projectsField = setup.fields.projects;
	// Which status values count as complete. A per-card list (e.g. "done" +
	// "canceled") overrides the single global done value; otherwise fall back to
	// that global value alone.
	const isDone = doneStatusMatcher(cfg, taskNotesDoneValue(s, cfg));
	// Tags every task note carries by construction — TaskNotes' own "this is a
	// task" tag and its archive tag — are dropped from a task's tag list: a chip
	// that every task matches filters nothing and only crowds the row.
	const structuralTags = new Set(
		[setup.identify.tag, setup.fields.archiveTag]
			.map((tag) => (tag ?? "").trim().replace(/^#/, "").toLowerCase())
			.filter(Boolean),
	);

	const files = view.app.vault.getMarkdownFiles().filter((f) => inTaskScope(f.path, cfg));
	const hits: TaskHit[] = [];
	for (const file of files) {
		const cache = view.app.metadataCache.getFileCache(file);
		const fm = cache?.frontmatter;
		if (!fm || !(statusField in fm)) continue;
		const status = String(fm[statusField] ?? "");
		const dueRawVal: unknown = fm[dueField];
		// TaskNotes stores due as YYYY-MM-DD by convention, but users may have
		// written a natural-language date — resolve either to YYYY-MM-DD and
		// keep the raw wording for display.
		let due: string | null = null;
		let dueRaw: string | null = null;
		if (typeof dueRawVal === "string" && dueRawVal.trim()) {
			const expr = dueRawVal.trim();
			dueRaw = expr;
			due = resolveDate(expr);
		}
		// TaskNotes' scheduled field ("scheduled" by default, remappable in its
		// field mapping): the day you plan to do the task. Read alongside due so
		// sorting and the date filter both see it.
		const scheduledRaw: unknown = fm[setup.fields.scheduled];
		const scheduled: string | null = typeof scheduledRaw === "string" ? scheduledRaw : null;
		const priority = scalarField(fm[priorityField]);
		const contexts = listField(fm[contextsField]);
		const projects = listField(fm[projectsField]);
		const tags = noteTagValues(view.app, file).filter((tag) => !structuralTags.has(tag.toLowerCase()));
		// TaskNotes stores the recurrence rule in a "recurrence" frontmatter
		// field (an RRULE like "FREQ=WEEKLY;INTERVAL=1" or "RRULE:FREQ=DAILY").
		const recurrence = scalarField(fm["recurrence"]);
		// TaskNotes records each completed occurrence of a recurring task as a
		// YYYY-MM-DD entry in "complete_instances". Read it so the completion
		// checkbox can reflect today's state and avoid double-completing.
		const ciRaw: unknown = fm["complete_instances"];
		const completeInstances: string[] = Array.isArray(ciRaw)
			? ciRaw.map((v) => String(v)).filter(Boolean)
			: [];
		hits.push({
			file,
			line: -1,
			text: String(fm.title ?? file.basename),
			done: isDone(status),
			due,
			dueRaw,
			scheduled,
			created: file.stat.ctime,
			recurrence,
			completeInstances,
			status,
			priority,
			contexts,
			projects,
			tags,
		});
	}
	return hits;
}

// ---- Kanban plugin board -------------------------------------------------

/** Resolve the Kanban board note for a card. Prefers the explicitly configured
 * `kanbanFile` path; otherwise auto-detects the first in-scope note whose
 * frontmatter carries the `kanban-plugin` key the Kanban plugin writes. */
function resolveKanbanFile(app: App, cfg: TasksConfig): TFile | null {
	const path = cfg.kanbanFile?.trim();
	if (path) {
		const f = app.vault.getAbstractFileByPath(path);
		return f instanceof TFile ? f : null;
	}
	for (const file of app.vault.getMarkdownFiles()) {
		if (!inTaskScope(file.path, cfg)) continue;
		const fm = app.metadataCache.getFileCache(file)?.frontmatter;
		if (fm && KANBAN_FRONTMATTER_KEY in fm) return file;
	}
	return null;
}

/** The extent of a Kanban card starting at `cardLine`: its item line plus any
 * deeper-indented, non-blank continuation lines (the card's description). `end`
 * is the exclusive line after the block; `descLines` is the continuation text
 * with its indentation and any list marker stripped. */
function cardBlockRange(lines: string[], cardLine: number): { end: number; descLines: string[] } {
	const indent = (/^(\s*)/.exec(lines[cardLine])?.[1] ?? "").length;
	const descLines: string[] = [];
	let end = cardLine + 1;
	while (end < lines.length) {
		const l = lines[end];
		if (l.trim() === "") break;
		if ((/^(\s*)/.exec(l)?.[1] ?? "").length <= indent) break;
		descLines.push(l.replace(/^\s*(?:[-*+]\s+)?/, ""));
		end++;
	}
	return { end, descLines };
}

/** The extent of a plain checkbox task's description — the lines nested under
 * it — in the same shape {@link cardBlockRange} returns for a Kanban card, so
 * both sources read and write the same sub-bullets.
 *
 * Unlike a Kanban card's block, the scan stops at the first nested checkbox: a
 * sub-task is a task in its own right — the scan collects it separately, with
 * its own description — so swallowing it here would show it twice, once as a
 * task and once as a line of its parent's description. Stopping there is also
 * what keeps a description write off the sub-task and everything under it. */
function checkboxBlockRange(lines: string[], taskLine: number): { end: number; descLines: string[] } {
	const indent = (/^(\s*)/.exec(lines[taskLine])?.[1] ?? "").length;
	const descLines: string[] = [];
	let end = taskLine + 1;
	while (end < lines.length) {
		const l = lines[end];
		if (l.trim() === "") break;
		if ((/^(\s*)/.exec(l)?.[1] ?? "").length <= indent) break;
		if (KANBAN_CARD_RE.test(l)) break;
		descLines.push(l.replace(/^\s*(?:[-*+]\s+)?/, ""));
		end++;
	}
	return { end, descLines };
}

/** A description compared the way it is written: line by line, trimmed, with
 * blank lines dropped — the same shape {@link descriptionBullets} lays down. So
 * a description that round-trips through the editor unchanged compares equal to
 * the lines already on disk, whatever their original indentation or markers. */
function sameDescription(a: string, b: string): boolean {
	const norm = (v: string) =>
		v
			.split(/\r?\n/)
			.map((l) => l.trim())
			.filter(Boolean)
			.join("\n");
	return norm(a) === norm(b);
}

/** Build the nested description bullet lines for a card whose item line has the
 * given indent (each non-empty description line becomes an indented `- ` item,
 * one level deeper). */
function descriptionBullets(description: string, itemIndent: string): string[] {
	return description
		.split(/\r?\n/)
		.map((l) => l.trim())
		.filter(Boolean)
		.map((l) => `${itemIndent}\t- ${l}`);
}

/** If `text` is essentially a single link to a note (`[[Note]]`, `[[Note|alias]]`
 * or `[alias](Note.md)`) — the shape "Convert to note" leaves on the board —
 * return the resolved note, else null. */
function soleLinkedNote(view: CardHost, text: string, sourcePath: string): TFile | null {
	const s = text.trim();
	let target: string | null = null;
	const wiki = /^\[\[([^\]]+?)\]\]$/.exec(s);
	if (wiki) {
		target = wiki[1].split("|")[0].trim();
	} else {
		const md = /^\[[^\]]*\]\(([^)]+?)\)$/.exec(s);
		if (md) {
			try {
				target = decodeURIComponent(md[1].trim());
			} catch {
				target = md[1].trim();
			}
		}
	}
	if (!target) return null;
	// Drop any heading/block anchor and a trailing ".md" so linkpath resolution
	// matches whether the link was written as a path or a bare basename.
	target = target.replace(/[#^].*$/, "").replace(/\.md$/i, "").trim();
	if (!target) return null;
	const f = view.app.metadataCache.getFirstLinkpathDest(target, sourcePath);
	return f instanceof TFile ? f : null;
}

/** Whether a line task is a note already: a Kanban card linked to one, or any
 * task whose text is just a link to a note (what converting one leaves). */
function isNoteTask(view: CardHost, hit: TaskHit): boolean {
	if (hit.linkedFile) return true;
	return soleLinkedNote(view, stripInlineTags(stripTaskMetadata(hit.text)), hit.file.path) !== null;
}

/** Read a linked note's body (frontmatter stripped) as plain description lines,
 * with any leading list marker removed. Joined with "\n"; empty when the note
 * has no body. Used to show a converted card's description "inside the note". */
async function readNoteDescription(view: CardHost, file: TFile): Promise<string> {
	let content: string;
	try {
		content = await view.app.vault.cachedRead(file);
	} catch {
		return "";
	}
	const body = content.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");
	return body
		.split(/\r?\n/)
		.map((l) => l.replace(/^\s*(?:[-*+]|\d+\.)\s+/, "").trim())
		.filter(Boolean)
		.join("\n");
}

/** Write a linked note's description (the body below its frontmatter) from the
 * quick-view editor: keeps the frontmatter intact and replaces the body with the
 * edited lines as bullet points. */
async function writeNoteDescription(view: CardHost, file: TFile, description: string): Promise<void> {
	try {
		const content = await view.app.vault.read(file);
		const fm = /^---\r?\n[\s\S]*?\r?\n---\r?\n?/.exec(content)?.[0] ?? "";
		const bullets = description
			.split(/\r?\n/)
			.map((l) => l.trim())
			.filter(Boolean)
			.map((l) => `- ${l}`)
			.join("\n");
		const next = fm ? (bullets ? `${fm.replace(/\r?\n?$/, "\n")}\n${bullets}\n` : fm) : bullets ? `${bullets}\n` : "";
		await view.app.vault.modify(file, next);
	} catch {
		new Notice(t().notices.taskChangedOnDisk);
	}
}

/** Read a Kanban board note: each `##` heading is a column and each checkbox
 * item beneath it is a card. In extended mode the Tasks-plugin emoji metadata
 * (📅 due, ⏫/🔼/🔽 priority, 🔁 recurrence) is parsed off each card so due dates
 * and priorities display and sort; otherwise cards are read as-is (plain text).
 * Returns the ordered columns too, so the Kanban layout can show empty lanes. */
async function collectKanbanTasks(
	view: CardHost,
	cfg: TasksConfig,
): Promise<{ hits: TaskHit[]; columns: KanbanColumn[]; file: TFile | null }> {
	const file = resolveKanbanFile(view.app, cfg);
	if (!file) return { hits: [], columns: [], file: null };
	const content = await view.app.vault.cachedRead(file);
	const lines = content.split("\n");
	const { columns, fenced } = parseKanbanColumns(lines);
	const extended = cfg.kanbanExtended ?? false;
	const hits: TaskHit[] = [];
	for (const col of columns) {
		let i = col.headingLine + 1;
		while (i < col.endLine) {
			// A checkbox inside a code block is an example, not a card (#400).
			const m = fenced[i] ? null : KANBAN_CARD_RE.exec(lines[i]);
			if (!m) {
				i++;
				continue;
			}
			const { end, descLines } = cardBlockRange(lines, i);
			const rawText = m[2].trim();
			if (!rawText) {
				// Ignore empty checkboxes ("- [ ]") and skip past their block.
				i = end;
				continue;
			}
			let text = rawText;
			let due: string | null = null;
			let dueRaw: string | null = null;
			let scheduled: string | null = null;
			let start: string | null = null;
			let doneDate: string | null = null;
			let priority: string | undefined;
			let recurrence: string | undefined;
			if (extended) {
				const dueExpr = readEmojiField(rawText, "📅");
				if (dueExpr) {
					dueRaw = dueExpr;
					due = resolveDate(dueExpr);
				}
				scheduled = readEmojiDate(rawText, "⏳") || null;
				start = readEmojiDate(rawText, "🛫") || null;
				doneDate = readEmojiDate(rawText, "✅") || null;
				priority = readPriorityEmoji(rawText);
				recurrence = readEmojiField(rawText, "🔁") ?? undefined;
				text = stripInlineTags(stripTaskMetadata(rawText));
			}
			// A card that is just a link to a note (as "Convert to note" produces)
			// is treated as that note: metadata missing from the card is read from
			// the note's frontmatter so it still shows and sorts, and "open note"
			// opens the linked note.
			const linkedFile = soleLinkedNote(view, extended ? text : stripTaskMetadata(rawText), file.path);
			// A card's own hashtags, plus — for a card that is really a link to a
			// note — that note's tags, so a converted card filters the same as the
			// card it was before.
			let tags = inlineTags(rawText);
			let completeInstances: string[] | undefined;
			if (extended && linkedFile) {
				const fm = view.app.metadataCache.getFileCache(linkedFile)?.frontmatter;
				if (fm) {
					const fmStr = (k: string): string | null => {
						const v: unknown = fm[k];
						return typeof v === "string" && v.trim() ? v.trim() : null;
					};
					if (!due) {
						const d = fmStr("due");
						if (d) {
							dueRaw = d;
							due = resolveDate(d);
						}
					}
					scheduled = scheduled || fmStr("scheduled");
					start = start || fmStr("start");
					doneDate = doneDate || fmStr("done");
					const fmPrio = fmStr("priority");
					if (!priority && fmPrio) priority = PRIORITY_EMOJI[fmPrio] ?? fmPrio;
					recurrence = recurrence || fmStr("recurrence") || undefined;
					const ci: unknown = fm["complete_instances"];
					if (Array.isArray(ci)) completeInstances = ci.map((v) => String(v)).filter(Boolean);
				}
			}
			if (linkedFile) {
				const held = new Set(tags.map((tag) => tag.toLowerCase()));
				tags = [...tags, ...noteTagValues(view.app, linkedFile).filter((tag) => !held.has(tag.toLowerCase()))];
			}
			hits.push({
				file,
				line: i,
				text,
				done: m[1].toLowerCase() === "x",
				due,
				dueRaw,
				scheduled,
				start,
				doneDate,
				created: file.stat.ctime,
				recurrence,
				priority,
				boardColumn: col.heading,
				description: descLines.join("\n"),
				linkedFile,
				completeInstances,
				tags,
			});
			i = end;
		}
	}
	return { hits, columns, file };
}

/** The subset of metadata emoji Hearth's editor manages (due/scheduled/start/
 * recurrence/priority). Completion (✅), created (➕) and cancelled (❌) markers
 * are left untouched when rewriting a card's metadata. */
const MANAGED_EMOJI_CLASS = "📅⏳🛫🔁⏫🔼🔽🔺⏬";

/** The single source of truth for turning a raw date expression — an ISO date
 * (YYYY-MM-DD) or natural-language wording ("today", "next friday", "in 3
 * days") — into a validated YYYY-MM-DD, or null when it isn't a real date. Both
 * the task card and the detail modal resolve dates through here (via the fields
 * they read), so they can never disagree about what a string means. Crucially
 * there is NO "already ISO-shaped, pass it through" shortcut: an impossible ISO
 * date (2026-02-31, month 13) is calendar-invalid and resolves to null rather
 * than leaking to the card as a bogus date. `parseNaturalDate` already accepts
 * any valid ISO date verbatim (regardless of how far out), so nothing valid is
 * lost. */
function resolveDate(expr: string): string | null {
	return parseNaturalDate(expr);
}

/** Read a Tasks-plugin date field (e.g. 📅) and resolve it to YYYY-MM-DD, or
 * "" when absent/unparseable. Accepts natural-language wording. */
function readEmojiDate(text: string, emoji: string): string {
	const expr = readEmojiField(text, emoji);
	if (!expr) return "";
	return resolveDate(expr) ?? "";
}

/** Read a line-metadata date field (➕/❌): like readEmojiDate, but a
 * trailing hashtag is a tag, not part of the date. */
function readMetadataDate(text: string, emoji: string): string {
	const expr = readMetadataField(text, emoji);
	if (!expr) return "";
	return resolveDate(expr) ?? "";
}

/** Whether a line on disk is still the card we read, ignoring anything Hearth
 * itself rewrites — the metadata markers and the inline tags. Both are edited
 * through this card, so a change to either is ours, not a sign that the file
 * moved on underneath us. */
function sameCardLine(lineText: string, hitText: string): boolean {
	const norm = (v: string) => stripInlineTags(stripTaskMetadata(v));
	return norm(lineText) === norm(hitText);
}

/** Set (or, when null, remove) a Tasks-plugin date field (e.g. 📅/⏳/🛫) on a
 * task's text to `date`, replacing any existing value for that marker. */
function withEmojiDate(text: string, emoji: string, date: string | null): string {
	const re = new RegExp(`${emoji}[^\\n\\r${TASK_EMOJI_CLASS}]*`, "gu");
	const base = text.replace(re, "").replace(/\s+/g, " ").trim();
	return date ? `${base} ${emoji} ${date}`.trim() : base;
}

/** Complete (or un-complete) the current occurrence of a recurring checkbox /
 * Kanban task in place, TaskNotes-style: the line stays unchecked (a recurring
 * task never retires) but on completion its ✅ done date is stamped to today and
 * its reference date (📅 due, else ⏳ scheduled, else 🛫 start) rolls forward to
 * the next occurrence — so it reads as done today and resets to open on its next
 * date. Un-completing removes today's ✅ and rolls the reference date back to
 * today. Bails (false) when the stored line no longer matches. */
export async function setLineRecurringInstanceDone(
	view: CardHost,
	hit: TaskHit,
	done: boolean,
): Promise<boolean> {
	const content = await view.app.vault.read(hit.file);
	const lines = content.split("\n");
	const cur = lines[hit.line];
	const m = cur != null ? KANBAN_CARD_RE.exec(cur) : null;
	if (!m || !sameCardLine(m[2], hit.text)) return false;
	const today: string = moment().format("YYYY-MM-DD");
	const rule = hit.recurrence ?? readEmojiField(m[2], "🔁") ?? "";
	// The reference date the recurrence advances: due first, then scheduled, then
	// start (whichever the card carries).
	const refEmoji = readEmojiField(m[2], "📅")
		? "📅"
		: readEmojiField(m[2], "⏳")
			? "⏳"
			: readEmojiField(m[2], "🛫")
				? "🛫"
				: null;
	let body = withDoneDate(m[2], false, today); // strip any existing ✅ first
	if (done) {
		if (refEmoji) {
			const curRef = readEmojiDate(m[2], refEmoji);
			// Advance from whichever is later — the card's date or today — so a
			// same-day or overdue occurrence lands on a future date.
			const from = curRef && curRef > today ? curRef : today;
			const next = nextRecurrenceDate(rule, from);
			if (next) body = withEmojiDate(body, refEmoji, next);
		}
		body = `${body} ✅ ${today}`.trim();
	} else if (refEmoji) {
		// Restore the occurrence being un-completed to today.
		body = withEmojiDate(body, refEmoji, today);
	}
	// A recurring task never retires its line — keep the checkbox unchecked so it
	// stays open; today's completion is tracked by the ✅ date instead.
	const prefix = cur
		.slice(0, cur.length - m[2].length)
		.replace(CHECKBOX_MARKER, (_x, pre: string, _s: string, post: string) => `${pre} ${post}`);
	lines[hit.line] = `${prefix}${body}`.trimEnd();
	await view.app.vault.modify(hit.file, lines.join("\n"));
	return true;
}

/** Complete (or reopen) a checkbox task from outside this card — the calendar
 * cards' checkbox source — with exactly the write the list layout makes: a
 * recurring task stamps ✅ and rolls its date forward, anything else flips the
 * box and keeps its ✅ date in sync. `raw` is the line's text as read; the write
 * bails (false) when the line no longer matches it. */
export async function setCheckboxTaskDone(
	view: CardHost,
	file: TFile,
	line: number,
	raw: string,
	done: boolean,
): Promise<boolean> {
	const recurrence = readEmojiField(raw, "🔁") ?? undefined;
	const hit: TaskHit = {
		file,
		line,
		text: raw,
		done: !done,
		due: null,
		dueRaw: null,
		scheduled: null,
		created: file.stat.ctime,
		recurrence,
	};
	return recurrence ? setLineRecurringInstanceDone(view, hit, done) : setKanbanCardDone(view, hit, done, true);
}

/** Flip a Kanban card's checkbox to `done` in place, and — in extended mode —
 * add/remove its ✅ done date to match. Bails (false) if the stored line no
 * longer matches the card. */
export async function setKanbanCardDone(
	view: CardHost,
	hit: TaskHit,
	done: boolean,
	extended: boolean,
): Promise<boolean> {
	const content = await view.app.vault.read(hit.file);
	const lines = content.split("\n");
	const cur = lines[hit.line];
	const m = cur != null ? KANBAN_CARD_RE.exec(cur) : null;
	if (!m || !sameCardLine(m[2], hit.text)) return false;
	const marker = cur
		.slice(0, cur.length - m[2].length)
		.replace(CHECKBOX_MARKER, (_x, pre: string, _s: string, post: string) => `${pre}${done ? "x" : " "}${post}`);
	const body = extended ? withDoneDate(m[2], done, moment().format("YYYY-MM-DD")) : m[2];
	lines[hit.line] = `${marker}${body}`;
	await view.app.vault.modify(hit.file, lines.join("\n"));
	return true;
}

/** Move a Kanban card's checkbox line (plus any nested continuation lines) out
 * of its current column and under `targetHeading` in the board note. The card's
 * done state normally stays as-is (column and completion are independent), but
 * when `markDone` is set — the target is a "done column" — the card is checked
 * as it lands. Bails (returning false) if the stored line no longer matches. */
async function moveKanbanCard(
	view: CardHost,
	hit: TaskHit,
	targetHeading: string,
	markDone?: boolean,
	doneDate?: string,
): Promise<boolean> {
	const content = await view.app.vault.read(hit.file);
	const lines = content.split("\n");
	const cur = lines[hit.line];
	const m = cur != null ? KANBAN_CARD_RE.exec(cur) : null;
	if (!m) return false; // line changed under us
	if (!sameCardLine(m[2], hit.text)) return false;

	// Capture the card block: the item line plus any deeper-indented, non-blank
	// continuation lines (nested content that belongs to the card).
	const indent = (/^(\s*)/.exec(cur)?.[1] ?? "").length;
	let end = hit.line + 1;
	while (end < lines.length) {
		const l = lines[end];
		if (l.trim() === "") break;
		if ((/^(\s*)/.exec(l)?.[1] ?? "").length <= indent) break;
		end++;
	}
	const block = lines.slice(hit.line, end);
	if (markDone) {
		const bm = KANBAN_CARD_RE.exec(block[0]);
		const bodyMarker = block[0]
			.slice(0, block[0].length - (bm?.[2].length ?? 0))
			.replace(CHECKBOX_MARKER, (_x, pre: string, _s: string, post: string) => `${pre}x${post}`);
		const body = doneDate && bm ? withDoneDate(bm[2], true, doneDate) : bm?.[2] ?? "";
		block[0] = `${bodyMarker}${body}`;
	}
	// Also drop one trailing blank line so blanks don't accumulate on each move.
	let removeEnd = end;
	if (lines[removeEnd]?.trim() === "") removeEnd++;
	lines.splice(hit.line, removeEnd - hit.line);

	if (!insertCardBlock(lines, targetHeading, block)) return false;
	await view.app.vault.modify(hit.file, lines.join("\n"));
	return true;
}

/** Append a new card under `heading` in the configured board note, checked when
 * `markDone` (the target is a "done column") and unchecked otherwise. Any
 * `description` is written as plain-text sub-bullets under the card. */
export async function addKanbanCard(
	view: CardHost,
	cfg: TasksConfig,
	heading: string,
	text: string,
	markDone?: boolean,
	doneDate?: string,
	description?: string,
): Promise<boolean> {
	const file = resolveKanbanFile(view.app, cfg);
	if (!file) return false;
	const content = await view.app.vault.read(file);
	const lines = content.split("\n");
	let body = text.replace(/\r?\n/g, " ").trim();
	if (markDone && doneDate) body = withDoneDate(body, true, doneDate);
	const block = [`- [${markDone ? "x" : " "}] ${body}`, ...descriptionBullets(description ?? "", "")];
	if (!insertCardBlock(lines, heading, block)) return false;
	await view.app.vault.modify(file, lines.join("\n"));
	return true;
}

/** Add a new Kanban card as its own note (a link on the board) instead of an
 * inline checkbox — the same result as adding a card and immediately converting
 * it, honouring the card's convert-to-note template and metadata-to-frontmatter
 * options. Creates the note (template + description bullets, and frontmatter
 * metadata when scraping), then inserts a link card into `heading`'s column. */
async function addKanbanCardAsNote(
	view: CardHost,
	cfg: TasksConfig,
	heading: string,
	title: string,
	meta: TaskMeta,
	noteBody: string,
	markDone?: boolean,
	doneDate?: string,
): Promise<boolean> {
	const board = resolveKanbanFile(view.app, cfg);
	if (!board) return false;
	const safeTitle =
		(title || "Untitled").replace(/[\\/:*?"<>|#^[\]]+/g, " ").replace(/\s+/g, " ").trim() || "Untitled";
	let note: TFile;
	try {
		const folder = await createDestinationFolder(view.app, cfg.convertNoteFolder ?? "", board.path);
		note = await view.app.fileManager.createNewMarkdownFile(folder, safeTitle);
	} catch {
		return false;
	}
	// The note body is whatever the add form assembled (a template preview the
	// user may have edited, or plain text) with {{title}} resolved now.
	const body = applyConvertTemplate(noteBody ?? "", safeTitle).replace(/\s+$/, "");
	if (body) await view.app.vault.modify(note, `${body}\n`);

	// Metadata: to the note's frontmatter when scraping, else onto the board link
	// as emoji markers (matching convert-to-note).
	const scrape = cfg.convertMetadataToFrontmatter ?? false;
	if (scrape) {
		await writeMetadataFrontmatter(view, note, meta);
		if (markDone && doneDate) {
			try {
				await view.app.fileManager.processFrontMatter(note, (fm: Record<string, unknown>) => {
					fm["done"] = doneDate;
				});
			} catch {
				// Frontmatter write failed — the note and link are still created.
			}
		}
	}

	const content = await view.app.vault.read(board);
	const lines = content.split("\n");
	const link = view.app.fileManager.generateMarkdownLink(note, board.path);
	let cardBody = link;
	if (!scrape) {
		cardBody = `${applyInlineTags(link, meta.tags ?? [])}${buildMetadataSuffix(meta)}`;
		if (markDone && doneDate) cardBody = withDoneDate(cardBody, true, doneDate);
	}
	const block = [`- [${markDone ? "x" : " "}] ${cardBody}`.trimEnd()];
	if (!insertCardBlock(lines, heading, block)) return false;
	await view.app.vault.modify(board, lines.join("\n"));
	return true;
}

/** Mark a batch of Kanban cards (all in the same board note) done in a single
 * write, stamping the ✅ done date when `doneDate` is given. Skips any line that
 * no longer matches its card. Used when a column is toggled into a "done
 * column" so the cards already in it complete at once. */
async function markCardsDone(view: CardHost, hits: TaskHit[], doneDate?: string): Promise<void> {
	if (!hits.length) return;
	const file = hits[0].file;
	const content = await view.app.vault.read(file);
	const lines = content.split("\n");
	let changed = false;
	for (const hit of hits) {
		const line = lines[hit.line];
		const m = line != null ? KANBAN_CARD_RE.exec(line) : null;
		if (!m) continue;
		if (!sameCardLine(m[2], hit.text)) continue;
		const marker = line
			.slice(0, line.length - m[2].length)
			.replace(CHECKBOX_MARKER, (_x, pre: string, _s: string, post: string) => `${pre}x${post}`);
		const body = doneDate ? withDoneDate(m[2], true, doneDate) : m[2];
		lines[hit.line] = `${marker}${body}`;
		changed = true;
	}
	if (changed) await view.app.vault.modify(file, lines.join("\n"));
}

/** Attach a right-click menu to a Tasks-plugin task: edit in the plugin's own
 * dialog (so the note keeps the vault's task format), open the note, delete.
 * Hearth's own metadata editor and convert-to-note are deliberately not
 * offered here — both would rewrite the line in Hearth's shape. */
function attachTasksPluginCardMenu(
	view: CardHost,
	cfg: TasksConfig,
	hit: TaskHit,
	el: HTMLElement,
	refresh: () => void,
): void {
	el.addEventListener("contextmenu", (e) => {
		e.preventDefault();
		e.stopPropagation();
		tasksPluginMenu(view, hit, refresh)?.showAtMouseEvent(e);
	});
}

/** A Tasks-plugin task's menu: the plugin's own edit dialog, opening the
 * note, and deleting the line. Shared by the graphical card's right-click and
 * terminal mode's. */
export function tasksPluginMenu(view: CardHost, hit: TaskHit, refresh: () => void, into?: Menu): Menu | null {
	if (hit.line < 0) return into ?? null;
	const menu = into ?? hearthMenu();
	if (into) into.addSeparator();
	menu.addItem((item) =>
		item
			.setTitle(t().cards.tasks.editInTasksPlugin)
			.setIcon("pencil")
			.onClick(() => {
				void editTasksPluginTask(view, hit.file, hit.line, hit.text).then((ok) => {
					if (!ok) new Notice(t().notices.taskChangedOnDisk);
					refresh();
				});
			}),
	);
	menu.addItem((item) =>
		item
			.setTitle(t().cards.tasks.openNote)
			.setIcon("file-text")
			.onClick(() => void openTaskFile(view, hit).then(refresh)),
	);
	menu.addSeparator();
	menu.addItem((item) =>
		item
			.setTitle(t().cards.tasks.deleteTask)
			.setIcon("trash-2")
			.setWarning(true)
			.onClick(() => {
				confirmAction(view.app, {
					title: t().cards.tasks.deleteTask,
					message: t().cards.tasks.deleteTaskConfirm,
					confirmText: t().cards.tasks.deleteTask,
					expressive: false,
					onConfirm: () => {
						void deleteTasksPluginTask(view, hit.file, hit.line, hit.text).then((ok) => {
							if (!ok) new Notice(t().notices.taskChangedOnDisk);
							refresh();
						});
					},
				});
			}),
	);
	return menu;
}

/** Attach a right-click menu to a task row/card. Every metadata-capable task
 * (Kanban cards, and plain checkboxes — which always read their marks) offers
 * "Edit dates & priority"; Kanban cards additionally offer convert-to-note and
 * delete. Kanban cards get a description field in the editor; checkboxes don't
 * (their nested lines may be sub-tasks, not a description). */
function attachKanbanCardMenu(
	view: CardHost,
	cfg: TasksConfig,
	hit: TaskHit,
	el: HTMLElement,
	refresh: () => void,
): void {
	const isKanban = !!hit.boardColumn;
	// Metadata editing is offered wherever the marks are managed (checkboxes by
	// default, Kanban cards in extended mode). A card linked to a note edits its
	// note's frontmatter instead of the board line (handled in setKanbanCardMetadata).
	const canEditMeta = taskMetaEnabled(cfg, hit);
	// Nothing to show for a plain checkbox with metadata off — leave the native
	// context menu alone rather than popping an empty one.
	if (!canEditMeta && !isKanban) return;
	el.addEventListener("contextmenu", (e) => {
		e.preventDefault();
		e.stopPropagation();
		taskMenu(view, cfg, hit, refresh)?.showAtMouseEvent(e);
	});
}

/** A line task's menu: edit its metadata where the marks are managed, and for
 * a Kanban card convert or delete it. Null when there is nothing to offer (a
 * plain checkbox with metadata off). Shared by the graphical card's right-click
 * and terminal mode's. Tasks-plugin tasks go through the plugin's own dialog
 * instead, so the note keeps the vault's task format. */
export function taskMenu(
	view: CardHost,
	cfg: TasksConfig,
	hit: TaskHit,
	refresh: () => void,
	into?: Menu,
): Menu | null {
	if ((cfg.source ?? "checkbox") === "obsidian-tasks") {
		return tasksPluginMenu(view, hit, refresh, into);
	}
	const isKanban = !!hit.boardColumn;
	const canEditMeta = taskMetaEnabled(cfg, hit);
	if (!canEditMeta && !isKanban) return into ?? null;
	// Appending to another menu (the matrix's) sets this one's items apart.
	if (into) into.addSeparator();
	const menu = into ?? hearthMenu();
	if (canEditMeta) {
		menu.addItem((item) =>
			item
				.setTitle(t().cards.tasks.editMetadata)
				.setIcon("calendar-clock")
				.onClick(() => {
					const current: TaskMeta = {
						priority: priorityKey(hit.priority),
						tags: hit.linkedFile
							? noteFrontmatterTags(view.app, hit.linkedFile)
							: (hit.tags ?? []),
						recurrence: hit.recurrence ?? "",
						start: hit.start ?? "",
						scheduled: hit.scheduled ?? "",
						due: hit.due ?? "",
					};
					// A linked card's description lives in its note, so only its
					// metadata (frontmatter) is editable here; a card or checkbox on a
					// line of its own edits both.
					const ownsLines = hit.line >= 0 && !hit.linkedFile;
					const modal = new TaskMetadataModal(view.app, current, hit.description ?? "", ownsLines, (meta, description) => {
						void setKanbanCardMetadata(view, hit, meta, description).then((ok) => {
							if (!ok) new Notice(t().notices.taskChangedOnDisk);
							refresh();
						});
					});
					dressModal(modal, tasksExpressive(cfg)).open();
				}),
		);
	}
	// Any line task can become a note of its own; one that is a link to a note
	// already has nothing to convert.
	if (!isNoteTask(view, hit)) {
		menu.addItem((item) =>
			item
				.setTitle(t().cards.tasks.convertToNote)
				.setIcon("file-output")
				.onClick(() => void convertTaskToNote(view, cfg, hit).then(refresh)),
		);
	}
	if (isKanban) {
		// Deleting stands apart from the rest, when there is a rest.
		if (canEditMeta || !hit.linkedFile) menu.addSeparator();
		menu.addItem((item) =>
			item
				.setTitle(t().cards.tasks.deleteCard)
				.setIcon("trash-2")
				.setWarning(true)
				.onClick(() => {
					void deleteKanbanCard(view, hit).then((ok) => {
						if (!ok) new Notice(t().notices.taskChangedOnDisk);
						refresh();
					});
				}),
		);
	}
	return menu;
}

/** Render task text into `el`, turning `[[wikilinks]]` and `[label](url)` into
 * clickable links (the rest stays plain text). Link clicks open the target and
 * stop propagation so they don't also trigger the card's open-on-click. */
function fillTaskText(view: CardHost, el: HTMLElement, text: string, sourcePath: string): void {
	const re = /\[\[([^\]]+?)\]\]|\[([^\]]+?)\]\(([^)]+?)\)/g;
	let last = 0;
	let m: RegExpExecArray | null;
	while ((m = re.exec(text)) !== null) {
		if (m.index > last) el.appendText(text.slice(last, m.index));
		if (m[1] != null) {
			const [target, alias] = m[1].split("|");
			const link = el.createSpan({ cls: "hearth-task-link", text: (alias ?? target).trim() });
			link.addEventListener("click", (ev) => {
				ev.stopPropagation();
				ev.preventDefault();
				void openLink(view, target.trim(), sourcePath, "link", ev);
			});
		} else {
			const link = el.createSpan({ cls: "hearth-task-link", text: m[2] });
			const url = m[3];
			link.addEventListener("click", (ev) => {
				ev.stopPropagation();
				ev.preventDefault();
				if (/^https?:\/\//i.test(url)) window.open(url, "_blank");
				else void openLink(view, url, sourcePath, "link", ev);
			});
		}
		last = re.lastIndex;
	}
	if (last < text.length) el.appendText(text.slice(last));
	if (!el.childNodes.length) el.appendText(text);
}

/** Set (or clear) a Kanban card's due date and priority, rewriting the card
 * line's Tasks-plugin metadata in place while preserving its text and any link.
 * `due` is "" to clear; `priority` is "high"/"medium"/"low" or "" to clear. */
async function setKanbanCardMetadata(
	view: CardHost,
	hit: TaskHit,
	meta: TaskMeta,
	description: string,
): Promise<boolean> {
	// A card linked to a note keeps its metadata in that note's frontmatter —
	// edits are written there, not onto the board link.
	if (hit.linkedFile) return writeMetadataFrontmatter(view, hit.linkedFile, meta);
	const content = await view.app.vault.read(hit.file);
	const lines = content.split("\n");
	const cur = lines[hit.line];
	const m = cur != null ? KANBAN_CARD_RE.exec(cur) : null;
	if (!m || !sameCardLine(m[2], hit.text)) return false;
	// Strip the managed markers (priority/recurrence/start/scheduled/due and
	// their values) from the card text, leaving ✅/➕/❌ untouched, then re-append
	// the new markers.
	const managedRe = new RegExp(`[${MANAGED_EMOJI_CLASS}][^\\n\\r${TASK_EMOJI_CLASS}]*`, "gu");
	// Tags live in the line's text, not in a marker, so they're synced here:
	// a tag the line already has keeps its place, one the edit dropped is cut,
	// and a new one is appended before the metadata tail.
	const base = applyInlineTags(m[2].replace(managedRe, "").replace(/\s+/g, " ").trim(), meta.tags ?? []);
	const itemIndent = /^(\s*)/.exec(cur)?.[1] ?? "";
	const prefix = cur.slice(0, cur.length - m[2].length);
	const newItem = `${prefix}${base}${buildMetadataSuffix(meta)}`.trimEnd();
	if (hit.boardColumn) {
		// Kanban card: replace the item line and its old description sub-bullets
		// with the new item line and freshly-built description bullets.
		const { end } = cardBlockRange(lines, hit.line);
		lines.splice(hit.line, end - hit.line, newItem, ...descriptionBullets(description, itemIndent));
	} else {
		// Plain checkbox: the same rewrite, but only over the lines that are its
		// own description (never a nested sub-task), and only when the description
		// actually changed — a metadata-only edit, a date picked off a chip say,
		// must leave what the note wrote under the task exactly as it stands,
		// indentation and markers included.
		const { end, descLines } = checkboxBlockRange(lines, hit.line);
		if (sameDescription(description, descLines.join("\n"))) lines[hit.line] = newItem;
		else lines.splice(hit.line, end - hit.line, newItem, ...descriptionBullets(description, itemIndent));
	}
	await view.app.vault.modify(hit.file, lines.join("\n"));
	return true;
}

/** Rewrite a line-based card's title text in place, preserving its checkbox mark
 * and any Tasks-plugin metadata markers (dates, priority, repeat, and the ✅/➕/❌
 * stamps). Only the descriptive text is replaced; nested description lines are
 * left untouched. `extended` mirrors {@link taskMetaEnabled}: when on, the emoji
 * markers are treated as metadata and reattached after the new title; when off,
 * the whole line text is the title and is replaced verbatim. Bails (returns
 * false) if the stored line no longer matches the card, or the new title is empty. */
async function setKanbanCardText(
	view: CardHost,
	hit: TaskHit,
	newText: string,
	extended: boolean,
): Promise<boolean> {
	const content = await view.app.vault.read(hit.file);
	const lines = content.split("\n");
	const cur = lines[hit.line];
	const m = cur != null ? KANBAN_CARD_RE.exec(cur) : null;
	if (!m || !sameCardLine(m[2], hit.text)) return false;
	const clean = newText.replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim();
	if (!clean) return false; // never write a text-less card
	const prefix = cur.slice(0, cur.length - m[2].length);
	let rest: string;
	if (extended) {
		// Pull out every metadata marker (in order) so interspersed dates/priority
		// survive, then reattach them after the freshly-typed title.
		const markerRe = new RegExp(`[${TASK_EMOJI_CLASS}][^\\n\\r${TASK_EMOJI_CLASS}]*`, "gu");
		const markers: string[] = [];
		let mm: RegExpExecArray | null;
		while ((mm = markerRe.exec(m[2])) !== null) markers.push(mm[0].trim());
		rest = [clean, ...markers].join(" ").replace(/\s+/g, " ").trim();
	} else {
		rest = clean;
	}
	const newItem = `${prefix}${rest}`.trimEnd();
	if (newItem === cur) return true; // no-op edit
	lines[hit.line] = newItem;
	await view.app.vault.modify(hit.file, lines.join("\n"));
	return true;
}

/** Set (or clear) a line-based task's description, independent of its metadata:
 * a card linked to a note writes it to the note body; a Kanban card or a plain
 * checkbox replaces the nested `- ` sub-bullets under its item line, leaving the
 * item line (title and metadata) untouched. This is the description-only path
 * used when Tasks-plugin metadata isn't managed (`kanbanExtended` /
 * `checkboxExtended` off), so no markers are rewritten. Bails (returns false) if
 * the stored line no longer matches the task. */
async function setTaskDescription(
	view: CardHost,
	hit: TaskHit,
	description: string,
): Promise<boolean> {
	if (hit.linkedFile) {
		await writeNoteDescription(view, hit.linkedFile, description);
		return true;
	}
	const content = await view.app.vault.read(hit.file);
	const lines = content.split("\n");
	const cur = lines[hit.line];
	const m = cur != null ? KANBAN_CARD_RE.exec(cur) : null;
	if (!m || !sameCardLine(m[2], hit.text)) return false;
	const itemIndent = /^(\s*)/.exec(cur)?.[1] ?? "";
	// A Kanban card owns every line nested under it; a checkbox's description
	// stops at its first sub-task, which this write must not touch.
	const { end } = hit.boardColumn ? cardBlockRange(lines, hit.line) : checkboxBlockRange(lines, hit.line);
	// Swap just the description sub-bullets (item line + 1 … block end) for the
	// freshly-built ones, keeping the task's title/metadata line as-is.
	lines.splice(hit.line + 1, end - (hit.line + 1), ...descriptionBullets(description, itemIndent));
	await view.app.vault.modify(hit.file, lines.join("\n"));
	return true;
}

/** Delete a Kanban card (its checkbox line plus any nested continuation lines,
 * and one trailing blank line) from the board note. Bails if the stored line no
 * longer matches the card. */
async function deleteKanbanCard(view: CardHost, hit: TaskHit): Promise<boolean> {
	const content = await view.app.vault.read(hit.file);
	const lines = content.split("\n");
	const cur = lines[hit.line];
	const m = cur != null ? KANBAN_CARD_RE.exec(cur) : null;
	if (!m || !sameCardLine(m[2], hit.text)) return false;
	const indent = (/^(\s*)/.exec(cur)?.[1] ?? "").length;
	let end = hit.line + 1;
	while (end < lines.length) {
		const l = lines[end];
		if (l.trim() === "") break;
		if ((/^(\s*)/.exec(l)?.[1] ?? "").length <= indent) break;
		end++;
	}
	let removeEnd = end;
	if (lines[removeEnd]?.trim() === "") removeEnd++;
	lines.splice(hit.line, removeEnd - hit.line);
	await view.app.vault.modify(hit.file, lines.join("\n"));
	return true;
}

/** Swap a card's title for an inline text input so it can be renamed in place,
 * mirroring the column rename. Enter (or blur) commits, Escape cancels; the
 * card's drag is suspended while editing so selecting text doesn't start a drag,
 * and clicks on the input are kept from bubbling to the card's open handler. */
function startCardTitleEdit(
	view: CardHost,
	cfg: TasksConfig,
	hit: TaskHit,
	row: HTMLElement,
	textEl: HTMLElement,
	card: HTMLElement,
	refresh: () => void,
): void {
	const extended = taskMetaEnabled(cfg, hit);
	const wasDraggable = card.getAttribute("draggable");
	card.setAttribute("draggable", "false");
	textEl.hide();
	const input = row.createEl("textarea", {
		cls: "hearth-kanban-card-edit",
		attr: { rows: "1", "aria-label": t().cards.tasks.editTitleHint },
	});
	row.insertBefore(input, textEl);
	input.value = hit.text || "";
	input.focus();
	input.select();
	let done = false;
	const cleanup = () => {
		input.remove();
		textEl.show();
		if (wasDraggable != null) card.setAttribute("draggable", wasDraggable);
	};
	const commit = () => {
		if (done) return;
		done = true;
		const next = input.value.trim();
		cleanup();
		if (next && next !== (hit.text || "")) {
			void setKanbanCardText(view, hit, next, extended).then((ok) => {
				if (!ok) new Notice(t().notices.taskChangedOnDisk);
				refresh();
			});
		}
	};
	const cancel = () => {
		if (done) return;
		done = true;
		cleanup();
	};
	input.addEventListener("keydown", (ke) => {
		// Enter commits (a card title is a single line); Shift+Enter is ignored so
		// it can't split the title. Escape cancels.
		if (ke.key === "Enter" && !ke.shiftKey) {
			ke.preventDefault();
			commit();
		} else if (ke.key === "Escape") {
			ke.preventDefault();
			cancel();
		}
	});
	input.addEventListener("blur", commit);
	// Keep clicks/drags on the input from bubbling to the card's open/drag handlers.
	for (const type of ["mousedown", "click", "dblclick", "pointerdown"])
		input.addEventListener(type, (e) => e.stopPropagation());
}

/** Swap a Kanban column's title span for an inline text input to rename it.
 * Enter (or blur) commits, Escape cancels; the header's drag is suspended while
 * editing so text selection doesn't start a column drag. */
function startColumnRename(
	view: CardHost,
	cfg: TasksConfig,
	head: HTMLElement,
	titleEl: HTMLElement,
	oldLabel: string,
	refresh: () => void,
): void {
	const wasDraggable = head.getAttribute("draggable");
	head.setAttribute("draggable", "false");
	titleEl.hide();
	const input = head.createEl("input", {
		cls: "hearth-kanban-col-rename",
		attr: { type: "text", "aria-label": t().cards.tasks.renameColumnHint },
	});
	head.insertBefore(input, titleEl);
	input.value = oldLabel;
	input.focus();
	input.select();
	let done = false;
	const cleanup = () => {
		input.remove();
		titleEl.show();
		if (wasDraggable != null) head.setAttribute("draggable", wasDraggable);
	};
	const commit = () => {
		if (done) return;
		done = true;
		const next = input.value.trim();
		cleanup();
		if (next && next !== oldLabel) void renameKanbanColumn(view, cfg, oldLabel, next).then(refresh);
	};
	const cancel = () => {
		if (done) return;
		done = true;
		cleanup();
	};
	input.addEventListener("keydown", (ke) => {
		if (ke.key === "Enter") {
			ke.preventDefault();
			commit();
		} else if (ke.key === "Escape") {
			ke.preventDefault();
			cancel();
		}
	});
	input.addEventListener("blur", commit);
	// Keep clicks/drags on the input from bubbling to the header's handlers.
	for (const type of ["mousedown", "click", "dblclick", "pointerdown"])
		input.addEventListener(type, (e) => e.stopPropagation());
}

/** Rename a Kanban board column: rewrite its `## heading` line and remap the
 * card's stored column keys (order/hidden/done) from the old to the new key. */
async function renameKanbanColumn(
	view: CardHost,
	cfg: TasksConfig,
	oldHeading: string,
	newHeading: string,
): Promise<void> {
	const file = resolveKanbanFile(view.app, cfg);
	if (!file) return;
	const content = await view.app.vault.read(file);
	const lines = content.split("\n");
	const { columns } = parseKanbanColumns(lines);
	const col = columns.find((c) => c.heading === oldHeading);
	if (!col) return;
	lines[col.headingLine] = `## ${newHeading}`;
	await view.app.vault.modify(file, lines.join("\n"));
	// Remap the lowercased column keys the config stores.
	const oldKey = oldHeading.toLowerCase();
	const newKey = newHeading.toLowerCase();
	const remap = (arr: string[] | undefined) => arr?.map((k) => (k === oldKey ? newKey : k));
	cfg.kanbanOrder = remap(cfg.kanbanOrder);
	cfg.kanbanHidden = remap(cfg.kanbanHidden);
	cfg.kanbanDoneColumns = remap(cfg.kanbanDoneColumns);
	await view.plugin.saveData(view.plugin.settings);
}

/**
 * Turn a line task — a Kanban card or a checkbox — into a note of its own and
 * replace the task's text with a link to it, keeping the checkbox state and any
 * Tasks-plugin metadata tail. The note is created in the card's configured
 * folder (else Obsidian's default location for new notes) from its configured
 * template: a Templater template runs through Templater when it is installed,
 * any other is filled in with {{title}}/{{date}}/{{time}}. The task's
 * description lines move into the note as bullet points. Returns the note, or
 * null when nothing was changed.
 */
async function convertTaskToNote(view: CardHost, cfg: TasksConfig, hit: TaskHit): Promise<TFile | null> {
	const app = view.app;
	const board = hit.file;
	const content = await app.vault.read(board);
	const lines = content.split("\n");
	const cur = lines[hit.line];
	const m = cur != null ? KANBAN_CARD_RE.exec(cur) : null;
	if (!m || !sameCardLine(m[2], hit.text)) {
		new Notice(t().notices.taskChangedOnDisk);
		return null;
	}
	// Sanitise the task title for use as a filename. Its tags stay on the task
	// (below), not in the note's name.
	const tags = inlineTags(m[2]);
	const title = (stripInlineTags(stripTaskMetadata(m[2])) || "Untitled").replace(/[\\/:*?"<>|#^[\]]+/g, " ").replace(/\s+/g, " ").trim() || "Untitled";
	// The task's nested lines are its description — they move into the note (as
	// bullet points), not left orphaned under the link. A checkbox's stop at its
	// first sub-task, which stays where it is.
	const { descLines } = hit.boardColumn ? cardBlockRange(lines, hit.line) : checkboxBlockRange(lines, hit.line);
	const bullets = descLines.map((l) => `- ${l.trim()}`).join("\n");
	const folder = await createDestinationFolder(app, cfg.convertNoteFolder ?? "", board.path);
	const template = resolveTemplateFile(app, cfg.convertNoteTemplate ?? "");
	let templateText = "";
	if (template) {
		try {
			templateText = await app.vault.read(template);
		} catch {
			// Template unreadable — carry on without it.
		}
	}

	let note: TFile | null = null;
	if (template && /<%[\s\S]*?%>/.test(templateText) && isTemplaterAvailable(app)) {
		// Templater syntax only means something to Templater, so it makes the
		// note. A cancelled prompt or a template error (Templater reports its
		// own) leaves the task as it was.
		note = await createNoteFromTemplate(app, { template, folder: folder.path, filename: title });
		if (!note) return null;
		if (bullets) {
			const made = note;
			await app.vault.process(made, (body) => `${body.replace(/\s+$/, "")}${body.trim() ? "\n\n" : ""}${bullets}\n`);
		}
	} else {
		try {
			note = await app.fileManager.createNewMarkdownFile(folder, title);
		} catch {
			new Notice(t().notices.couldNotConvertCard);
			return null;
		}
		// Seed the note body: the template (Obsidian-core-style substitution)
		// followed by the description as bullet points.
		const bodyParts: string[] = [];
		if (templateText) bodyParts.push(applyConvertTemplate(templateText, title));
		if (bullets) bodyParts.push(bullets);
		if (bodyParts.length) await app.vault.modify(note, bodyParts.join("\n\n"));
	}

	// Optionally scrape the task's Tasks-plugin metadata into the note's YAML
	// frontmatter (read straight off the line so it works even when the line
	// wasn't parsed in extended mode). When scraping, the metadata now lives in
	// the note, so the emoji tail is dropped from the link.
	const scrape = cfg.convertMetadataToFrontmatter ?? false;
	if (scrape) await writeTaskFrontmatter(view, note, m[2]);

	// The task's line is read again: Templater may have taken a while, and the
	// note it was given could have been edited meanwhile.
	const fresh = (await app.vault.read(board)).split("\n");
	const again = fresh[hit.line];
	const am = again != null ? KANBAN_CARD_RE.exec(again) : null;
	if (!am || am[2] !== m[2]) {
		new Notice(t().notices.taskChangedOnDisk);
		return note;
	}
	const range = hit.boardColumn ? cardBlockRange(fresh, hit.line) : checkboxBlockRange(fresh, hit.line);
	const link = applyInlineTags(app.fileManager.generateMarkdownLink(note, board.path), tags);
	// The tags are on the link already, wherever the line had them.
	const meta = scrape ? "" : stripInlineTags(extractMetadataTail(m[2]));
	// Everything before the task's text (indent + `- [x] `) is preserved; its
	// description lines are removed (they moved into the note), leaving just
	// the link line.
	const prefix = again.slice(0, again.length - am[2].length);
	fresh.splice(hit.line, range.end - hit.line, `${prefix}${link}${meta ? ` ${meta}` : ""}`);
	await app.vault.modify(board, fresh.join("\n"));
	return note;
}

/** Substitute the note-template variables supported for convert-to-note:
 * {{title}}, {{date}}, {{time}} and their {{date:FMT}}/{{time:FMT}} formatted
 * variants (mirrors the daily-note template substitution). */
function applyConvertTemplate(raw: string, title: string): string {
	const now = moment();
	return raw
		.replace(/\{\{\s*date\s*:\s*([^}]+?)\s*\}\}/gi, (_m, f: string) => now.format(f))
		.replace(/\{\{\s*time\s*:\s*([^}]+?)\s*\}\}/gi, (_m, f: string) => now.format(f))
		.replace(/\{\{\s*date\s*\}\}/gi, now.format("YYYY-MM-DD"))
		.replace(/\{\{\s*time\s*\}\}/gi, now.format("HH:mm"))
		.replace(/\{\{\s*title\s*\}\}/gi, title);
}

/** Substitute only the date/time template variables (leaving {{title}} for when
 * the card's title is known at create time). Used to preview a template's body
 * in the add-card form. */
function substituteConvertDateTime(raw: string): string {
	const now = moment();
	return raw
		.replace(/\{\{\s*date\s*:\s*([^}]+?)\s*\}\}/gi, (_m, f: string) => now.format(f))
		.replace(/\{\{\s*time\s*:\s*([^}]+?)\s*\}\}/gi, (_m, f: string) => now.format(f))
		.replace(/\{\{\s*date\s*\}\}/gi, now.format("YYYY-MM-DD"))
		.replace(/\{\{\s*time\s*\}\}/gi, now.format("HH:mm"));
}

/** Write a card's Tasks-plugin metadata (read from its raw text) into a note's
 * YAML frontmatter, using conventional keys (priority, due, scheduled, start,
 * done, recurrence). Only fields the card actually carries are written; merges
 * with any frontmatter a template already added. */
async function writeTaskFrontmatter(view: CardHost, note: TFile, rawText: string): Promise<void> {
	const priority = priorityKey(readPriorityEmoji(rawText));
	const due = readEmojiDate(rawText, "📅");
	const scheduled = readEmojiDate(rawText, "⏳");
	const start = readEmojiDate(rawText, "🛫");
	const done = readEmojiDate(rawText, "✅");
	const recurrence = readEmojiField(rawText, "🔁");
	try {
		await view.app.fileManager.processFrontMatter(note, (fm: Record<string, unknown>) => {
			if (priority) fm["priority"] = priority;
			if (due) fm["due"] = due;
			if (scheduled) fm["scheduled"] = scheduled;
			if (start) fm["start"] = start;
			if (done) fm["done"] = done;
			if (recurrence) fm["recurrence"] = recurrence;
		});
	} catch {
		// Frontmatter write failed — the link and note are still created.
	}
}

/** Write edited task metadata into a note's YAML frontmatter, using the same
 * conventional keys convert-to-note scrapes to (priority/recurrence/start/
 * scheduled/due). Empty fields are removed. Used when editing a converted
 * (linked) card's metadata from the quick view or right-click editor. */
async function writeMetadataFrontmatter(view: CardHost, file: TFile, meta: TaskMeta): Promise<boolean> {
	const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v);
	try {
		await view.app.fileManager.processFrontMatter(file, (fm: Record<string, unknown>) => {
			const set = (k: string, v: string) => {
				if (v) fm[k] = v;
				else delete fm[k];
			};
			set("priority", meta.priority);
			// Tags are a list, not a scalar: write the whole set, or drop the key
			// when the edit emptied it.
			if (meta.tags?.length) fm["tags"] = [...meta.tags];
			else delete fm["tags"];
			set("recurrence", meta.recurrence.trim());
			set("start", isDate(meta.start) ? meta.start : "");
			set("scheduled", isDate(meta.scheduled) ? meta.scheduled : "");
			set("due", isDate(meta.due) ? meta.due : "");
		});
	} catch {
		return false;
	}
	return true;
}

/** The substring of a card's text from its first Tasks-plugin metadata emoji to
 * the end (trimmed), or "" when the card carries no metadata. Used to keep
 * due/priority markers on the card when its text is replaced with a link. */
function extractMetadataTail(text: string): string {
	const idx = text.search(new RegExp(`[${TASK_EMOJI_CLASS}]`, "u"));
	return idx >= 0 ? text.slice(idx).trim() : "";
}

/** Set a checkbox task's status symbol in place (used when a checkbox card is
 * dragged between the board's status columns). Only the leading `[·]` marker is
 * changed; when metadata is managed the ✅ done date is stamped for a done status
 * and cleared otherwise. Returns false when the stored line no longer matches. */
async function setCheckboxSymbol(
	view: CardHost,
	hit: TaskHit,
	symbol: string,
	done: boolean,
	extended: boolean,
): Promise<boolean> {
	const content = await view.app.vault.read(hit.file);
	const lines = content.split("\n");
	const line = lines[hit.line];
	const match = line != null ? CHECKBOX_MARKER.exec(line) : null;
	if (!match) return false;
	if (stripTaskMetadata(line.slice(match[0].length)) !== stripTaskMetadata(hit.text)) return false;
	const next = setCheckboxLineSymbol(line, symbol, extended ? { done, today: moment().format("YYYY-MM-DD") } : null);
	if (next === null) return false;
	lines[hit.line] = next;
	await view.app.vault.modify(hit.file, lines.join("\n"));
	return true;
}

/** Write a TaskNotes task's status frontmatter field (used by the Kanban board
 * when a card is dragged to another status column). */
/** The status value written when a TaskNotes task is marked done: the card's
 * first configured "done" status when set (so a card treating both "done" and
 * "canceled" as complete writes "done"), otherwise the global done value. */
export function doneWriteValue(view: CardHost, cfg: TasksConfig): string {
	const custom = (cfg.taskNotesDoneStatuses ?? []).map((v) => v.trim()).filter(Boolean);
	return custom[0] ?? taskNotesDoneValue(view.plugin.settings, cfg);
}

/** A completion checkbox for a non-recurring TaskNotes task (list layout).
 * Checking writes the done status; unchecking restores the card's open status
 * (see openStatus in renderTaskList). Clicks are swallowed so ticking the box
 * doesn't also open the note. */
function renderTaskNotesCheckbox(
	view: CardHost,
	cfg: TasksConfig,
	hit: TaskHit,
	row: HTMLElement,
	refresh: () => void,
	openStatus: string,
): void {
	const check = row.createEl("input", {
		cls: "hearth-task-check",
		attr: { type: "checkbox" },
	});
	check.checked = hit.done;
	// Swallow the pointer/click so ticking the box neither opens the note nor
	// (on a draggable Kanban card) starts a drag.
	const stop = (e: Event) => e.stopPropagation();
	check.addEventListener("click", stop);
	check.addEventListener("mousedown", stop);
	check.addEventListener("pointerdown", stop);
	check.addEventListener("change", () => {
		const value = check.checked ? doneWriteValue(view, cfg) : openStatus;
		void setTaskNotesStatus(view, cfg, hit, value).then(refresh);
	});
}

export async function setTaskNotesStatus(
	view: CardHost,
	cfg: TasksConfig,
	hit: TaskHit,
	value: string,
): Promise<void> {
	const field = taskNotesFieldName(view.plugin.settings, cfg, "status", "status");
	try {
		await view.app.fileManager.processFrontMatter(hit.file, (fm) => {
			fm[field] = value;
		});
	} catch {
		new Notice(t().notices.couldNotUpdateTaskStatus);
	}
}

/** Compute the next occurrence date (YYYY-MM-DD) of a TaskNotes recurrence
 * rule strictly after `fromDate` (YYYY-MM-DD). Handles the common FREQ values
 * (DAILY/WEEKLY/MONTHLY/YEARLY) with INTERVAL and BYDAY; weeks are aligned to
 * the rule's DTSTART so a "weekly on Monday, every 1 week" anchored on a
 * Monday keeps landing on Mondays. Returns null when the rule can't be parsed
 * or no occurrence is found within a sane horizon (~2 years). */
function nextOccurrence(rule: string, fromDate: string): string | null {
	if (!rule || !fromDate) return null;
	const r = rule.replace(/^RRULE:/i, "");
	const dtRaw = /DTSTART[:=](\d{8})/i.exec(r)?.[1];
	const freq = /FREQ=([A-Z]+)/i.exec(r)?.[1]?.toUpperCase();
	if (!freq) return null;
	const interval = Math.max(1, parseInt(/INTERVAL=(\d+)/i.exec(r)?.[1] ?? "1", 10) || 1);
	const bydayRaw = /BYDAY=([A-Z,]+)/i.exec(r)?.[1];
	const dtstart = dtRaw
		? moment(`${dtRaw.slice(0, 4)}-${dtRaw.slice(4, 6)}-${dtRaw.slice(6, 8)}`)
		: null;
	const from = moment(fromDate);
	const wdMap: Record<string, number> = { MO: 1, TU: 2, WE: 3, TH: 4, FR: 5, SA: 6, SU: 0 };
	const weekdays = bydayRaw
		? bydayRaw
				.split(",")
				.map((d) => wdMap[d.trim().toUpperCase()] ?? -1)
				.filter((w) => w >= 0)
		: dtstart
			? [dtstart.day()]
			: [];

	const cursor = from.clone().add(1, "day");
	const limit = 730;
	for (let i = 0; i < limit; i++) {
		const daysSince = dtstart ? cursor.diff(dtstart, "days") : 0;
		if (daysSince < 0) {
			cursor.add(1, "day");
			continue;
		}
		if (freq === "DAILY") {
			if (daysSince % interval === 0) return cursor.format("YYYY-MM-DD");
		} else if (freq === "WEEKLY") {
			if (weekdays.length === 0) {
				if (Math.floor(daysSince / 7) % interval === 0) return cursor.format("YYYY-MM-DD");
			} else if (weekdays.includes(cursor.day())) {
				if (Math.floor(daysSince / 7) % interval === 0) return cursor.format("YYYY-MM-DD");
			}
		} else if (freq === "MONTHLY") {
			if (dtstart && cursor.date() === dtstart.date()) {
				const monthsSince =
					(cursor.year() - dtstart.year()) * 12 + (cursor.month() - dtstart.month());
				if (monthsSince >= 0 && monthsSince % interval === 0)
					return cursor.format("YYYY-MM-DD");
			}
		} else if (freq === "YEARLY") {
			if (
				dtstart &&
				cursor.date() === dtstart.date() &&
				cursor.month() === dtstart.month()
			) {
				const yearsSince = cursor.year() - dtstart.year();
				if (yearsSince >= 0 && yearsSince % interval === 0)
					return cursor.format("YYYY-MM-DD");
			}
		}
		cursor.add(1, "day");
	}
	return null;
}

/** Next occurrence strictly after `fromDate` for either an RRULE ("FREQ=…") or
 * a Tasks-plugin "every N unit" recurrence string (e.g. "every 2 weeks"), as
 * YYYY-MM-DD. Null when the rule is empty or unparseable. Used to roll a
 * recurring checkbox/Kanban task's date forward as each occurrence completes. */
function nextRecurrenceDate(rule: string, fromDate: string): string | null {
	if (!rule || !fromDate) return null;
	if (/FREQ=/i.test(rule)) return nextOccurrence(rule, fromDate);
	const { unit, interval } = parseRecurrence(rule);
	if (!unit) return null;
	return moment(fromDate).add(interval, unit).format("YYYY-MM-DD");
}

/** Mark today's occurrence of a recurring TaskNotes task complete the way
 * TaskNotes does: append today's YYYY-MM-DD to `complete_instances` (deduped,
 * kept sorted) and advance `scheduled` to the next occurrence derived from the
 * recurrence rule. The task's `status` is left untouched — a recurring task
 * stays open and just rolls forward to its next due date. */
export async function completeRecurringInstance(view: CardHost, hit: TaskHit, targetFile?: TFile): Promise<void> {
	if (!hit.recurrence) return;
	const today: string = moment().format("YYYY-MM-DD");
	const next = nextRecurrenceDate(hit.recurrence, today);
	try {
		await view.app.fileManager.processFrontMatter(targetFile ?? hit.file, (fm) => {
			const cur = typeof fm["scheduled"] === "string" ? String(fm["scheduled"]) : null;
			const timeMatch = cur ? /T(\d{2}:\d{2}(?::\d{2})?(?:\.\d+)?Z?)\s*$/.exec(cur) : null;
			const instances = Array.isArray(fm["complete_instances"])
				? fm["complete_instances"].map((v: unknown) => String(v))
				: [];
			if (!instances.includes(today)) {
				instances.push(today);
				instances.sort();
				fm["complete_instances"] = instances;
			}
			if (next) {
				fm["scheduled"] = timeMatch ? `${next}T${timeMatch[1]}` : next;
			}
		});
	} catch {
		new Notice(t().notices.couldNotCompleteRecurring);
	}
}

/** Undo today's completion of a recurring TaskNotes task: remove today from
 * `complete_instances` and roll `scheduled` back to today (the occurrence we
 * just un-completed). Used when the user unchecks the box to cancel a
 * mistaken completion. */
export async function uncompleteRecurringInstance(view: CardHost, hit: TaskHit, targetFile?: TFile): Promise<void> {
	if (!hit.recurrence) return;
	const today: string = moment().format("YYYY-MM-DD");
	try {
		await view.app.fileManager.processFrontMatter(targetFile ?? hit.file, (fm) => {
			const cur = typeof fm["scheduled"] === "string" ? String(fm["scheduled"]) : null;
			const timeMatch = cur ? /T(\d{2}:\d{2}(?::\d{2})?(?:\.\d+)?Z?)\s*$/.exec(cur) : null;
			const instances = Array.isArray(fm["complete_instances"])
				? fm["complete_instances"].map((v: unknown) => String(v)).filter((d) => d !== today)
				: [];
			fm["complete_instances"] = instances;
			// Restore the occurrence date the checkbox represents (today),
			// keeping any time component the task already had.
			fm["scheduled"] = timeMatch ? `${today}T${timeMatch[1]}` : today;
		});
	} catch {
		new Notice(t().notices.couldNotUndoRecurring);
	}
}

/** Render a small checkbox that completes today's occurrence of a recurring
 * TaskNotes task on check, and undoes it on uncheck (removes today from
 * complete_instances and rolls scheduled back to today). Pre-checked when
 * today is already in complete_instances. Stops propagation so it never
 * triggers the row/card click or drag. Rendered as the first child of `parent`
 * so it sits before the task text. */
function renderRecurringCheckbox(
	view: CardHost,
	hit: TaskHit,
	today: string,
	parent: HTMLElement,
	refresh: () => void,
	targetFile?: TFile,
): void {
	const check = parent.createEl("input", {
		cls: "hearth-task-check hearth-task-check-recurring",
		attr: { type: "checkbox", "aria-label": t().cards.tasks.markOccurrence },
	});
	// Move it to the very front so it leads the task text regardless of what
	// the caller appends afterwards.
	parent.insertBefore(check, parent.firstChild);
	check.checked = (hit.completeInstances ?? []).includes(today);
	const stop = (e: Event) => e.stopPropagation();
	check.addEventListener("click", stop);
	check.addEventListener("mousedown", stop);
	check.addEventListener("pointerdown", stop);
	check.addEventListener("change", () => {
		const wasChecked = (hit.completeInstances ?? []).includes(today);
		if (check.checked && !wasChecked) {
			void completeRecurringInstance(view, hit, targetFile).then(refresh);
		} else if (!check.checked && wasChecked) {
			void uncompleteRecurringInstance(view, hit, targetFile).then(refresh);
		} else {
			// State already matches the data — keep the checkbox in sync.
			check.checked = wasChecked;
		}
	});
}

/** Render the per-occurrence completion checkbox for a recurring checkbox /
 * Kanban task (one carrying a 🔁 mark). Checked when the task's ✅ done date is
 * today; checking stamps today and rolls the reference date to the next
 * occurrence, unchecking undoes it — so it resets to open on its next date.
 * Rendered as the first child of `parent`. */
function renderLineRecurringCheckbox(
	view: CardHost,
	hit: TaskHit,
	today: string,
	parent: HTMLElement,
	refresh: () => void,
): void {
	const check = parent.createEl("input", {
		cls: "hearth-task-check hearth-task-check-recurring",
		attr: { type: "checkbox", "aria-label": t().cards.tasks.markOccurrence },
	});
	parent.insertBefore(check, parent.firstChild);
	check.checked = hit.doneDate === today;
	const stop = (e: Event) => e.stopPropagation();
	check.addEventListener("click", stop);
	check.addEventListener("mousedown", stop);
	check.addEventListener("pointerdown", stop);
	check.addEventListener("change", () => {
		void setLineRecurringInstanceDone(view, hit, check.checked).then((ok) => {
			if (!ok) new Notice(t().notices.taskChangedOnDisk);
			refresh();
		});
	});
}

export async function openTask(view: CardHost, cfg: TasksConfig, hit: TaskHit, refresh: () => void): Promise<void> {
	// Tasks-plugin tasks edit in the plugin's own modal, so the note keeps the
	// vault's task format. Clicking opens that dialog rather than Hearth's
	// quick view (which would rewrite the line in Hearth's own shape).
	if ((cfg.source ?? "checkbox") === "obsidian-tasks" && hit.line >= 0) {
		const ok = await editTasksPluginTask(view, hit.file, hit.line, hit.text);
		if (ok) refresh();
		return;
	}
	// Line-based tasks (checkboxes / Kanban cards) open a compact quick-view by
	// default — metadata + description with open-note / delete actions — instead
	// of jumping straight into the file. TaskNotes tasks (whole-file, no line)
	// keep opening in their own editor. Storing `taskQuickView: false` restores
	// the old open-on-click behaviour.
	if (hit.line >= 0 && (cfg.taskQuickView ?? true)) {
		dressModal(new TaskDetailModal(view, cfg, hit, refresh), tasksExpressive(cfg)).open();
		return;
	}
	await openTaskFile(view, hit);
}

/** Open a task's underlying file: TaskNotes tasks in TaskNotes' own editor when
 * possible, otherwise the note, scrolled to the task's line for line-based
 * tasks. */
export async function openTaskFile(view: CardHost, hit: TaskHit): Promise<void> {
	// A card that links to a note opens that note directly (not the board line).
	if (hit.linkedFile) {
		await openFile(view, hit.linkedFile, "card");
		return;
	}
	// TaskNotes tasks (no line) open in TaskNotes' own editor when possible.
	if (hit.line < 0 && (await openInTaskNotes(view.app, hit.file.path))) return;

	const leaf = targetLeaf(view, "card");
	// Scroll to the task's line via ephemeral state rather than a setCursor call
	// right after openFile: in a freshly created leaf the editor isn't laid out
	// yet, so an immediate scroll is discarded and the note opens at the top
	// (#118). Obsidian applies `eState.line` once the MarkdownView has mounted,
	// so the note lands on the task. The setCursor below then places the caret.
	const openState = hit.line >= 0 ? { eState: { line: hit.line } } : undefined;
	await leaf.openFile(hit.file, openState);
	if (hit.line >= 0 && leaf.view instanceof MarkdownView) {
		leaf.view.editor.setCursor({ line: hit.line, ch: 0 });
	}
}

// ---- Field customization -------------------------------------------------

/** What the fields editor found in the vault: the frontmatter properties a key
 * could read, and the distinct values each source actually takes — so a value
 * mapping is picked from what the vault really contains rather than typed from
 * memory. */
interface TaskFieldDiscovery {
	properties: string[];
	values: Map<string, string[]>;
}

/** How many values a single source offers as suggestions. A property with
 * hundreds of distinct values (a date, an id) is not something anyone maps by
 * hand, and the list has to stay navigable. */
const FIELD_VALUE_LIMIT = 40;

/** Built-in sources read off the task line rather than frontmatter. The vault
 * scan can suggest tags, but an id or a date is effectively unique per task,
 * so the editor tells the user those values must be typed. */
const LINE_VALUE_SOURCES: ReadonlySet<string> = new Set(
	(["tags", "id", "dependsOn", "onCompletion", "createdDate", "cancelledDate", "recurrence"] as const).map(
		builtinSource,
	),
);

/** Whether a key's values come from task lines, with nothing to suggest. */
function isLineValueSource(source: string): boolean {
	return LINE_VALUE_SOURCES.has(source);
}

/** Copy a field list deeply enough that the copy shares nothing mutable with
 * the original — keys and value mappings included. */
function cloneTaskFields(fields: TaskFieldDef[]): TaskFieldDef[] {
	return fields.map((f) => ({
		...f,
		keys: f.keys.map((k) => ({ ...k, values: k.values?.map((v) => ({ ...v })) })),
	}));
}

/**
 * Scan the card's scope for the values its keys can take.
 *
 * Deliberately a light frontmatter read rather than the render-time collectors:
 * the editor only needs distinct values and property names, it runs without a
 * view, and `metadataCache` already holds every frontmatter block parsed. The
 * Kanban board is the one file actually read, for its column headings.
 */
async function discoverTaskFields(
	app: App,
	cfg: TasksConfig | null,
	settings: HomeSettings,
	fields: TaskFieldDef[],
): Promise<TaskFieldDiscovery> {
	// The global list belongs to no card, so it scans the whole vault and offers
	// the values of every source rather than just one card's.
	const source = cfg?.source ?? null;
	const scope = cfg ?? {};
	const properties = new Set<string>();
	const values = new Map<string, Set<string>>();
	const record = (key: string, raw: unknown) => {
		const set = values.get(key) ?? new Set<string>();
		for (const value of taskFieldValues(raw)) {
			if (set.size < FIELD_VALUE_LIMIT) set.add(value);
		}
		values.set(key, set);
	};

	const statusField = taskNotesFieldName(settings, cfg, "status", "status");
	const priorityField = taskNotesFieldName(settings, cfg, "priority", "priority");
	const wanted = new Set(
		fields.flatMap((f) => f.keys.map((k) => sourceProperty(k.source)).filter(Boolean)),
	);

	for (const file of app.vault.getMarkdownFiles()) {
		if (!inTaskScope(file.path, scope)) continue;
		const cache = app.metadataCache.getFileCache(file);
		// Inline tags never reach frontmatter, so the cache's tag index is the
		// suggestion source for builtin:tags.
		record(builtinSource("tags"), fileCacheTagValues(cache));
		const frontmatter = cache?.frontmatter;
		if (!frontmatter) continue;
		for (const key of Object.keys(frontmatter)) properties.add(key);
		// The TaskNotes status only means something on a TaskNotes card (or
		// the vault-wide list): a checkbox or Kanban card's "status" is its
		// own line mark or board column, never this frontmatter field. The
		// Tasks-plugin status is the plugin's own registry, recorded below.
		if (source === "tasknotes" || source === null) {
			record(builtinSource("status"), frontmatter[statusField]);
			record(builtinSource("priority"), frontmatter[priorityField]);
		}
		for (const property of wanted) {
			record(frontmatterSource(property), frontmatter[property]);
		}
	}

	// Priority on the line-based sources is one of the five Tasks-plugin levels,
	// which are known without scanning anything. Recorded as the normalized keys
	// ("high", not "⏫"), matching what a mapping is compared against.
	if (source !== "tasknotes") record(builtinSource("priority"), Object.keys(PRIORITY_EMOJI));

	// The Tasks-plugin status is the plugin's own registry (built-ins plus the
	// user's custom statuses), known without scanning anything.
	if (source === "obsidian-tasks" || source === null) {
		record(
			builtinSource("status"),
			tasksPluginStatuses(app).map((s) => s.label),
		);
	}

	// Board columns are headings in the board note, not frontmatter.
	if (source === "kanban" && cfg) {
		const board = resolveKanbanFile(app, cfg);
		if (board) {
			const lines = (await app.vault.cachedRead(board)).split("\n");
			record(builtinSource("column"), parseKanbanColumns(lines).columns.map((c) => c.heading));
		}
	}

	return {
		properties: [...properties].sort((a, b) => a.localeCompare(b)),
		values: new Map(
			[...values].map(([id, set]) => [id, [...set].sort((a, b) => a.localeCompare(b))]),
		),
	};
}

/** A human label for a key's source, for the editor's rows. */
function sourceLabel(source: string): string {
	const builtin = sourceBuiltin(source);
	if (builtin) return t().editors.tasks.sourceNames[builtin];
	return sourceProperty(source) || source;
}

/**
 * The fields editor.
 *
 * Nothing here is a fixed list of Hearth's metadata: a field is built by the
 * user — a name, a display style, and the keys that feed it. Each key reads one
 * frontmatter property or one of Hearth's own parsed values, and can map each
 * raw value to a nicer label and a colour. Values with no mapping still show,
 * as themselves.
 *
 * Everything expands in place rather than drilling into panes: a field opens to
 * show its keys, a key opens to show its value mappings, and the fields above
 * and below stay on screen throughout. Building a second field that mirrors the
 * first is the common case, and it needs both visible.
 */
export class TaskFieldsModal extends HearthModal {
	private fields: TaskFieldDef[];
	private body: HTMLElement | null = null;
	private discovery: TaskFieldDiscovery = { properties: [], values: new Map() };
	/** Which fields and keys are expanded, by `field:<id>` / `key:<id>:<n>`.
	 * Named `expanded`, not `open`: `Modal.open()` is a method on the base class
	 * and shadowing it would break the modal at runtime. */
	private expanded = new Set<string>();
	/** The key whose newly added, still-empty value row should take the cursor
	 * once the editor has been redrawn. */
	private focusValue: string | null = null;

	/**
	 * @param cfg  The card being edited, or null when editing the global list in
	 *             Settings → Hearth. A card scopes the vault scan to its folders;
	 *             the global list belongs to no card and scans everything.
	 */
	constructor(
		app: App,
		private readonly cfg: TasksConfig | null,
		private readonly settings: HomeSettings,
		initial: TaskFieldDef[] | undefined,
		private readonly onApply: (fields: TaskFieldDef[]) => void,
	) {
		super(app);
		// Sanitize first — a hand-edited file can hold anything — then drop
		// what this card couldn't show. Cloned so Cancel truly discards edits,
		// and so an Apply that keeps the modal open can't mutate what it
		// already saved.
		this.fields = cloneTaskFields(resolveTaskFields(sanitizeTaskFields(initial), this.fieldSource()));
	}

	/** The source whose tasks this list reads, or null for the vault-wide
	 * list (which may hold anything). An unset card source is the default. */
	private fieldSource(): TaskFieldSource | null {
		return this.cfg ? (this.cfg.source ?? "checkbox") : null;
	}

	onOpen(): void {
		const { contentEl, modalEl } = this;
		// The width goes on the modal frame rather than its content: a field, its
		// keys and their value tables are three levels deep, which Obsidian's
		// default modal width cannot hold without crowding every row. Fall back
		// to the content when the frame isn't exposed, rather than throwing and
		// opening with nothing drawn.
		(modalEl ?? contentEl).addClass("hearth-taskfields-modal");
		contentEl.addClass("hearth-taskfields");
		contentEl.createEl("h3", { text: t().editors.tasks.fieldsTitle });
		contentEl.createDiv({ cls: "hearth-taskfields-hint", text: t().editors.tasks.fieldsHint });
		this.body = contentEl.createDiv("hearth-taskfields-body");
		this.renderBody();
		this.renderFooter(contentEl);
		// Values arrive from a vault scan; redraw once they do so the mappings
		// can be picked from real values.
		void this.rescan();
	}

	private async rescan(): Promise<void> {
		let discovery: TaskFieldDiscovery;
		try {
			discovery = await discoverTaskFields(this.app, this.cfg, this.settings, this.fields);
		} catch {
			// The scan is a convenience (suggested values); a failed one leaves
			// the editor as it is rather than blanking it.
			return;
		}
		this.discovery = discovery;
		this.renderBody();
	}

	/** Obsidian's Modal carries its own `isOpen` (a boolean since 1.15), so a
	 * method of that name is silently replaced by it; this has its own name. */
	private isExpanded(key: string): boolean {
		return this.expanded.has(key);
	}

	private toggleOpen(key: string): void {
		if (!this.expanded.delete(key)) this.expanded.add(key);
		this.renderBody();
	}

	/**
	 * The header every panel carries: a chevron, what the panel is, a one-line
	 * summary of what it holds, and its own buttons — returned so the caller can
	 * add them. The whole strip toggles the panel: expanding is the thing done
	 * most often here, and a chevron alone is a small target for it.
	 */
	private panelHead(
		panel: HTMLElement,
		openKey: string,
		title: string,
		summary: string,
		expandable: boolean,
	): HTMLElement {
		const labels = t().editors.tasks;
		const open = this.isExpanded(openKey);
		const head = panel.createDiv("hearth-taskfields-head");
		const chevron = head.createDiv("hearth-taskfields-chevron");
		if (expandable) setIcon(chevron, open ? "chevron-down" : "chevron-right");
		const text = head.createDiv("hearth-taskfields-headtext");
		text.createDiv({ cls: "hearth-taskfields-title", text: title });
		text.createDiv({ cls: "hearth-taskfields-summary", text: summary });
		const actions = head.createDiv("hearth-taskfields-actions");
		// The buttons sit inside the strip that toggles, so their clicks must not
		// reach it — moving a field would otherwise collapse it.
		actions.addEventListener("click", (e) => e.stopPropagation());
		if (expandable) {
			head.addClass("is-expandable");
			head.setAttribute("role", "button");
			head.setAttribute("aria-expanded", String(open));
			head.setAttribute("aria-label", open ? labels.fieldCollapse : labels.fieldExpand);
			head.addEventListener("click", () => this.toggleOpen(openKey));
		}
		return actions;
	}

	/** One of a panel header's buttons. Disabled means inert, not just greyed:
	 * the icon buttons are divs, so the guard has to be in the handler. */
	private iconButton(
		parent: HTMLElement,
		icon: string,
		tooltip: string,
		disabled: boolean,
		onClick: () => void,
	): void {
		new ExtraButtonComponent(parent)
			.setIcon(icon)
			.setTooltip(tooltip)
			.setDisabled(disabled)
			.onClick(() => {
				if (!disabled) onClick();
			});
	}

	private renderBody(): void {
		const body = this.body;
		if (!body) return;
		body.empty();
		const labels = t().editors.tasks;

		// One bad field must never blank the rest: a field that fails to
		// render keeps its place as a removable card, and the foot below (and
		// the footer) still draws.
		this.fields.forEach((field, index) => {
			try {
				this.renderField(body, field, index);
			} catch (error) {
				console.error("Hearth: a task field failed to render", error);
				this.renderBrokenField(body, field, index, error);
			}
		});

		if (!this.fields.length) {
			body.createDiv({ cls: "hearth-taskfields-empty", text: labels.fieldsEmpty });
		}

		this.renderAddField(body);
	}

	/** A field that couldn't be rendered, standing in for it: whatever name
	 * survived, and a remove button — so the entry can be dropped without
	 * losing the fields around it. */
	private renderBrokenField(
		body: HTMLElement,
		field: TaskFieldDef,
		index: number,
		error?: unknown,
	): void {
		const labels = t().editors.tasks;
		const panel = body.createDiv("hearth-taskfields-field is-broken");
		const head = panel.createDiv("hearth-taskfields-head");
		const name =
			field && typeof field.name === "string" && field.name.trim()
				? field.name.trim()
				: labels.fieldUnnamed;
		head.createDiv({ cls: "hearth-taskfields-headtext", text: `${name} · ${labels.fieldBroken}` });
		// The reason is shown rather than swallowed: a broken field the user
		// cannot explain is a bug report with nothing in it.
		const reason =
			error instanceof Error ? error.message : typeof error === "string" ? error : "";
		if (reason) head.createDiv({ cls: "hearth-taskfields-summary", text: reason });
		const actions = head.createDiv("hearth-taskfields-actions");
		this.iconButton(actions, "trash-2", labels.fieldRemove, false, () => {
			this.fields.splice(index, 1);
			this.renderBody();
		});
	}

	/** The "Add field" control: always drawn, whatever the fields above did.
	 * The new field opens at once — naming it and giving it a key is the point
	 * of adding it. */
	private renderAddField(body: HTMLElement): void {
		const labels = t().editors.tasks;
		const foot = body.createDiv("hearth-taskfields-foot is-add");
		new ButtonComponent(foot)
			.setIcon("plus")
			.setButtonText(labels.fieldAdd)
			.setCta()
			.onClick(() => {
				const field = newTaskField(labels.fieldDefaultName(this.fields.length + 1));
				this.fields.push(field);
				// Open it: naming it and giving it a key is the point of adding it.
				this.expanded.add(`field:${field.id}`);
				this.renderBody();
			});
	}

	// ---- A field -----------------------------------------------------------

	private renderField(body: HTMLElement, field: TaskFieldDef, index: number): void {
		const labels = t().editors.tasks;
		const openKey = `field:${field.id}`;
		const open = this.isExpanded(openKey);

		// A card per field, so where one ends and the next begins is obvious
		// without counting indentation.
		const panel = body.createDiv("hearth-taskfields-field");
		panel.toggleClass("is-open", open);
		const actions = this.panelHead(
			panel,
			openKey,
			field.name.trim() || labels.fieldUnnamed,
			field.keys.length
				? field.keys.map((k) => sourceLabel(k.source)).join(" · ")
				: labels.fieldNoKeys,
			true,
		);
		this.iconButton(actions, "chevron-up", labels.fieldMoveUp, index === 0, () =>
			this.move(index, index - 1),
		);
		this.iconButton(
			actions,
			"chevron-down",
			labels.fieldMoveDown,
			index === this.fields.length - 1,
			() => this.move(index, index + 1),
		);
		this.iconButton(actions, "trash-2", labels.fieldRemove, false, () => {
			this.fields.splice(index, 1);
			this.expanded.delete(openKey);
			this.renderBody();
		});

		if (!open) return;
		const detail = panel.createDiv("hearth-taskfields-panelbody");

		new Setting(detail)
			.setName(labels.fieldName)
			.setDesc(labels.fieldNameDesc)
			.addText((txt) =>
				txt
					.setPlaceholder(labels.fieldNamePlaceholder)
					.setValue(field.name)
					.onChange((v) => {
						field.name = v;
					}),
			);

		// The tint and the ring belong to the task itself, so exactly one field can
		// have them. Another field holding them takes both off this one's menu,
		// rather than letting a second one be chosen and quietly do nothing.
		const owner = ambientOwner(this.fields);
		const ambientTaken = !!owner && owner.id !== field.id;
		const ownerName = owner ? owner.name.trim() || labels.fieldUnnamed : "";

		new Setting(detail)
			.setName(labels.fieldDisplay)
			.setDesc(labels.fieldDisplayDesc)
			.addDropdown((d) => {
				for (const style of ["pill", "dot", "dotlabel", "text", "hue", "glow", "hidden"] as const) {
					// The dot-and-label form is the priority's own, so it is offered
					// only to a field that reads one (or is already set to it).
					if (isPriorityStyle(style) && !allowsPriorityStyle(field)) continue;
					d.addOption(style, labels.fieldStyles[style]);
				}
				if (ambientTaken) {
					for (const option of Array.from(d.selectEl.options)) {
						if (isAmbientStyle(option.value as TaskFieldStyle)) option.disabled = true;
					}
				}
				d.setValue(fieldStyle(field)).onChange((v) => {
					field.display = v as TaskFieldStyle;
					// The strength slider only exists for the ambient styles, and this
					// field taking them removes them from every other field's menu.
					this.renderBody();
				});
			});

		// Why the two ambient styles are greyed out — and, for a list saved before
		// they were mutually exclusive, that this field's own tint never lands.
		if (ambientTaken) {
			const ignored = isAmbientStyle(fieldStyle(field));
			detail.createDiv({
				cls: `hearth-taskfields-hint${ignored ? " is-warning" : ""}`,
				text: ignored
					? labels.fieldAmbientIgnored(ownerName)
					: labels.fieldAmbientTaken(ownerName),
			});
		}

		// How hard the tint or ring is laid on. Only the ambient styles have one.
		if (isAmbientStyle(fieldStyle(field))) {
			new Setting(detail)
				.setName(labels.fieldOpacity)
				.setDesc(labels.fieldOpacityDesc)
				.addSlider((sl) =>
					sl
						.setLimits(1, 100, 1)
						.setValue(fieldOpacity(field))
						.onChange((v) => {
							field.opacity = v;
						}),
				);
		}

		new Setting(detail)
			.setName(labels.fieldShowName)
			.setDesc(labels.fieldShowNameDesc)
			.addToggle((tg) =>
				tg.setValue(!!field.showName).onChange((v) => {
					field.showName = v || undefined;
				}),
			);

		// The keys are the substance of a field, so they get a section of their own
		// rather than another settings row that happens to have rows under it.
		const section = detail.createDiv("hearth-taskfields-section");
		const sectionHead = section.createDiv("hearth-taskfields-sectionhead");
		sectionHead.createDiv({ cls: "hearth-taskfields-sectiontitle", text: labels.fieldKeys });
		sectionHead.createDiv({ cls: "hearth-taskfields-sectiondesc", text: labels.fieldKeysDesc });
		field.keys.forEach((key, keyIndex) => this.renderKey(section, field, key, keyIndex));
		if (!field.keys.length) {
			section.createDiv({ cls: "hearth-taskfields-empty", text: labels.fieldKeysEmpty });
		}
		this.renderAddKey(section, field);
	}

	// ---- A key on a field --------------------------------------------------

	private renderKey(
		section: HTMLElement,
		field: TaskFieldDef,
		key: TaskFieldKey,
		index: number,
	): void {
		const labels = t().editors.tasks;
		const openKey = `key:${field.id}:${index}`;
		const isDate = keyIsDate(key);
		// The description is a block of text: no values, no dates, nothing to
		// configure. Everything else expands.
		const mappable = !isDescriptionSource(key.source);
		const mapped = (key.values ?? []).length;
		const open = mappable && this.isExpanded(openKey);

		const panel = section.createDiv("hearth-taskfields-key");
		panel.toggleClass("is-open", open);
		const actions = this.panelHead(
			panel,
			openKey,
			sourceLabel(key.source),
			!mappable
				? labels.fieldNotMappable
				: isDate
					? labels.fieldDateKey
					: mapped
						? labels.fieldMappedValues(mapped)
						: labels.fieldNoMappings,
			mappable,
		);
		const swap = (to: number) => {
			const [item] = field.keys.splice(index, 1);
			field.keys.splice(to, 0, item);
			this.renderBody();
		};
		this.iconButton(actions, "chevron-up", labels.fieldMoveUp, index === 0, () => swap(index - 1));
		this.iconButton(
			actions,
			"chevron-down",
			labels.fieldMoveDown,
			index === field.keys.length - 1,
			() => swap(index + 1),
		);
		this.iconButton(actions, "trash-2", labels.fieldRemoveKey, false, () => {
			field.keys.splice(index, 1);
			this.renderBody();
		});

		if (!open) return;
		const host = panel.createDiv("hearth-taskfields-panelbody");
		// A frontmatter property could hold anything; only the user knows whether
		// this one is a date. The built-in date sources are not up for debate.
		if (!isDateSource(key.source)) {
			new Setting(host)
				.setName(labels.fieldIsDate)
				.setDesc(labels.fieldIsDateDesc)
				.addToggle((tg) =>
					tg.setValue(!!key.isDate).onChange((v) => {
						key.isDate = v || undefined;
						// The two modes store different things under `values`; keeping
						// the old rows would leave dead entries behind either way.
						key.values = undefined;
						this.renderBody();
					}),
				);
		}
		if (isDate) this.renderDateRelations(host, key);
		else this.renderMappings(host, key);
		this.renderEmptyFallback(host, key);
	}

	// ---- A key's empty label: what shows when the task has no value --------

	/**
	 * The chip a field draws when none of its keys held a value — e.g. a
	 * "Normal" chip on a field whose priority key is empty. A label input plus
	 * the same colour treatment as a value mapping (theme presets, free
	 * picker, clear); the colour rides on a live view of the key because
	 * colorCell only ever reads and writes `.color`.
	 */
	private renderEmptyFallback(host: HTMLElement, key: TaskFieldKey): void {
		const labels = t().editors.tasks;
		new Setting(host)
			.setName(labels.fieldEmptyTitle)
			.setDesc(labels.fieldEmptyDesc)
			.addText((txt) => {
				txt
					.setPlaceholder(labels.fieldEmptyPlaceholder)
					.setValue(key.emptyLabel ?? "")
					.onChange((v) => {
						key.emptyLabel = v.trim() || undefined;
					});
			});
		const row = host.createDiv("hearth-taskfields-trow");
		row.createDiv({ cls: "hearth-taskfields-cell", text: labels.fieldColor });
		const proxy = {
			match: "",
			get color(): string | undefined {
				return key.emptyColor;
			},
			set color(v: string | undefined) {
				key.emptyColor = v;
			},
		} as TaskValueMap;
		this.colorCell(row, proxy);
		row.createDiv("hearth-taskfields-cell is-actions");
	}

	// ---- A date key: the three relations to today ---------------------------

	/**
	 * A date has no values to enumerate, so what it offers instead is the only
	 * distinction that means anything on a task: is it behind us, is it today, or
	 * is it still ahead. Each gets an optional label and colour — the label
	 * replaces the date's own wording ("Overdue" rather than "Yesterday"), which
	 * is why it is optional: most people want the colour and keep the date.
	 */
	private renderDateRelations(host: HTMLElement, key: TaskFieldKey): void {
		const labels = t().editors.tasks;
		host.createDiv({ cls: "hearth-taskfields-hint", text: labels.fieldDateHint });

		const values = (key.values ??= []);
		const table = this.valueTable(host, labels.fieldWhenColumn);
		for (const relation of DATE_RELATIONS) {
			// Rows exist for all three whether or not they have been configured, so
			// the choice is visible rather than something to discover.
			let mapping = values.find((v) => v.match === relation);
			if (!mapping) {
				mapping = { match: relation };
				values.push(mapping);
			}
			const entry = mapping;
			const row = table.createDiv("hearth-taskfields-trow");
			row.createDiv({
				cls: "hearth-taskfields-cell is-fixed",
				text: labels.dateRelations[relation],
			});
			this.textCell(row, labels.fieldDateLabelPlaceholder, entry.label ?? "", (v) => {
				entry.label = v.trim() || undefined;
			});
			this.colorCell(row, entry);
			// The three relations are the whole set: nothing to add, nothing to
			// remove. The empty cell keeps the columns lined up with the value table.
			row.createDiv("hearth-taskfields-cell is-actions");
		}
	}

	// ---- The value table shared by mappings and date relations --------------

	/** A grid with a header row, one row per value. The columns line up down the
	 * table and each input fills its own, instead of every row being a settings
	 * item with an empty name and its controls crowded to the right. */
	private valueTable(host: HTMLElement, firstColumn: string): HTMLElement {
		const labels = t().editors.tasks;
		const table = host.createDiv("hearth-taskfields-table");
		const head = table.createDiv("hearth-taskfields-trow hearth-taskfields-thead");
		head.createDiv({ cls: "hearth-taskfields-cell", text: firstColumn });
		head.createDiv({ cls: "hearth-taskfields-cell", text: labels.fieldShownColumn });
		head.createDiv({ cls: "hearth-taskfields-cell", text: labels.fieldColorColumn });
		head.createDiv("hearth-taskfields-cell");
		return table;
	}

	/** One text cell of a value row. */
	private textCell(
		row: HTMLElement,
		placeholder: string,
		value: string,
		onChange: (value: string) => void,
	): HTMLInputElement {
		const cell = row.createDiv("hearth-taskfields-cell");
		const text = new TextComponent(cell);
		text.setPlaceholder(placeholder).setValue(value).onChange(onChange);
		return text.inputEl;
	}

	/**
	 * A value's colour: a swatch showing what it currently renders as, which opens
	 * the theme presets, plus a free picker beside it for anyone matching a
	 * palette. Neither redraws the editor — the swatch updates itself, so dragging
	 * through the picker isn't fighting a re-render on every step.
	 */
	private colorCell(row: HTMLElement, mapping: TaskValueMap): void {
		const labels = t().editors.tasks;
		const cell = row.createDiv("hearth-taskfields-cell is-color");
		// Deliberately not a <button>: Obsidian's and a theme's button rules set a
		// background at a specificity a plugin class can't reliably beat, which
		// left every swatch grey however it was coloured. A div with the button
		// role has nothing to fight and the same keyboard behaviour.
		const swatch = cell.createDiv({
			cls: "hearth-taskfields-swatch",
			attr: {
				role: "button",
				tabindex: "0",
				"aria-label": labels.fieldColor,
				title: labels.fieldColor,
			},
		});
		const picker = cell.createEl("input", {
			cls: "hearth-taskfields-picker",
			attr: {
				type: "color",
				"aria-label": labels.fieldColorCustom,
				title: labels.fieldColorCustom,
			},
		});
		const show = () => {
			// The colour is set inline rather than through a class or a custom
			// property: Obsidian and themes style controls inside a modal at a
			// specificity no plugin selector can be sure of beating, and a swatch
			// that shows grey whatever was picked is worse than no preview at all.
			// An inline background beats all of it. "No colour" is an empty ring.
			swatch.style.backgroundColor = mapping.color ?? "transparent";
			// The picker only understands hex, so a theme preset leaves it as it is
			// rather than being coerced into some nearest colour.
			if (mapping.color?.startsWith("#")) picker.value = mapping.color;
		};
		show();
		const openPalette = () => {
			const menu = hearthMenu();
			for (const preset of TASK_COLOR_PRESETS) {
				const value = presetColor(preset);
				menu.addItem((item) =>
					item
						.setTitle(labels.colorNames[preset])
						.setChecked(mapping.color === value)
						.onClick(() => {
							mapping.color = value;
							show();
						}),
				);
			}
			menu.addSeparator();
			menu.addItem((item) =>
				item
					.setTitle(labels.fieldColorClear)
					.setIcon("rotate-ccw")
					.onClick(() => {
						mapping.color = undefined;
						show();
					}),
			);
			const rect = swatch.getBoundingClientRect();
			menu.showAtPosition({ x: rect.left, y: rect.bottom + 4 });
		};
		swatch.addEventListener("click", openPalette);
		swatch.addEventListener("keydown", (e) => {
			if (e.key !== "Enter" && e.key !== " ") return;
			e.preventDefault();
			openPalette();
		});
		picker.addEventListener("input", () => {
			mapping.color = picker.value;
			show();
		});
	}

	// ---- One key's value mappings ------------------------------------------

	private renderMappings(host: HTMLElement, key: TaskFieldKey): void {
		const labels = t().editors.tasks;
		host.createDiv({ cls: "hearth-taskfields-hint", text: labels.fieldMapHint });

		const values = (key.values ??= []);
		const table = this.valueTable(host, labels.fieldValueColumn);
		values.forEach((mapping, index) => {
			const row = table.createDiv("hearth-taskfields-trow");
			const match = this.textCell(row, labels.fieldMatchPlaceholder, mapping.match, (v) => {
				mapping.match = v;
			});
			this.textCell(row, labels.fieldLabelPlaceholder, mapping.label ?? "", (v) => {
				mapping.label = v.trim() || undefined;
			});
			this.colorCell(row, mapping);
			const actions = row.createDiv("hearth-taskfields-cell is-actions");
			this.iconButton(actions, "trash-2", labels.fieldRemoveMapping, false, () => {
				values.splice(index, 1);
				this.renderBody();
			});
			// A row added by the button below is empty, so put the cursor in it
			// rather than making the value be clicked for before it can be typed.
			if (this.focusValue === key.source && index === values.length - 1) {
				this.focusValue = null;
				window.setTimeout(() => match.focus(), 0);
			}
		});
		if (!values.length) {
			table.createDiv({ cls: "hearth-taskfields-empty", text: labels.fieldMapEmpty });
		}

		// Values this key actually takes in the vault, minus the ones already
		// mapped — so a mapping is usually two clicks, not typing from memory.
		const mapped = new Set(values.map((v) => v.match.trim().toLowerCase()));
		const suggestions = (this.discovery.values.get(key.source) ?? []).filter(
			(v) => !mapped.has(v.trim().toLowerCase()),
		);
		const foot = host.createDiv("hearth-taskfields-foot");
		new ButtonComponent(foot)
			.setIcon("plus")
			.setButtonText(labels.fieldAddMapping)
			.onClick(() => {
				values.push({ match: "" });
				this.focusValue = key.source;
				this.renderBody();
			});
		if (suggestions.length) {
			new ButtonComponent(foot)
				.setButtonText(labels.fieldValuesFound(suggestions.length))
				.setTooltip(labels.fieldPickValue)
				.onClick((e) => {
					const menu = hearthMenu();
					for (const value of suggestions) {
						menu.addItem((item) =>
							item.setTitle(value).onClick(() => {
								values.push({ match: value });
								this.renderBody();
							}),
						);
					}
					menu.showAtMouseEvent(e);
				});
		} else if (isLineValueSource(key.source) && !(this.discovery.values.get(key.source) ?? []).length) {
			// Nothing to suggest and nothing to learn from: these values live
			// on task lines, so they must be typed. Say so rather than leave
			// an empty suggestion list unexplained.
			host.createDiv({ cls: "hearth-taskfields-hint", text: labels.fieldLineValuesHint });
		}
	}

	/**
	 * Add a key to a field. Two buttons, each opening the list it belongs to:
	 * what Hearth reads itself, and the frontmatter properties your notes
	 * actually use (with typing a name by hand at the end of that list, for a
	 * property no task carries yet). One button per source of truth beats a text
	 * box flanked by icons that have to be hovered to find out what they do.
	 */
	private renderAddKey(section: HTMLElement, field: TaskFieldDef): void {
		const labels = t().editors.tasks;
		const add = (source: string) => {
			if (!isKnownSource(source)) return;
			if (field.keys.some((k) => k.source === source)) {
				new Notice(labels.fieldKeyAlreadyAdded(sourceLabel(source)));
				return;
			}
			field.keys.push({ source });
			this.expanded.add(`key:${field.id}:${field.keys.length - 1}`);
			this.renderBody();
			// A newly referenced property has values worth suggesting.
			void this.rescan();
		};
		const used = new Set(field.keys.map((k) => k.source));

		const foot = section.createDiv("hearth-taskfields-foot");
		new ButtonComponent(foot)
			.setIcon("sparkles")
			.setButtonText(labels.fieldAddBuiltin)
			.setTooltip(labels.fieldPickBuiltin)
			.onClick((e) => {
				const menu = hearthMenu();
				// Only what this card can show: the TaskNotes status has no
				// meaning on a checkbox card, a board column none off a board.
				for (const id of builtinSourcesFor(this.fieldSource())) {
					if (used.has(builtinSource(id))) continue;
					menu.addItem((item) =>
						item.setTitle(labels.sourceNames[id]).onClick(() => add(builtinSource(id))),
					);
				}
				menu.showAtMouseEvent(e);
			});

		const available = this.discovery.properties.filter((p) => !used.has(frontmatterSource(p)));
		new ButtonComponent(foot)
			.setIcon("file-code")
			.setButtonText(labels.fieldAddProperty)
			.setTooltip(labels.fieldPickProperty)
			.onClick((e) => {
				const menu = hearthMenu();
				for (const property of available) {
					menu.addItem((item) =>
						item.setTitle(property).onClick(() => add(frontmatterSource(property))),
					);
				}
				if (available.length) menu.addSeparator();
				menu.addItem((item) =>
					item
						.setTitle(labels.fieldAddKeyTyped)
						.setIcon("pencil")
						.onClick(() => {
							new TaskValuePromptModal(this.app, labels.fieldAddKeyPlaceholder, "", (v) =>
								add(frontmatterSource(v)),
							).open();
						}),
				);
				menu.showAtMouseEvent(e);
			});

		foot.createDiv({ cls: "hearth-taskfields-footnote", text: labels.fieldAddKeyDesc });
	}

	private move(from: number, to: number): void {
		if (to < 0 || to >= this.fields.length) return;
		const [item] = this.fields.splice(from, 1);
		this.fields.splice(to, 0, item);
		this.renderBody();
	}

	/** Hand the current list to the caller. Always a fresh copy: the modal keeps
	 * editing its own array after an Apply that leaves it open, and nothing it
	 * does afterwards may reach into what was already saved. */
	private apply(): void {
		const fields = cloneTaskFields(this.fields);
		// The date editor materialises a row for all three relations so the choice
		// is visible; the ones left untouched carry nothing and are dropped rather
		// than stored. Typed value mappings are left alone — a match with no label
		// yet is work in progress, not an empty row.
		for (const f of fields) {
			for (const k of f.keys) {
				if (!keyIsDate(k) || !k.values) continue;
				const kept = k.values.filter((v) => v.label?.trim() || v.color?.trim());
				k.values = kept.length ? kept : undefined;
			}
		}
		this.onApply(fields);
	}

	private renderFooter(parent: HTMLElement): void {
		new Setting(parent)
			.setClass("hearth-taskfields-footer")
			.addButton((b) =>
				b
					.setButtonText(t().editors.tasks.fieldsApplyClose)
					.setCta()
					.onClick(() => {
						this.apply();
						this.close();
					}),
			)
			// Apply without closing, so the card behind can be watched while the
			// fields are built up.
			.addButton((b) =>
				b
					.setButtonText(t().cards.tasks.filterApply)
					.setTooltip(t().editors.tasks.fieldsApplyDesc)
					.onClick(() => this.apply()),
			)
			.addButton((b) => b.setButtonText(t().cards.tasks.cancel).onClick(() => this.close()));
	}

	onClose(): void {
		this.contentEl.empty();
	}
}

/** A one-line summary of what a card shows, so the editor says what is
 * configured without opening the modal. */
function taskFieldsSummary(fields: TaskFieldDef[]): string {
	const names = fields.map((f) => f.name.trim()).filter(Boolean);
	return names.length ? names.join(", ") : t().editors.tasks.fieldsNone;
}

export function tasksEditor(ctx: CardEditorContext, containerEl: HTMLElement): void {
	const cfg = (ctx.card.tasks ??= {});
	const te = t().editors.tasks;
	const source = cfg.source ?? "checkbox";
	const isTasksPlugin = source === "obsidian-tasks";

	new Setting(containerEl)
		.setName(te.source)
		.setDesc(te.sourceDesc)
		.addDropdown((d) => {
			d.addOption("checkbox", te.sourceCheckbox);
			d.addOption("tasknotes", te.sourceTaskNotes);
			d.addOption("kanban", te.sourceKanban);
			d.addOption("obsidian-tasks", te.sourceObsidianTasks);
			d.setValue(cfg.source ?? "checkbox").onChange((v) => {
				cfg.source = v as TasksConfig["source"];
				ctx.opts.save();
				ctx.requestRender();
			});
		});

	// Tasks-plugin source: where the plugin's own create dialog puts new tasks.
	// Filtering, sorting and fields are Hearth's own, over the tasks the
	// plugin says exist — so the rest of the editor below applies as usual.
	if (isTasksPlugin) {
		const note = cfg.tasksPluginNote?.trim() ?? "";
		// An explicit choice (true/false) wins; legacy configs without the
		// flag fall back to the named note when one is set.
		const daily = cfg.tasksPluginDailyNote === true || (cfg.tasksPluginDailyNote !== false && !note);
		new Setting(containerEl)
			.setName(te.tasksDestination)
			.setDesc(te.tasksDestinationDesc)
			.addDropdown((d) => {
				d.addOption("daily", te.tasksDestinationDaily);
				d.addOption("note", te.tasksDestinationNote);
				d.setValue(daily ? "daily" : "note").onChange((v) => {
					cfg.tasksPluginDailyNote = v === "daily" ? true : false;
					ctx.opts.save();
					ctx.requestRender();
				});
			});

		if (!daily) {
			const noteSetting = new Setting(containerEl)
				.setName(te.tasksDestinationNote)
				.setDesc(te.tasksDestinationNoteDesc);
			noteSetting.addText((txt) =>
				txt
					.setPlaceholder(te.tasksDestinationNotePlaceholder)
					.setValue(cfg.tasksPluginNote ?? "")
					.onChange((v) => {
						cfg.tasksPluginNote = v.trim() || undefined;
						ctx.opts.save();
					}),
			);
			noteSetting.addExtraButton((b) =>
				b
					.setIcon("file-symlink")
					.setTooltip(te.pickNote)
					.onClick(() => {
						new FilePickerModal(
							ctx.app,
							(file) => {
								cfg.tasksPluginNote = file.path;
								ctx.opts.save();
								ctx.requestRender();
							},
							te.pickNote,
						).open();
					}),
			);
		}
	}

	// Kanban source: pick the board note and choose plain vs. Tasks-plugin
	// (extended) card parsing.
	if (cfg.source === "kanban") {
		const boardSetting = new Setting(containerEl)
			.setName(t().editors.tasks.kanbanBoard)
			.setDesc(t().editors.tasks.kanbanBoardDesc);
		boardSetting.addText((txt) =>
			txt
				.setPlaceholder(t().editors.tasks.kanbanBoardPlaceholder)
				.setValue(cfg.kanbanFile ?? "")
				.onChange((v) => {
					cfg.kanbanFile = v.trim() || undefined;
					ctx.opts.save();
				}),
		);
		boardSetting.addExtraButton((b) =>
			b
				.setIcon("file-symlink")
				.setTooltip(t().editors.tasks.pickBoard)
				.onClick(() => {
					new FilePickerModal(
						ctx.app,
						(file) => {
							cfg.kanbanFile = file.path;
							ctx.opts.save();
							ctx.requestRender();
						},
						t().editors.tasks.pickBoard,
						(file) => {
							const fm =
								ctx.app.metadataCache.getFileCache(file)?.frontmatter;
							return !!fm && "kanban-plugin" in fm;
						},
					).open();
				}),
		);

		new Setting(containerEl)
			.setName(t().editors.tasks.kanbanExtended)
			.setDesc(t().editors.tasks.kanbanExtendedDesc)
			.addToggle((tg) =>
				tg.setValue(cfg.kanbanExtended ?? false).onChange((v) => {
					cfg.kanbanExtended = v || undefined;
					ctx.opts.save();
				}),
			);

		// Terminal mode adds a task as a card on the board, from a prompt.
		if (!ctx.terminal) {
			new Setting(containerEl)
				.setName(t().editors.tasks.newTaskAsNote)
				.setDesc(t().editors.tasks.newTaskAsNoteDesc)
				.addToggle((tg) =>
					tg.setValue(cfg.newTaskAsNote ?? false).onChange((v) => {
						cfg.newTaskAsNote = v || undefined;
						ctx.opts.save();
					}),
				);
		}
	}

	// Checkbox source: parse the inline Tasks-plugin metadata (dates, priority,
	// repeat) — the counterpart of the Kanban "Dates & priorities" toggle. On
	// by default; storing `false` opts out and reads checkboxes as plain text.
	if ((cfg.source ?? "checkbox") === "checkbox") {
		new Setting(containerEl)
			.setName(t().editors.tasks.checkboxExtended)
			.setDesc(t().editors.tasks.checkboxExtendedDesc)
			.addToggle((tg) =>
				tg.setValue(cfg.checkboxExtended ?? true).onChange((v) => {
					cfg.checkboxExtended = v ? undefined : false;
					ctx.opts.save();
					ctx.requestRender();
				}),
			);

		// Custom checkbox statuses: the board columns / task states, one per
		// line as `[symbol] Label`, with a trailing "(done)" to mark completed
		// states. Blank uses the default set (To do / In progress / Done).
		const defaultStatusText =
			`[ ] ${t().cards.tasks.toDo}\n` +
			`[/] ${t().cards.tasks.statusInProgress}\n` +
			`[x] ${t().cards.tasks.done} (done)`;
		const statusText = (cfg.checkboxStatuses ?? []).length
			? (cfg.checkboxStatuses ?? [])
					.map((s) => `[${s.symbol}] ${s.label}${s.done ? " (done)" : ""}`)
					.join("\n")
			: defaultStatusText;
		new Setting(containerEl)
			.setName(t().editors.tasks.checkboxStatuses)
			.setDesc(t().editors.tasks.checkboxStatusesDesc)
			.addTextArea((ta) => {
				ta.setValue(statusText)
					.setPlaceholder(defaultStatusText)
					.onChange((v) => {
						const parsed = v
							.split("\n")
							.map((line) => {
								const m = /^\s*\[(.)\]\s*(.*)$/.exec(line);
								if (!m) return null;
								let label = m[2].trim();
								let done = false;
								const dm = /\(done\)\s*$/i.exec(label);
								if (dm) {
									done = true;
									label = label.slice(0, dm.index).trim();
								}
								return {
									symbol: m[1],
									label: label || m[1],
									done: done || undefined,
								};
							})
							.filter(
								(
									s,
								): s is {
									symbol: string;
									label: string;
									done: boolean | undefined;
								} => s !== null,
							);
						cfg.checkboxStatuses = parsed.length ? parsed : undefined;
						ctx.opts.save();
					});
				ta.inputEl.rows = 4;
				ta.inputEl.addClass("hearth-tasks-statuses-input");
			});
	}

	// TaskNotes source: which status values count as complete. Empty uses the
	// single global done value (Settings → Hearth); listing values here (e.g.
	// "done" and "canceled") treats each as complete.
	if (cfg.source === "tasknotes") {
		new Setting(containerEl)
			.setName(t().editors.tasks.doneStatuses)
			.setDesc(t().editors.tasks.doneStatusesDesc)
			.addTextArea((ta) => {
				ta.setValue((cfg.taskNotesDoneStatuses ?? []).join("\n"))
					.setPlaceholder(t().editors.tasks.doneStatusesPlaceholder)
					.onChange((v) => {
						const parsed = v
							.split("\n")
							.map((s) => s.trim())
							.filter(Boolean);
						cfg.taskNotesDoneStatuses = parsed.length ? parsed : undefined;
						ctx.opts.save();
					});
				ta.inputEl.rows = 3;
				ta.inputEl.addClass("hearth-tasks-statuses-input");
			});
	}

	// Notes made from tasks — the quick view's "Create note" and the right-click
	// "Convert to note": where they go, what they start from, and whether the
	// task's metadata moves into their frontmatter. A TaskNotes task is a note
	// already, and the Tasks plugin manages its own notes.
	if (source === "checkbox" || source === "kanban") {
		new Setting(containerEl).setName(t().editors.tasks.noteFromTask).setDesc(t().editors.tasks.noteFromTaskDesc).setHeading();
		const folderSetting = new Setting(containerEl)
			.setName(t().editors.tasks.convertFolder)
			.setDesc(t().editors.tasks.convertFolderDesc);
		folderSetting.addText((txt) =>
			txt
				.setPlaceholder(t().editors.tasks.convertFolderPlaceholder)
				.setValue(cfg.convertNoteFolder ?? "")
				.onChange((v) => {
					cfg.convertNoteFolder = normalizeFolderPath(v) || undefined;
					ctx.opts.save();
				}),
		);
		folderSetting.addExtraButton((b) =>
			b
				.setIcon("folder")
				.setTooltip(t().editors.tasks.pickFolder)
				.onClick(() => {
					new FolderPickerModal(ctx.app, (folder) => {
						cfg.convertNoteFolder = normalizeFolderPath(folder.path) || undefined;
						ctx.opts.save();
						ctx.requestRender();
					}).open();
				}),
		);

		const tplSetting = new Setting(containerEl)
			.setName(t().editors.tasks.convertTemplate)
			.setDesc(t().editors.tasks.convertTemplateDesc);
		tplSetting.addText((txt) =>
			txt
				.setPlaceholder(t().editors.tasks.convertTemplatePlaceholder)
				.setValue(cfg.convertNoteTemplate ?? "")
				.onChange((v) => {
					cfg.convertNoteTemplate = v.trim() || undefined;
					ctx.opts.save();
				}),
		);
		tplSetting.addExtraButton((b) =>
			b
				.setIcon("file-symlink")
				.setTooltip(t().editors.tasks.pickTemplate)
				.onClick(() => {
					new FilePickerModal(
						ctx.app,
						(file) => {
							cfg.convertNoteTemplate = file.path;
							ctx.opts.save();
							ctx.requestRender();
						},
						t().editors.tasks.pickTemplate,
					).open();
				}),
		);

		new Setting(containerEl)
			.setName(t().editors.tasks.convertScrape)
			.setDesc(t().editors.tasks.convertScrapeDesc)
			.addToggle((tg) =>
				tg
					.setValue(cfg.convertMetadataToFrontmatter ?? false)
					.onChange((v) => {
						cfg.convertMetadataToFrontmatter = v || undefined;
						ctx.opts.save();
					}),
			);
		new Setting(containerEl).setName(t().editors.tasks.display).setHeading();
	}

	// Quick-view on click applies to line-based tasks (checkboxes and Kanban
	// cards). TaskNotes tasks always open in their own editor, and Tasks-plugin
	// tasks in the plugin's own rows.
	if (source === "checkbox" || source === "kanban") {
		new Setting(containerEl)
			.setName(t().editors.tasks.quickView)
			.setDesc(t().editors.tasks.quickViewDesc)
			.addToggle((tg) =>
				tg.setValue(cfg.taskQuickView ?? true).onChange((v) => {
					cfg.taskQuickView = v ? undefined : false;
					ctx.opts.save();
				}),
			);
	}

	// List, Kanban board or matrix — Hearth's own grouping. The Tasks-plugin
	// board and matrix group by the plugin's statuses and priorities but stay
	// read-only (no dragging between statuses, no priority rewrites that would
	// convert the vault's task format), so the layout picker stays for this
	// source too.
	{
		new Setting(containerEl)
			.setName(t().editors.tasks.layout)
			.setDesc(
				isTasksPlugin ? t().editors.tasks.layoutDescReadonly : t().editors.tasks.layoutDesc,
			)
			.addDropdown((d) => {
				d.addOption("list", t().editors.tasks.layoutList);
				d.addOption("kanban", t().editors.tasks.layoutKanban);
				d.addOption("matrix", t().editors.tasks.layoutMatrix);
				d.setValue(cfg.layout ?? "list").onChange((v) => {
					cfg.layout = v === "kanban" || v === "matrix" ? v : undefined;
					ctx.opts.save();
					ctx.requestRender();
				});
			});

		if (cfg.layout === "matrix") matrixEditor(ctx, containerEl, cfg);

		if (
			cfg.layout === "kanban" &&
			(cfg.kanbanHidden?.length ||
				cfg.kanbanOrder?.length ||
				cfg.kanbanDoneColumns?.length)
		) {
			const parts: string[] = [];
			if (cfg.kanbanHidden?.length)
				parts.push(t().editors.tasks.kanbanHidden(cfg.kanbanHidden.join(", ")));
			if (cfg.kanbanDoneColumns?.length)
				parts.push(
					t().editors.tasks.kanbanDoneColumns(cfg.kanbanDoneColumns.join(", ")),
				);
			const reset = new Setting(containerEl)
				.setName(t().editors.tasks.kanbanColumns)
				.setDesc(
					parts.length ? parts.join(" ") : t().editors.tasks.kanbanCustomOrder,
				);
			if (cfg.kanbanHidden?.length) {
				reset.addButton((b) =>
					b.setButtonText(t().editors.tasks.showAll).onClick(() => {
						cfg.kanbanHidden = undefined;
						ctx.opts.save();
						ctx.requestRender();
					}),
				);
			}
			reset.addExtraButton((b) =>
				b
					.setIcon("rotate-ccw")
					.setTooltip(t().editors.tasks.resetColumns)
					.onClick(() => {
						cfg.kanbanHidden = undefined;
						cfg.kanbanOrder = undefined;
						cfg.kanbanDoneColumns = undefined;
						ctx.opts.save();
						ctx.requestRender();
					}),
			);
		}
	}

	// ---- Tab rows (#481) ----------------------------------------------------
	// Rows of tabs above the list or board, each row filtering what the rows
	// above it left. Picking a tab is view state — it never rewrites the
	// vault — so every control below saves the rows and redraws.
	{
		const tt = te.tabs;
		const facetNames = t().cards.tasks.tabs.facets;
		const rows = cfg.tabRows ?? [];
		const facets = taskTabFacets(cfg.source);
		new Setting(containerEl).setName(tt.heading).setDesc(tt.headingDesc).setHeading();
		if ((cfg.layout ?? "list") === "matrix") {
			containerEl.createDiv({ cls: "setting-item-description", text: tt.layoutNote });
		}
		if (!rows.length) {
			containerEl.createDiv({ cls: "setting-item-description", text: tt.empty });
		}
		rows.forEach((row, n) => {
			const facetName = facetNames[row.facet] ?? row.facet;
			const head = new Setting(containerEl).setName(row.label?.trim() || tt.untitled(n + 1));
			head.addExtraButton((b) =>
				b
					.setIcon("arrow-up")
					.setTooltip(tt.moveUp)
					.setDisabled(n === 0)
					.onClick(() => {
						const prev = rows[n - 1];
						const cur = rows[n];
						if (!prev || !cur) return;
						rows[n - 1] = cur;
						rows[n] = prev;
						cfg.tabRows = rows;
						ctx.opts.save();
						ctx.requestRender();
					}),
			);
			head.addExtraButton((b) =>
				b
					.setIcon("arrow-down")
					.setTooltip(tt.moveDown)
					.setDisabled(n === rows.length - 1)
					.onClick(() => {
						const cur = rows[n];
						const next = rows[n + 1];
						if (!cur || !next) return;
						rows[n] = next;
						rows[n + 1] = cur;
						cfg.tabRows = rows;
						ctx.opts.save();
						ctx.requestRender();
					}),
			);
			head.addExtraButton((b) =>
				b
					.setIcon("trash-2")
					.setTooltip(tt.remove)
					.onClick(() => {
						rows.splice(n, 1);
						cfg.tabRows = rows.length ? rows : undefined;
						ctx.opts.save();
						ctx.requestRender();
					}),
			);
			// A row whose facet the current source can't answer (e.g. a
			// project row after switching to checkboxes) stays put but says
			// so, until a supported facet is picked for it.
			if (!facets.includes(row.facet)) {
				containerEl.createDiv({ cls: "setting-item-description", text: tt.unsupported(facetName) });
			}
			new Setting(containerEl)
				.setName(tt.facet)
				.setDesc(tt.facetDesc)
				.addDropdown((d) => {
					for (const f of facets) d.addOption(f, facetNames[f] ?? f);
					d.setValue(facets.includes(row.facet) ? row.facet : (facets[0] ?? "tag"));
					d.onChange((v) => {
						row.facet = v as TaskTabFacet;
						// The remembered tab belongs to the old facet.
						clearTaskTabChoice(row);
						ctx.opts.save();
						ctx.requestRender();
					});
				});
			new Setting(containerEl)
				.setName(tt.mode)
				.setDesc(tt.modeDesc)
				.addDropdown((d) => {
					d.addOption("auto", tt.modeAuto);
					d.addOption("fixed", tt.modeFixed);
					d.setValue(row.mode).onChange((v) => {
						row.mode = v === "fixed" ? "fixed" : "auto";
						if (row.mode === "auto") row.values = undefined;
						ctx.opts.save();
						ctx.requestRender();
					});
				});
			if (row.mode === "fixed") {
				new Setting(containerEl)
					.setName(tt.values)
					.setDesc(tt.valuesDesc)
					.addText((txt) =>
						txt
							.setPlaceholder(tt.valuesPlaceholder)
							.setValue((row.values ?? []).join(", "))
							.onChange((v) => {
								// Typed, not picked: save without rebuilding the
								// modal, so the focus stays in the field (the
								// card catches up when the dialog closes).
								const parsed = v
									.split(",")
									.map((s) => s.trim())
									.filter(Boolean);
								row.values = parsed.length ? parsed : undefined;
								ctx.opts.save();
							}),
					);
			}
			new Setting(containerEl)
				.setName(tt.label)
				.setDesc(tt.labelDesc)
				.addText((txt) =>
					txt
						.setPlaceholder(tt.labelPlaceholder)
						.setValue(row.label ?? "")
						.onChange((v) => {
							row.label = v.trim() || undefined;
							ctx.opts.save();
						}),
				);
			new Setting(containerEl)
				.setName(tt.other)
				.setDesc(tt.otherDesc)
				.addToggle((tg) =>
					tg.setValue(row.other ?? false).onChange((v) => {
						row.other = v || undefined;
						ctx.opts.save();
						ctx.requestRender();
					}),
				);
			new Setting(containerEl)
				.setName(tt.all)
				.setDesc(tt.allDesc)
				.addToggle((tg) =>
					tg.setValue(row.all ?? true).onChange((v) => {
						row.all = v ? undefined : false;
						ctx.opts.save();
						ctx.requestRender();
					}),
				);
		});
		new Setting(containerEl)
			.setName(tt.add)
			.setDesc(tt.addDesc(TASK_TAB_MAX_ROWS))
			.addButton((b) =>
				b
					.setButtonText(tt.add)
					.setDisabled(rows.length >= TASK_TAB_MAX_ROWS)
					.onClick(() => {
						if (rows.length >= TASK_TAB_MAX_ROWS) return;
						let id = `row-${Date.now().toString(36)}`;
						while (rows.some((r) => r.id === id)) id += "x";
						rows.push({ id, facet: facets[0] ?? "tag", mode: "auto" });
						cfg.tabRows = rows;
						ctx.opts.save();
						ctx.requestRender();
					}),
			);
	}

	// Which metadata each task shows, in what order and how. TaskNotes cards
	// follow the vault-wide list (Settings → Hearth → Integrations) unless the
	// card opts out with its own; every other source configures its own fields
	// on the card, independently of that setting. The field-name mapping in
	// those same settings is a different thing — it says where to read a value
	// from, not whether to show it.
	if (source === "tasknotes") {
		if (ctx.opts.settings.taskFieldsEnabled) {
			const own = cfg.taskFieldsEnabled ?? false;
			const fields = new Setting(containerEl)
				.setName(t().editors.tasks.fields)
				.setDesc(
					own
						? taskFieldsSummary(resolveTaskFields(cfg.taskFields, "tasknotes"))
						: t().editors.tasks.fieldsFollowGlobal,
				)
				.addToggle((tg) =>
					tg.setValue(own).onChange((v) => {
						cfg.taskFieldsEnabled = v || undefined;
						// Start from whatever the card shows right now, so switching to
						// its own list is a starting point rather than a reset.
						if (v && !cfg.taskFields?.length) {
							cfg.taskFields = cloneTaskFields(resolveTaskFields(ctx.opts.settings.taskFields, "tasknotes"));
						}
						ctx.opts.save();
						ctx.requestRender();
						ctx.opts.rerender();
					}),
				);
			if (own) {
				fields.addButton((b) =>
					b.setButtonText(t().editors.tasks.fieldsCustomize).onClick(() => {
						new TaskFieldsModal(ctx.app, cfg, ctx.opts.settings, cfg.taskFields, (next) => {
							cfg.taskFields = next.length ? next : undefined;
							ctx.opts.save();
							ctx.requestRender();
							// Redraw the board behind the modal so an Apply that keeps it
							// open shows its effect straight away.
							ctx.opts.rerender();
						}).open();
					}),
				);
				addResetButton(ctx, fields, t().editors.tasks.fieldsReset, () => {
					cfg.taskFields = [];
				});
			}
		}
	} else {
		const own = cfg.taskFieldsEnabled ?? false;
		const fields = new Setting(containerEl)
			.setName(t().editors.tasks.fields)
			.setDesc(
				own
					? taskFieldsSummary(resolveTaskFields(cfg.taskFields, source))
					: t().editors.tasks.fieldsOwnDesc,
			)
			.addToggle((tg) =>
				tg.setValue(own).onChange((v) => {
					cfg.taskFieldsEnabled = v || undefined;
					// Start from what the card has always shown, so switching on
					// is a starting point rather than a reset.
					if (v && !cfg.taskFields?.length) {
						cfg.taskFields = defaultTaskFields(source);
					}
					ctx.opts.save();
					ctx.requestRender();
					ctx.opts.rerender();
				}),
			);
		if (own) {
			fields.addButton((b) =>
				b.setButtonText(t().editors.tasks.fieldsCustomize).onClick(() => {
					new TaskFieldsModal(ctx.app, cfg, ctx.opts.settings, cfg.taskFields, (next) => {
						cfg.taskFields = next.length ? next : undefined;
						ctx.opts.save();
						ctx.requestRender();
						// Redraw the board behind the modal so an Apply that keeps it
						// open shows its effect straight away.
						ctx.opts.rerender();
					}).open();
				}),
			);
			addResetButton(ctx, fields, t().editors.tasks.fieldsReset, () => {
				cfg.taskFields = [];
			});
		}
	}

	new Setting(containerEl)
		.setName(t().editors.tasks.showCompleted)
		.setDesc(
			cfg.layout === "kanban"
				? t().editors.tasks.showCompletedKanbanDesc
				: "",
		)
		.addToggle((t) =>
			t.setValue(cfg.showCompleted ?? false).onChange((v) => {
				cfg.showCompleted = v || undefined;
				ctx.opts.save();
			}),
		);

	const maxTasks = new Setting(containerEl)
		.setName(t().editors.tasks.maxTasks)
		.setDesc(t().editors.tasks.maxTasksDesc);
	maxTasks.addText((t) => {
		t.setValue(String(cfg.count ?? 10)).onChange((v) => {
			const n = parseInt(v, 10);
			cfg.count = Number.isNaN(n) || n <= 0 ? undefined : n;
			ctx.opts.save();
		});
		t.inputEl.type = "number";
		t.inputEl.addClass("hearth-count-input");
	});
	addResetButton(ctx, maxTasks, t().settings.resetField, () => {
		cfg.count = undefined;
	});

	new Setting(containerEl).setName(t().editors.tasks.folders).setHeading();
	new Setting(containerEl)
		.setName(t().editors.tasks.scope)
		.addDropdown((d) => {
			d.addOption("all", t().editors.tasks.scopeAll);
			d.addOption("whitelist", t().editors.tasks.scopeWhitelist);
			d.addOption("blacklist", t().editors.tasks.scopeBlacklist);
			d.setValue(cfg.folderScope ?? "all").onChange((v) => {
				cfg.folderScope = v as TasksConfig["folderScope"];
				ctx.opts.save();
				ctx.requestRender();
			});
		});

	if ((cfg.folderScope ?? "all") !== "all") {
		new Setting(containerEl)
			.setDesc(t().editors.tasks.foldersDesc)
			.addTextArea((t) => {
				t.setValue((cfg.folders ?? []).join("\n")).onChange((v) => {
					cfg.folders = v
						.split("\n")
						.map((s) => s.trim())
						.filter(Boolean);
					ctx.opts.save();
				});
				t.inputEl.rows = 3;
			});
	}
}

/**
 * The matrix layout's settings, in the order a user meets the questions: how
 * the cross is laid out (with a small preview of it), what the axes and the
 * strip are called, and for each quadrant its name and the priorities that put
 * a task there — toggled as chips; a priority belongs to one quadrant at most,
 * so turning it on in one takes it off another.
 */
function matrixEditor(ctx: CardEditorContext, containerEl: HTMLElement, cfg: TasksConfig): void {
	const te = t().editors.tasks;
	const source = matrixSource(cfg);
	const options = matrixPriorityOptions(ctx.app, cfg);
	const values = options.map((o) => o.value);
	const host = containerEl.createDiv("hearth-matrix-editor");
	new Setting(host).setName(te.matrixHeading).setDesc(te.matrixDesc).setHeading();
	if (!matrixReadsPriorities(cfg)) {
		host.createDiv({ cls: "setting-item-description hearth-matrix-editor-warn", text: t().cards.empty.matrixNeedsPriorities });
	}
	const body = host.createDiv("hearth-matrix-editor-body");
	// Saves and redraws the board behind the editor; the editor itself is
	// redrawn in place only where something it shows has changed.
	// A name being typed is only saved: redrawing either would take the focus
	// out of the field mid-word, and the board catches up when the editor
	// closes.
	const commit = (next: TaskMatrixConfig | undefined, redraw: boolean, typing = false) => {
		cfg.matrix = next && Object.keys(next).length ? next : undefined;
		ctx.opts.save();
		if (typing) return;
		ctx.opts.rerender();
		if (redraw) draw();
	};
	const set = <K extends keyof TaskMatrixConfig>(key: K, value: TaskMatrixConfig[K] | undefined) => {
		const next: TaskMatrixConfig = { ...(cfg.matrix ?? {}) };
		if (value === undefined) delete next[key];
		else next[key] = value;
		return next;
	};

	const draw = () => {
		body.empty();
		const resolved = resolvedMatrix(ctx.app, cfg);
		const names = matrixNames(cfg);
		const arrangement = matrixArrangement(cfg.matrix);
		const byRows = cfg.matrix?.urgency === "rows";
		const deadlineMode = matrixDeadlineMode(cfg);

		// ---- Where urgency comes from, and how close a deadline makes it urgent.
		new Setting(body).setName(te.matrixUrgencyFrom).setDesc(te.matrixUrgencyFromDesc).addDropdown((d) =>
			d
				.addOption("priority", te.matrixUrgencyFromPriority)
				.addOption("deadline", te.matrixUrgencyFromDeadline)
				.setValue(deadlineMode ? "deadline" : "priority")
				.onChange((v) => commit(set("urgencyFrom", v === "deadline" ? "deadline" : undefined), true)),
		);
		if (deadlineMode) {
			new Setting(body)
				.setName(te.matrixUrgentWithin)
				.setDesc(te.matrixUrgentWithinDesc)
				.addText((txt) => {
					txt.setValue(String(matrixUrgentDays(cfg.matrix)));
					txt.inputEl.type = "number";
					txt.inputEl.min = "0";
					txt.inputEl.max = "365";
					txt.inputEl.step = "1";
					txt.onChange((v) => {
						const n = Number.parseInt(v.trim(), 10);
						commit(set("urgentWithinDays", Number.isFinite(n) ? Math.min(365, Math.max(0, n)) : undefined), false);
					});
				});
			body.createDiv({ cls: "setting-item-description hearth-matrix-editor-note", text: te.matrixDeadlineNote });
		}

		// ---- Layout, with a preview of the cross as it will be drawn.
		new Setting(body).setName(te.matrixLayout).setHeading();
		const preview = body.createDiv("hearth-matrix-preview");
		// Same CJK upright-glyph rule as the drawn matrix (see taskmatrixview).
		preview.toggleClass("is-cjk-axis", isCjkLanguage(detectLanguage()));
		preview.createDiv("hearth-matrix-preview-corner");
		for (const end of arrangement.across) preview.createDiv({ cls: "hearth-matrix-preview-axis is-top", text: names[end] });
		arrangement.cells.forEach((id, n) => {
			if (n % 2 === 0) {
				preview.createDiv({ cls: "hearth-matrix-preview-axis is-side", text: names[arrangement.down[n / 2]] });
			}
			const cell = preview.createDiv(`hearth-matrix-preview-q is-${id}`);
			const previewColor = cfg.matrix?.quadrants?.[id]?.color;
			if (previewColor) cell.style.setProperty("--hearth-matrix-q", previewColor);
			cell.createSpan("hearth-matrix-q-dot");
			cell.createSpan({ text: resolved[id].label });
		});

		new Setting(body)
			.setName(te.matrixUrgency)
			.setDesc(te.matrixUrgencyDesc)
			.addDropdown((d) =>
				d
					.addOption("columns", te.matrixUrgencyColumns)
					.addOption("rows", te.matrixUrgencyRows)
					.setValue(byRows ? "rows" : "columns")
					.onChange((v) => commit(set("urgency", v === "rows" ? "rows" : undefined), true)),
			);
		new Setting(body).setName(te.matrixUrgentSide).addDropdown((d) =>
			d
				.addOption("first", byRows ? te.matrixSideTop : te.matrixSideLeft)
				.addOption("second", byRows ? te.matrixSideBottom : te.matrixSideRight)
				.setValue(cfg.matrix?.urgentFirst === false ? "second" : "first")
				.onChange((v) => commit(set("urgentFirst", v === "second" ? false : undefined), true)),
		);
		new Setting(body).setName(te.matrixImportantSide).addDropdown((d) =>
			d
				.addOption("first", byRows ? te.matrixSideLeft : te.matrixSideTop)
				.addOption("second", byRows ? te.matrixSideRight : te.matrixSideBottom)
				.setValue(cfg.matrix?.importantFirst === false ? "second" : "first")
				.onChange((v) => commit(set("importantFirst", v === "second" ? false : undefined), true)),
		);

		// ---- Names of the axis ends and the strip.
		new Setting(body).setName(te.matrixNames).setDesc(te.matrixNamesDesc).setHeading();
		const defaults = matrixAxisDefaults();
		for (const id of MATRIX_AXIS_LABELS) {
			new Setting(body).setName(te.matrixAxisName[id]).addText((txt) =>
				txt
					.setPlaceholder(defaults[id])
					.setValue(cfg.matrix?.axisLabels?.[id] ?? "")
					.onChange((v) => {
						const labels = { ...(cfg.matrix?.axisLabels ?? {}) };
						if (v.trim()) labels[id] = v.trim();
						else delete labels[id];
						commit(set("axisLabels", Object.keys(labels).length ? labels : undefined), false, true);
					}),
			);
		}

		// ---- Importance groups (deadline mode): which priorities are important.
		if (deadlineMode) {
			new Setting(body).setName(te.matrixImportance).setDesc(te.matrixImportanceDesc).setHeading();
			const importance = matrixImportance(ctx.app, cfg);
			const currentImportance: Record<MatrixImportanceGroup, string[]> = {
				important: [...importance.important],
				notImportant: [...importance.notImportant],
			};
			const groupName: Record<MatrixImportanceGroup, string> = {
				important: te.matrixImportant,
				notImportant: te.matrixNotImportant,
			};
			const writeImportance = (next: Record<MatrixImportanceGroup, string[]>) => {
				commit(set("importance", { important: next.important, notImportant: next.notImportant }), true);
			};
			for (const group of MATRIX_IMPORTANCE_GROUPS) {
				const row = new Setting(body).setName(groupName[group]);
				row.settingEl.addClass("hearth-matrix-editor-row", `is-${group}`);
				const chips = row.settingEl.createDiv("hearth-matrix-editor-chips");
				for (const option of options) {
					const on = currentImportance[group].includes(option.value);
					const chip = chips.createEl("button", {
						cls: "hearth-matrix-editor-chip",
						text: option.label,
						attr: { type: "button", "aria-pressed": on ? "true" : "false" },
					});
					chip.toggleClass("is-on", on);
					const other = MATRIX_IMPORTANCE_GROUPS.find((g) => g !== group && currentImportance[g].includes(option.value));
					if (other) {
						chip.addClass("is-elsewhere");
						chip.setAttribute("title", te.matrixChipElsewhere(groupName[other]));
					}
					chip.addEventListener("click", () =>
						writeImportance(toggleMatrixImportance(currentImportance, group, option.value, values, source)),
					);
				}
			}
		}

		// ---- The quadrants: name, colour and (in priority mode) priorities.
		new Setting(body)
			.setName(te.matrixQuadrants)
			.setDesc(deadlineMode ? te.matrixQuadrantsDescDeadline : te.matrixQuadrantsDesc)
			.setHeading();
		const current = {} as Record<TaskMatrixQuadrant, string[]>;
		for (const id of TASK_MATRIX_QUADRANTS) current[id] = [...resolved[id].priorities];
		const writePriorities = (next: Record<TaskMatrixQuadrant, string[]>) => {
			const quadrants = { ...(cfg.matrix?.quadrants ?? {}) };
			for (const id of TASK_MATRIX_QUADRANTS) quadrants[id] = { ...(quadrants[id] ?? {}), priorities: next[id] };
			commit(set("quadrants", quadrants), true);
		};
		// In the order they sit on the cross, so the list reads like the card.
		for (const id of arrangement.cells) {
			const row = new Setting(body).setName(te.matrixQuadrant[id]);
			row.settingEl.addClass("hearth-matrix-editor-row", `is-${id}`);
			if (!deadlineMode) {
				const writeValue = matrixWriteValue(resolved, id);
				row.setDesc(
					writeValue === undefined
						? te.matrixQuadrantEmpty
						: te.matrixQuadrantWrites(
								options.find((o) => o.value === (writeValue ?? MATRIX_NO_PRIORITY))?.label ?? String(writeValue),
							),
				);
			}
			row.controlEl.createSpan({ cls: "hearth-matrix-editor-label", text: te.matrixName });
			row.addText((txt) => {
				txt.setPlaceholder(matrixQuadrantLabels()[id])
					.setValue(cfg.matrix?.quadrants?.[id]?.label ?? "")
					.onChange((v) => commit(withQuadrantLabel(cfg.matrix, id, v), false, true));
				txt.inputEl.setAttribute("aria-label", `${te.matrixName}: ${te.matrixQuadrant[id]}`);
			});
			const colourLabel = row.controlEl.createSpan({ cls: "hearth-matrix-editor-label", text: te.matrixQuadrantColour });
			colourLabel.setAttribute("title", te.matrixQuadrantColourDesc);
			// No editor redraw while picking: rebuilding the row mid-drag would
			// end it. The card behind re-renders live; the preview cell is
			// tinted directly in the picker's onChange.
			row.addColorPicker((picker) => {
				picker
					.setValue(matrixQuadrantPickerValue(id, cfg.matrix?.quadrants?.[id]?.color))
					.onChange((v) => {
						commit(withQuadrantColor(cfg.matrix, id, v), false);
						// No editor redraw while picking (it would end the drag),
						// so tint the preview cell directly to follow live.
						preview
							.querySelector<HTMLElement>(`.hearth-matrix-preview-q.is-${id}`)
							?.style.setProperty("--hearth-matrix-q", v);
					});
			});
			row.addExtraButton((b) =>
				b
					.setIcon("rotate-ccw")
					.setTooltip(te.matrixQuadrantColourReset)
					.onClick(() => commit(withQuadrantColor(cfg.matrix, id, undefined), true)),
			);
			if (deadlineMode) continue;
			const chips = row.settingEl.createDiv("hearth-matrix-editor-chips");
			for (const option of options) {
				const on = current[id].includes(option.value);
				const chip = chips.createEl("button", {
					cls: "hearth-matrix-editor-chip",
					text: option.label,
					attr: { type: "button", "aria-pressed": on ? "true" : "false" },
				});
				chip.toggleClass("is-on", on);
				// Where the value sits now, when it is another quadrant's.
				const owner = TASK_MATRIX_QUADRANTS.find((q) => q !== id && current[q].includes(option.value));
				if (owner) {
					chip.addClass("is-elsewhere");
					chip.setAttribute("title", te.matrixChipElsewhere(resolved[owner].label));
				}
				chip.addEventListener("click", () => writePriorities(toggleMatrixPriority(current, id, option.value, values, source)));
			}
		}

		const unsorted = new Setting(body).setName(te.matrixShowUnsorted).setDesc(te.matrixShowUnsortedDesc);
		unsorted.addToggle((tg) =>
			tg.setValue(cfg.matrix?.showUnsorted !== false).onChange((v) => commit(set("showUnsorted", v ? undefined : false), false)),
		);
		unsorted.addExtraButton((b) =>
			b
				.setIcon("rotate-ccw")
				.setTooltip(te.matrixReset)
				.onClick(() => commit(undefined, true)),
		);
	};
	draw();
}

/** Tasks pulled from the vault, as a list or kanban board. Redraws live, but a
 * folder-scoped card ignores changes it can provably never read. */
export const tasksCard: CardDefinition<"tasks"> = {
	kind: "tasks",
	templates: [
		{ id: "tasks", name: "Tasks", icon: "list-todo", build: () => ({ kind: "tasks", title: "Tasks", tasks: { matrix: defaultTaskMatrix() }, w: 4, h: 4 }) },
	],
	render: (view, card, body, component) => renderTasks(view, card, body, component),
	renderEditor: (container, ctx) => tasksEditor(ctx, container),
	cloneConfig: (source, copy) => {
		if (source.tasks)
			copy.tasks = {
				...source.tasks,
				folders: source.tasks.folders ? [...source.tasks.folders] : undefined,
				kanbanOrder: source.tasks.kanbanOrder ? [...source.tasks.kanbanOrder] : undefined,
				kanbanHidden: source.tasks.kanbanHidden ? [...source.tasks.kanbanHidden] : undefined,
				kanbanDoneColumns: source.tasks.kanbanDoneColumns
					? [...source.tasks.kanbanDoneColumns]
					: undefined,
				kanbanColumnSort: source.tasks.kanbanColumnSort
					? Object.fromEntries(
							Object.entries(source.tasks.kanbanColumnSort).map(([k, v]) => [k, { ...v }]),
						)
					: undefined,
				sortRules: source.tasks.sortRules ? source.tasks.sortRules.map((r) => ({ ...r })) : undefined,
				tabRows: source.tasks.tabRows
					? source.tasks.tabRows.map((r) => ({
							...r,
							values: r.values ? [...r.values] : undefined,
						}))
					: undefined,
				taskFields: source.tasks.taskFields
					? cloneTaskFields(source.tasks.taskFields)
					: undefined,
				matrix: cloneTaskMatrix(source.tasks.matrix),
			};
	},
	expressive: true,
	liveness: {
		mode: "vault",
		shouldRedraw: (card, ev) => tasksEventRelevant(card.tasks, ev.file, ev.oldPath),
	},
};
