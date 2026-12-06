import { PRIORITY_EMOJI, priorityKey } from "./priority";
import type { TaskMatrixAxisLabel, TaskMatrixConfig, TaskMatrixQuadrant, TaskMatrixQuadrantConfig } from "./types";

/**
 * The tasks card's Eisenhower matrix: four quadrants laid out as a cross
 * (urgent / not urgent across, important / not important down), each holding
 * the tasks of the priorities assigned to it.
 *
 * The matrix stores nothing of its own on a task. It reads the priority every
 * source already has and maps it to a quadrant, and dropping a task into a
 * quadrant writes that quadrant's priority back — so the matrix, the list and
 * the board always agree, and a vault without Hearth keeps the meaning. Which
 * priorities belong to which quadrant is the user's choice
 * (`TasksConfig.matrix`); a task whose priority no quadrant claims sits in the
 * "unsorted" strip under the cross.
 *
 * Everything here is pure (no Obsidian, no DOM), so it is unit tested.
 */

/** The quadrants in reading order: left-to-right, then top-to-bottom. */
export const TASK_MATRIX_QUADRANTS: readonly TaskMatrixQuadrant[] = ["do", "schedule", "delegate", "eliminate"];

/** The value a quadrant lists for "no priority at all". Never written to a
 * task: dropping into a quadrant whose first value is this clears the
 * priority. */
export const MATRIX_NO_PRIORITY = "none";

/** The two importance groups a deadline-driven matrix splits priorities into:
 * the top row of the cross and the bottom one. */
export type MatrixImportanceGroup = "important" | "notImportant";

/** The importance groups in reading order. */
export const MATRIX_IMPORTANCE_GROUPS: readonly MatrixImportanceGroup[] = ["important", "notImportant"];

/** The matrix configuration a card created today starts with: urgency from
 * deadlines. Existing cards never had this key, so they keep the classic
 * priority-driven matrix until their own setting is changed. */
export function defaultTaskMatrix(): TaskMatrixConfig {
	return { urgencyFrom: "deadline" };
}

/** Days a deadline may be away and still count as urgent when the card does
 * not say otherwise. */
export const MATRIX_DEFAULT_URGENT_DAYS = 3;

/** One priority a quadrant can be given: the value written to the task and the
 * name the editor shows. */
export interface MatrixPriorityOption {
	value: string;
	label: string;
}

/** A source's priorities, as the matrix compares them. */
export type MatrixSource = "checkbox" | "kanban" | "tasknotes" | "obsidian-tasks";

/** The five Tasks-plugin priority keys, highest first. */
const LINE_PRIORITIES = Object.keys(PRIORITY_EMOJI);

/** The quadrants with every default filled in. */
export type ResolvedTaskMatrix = Record<TaskMatrixQuadrant, { label: string; priorities: string[] }> & {
	showUnsorted: boolean;
};

/**
 * The key a priority value is compared by. A checkbox or Kanban task keeps one
 * of the Tasks plugin's five levels however it is spelt (emoji, word or a
 * synonym like "urgent"), so it compares on that level. TaskNotes priorities
 * are the user's own words ("normal" is not "medium" there), so they compare
 * as written, ignoring case. Nothing at all is {@link MATRIX_NO_PRIORITY}.
 */
export function matrixPriorityKey(value: string | undefined | null, source: MatrixSource): string {
	const raw = (value ?? "").trim();
	if (!raw) return MATRIX_NO_PRIORITY;
	if (source === "tasknotes") return raw.toLowerCase();
	return priorityKey(raw) || raw.toLowerCase();
}

/**
 * The default assignment for a list of priority values, highest first: one
 * each to Do, Schedule and Delegate, and the rest to Eliminate. With fewer
 * than four values, Eliminate takes the tasks with no priority — otherwise it
 * would be a quadrant nothing could ever land in.
 */
