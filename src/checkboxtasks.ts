import { parseNaturalDate } from "./dates";
import { type IcsOccurrence } from "./ics";
import { priorityDisplayLabel, readPriorityEmoji } from "./priority";
import { stripInlineTags } from "./taskfilter";
import { type TaskNotesMeta } from "./tasknotes";

/**
 * Markdown checkbox tasks (`- [ ] Pay rent 📅 2026-10-01`) as a calendar
 * source, the same way TaskNotes tasks are one.
 *
 * The tasks card has always read these lines in the Tasks-plugin emoji format;
 * the calendar cards read them through the same helpers here, so a date means
 * the same thing on both. Everything in this module is pure string logic —
 * the vault walk lives in `calendarsource.ts` — so it is tested without
 * Obsidian.
 */


/** Every Tasks-plugin metadata emoji marker, used to strip metadata from a
 * task's display text and to find where one field's value ends. Includes 🆔 ⛔
 * 🏁 so an id never swallows the markers after it (and vice versa). */
export const TASK_EMOJI_CLASS = "📅⏳🛫🔁✅❌➕⏫🔼🔽🔺⏬🆔⛔🏁";


/** Read the value of a Tasks-plugin emoji field from a checkbox line, e.g.
 * `📅 tomorrow` or `📅 2024-01-15`. Returns the trimmed value up to the next
 * known emoji marker or end of line, or null when the marker isn't present. */
export function readEmojiField(text: string, emoji: string): string | null {
	const idx = text.indexOf(emoji);
	if (idx < 0) return null;
	let rest = text.slice(idx + emoji.length);
	// Stop at the next emoji marker (any of the Tasks-plugin conventions).
	const next = rest.search(new RegExp(`[${TASK_EMOJI_CLASS}]`, "u"));
	if (next >= 0) rest = rest.slice(0, next);
	const value = rest.trim();
	return value || null;
}


/** Read a Tasks-plugin metadata field the way the plugin means it: the emoji
 * value up to the next marker, cut at the first `#` — a trailing hashtag is
 * a tag, not metadata (`🆔 abc #home` is the id `abc`). Null when the marker
 * is absent, or nothing but a tag follows it. */
export function readMetadataField(text: string, marker: string): string | null {
	const value = readEmojiField(text, marker);
	if (!value) return null;
	const cut = value.split("#")[0].trim();
	return cut || null;
}


/** Strip all Tasks-plugin emoji metadata (each marker and its trailing value up
 * to the next marker) from a task's text, collapsing leftover whitespace.
 * Idempotent, so a raw and an already-stripped text compare equal. */
export function stripTaskMetadata(text: string): string {
	const re = new RegExp(`[${TASK_EMOJI_CLASS}][^\\n\\r${TASK_EMOJI_CLASS}]*`, "gu");
	return text.replace(re, "").replace(/\s+/g, " ").trim();
}


/** A checkbox list item: bullet, the status character and the text after the
 * brackets — the same lines the tasks card reads and writes back to. */
const CHECKBOX_LINE_RE = /^\s*[-*+]\s\[(.)\]\s*(.*)$/;


/** The checkbox marker at the start of a list item, capturing the state char so
 * only that bracket is flipped (never a stray "[x]" elsewhere in the text). The
 * state char may be any single character to support custom statuses. */
export const CHECKBOX_MARKER = /^(\s*[-*+]\s\[)(.)(\])/;


/** Add or remove the Tasks-plugin done-date marker (✅ YYYY-MM-DD) on a card's
 * text: any existing ✅ field is dropped, then today's is appended when `done`.
 * Used to keep the completion date in sync as cards are checked/unchecked. */
export function withDoneDate(text: string, done: boolean, today: string): string {
	// Remove only the ✅ field (and the whitespace around it), never collapse
	// the rest of the line: a task separated from a trailing tag by a
	// full-width space (`任务　#日常事务`) must round-trip byte for byte, or the
	// post-write line no longer matches the pre-move snapshot and the move is
	// aborted as "changed on disk" (#559).
	const re = new RegExp(`\\s*✅[^\\n\\r${TASK_EMOJI_CLASS}]*`, "gu");
	const base = text.replace(re, "").trim();
	return done ? `${base} ✅ ${today}` : base;
}


