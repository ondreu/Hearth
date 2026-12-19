import { loadTasks, matrixTasks, type TaskHit } from "./cards/tasks";
import type { CardHost } from "./cardhost";
import type { HomeSettings, TasksConfig } from "./types";
import { parseTaskDate, readTaskNotesSetup, type TaskNotesTask } from "./tasknotes";

export function tasksCards(settings: HomeSettings) {
	return [
		...settings.dashboards.flatMap((d) => d.cards.map((card) => ({ board: d.name, card }))),
		...settings.pinnedCards.map((card) => ({ board: "", card })),
	].filter(({ card }) => card.kind === "tasks");
}

/** Keep the source's status/filter semantics. Never truncate to a list's row limit. */
export async function loadCalendarTasks(view: CardHost, cfg: TasksConfig, ranges: boolean) {
	const result = await loadTasks(view, cfg);
	if (result.kind !== "ok") return [];
	const hits = matrixTasks(cfg, result.hits, result.today);
	const setup = readTaskNotesSetup(view.app);
	return hits.map((hit) => {
		const task = calendarTask(hit, ranges);
		if (hit.line < 0) {
			const fm = view.app.metadataCache.getFileCache(hit.file)?.frontmatter;
			const estimate = Number(fm?.[setup.fields.timeEstimate]);
			if (estimate > 0 && Number.isFinite(estimate)) task.timeEstimate = estimate;
		}
		return task;
	});
}

export function calendarTask(hit: TaskHit, ranges: boolean): TaskNotesTask {
	const note = hit.line < 0;
	const task: TaskNotesTask = {
		path: hit.file.path, cardLine: hit.line,
		title: hit.linkedFile?.basename || hit.text,
		scheduled: hit.start || hit.scheduled,
		due: hit.dueRaw && parseTaskDate(hit.dueRaw) ? hit.dueRaw : hit.due,
		status: hit.status || hit.boardColumn || hit.checkboxLabel || "",
		priority: hit.priority || "", done: hit.done, archived: false,
		recurrence: hit.recurrence || null, completeInstances: hit.completeInstances ?? [],
		contexts: hit.contexts ?? [], projects: hit.projects ?? [], timeEstimate: null,
	};
	// Kanban's native date and optional time describe one point, never an
	// inferred duration. Explicit card metadata takes precedence.
	if (hit.boardColumn && !task.due) {
		const date = /@\{(\d{4}-\d\d-\d\d)\}/.exec(hit.text);
		const time = /@@\{([01]\d|2[0-3]):([0-5]\d)\}/.exec(hit.text);
		if (date) {
			task.due = date[1] + (time ? "T" + time[1] + ":" + time[2] : "");
			task.title = task.title.replace(date[0], "").replace(time?.[0] ?? "", "").trim();
		}
	}
	if (!note && ranges) applyTitleHours(task);
	return task;
}

/** Line tasks can supply hours in the title when both date markers are date-only. */
function applyTitleHours(task: TaskNotesTask): void {
	if (task.recurrence || !task.scheduled || !task.due ||
		task.scheduled.length !== 10 || task.due.length !== 10) return;
	const match = /^([01]?\d|2[0-3]):([0-5]\d)\s*(?:--?|–|—)\s*([01]?\d|2[0-3]):([0-5]\d)\s+(.+)$/.exec(task.title.trim());
	if (!match) return;
	const start = task.scheduled + "T" + match[1].padStart(2, "0") + ":" + match[2];
	const end = task.due + "T" + match[3].padStart(2, "0") + ":" + match[4];
	if (end <= start) return;
	task.scheduled = start;
	task.due = end;
	task.title = match[5];
}