export function defaultMatrixPriorities(values: readonly string[]): Record<TaskMatrixQuadrant, string[]> {
	const real = values.filter((v) => v && v !== MATRIX_NO_PRIORITY);
	const out: Record<TaskMatrixQuadrant, string[]> = {
		do: real.slice(0, 1),
		schedule: real.slice(1, 2),
		delegate: real.slice(2, 3),
		eliminate: real.slice(3),
	};
	if (out.eliminate.length === 0) out.eliminate = [MATRIX_NO_PRIORITY];
	return out;
}

/** The priority values a line-based source offers, highest first. */
export function linePriorityValues(): string[] {
	return [...LINE_PRIORITIES];
}

/**
 * The card's quadrants, defaults filled in. `values` are the priorities the
 * source offers, highest first: they seed a quadrant the user has not
 * configured. A configured quadrant keeps exactly what was chosen, an empty
 * list included — that is a quadrant deliberately left empty.
 *
 * A value claimed by two quadrants (a hand-edited settings file) belongs to
 * the first, so a task never shows twice.
 */
export function resolveTaskMatrix(
	cfg: TaskMatrixConfig | undefined,
	values: readonly string[],
	labels: Record<TaskMatrixQuadrant, string>,
	source: MatrixSource,
): ResolvedTaskMatrix {
	const defaults = defaultMatrixPriorities(values);
	const claimed = new Set<string>();
	const out = { showUnsorted: cfg?.showUnsorted !== false } as ResolvedTaskMatrix;
	for (const id of TASK_MATRIX_QUADRANTS) {
		const own: TaskMatrixQuadrantConfig | undefined = cfg?.quadrants?.[id];
		const list = own?.priorities ?? defaults[id];
		const priorities: string[] = [];
		for (const value of list) {
			const key = matrixPriorityKey(value, source);
			if (claimed.has(key)) continue;
			claimed.add(key);
			priorities.push(value);
		}
		out[id] = { label: own?.label?.trim() || labels[id], priorities };
	}
	return out;
}

/** The quadrant a priority value falls in, or null when none claims it (the
 * task goes to the unsorted strip). */
export function matrixQuadrantFor(
	priority: string | undefined | null,
	matrix: ResolvedTaskMatrix,
	source: MatrixSource,
): TaskMatrixQuadrant | null {
	const key = matrixPriorityKey(priority, source);
	for (const id of TASK_MATRIX_QUADRANTS) {
		if (matrix[id].priorities.some((p) => matrixPriorityKey(p, source) === key)) return id;
	}
	return null;
}

/**
 * The priority to write onto a task dropped into `id`: the quadrant's first
 * value, or null to clear the priority (the quadrant's first value is "no
 * priority"). Undefined when the quadrant has no priorities, which means the
 * drop can't be expressed and does nothing.
 */
export function matrixWriteValue(matrix: ResolvedTaskMatrix, id: TaskMatrixQuadrant): string | null | undefined {
	const first = matrix[id].priorities[0];
	if (first === undefined) return undefined;
	return first === MATRIX_NO_PRIORITY ? null : first;
}

/** Whether dropping a task with `priority` into `id` changes anything: a task
 * already in that quadrant keeps its priority, even when it is not the one a
 * drop would write ("lowest" stays "lowest" in a low + lowest quadrant). */
export function matrixMoveNeeded(
	priority: string | undefined | null,
	matrix: ResolvedTaskMatrix,
	id: TaskMatrixQuadrant | null,
	source: MatrixSource,
): boolean {
	return matrixQuadrantFor(priority, matrix, source) !== id;
}

/** Group tasks into quadrants (and the unsorted rest), keeping their order. */
export function groupByQuadrant<T>(
	items: readonly T[],
	priorityOf: (item: T) => string | undefined | null,
	matrix: ResolvedTaskMatrix,
	source: MatrixSource,
): { quadrants: Record<TaskMatrixQuadrant, T[]>; unsorted: T[] } {
	const quadrants: Record<TaskMatrixQuadrant, T[]> = { do: [], schedule: [], delegate: [], eliminate: [] };
	const unsorted: T[] = [];
	for (const item of items) {
		const id = matrixQuadrantFor(priorityOf(item), matrix, source);
		(id ? quadrants[id] : unsorted).push(item);
	}
	return { quadrants, unsorted };
}