/** Rewrite a checkbox line's status symbol, leaving the rest of the line as is.
 * With `doneDate` (metadata managed) the ✅ date is stamped when `done` and
 * cleared otherwise. Returns null when the line isn't a checkbox. */
export function setCheckboxLineSymbol(
	line: string,
	symbol: string,
	doneDate: { done: boolean; today: string } | null,
): string | null {
	const match = CHECKBOX_MARKER.exec(line);
	if (!match) return null;
	const marker = `${match[1]}${symbol}${match[3]}`;
	const rest = line.slice(match[0].length);
	// `rest` keeps the space after `]`, but withDoneDate trims it — put it back,
	// as `- [x]Item` isn't a task to Obsidian (issue #400).
	const body = doneDate ? ` ${withDoneDate(rest, doneDate.done, doneDate.today)}` : rest;
	return `${marker}${body}`.trimEnd();
}


/** For each line, whether it is a fenced code block's fence or content — those
 * render as text, not as tasks. A fence closes only on the same character, and
 * only when at least as long as the one that opened the block. */
export function fencedLineMask(lines: string[]): boolean[] {
	let fence: string | null = null;
	return lines.map((text) => {
		const f = /^\s{0,3}(`{3,}|~{3,})/.exec(text);
		if (f) {
			if (fence === null) fence = f[1];
			else if (f[1][0] === fence[0] && f[1].length >= fence.length) fence = null;
			return true;
		}
		return fence !== null;
	});
}


/** Split a comma-separated id list (the ⛔ depends-on field) into trimmed ids. */
export function splitTaskIds(value: string | null): string[] {
	if (!value) return [];
	return value
		.split(",")
		.map((id) => id.trim())
		.filter(Boolean);
}

/** One dated checkbox task, as read from a note line. */
export interface CheckboxTask {
	path: string;
	/** 0-based line index in the note. */
	line: number;
	/** The line's text after the checkbox, metadata included — what a write
	 * back compares against to make sure the line hasn't moved. */
	raw: string;
	/** Display title: metadata, tags and link syntax stripped. */
	title: string;
	/** The status character inside `[ ]`. */
	status: string;
	/** Whether the status counts as finished (`x`, `X` or cancelled `-`). */
	done: boolean;
	/** Resolved YYYY-MM-DD dates, or null when absent/unparseable. */
	due: string | null;
	scheduled: string | null;
	doneDate: string | null;
	/** The Tasks-plugin recurrence wording (🔁 every week), when present. */
	recurrence: string | null;
	/** Raw priority emoji, when present. */
	priority: string;
	/** Task id (🆔), when present. */
	id: string | null;
	/** Task ids this one depends on (⛔, comma-separated), one entry per id. */
	dependsOn: string[];
	/** What happens on completion (🏁 keep/delete), when present. */
	onCompletion: string | null;
	/** Created date (➕), or null when absent/unparseable. */
	createdDate: string | null;
	/** Cancelled date (❌), or null when absent/unparseable. */
	cancelledDate: string | null;
}


/** Turn `[[Note|alias]]`, `[[Note]]` and `[label](url)` into their visible
 * text, so a calendar chip reads like the rendered line. */
function plainLinks(text: string): string {
	return text
		.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2")
		.replace(/\[\[([^\]]+)\]\]/g, (_m, target: string) => target.split("/").pop() ?? target)
		.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
}


/** Parse one note line into a checkbox task, or null when it isn't a task or
 * carries neither a due (📅) nor a scheduled (⏳) date — an undated task has
 * no day to be drawn on. */
export function parseCheckboxTask(path: string, line: number, text: string): CheckboxTask | null {
	const match = CHECKBOX_LINE_RE.exec(text);
	if (!match) return null;
	const raw = match[2].trim();
	if (!raw) return null;
	const date = (emoji: string): string | null => {
		const expr = readEmojiField(raw, emoji);
		return expr ? parseNaturalDate(expr) : null;
	};
	// The line-metadata dates: a trailing hashtag is a tag, not part of the
	// date (`➕ 2026-01-01 #home` was created on 2026-01-01). Due, scheduled
	// and done keep their long-standing read; recurrence keeps its own quirk.
	const metaDate = (emoji: string): string | null => {
		const expr = readMetadataField(raw, emoji);
		return expr ? parseNaturalDate(expr) : null;
	};
	const due = date("📅");
	const scheduled = date("⏳");
	if (!due && !scheduled) return null;
	const status = match[1];
	return {
		path,
		line,
		raw,
		title: plainLinks(stripInlineTags(stripTaskMetadata(raw))).replace(/\s+/g, " ").trim(),
		status,
		done: /[xX-]/.test(status),
		due,
		scheduled,
		doneDate: date("✅"),
		recurrence: readEmojiField(raw, "🔁"),
		priority: readPriorityEmoji(raw) ?? "",
		id: readMetadataField(raw, "🆔"),
		dependsOn: splitTaskIds(readMetadataField(raw, "⛔")),
		onCompletion: readMetadataField(raw, "🏁"),
		createdDate: metaDate("➕"),
		cancelledDate: metaDate("❌"),
	};
}


/** Every dated checkbox task in a note, in document order, skipping fenced
 * code blocks (they render as text, not tasks). */
export function parseCheckboxTasks(path: string, content: string): CheckboxTask[] {
	const out: CheckboxTask[] = [];
	const lines = content.split("\n");
	const fenced = fencedLineMask(lines);
	lines.forEach((text, i) => {
		if (fenced[i]) return;
		const task = parseCheckboxTask(path, i, text);
		if (task) out.push(task);
	});
	return out;
}


/** Which checkbox layers a calendar card draws, and how it colours them. */
export interface CheckboxLayerOptions {
	scheduled: boolean;
	due: boolean;
	/** Include finished tasks (drawn struck through). */
	completed: boolean;
	color: string;
	dueColor: string;
}


/** The calendar payload of a checkbox entry: TaskNotes' meta shape (so the
 * shared agenda rows, chips and popup draw it unchanged) plus the line it
 * lives on, which is what marks it as a checkbox task. */
export interface CheckboxTaskMeta extends TaskNotesMeta {
	line: number;
	raw: string;
}


/** The checkbox payload on an occurrence, or null for anything else. */
export function checkboxTaskMeta(meta: TaskNotesMeta | null): CheckboxTaskMeta | null {
	return meta && typeof (meta as Partial<CheckboxTaskMeta>).line === "number"
		? (meta as CheckboxTaskMeta)
		: null;
}


/** Local midnight of a YYYY-MM-DD date, as epoch ms. */
function dayStart(iso: string): number {
	const [y, m, d] = iso.split("-").map(Number);
	return new Date(y, m - 1, d).getTime();
}


/**
 * The all-day occurrences a set of checkbox tasks produces inside
 * `[windowStart, windowEnd)`: one per scheduled date and one per due date (a
 * task scheduled and due the same day is drawn once, as TaskNotes does).
 *
 * A recurring checkbox task isn't unrolled: the Tasks plugin keeps one line
 * whose date rolls forward on completion, so its current date is the only
 * occurrence there is. It counts as done for the day it was last completed on.
 */
export function checkboxTaskEvents(
	tasks: CheckboxTask[],
	opts: CheckboxLayerOptions,
	windowStart: number,
	windowEnd: number,
): IcsOccurrence[] {
	const out: IcsOccurrence[] = [];
	for (const task of tasks) {
		if (task.done && !opts.completed) continue;
		const entry = (kind: "scheduled" | "due", iso: string): void => {
			const start = dayStart(iso);
			const end = start + 86400_000;
			if (start >= windowEnd || end <= windowStart) return;
			const meta: CheckboxTaskMeta = {
				kind,
				path: task.path,
				line: task.line,
				raw: task.raw,
				title: task.title,
				status: task.status,
				statusLabel: "",
				priority: task.priority,
				priorityLabel: task.priority ? priorityDisplayLabel(task.priority) : "",
				contexts: [],
				projects: [],
				recurring: task.recurrence !== null,
				done: task.recurrence !== null ? task.doneDate === iso : task.done,
				dayKey: iso,
				color: (kind === "due" && opts.dueColor) || opts.color,
				timeEstimate: null,
			};
			out.push({
				uid: `checkbox:${task.path}:${task.line}:${kind}`,
				summary: task.title,
				location: "",
				description: "",
				url: "",
				start,
				end,
				allDay: true,
				meta,
			});
		};
		if (opts.scheduled && task.scheduled) entry("scheduled", task.scheduled);
		if (opts.due && task.due && !(opts.scheduled && task.scheduled === task.due)) entry("due", task.due);
	}
	return out;
}