// ---- Deadline-driven urgency ------------------------------------------------

/**
 * The default importance split, taken from the priority quadrants the card
 * already has: the top row (Do and Schedule) is important, the bottom row
 * (Delegate and Eliminate) is not. So a card whose priorities were already
 * arranged keeps that arrangement when urgency starts coming from deadlines.
 */
export function defaultMatrixImportance(
	matrix: ResolvedTaskMatrix,
	source: MatrixSource,
): Record<MatrixImportanceGroup, string[]> {
	const out: Record<MatrixImportanceGroup, string[]> = { important: [], notImportant: [] };
	const claimed = new Set<string>();
	const take = (group: MatrixImportanceGroup, values: readonly string[]) => {
		for (const value of values) {
			const key = matrixPriorityKey(value, source);
			if (claimed.has(key)) continue;
			claimed.add(key);
			out[group].push(value);
		}
	};
	take("important", matrix.do.priorities);
	take("important", matrix.schedule.priorities);
	take("notImportant", matrix.delegate.priorities);
	take("notImportant", matrix.eliminate.priorities);
	return out;
}

/**
 * The card's importance groups with defaults filled in. A group the user has
 * configured keeps exactly what was chosen, an empty list included; a group
 * left unset falls back to the priority quadrants' top or bottom row. A value
 * claimed by both groups belongs to the first, so no task is counted twice.
 */
export function resolveMatrixImportance(
	cfg: TaskMatrixConfig | undefined,
	matrix: ResolvedTaskMatrix,
	source: MatrixSource,
): Record<MatrixImportanceGroup, string[]> {
	const defaults = defaultMatrixImportance(matrix, source);
	const out: Record<MatrixImportanceGroup, string[]> = { important: [], notImportant: [] };
	const claimed = new Set<string>();
	for (const group of MATRIX_IMPORTANCE_GROUPS) {
		const list = cfg?.importance?.[group] ?? defaults[group];
		for (const value of list) {
			const key = matrixPriorityKey(value, source);
			if (claimed.has(key)) continue;
			claimed.add(key);
			out[group].push(value);
		}
	}
	return out;
}

/** The importance group a priority value falls in, or null when neither holds
 * it (the task goes to the unsorted strip). */
export function matrixImportanceOf(
	priority: string | undefined | null,
	importance: Record<MatrixImportanceGroup, string[]>,
	source: MatrixSource,
): MatrixImportanceGroup | null {
	const key = matrixPriorityKey(priority, source);
	for (const group of MATRIX_IMPORTANCE_GROUPS) {
		if (importance[group].some((p) => matrixPriorityKey(p, source) === key)) return group;
	}
	return null;
}

/** An ISO date (or datetime) as a whole day number, so two dates compare and
 * subtract without a time zone. Null when the text does not start with one. */
function isoDayNumber(value: string | undefined | null): number | null {
	const m = /^(\d{4})-(\d{2})-(\d{2})/.exec((value ?? "").trim());
	if (!m) return null;
	return Math.floor(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) / 86_400_000);
}

/** The card's urgent-within window, with its default and bounds applied. */
export function matrixUrgentDays(cfg: TaskMatrixConfig | undefined): number {
	const raw = cfg?.urgentWithinDays;
	if (typeof raw !== "number" || !Number.isFinite(raw)) return MATRIX_DEFAULT_URGENT_DAYS;
	return Math.min(365, Math.max(0, Math.round(raw)));
}

/**
 * Whether a deadline makes a task urgent: it is due today, already past, or at
 * most `days` away. A task without a readable deadline is never urgent — no
 * date means no time pressure.
 */
export function matrixDeadlineUrgent(
	deadline: string | undefined | null,
	today: string,
	days: number,
): boolean {
	const due = isoDayNumber(deadline);
	const now = isoDayNumber(today);
	if (due === null || now === null) return false;
	return due - now <= Math.max(0, Math.round(days));
}

/** The quadrant a task falls in when urgency comes from its deadline:
 * importance from its priority group, urgency from due (or scheduled) date.
 * Null puts it in the unsorted strip because no group claims its priority. */
export function matrixQuadrantForDeadline(
	priority: string | undefined | null,
	deadline: string | undefined | null,
	importance: Record<MatrixImportanceGroup, string[]>,
	source: MatrixSource,
	today: string,
	days: number,
): TaskMatrixQuadrant | null {
	const group = matrixImportanceOf(priority, importance, source);
	if (!group) return null;
	const urgent = matrixDeadlineUrgent(deadline, today, days);
	if (group === "important") return urgent ? "do" : "schedule";
	return urgent ? "delegate" : "eliminate";
}

/** Group tasks by importance (priority) and urgency (deadline), keeping their
 * order. Tasks whose priority no group claims go to the unsorted strip. */
export function groupByDeadlineQuadrant<T>(
	items: readonly T[],
	priorityOf: (item: T) => string | undefined | null,
	deadlineOf: (item: T) => string | undefined | null,
	importance: Record<MatrixImportanceGroup, string[]>,
	source: MatrixSource,
	today: string,
	days: number,
): { quadrants: Record<TaskMatrixQuadrant, T[]>; unsorted: T[] } {
	const quadrants: Record<TaskMatrixQuadrant, T[]> = { do: [], schedule: [], delegate: [], eliminate: [] };
	const unsorted: T[] = [];
	for (const item of items) {
		const id = matrixQuadrantForDeadline(priorityOf(item), deadlineOf(item), importance, source, today, days);
		(id ? quadrants[id] : unsorted).push(item);
	}
	return { quadrants, unsorted };
}

/**
 * Toggle `value` in group `id`, returning the new per-group lists. A value
 * turned on is taken off every other group, since a priority can only mean one
 * place; the lists keep the order of `options` so the value a drop writes (the
 * first) is always the highest one chosen.
 */
function toggleMatrixValue<G extends string>(
	current: Record<G, string[]>,
	groups: readonly G[],
	id: G,
	value: string,
	options: readonly string[],
	source: MatrixSource,
): Record<G, string[]> {
	const key = matrixPriorityKey(value, source);
	const has = (list: string[]) => list.some((p) => matrixPriorityKey(p, source) === key);
	const turningOn = !has(current[id]);
	const next = {} as Record<G, string[]>;
	for (const q of groups) {
		const without = current[q].filter((p) => matrixPriorityKey(p, source) !== key);
		next[q] = q === id && turningOn ? [...without, value] : without;
	}
	const rank = (p: string) => {
		const i = options.findIndex((o) => matrixPriorityKey(o, source) === matrixPriorityKey(p, source));
		return i < 0 ? options.length : i;
	};
	for (const q of groups) next[q].sort((a, b) => rank(a) - rank(b));
	return next;
}

/** Toggle a priority in a quadrant, returning the new per-quadrant lists. */
export function toggleMatrixPriority(
	current: Record<TaskMatrixQuadrant, string[]>,
	id: TaskMatrixQuadrant,
	value: string,
	options: readonly string[],
	source: MatrixSource,
): Record<TaskMatrixQuadrant, string[]> {
	return toggleMatrixValue(current, TASK_MATRIX_QUADRANTS, id, value, options, source);
}

/** Toggle a priority in an importance group, returning the new group lists. */
export function toggleMatrixImportance(
	current: Record<MatrixImportanceGroup, string[]>,
	id: MatrixImportanceGroup,
	value: string,
	options: readonly string[],
	source: MatrixSource,
): Record<MatrixImportanceGroup, string[]> {
	return toggleMatrixValue(current, MATRIX_IMPORTANCE_GROUPS, id, value, options, source);
}

// ---- Where the quadrants sit ---------------------------------------------------

/** The axis ends a label can be given, in the editor's order. */
export const MATRIX_AXIS_LABELS: readonly TaskMatrixAxisLabel[] = ["urgent", "notUrgent", "important", "notImportant", "unsorted"];

/** The quadrant at the meeting of an urgency end and an importance end. */
function quadrantAt(urgent: boolean, important: boolean): TaskMatrixQuadrant {
	if (important) return urgent ? "do" : "schedule";
	return urgent ? "delegate" : "eliminate";
}

/**
 * How the cross is laid out: which axis end heads each column (`across`, left
 * to right) and each row (`down`, top to bottom), and the quadrants in reading
 * order (`cells`: top-left, top-right, bottom-left, bottom-right). The default
 * is the classic matrix — urgent on the left, important on top — and each of
 * the three settings flips one thing: urgency down the side instead of across,
 * urgent second, important second.
 */
export function matrixArrangement(cfg: TaskMatrixConfig | undefined): {
	across: [TaskMatrixAxisLabel, TaskMatrixAxisLabel];
	down: [TaskMatrixAxisLabel, TaskMatrixAxisLabel];
	cells: [TaskMatrixQuadrant, TaskMatrixQuadrant, TaskMatrixQuadrant, TaskMatrixQuadrant];
} {
	const urgency: [TaskMatrixAxisLabel, TaskMatrixAxisLabel] =
		cfg?.urgentFirst === false ? ["notUrgent", "urgent"] : ["urgent", "notUrgent"];
	const importance: [TaskMatrixAxisLabel, TaskMatrixAxisLabel] =
		cfg?.importantFirst === false ? ["notImportant", "important"] : ["important", "notImportant"];
	const byRows = cfg?.urgency === "rows";
	const across = byRows ? importance : urgency;
	const down = byRows ? urgency : importance;
	const at = (row: TaskMatrixAxisLabel, col: TaskMatrixAxisLabel) => {
		const ends = [row, col];
		return quadrantAt(ends.includes("urgent"), ends.includes("important"));
	};
	return {
		across,
		down,
		cells: [at(down[0], across[0]), at(down[0], across[1]), at(down[1], across[0]), at(down[1], across[1])],
	};
}

/** The axis names with the user's own filled in over `defaults`. */
export function matrixAxisLabels(
	cfg: TaskMatrixConfig | undefined,
	defaults: Record<TaskMatrixAxisLabel, string>,
): Record<TaskMatrixAxisLabel, string> {
	const out = { ...defaults };
	for (const id of MATRIX_AXIS_LABELS) {
		const own = cfg?.axisLabels?.[id]?.trim();
		if (own) out[id] = own;
	}
	return out;
}

/** Set (or, when blank, clear) quadrant `id`'s own name, returning the new
 * config. Clearing the last setting of a quadrant drops its entry. */
export function withQuadrantLabel(
	cfg: TaskMatrixConfig | undefined,
	id: TaskMatrixQuadrant,
	label: string,
): TaskMatrixConfig {
	const quadrants = { ...(cfg?.quadrants ?? {}) };
	const own: TaskMatrixQuadrantConfig = { ...(quadrants[id] ?? {}) };
	if (label.trim()) own.label = label.trim();
	else delete own.label;
	if (Object.keys(own).length) quadrants[id] = own;
	else delete quadrants[id];
	const out: TaskMatrixConfig = { ...(cfg ?? {}), quadrants };
	if (!Object.keys(quadrants).length) delete out.quadrants;
	return out;
}

/** The theme variable each quadrant takes its lane colour from while it has
 * no colour of its own. Matches `styles.css` (`.hearth-matrix-q.is-*`). */
export const MATRIX_QUADRANT_THEME_VARS: Record<TaskMatrixQuadrant, string> = {
	do: "--color-red",
	schedule: "--color-blue",
	delegate: "--color-orange",
	eliminate: "--text-faint",
};

/** What the settings colour picker shows when the theme variable reads empty
 * (a theme that skips it, or a host without computed styles). */
export const MATRIX_QUADRANT_FALLBACK_COLORS: Record<TaskMatrixQuadrant, string> = {
	do: "#e5484d",
	schedule: "#3f8cff",
	delegate: "#e8930c",
	eliminate: "#999999",
};

/**
 * Normalise a CSS colour to the `#rrggbb` a colour picker shows: `#rgb`
 * expands, `#rrggbbaa` drops its alpha, `rgb()`/`rgba()` (numbers or
 * percents, comma- or space-separated, with an optional `/ alpha`)
 * convert. Anything else is undefined, so the caller falls back.
 */
export function cssColorToHex(raw: string): string | undefined {
	const v = raw.trim().toLowerCase();
	const hex = /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(v);
	if (hex) {
		const h = hex[1];
		return h.length === 3 ? `#${h[0]}${h[0]}${h[1]}${h[1]}${h[2]}${h[2]}` : `#${h.slice(0, 6)}`;
	}
	const rgb = /^rgba?\(\s*([^)]+?)\s*\)$/.exec(v);
	if (!rgb) return undefined;
	// Modern space-separated syntax carries alpha after a slash: `rgb(r g b / a)`.
	const channels = rgb[1].split("/")[0];
	const parts = channels.includes(",") ? channels.split(",") : channels.trim().split(/\s+/);
	if (parts.length < 3) return undefined;
	const nums: number[] = [];
	for (let i = 0; i < 3; i++) {
		const p = parts[i].trim();
		let n: number;
		if (p.endsWith("%")) {
			const f = parseFloat(p.slice(0, -1));
			if (!Number.isFinite(f)) return undefined;
			n = Math.round((f / 100) * 255);
		} else {
			n = Math.round(parseFloat(p));
			if (!Number.isFinite(n)) return undefined;
		}
		nums.push(Math.min(255, Math.max(0, n)));
	}
	return `#${nums.map((n) => n.toString(16).padStart(2, "0")).join("")}`;
}

/**
 * Resolve a stored CSS colour the direct parser cannot (a named colour, an
 * `hsl()`, a `var()` the theme defines) through a probe element's computed
 * style: set `style.color` on an element attached to `doc`, read back
 * `getComputedStyle(el).color`, convert that. Detached elements have no
 * computed style, so the probe is attached and removed again; without a
 * document (headless) or when nothing resolves this is undefined and the
 * caller keeps its theme fallback.
 */
export function probeColorToHex(value: string, doc?: Document): string | undefined {
	try {
		const body = doc?.body;
		const view = doc?.defaultView;
		if (!doc || !body || !view || typeof view.getComputedStyle !== "function") return undefined;
		const probe = doc.createElement("span");
		body.appendChild(probe);
		try {
			probe.style.color = value;
			// Rejected outright (unsupported syntax or garbage): no colour to read.
			if (!probe.style.color) return undefined;
			const computed = view.getComputedStyle(probe).color;
			if (/var\s*\(/i.test(value)) {
				// A `var()` with nothing defined inherits the surrounding text
				// colour instead of the stored one — leave those on the theme
				// fallback rather than showing the text colour as the quadrant's.
				const plain = doc.createElement("span");
				body.appendChild(plain);
				try {
					if (computed === view.getComputedStyle(plain).color) return undefined;
				} finally {
					plain.remove();
				}
			}
			return computed ? cssColorToHex(computed) : undefined;
		} finally {
			probe.remove();
		}
	} catch {
		return undefined;
	}
}

/** Set (or, when blank or undefined, clear) quadrant `id`'s own colour,
 * returning the new config. Clearing the last setting of a quadrant drops
 * its entry. */
export function withQuadrantColor(
	cfg: TaskMatrixConfig | undefined,
	id: TaskMatrixQuadrant,
	color: string | undefined,
): TaskMatrixConfig {
	const quadrants = { ...(cfg?.quadrants ?? {}) };
	const own: TaskMatrixQuadrantConfig = { ...(quadrants[id] ?? {}) };
	if (color?.trim()) own.color = color.trim();
	else delete own.color;
	if (Object.keys(own).length) quadrants[id] = own;
	else delete quadrants[id];
	const out: TaskMatrixConfig = { ...(cfg ?? {}), quadrants };
	if (!Object.keys(quadrants).length) delete out.quadrants;
	return out;
}

/** Validate a persisted matrix configuration, keeping only known shapes.
 * Undefined when nothing is left, so a card doesn't carry an empty object. */
export function sanitizeTaskMatrix(raw: unknown): TaskMatrixConfig | undefined {
	if (!raw || typeof raw !== "object") return undefined;
	const r = raw as Record<string, unknown>;
	const out: TaskMatrixConfig = {};
	if (typeof r.showUnsorted === "boolean") out.showUnsorted = r.showUnsorted;
	if (r.urgencyFrom === "priority" || r.urgencyFrom === "deadline") out.urgencyFrom = r.urgencyFrom;
	if (typeof r.urgentWithinDays === "number" && Number.isFinite(r.urgentWithinDays)) {
		out.urgentWithinDays = Math.min(365, Math.max(0, Math.round(r.urgentWithinDays)));
	}
	if (r.importance && typeof r.importance === "object") {
		const importance: NonNullable<TaskMatrixConfig["importance"]> = {};
		for (const group of MATRIX_IMPORTANCE_GROUPS) {
			const list = (r.importance as Record<string, unknown>)[group];
			if (Array.isArray(list)) {
				importance[group] = list
					.filter((p): p is string => typeof p === "string" && p.trim() !== "")
					.map((p) => p.trim());
			}
		}
		if (Object.keys(importance).length) out.importance = importance;
	}
	if (r.urgency === "columns" || r.urgency === "rows") out.urgency = r.urgency;
	if (typeof r.urgentFirst === "boolean") out.urgentFirst = r.urgentFirst;
	if (typeof r.importantFirst === "boolean") out.importantFirst = r.importantFirst;
	if (r.axisLabels && typeof r.axisLabels === "object") {
		const labels: TaskMatrixConfig["axisLabels"] = {};
		for (const id of MATRIX_AXIS_LABELS) {
			const v = (r.axisLabels as Record<string, unknown>)[id];
			if (typeof v === "string" && v.trim()) labels[id] = v.trim();
		}
		if (Object.keys(labels).length) out.axisLabels = labels;
	}
	const q = r.quadrants;
	if (q && typeof q === "object") {
		const quadrants: TaskMatrixConfig["quadrants"] = {};
		for (const id of TASK_MATRIX_QUADRANTS) {
			const entry = (q as Record<string, unknown>)[id];
			if (!entry || typeof entry !== "object") continue;
			const e = entry as Record<string, unknown>;
			const one: TaskMatrixQuadrantConfig = {};
			if (typeof e.label === "string" && e.label.trim()) one.label = e.label.trim();
			if (typeof e.color === "string") {
				// Any non-empty CSS colour fits (named colours, var(), functions);
				// the cap only stops a crafted import persisting multi-KB junk.
				const color = e.color.trim();
				if (color && color.length <= 64) one.color = color;
			}
			if (Array.isArray(e.priorities)) {
				one.priorities = e.priorities.filter((p): p is string => typeof p === "string" && p.trim() !== "").map((p) => p.trim());
			}
			if (Object.keys(one).length) quadrants[id] = one;
		}
		if (Object.keys(quadrants).length) out.quadrants = quadrants;
	}
	return Object.keys(out).length ? out : undefined;
}

/** A deep copy, for cloning a card. */
export function cloneTaskMatrix(cfg: TaskMatrixConfig | undefined): TaskMatrixConfig | undefined {
	if (!cfg) return undefined;
	const out: TaskMatrixConfig = { ...cfg };
	if (cfg.axisLabels) out.axisLabels = { ...cfg.axisLabels };
	if (cfg.importance) {
		out.importance = {};
		for (const group of MATRIX_IMPORTANCE_GROUPS) {
			const list = cfg.importance[group];
			if (list) out.importance[group] = [...list];
		}
	}
	if (cfg.quadrants) {
		out.quadrants = {};
		for (const id of TASK_MATRIX_QUADRANTS) {
			const q = cfg.quadrants[id];
			if (q) out.quadrants[id] = { ...q, priorities: q.priorities ? [...q.priorities] : undefined };
		}
	}
	return out;
}
