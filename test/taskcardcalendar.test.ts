/** @vitest-environment jsdom */
import { beforeAll, describe, expect, it, vi } from "vitest";
import type { CardHost } from "../src/cardhost";
import type { TaskHit } from "../src/cards/tasks";
import type { DashboardCard, HomeSettings } from "../src/types";
import { installObsidianDom } from "./support/obsidian-dom";

vi.mock("obsidian", async (original) => ({ ...await original<object>(), setTooltip: vi.fn() }));

let calendarTask: typeof import("../src/taskcardcalendar").calendarTask;
beforeAll(async () => {
	installObsidianDom();
	await import("../src/cards/index");
	({ calendarTask } = await import("../src/taskcardcalendar"));
});

function hit(fields: Partial<TaskHit>): TaskHit {
	return {
		file: { path: "test.md" }, line: 0, done: false, scheduled: "2026-12-11",
		due: "2026-12-13", dueRaw: null, text: "08:00–19:00 Design sprint", ...fields,
	} as TaskHit;
}

describe("calendar projection of Tasks card sources", () => {
	it("offers all Tasks cards, including default and pinned Markdown checkboxes", async () => {
		const { tasksCards } = await import("../src/taskcardcalendar");
		const settings = {
			dashboards: [{ name: "Home", cards: [
				{ kind: "tasks", tasks: { source: "checkbox" } },
				{ kind: "tasks", tasks: {} },
				{ kind: "tasks", tasks: { source: "tasknotes" } },
				{ kind: "tasks", tasks: { source: "kanban" } },
				{ kind: "calendar" },
			] }],
			pinnedCards: [
				{ kind: "tasks" },
				{ kind: "tasks", tasks: { source: "obsidian-tasks" } },
			],
		} as HomeSettings;
		expect(tasksCards(settings).map(({ card }) => card.tasks?.source ?? "checkbox")).toEqual([
			"checkbox", "checkbox", "tasknotes", "kanban", "checkbox", "obsidian-tasks",
		]);
	});

	function markdownHost(): CardHost {
		const file = { path: "Plan.md", stat: { ctime: 0 } };
		return {
			plugin: { settings: { dashboards: [], pinnedCards: [{ id: "plan", kind: "tasks" }] } },
			app: {
				internalPlugins: { getPluginById: () => null },
				plugins: { enabledPlugins: new Set() },
				metadataCache: { getFileCache: () => null },
				vault: {
					getMarkdownFiles: () => [file],
					cachedRead: async () => [
						"- [ ] 08:00–19:00 Design sprint ⏳ 2026-12-11 📅 2026-12-13",
						"- [ ] Review 🛫 2026-12-11 ⏳ 2026-12-12 📅 2026-12-13",
						"- [x] Finished 📅 2026-12-12",
					].join("\n"),
				},
			},
		} as unknown as CardHost;
	}

	it("loads dated Markdown lines and keeps the time prefix as text with ranges off", async () => {
		const { loadCalendarTasks } = await import("../src/taskcardcalendar");
		const tasks = await loadCalendarTasks(markdownHost(), { source: "checkbox" }, false);
		expect(tasks).toHaveLength(2);
		expect(tasks).toContainEqual(expect.objectContaining({
			title: "08:00–19:00 Design sprint", scheduled: "2026-12-11", due: "2026-12-13",
		}));
		const plain = await loadCalendarTasks(markdownHost(), { checkboxExtended: false }, true);
		expect(plain.every(task => !task.scheduled && !task.due)).toBe(true);
	});

	it("expands a default Markdown card into timed and all-day ranges in both calendars", async () => {
		const { buildIcsContext } = await import("../src/calendarsource");
		const calendar = buildIcsContext(markdownHost(), {
			tasksCardId: "plan", tasksCardRange: true, refreshMin: 0, checkboxTasks: { enabled: true },
		}, [], { register: vi.fn() } as never);
		const loaded = vi.fn();
		calendar.onLoaded(loaded);
		calendar.start();
		await vi.waitFor(() => expect(loaded).toHaveBeenCalled());
		const date = (day: number, hour = 0) => new Date(2026, 11, day, hour).getTime();
		calendar.expand(date(10), date(15));
		expect(calendar.checkboxTasks).toBeNull();
		for (const day of [11, 12, 13]) {
			const events = calendar.on("2026-12-" + day);
			expect(events).toHaveLength(2);
			expect(events.find(e => e.summary === "Design sprint")).toMatchObject({
				allDay: false, start: date(11, 8), end: date(13, 19), sourceId: "plan",
			});
			expect(events.find(e => e.summary === "Review")).toMatchObject({ allDay: true });
		}
		expect(calendar.on("2026-12-14")).toHaveLength(0);
	});

	it("renders the linked Markdown ranges in the mini grid and the month, week and day views", async () => {
		const { renderCalendar } = await import("../src/cards/calendar");
		const { renderSchedule, scheduleState } = await import("../src/cards/schedule");
		const host = markdownHost();
		const component = { register: vi.fn() } as never;
		const shared = { tasksCardId: "plan", tasksCardRange: true, refreshMin: 0 };
		const position = { x: 0, y: 0, w: 8, h: 6 };
		vi.useFakeTimers({ toFake: ["Date"] });
		vi.setSystemTime(new Date(2026, 11, 12, 12));
		const root = document.body.createDiv();
		try {
			const mini = root.createDiv();
			renderCalendar(host, { ...position, id: "mini", kind: "calendar", calendar: shared }, mini, component);
			await vi.waitFor(() => expect(mini.querySelectorAll(".hearth-calendar-stripe")).toHaveLength(6));
			for (const view of ["month", "week", "day"] as const) {
				const card: DashboardCard = { ...position, id: "markdown-" + view, kind: "schedule", design: "classic", schedule: {
					...shared, view, firstDay: 1, hideToolbar: true, nowLine: false, dailyNotes: false, clock: "24",
				} };
				scheduleState(card, card.schedule!).anchor = Date.now();
				const body = root.createDiv();
				renderSchedule(host, card, body, component);
				await vi.waitFor(() => expect(body.textContent).toContain("Design sprint"));
				expect(body.textContent).toContain("Review");
				if (view === "month") expect(body.querySelectorAll(".hearth-sched-rangebar")).toHaveLength(2);
				if (view === "week") expect(body.querySelectorAll(".hearth-sched-block")).toHaveLength(3);
				if (view === "day") expect(body.querySelectorAll(".hearth-sched-block")).toHaveLength(0);
			}
		} finally {
			root.remove();
			vi.useRealTimers();
		}
	});

	it("reads a Kanban time prefix only when enabled", () => {
		const card = hit({ boardColumn: "Doing" });
		expect(calendarTask(card, false)).toMatchObject({
			title: "08:00–19:00 Design sprint", scheduled: "2026-12-11", due: "2026-12-13",
		});
		expect(calendarTask(card, true)).toMatchObject({
			title: "Design sprint", scheduled: "2026-12-11T08:00", due: "2026-12-13T19:00",
		});
	});

	it("keeps TaskNotes date-times, including a mapped due field and in-progress status", () => {
		expect(calendarTask(hit({
			line: -1, status: "in-progress", scheduled: "2026-12-11T08:00", dueRaw: "2026-12-13T19:00",
		}), true)).toMatchObject({ status: "in-progress", scheduled: "2026-12-11T08:00", due: "2026-12-13T19:00" });
	});

	it("prefers the Tasks start marker and keeps the line for opening", () => {
		expect(calendarTask(hit({ line: 4, start: "2026-12-10" }), true)).toMatchObject({
			cardLine: 4, scheduled: "2026-12-10T08:00", due: "2026-12-13T19:00",
		});
	});

	it("respects a Kanban link's own frontmatter and a native single date", () => {
		const linkedFile = { basename: "Launch" } as TaskHit["linkedFile"];
		expect(calendarTask(hit({ boardColumn: "Doing", linkedFile, scheduled: "2026-12-11T08:00",
			dueRaw: "2026-12-13T19:00" }), true)).toMatchObject({
			title: "Launch", scheduled: "2026-12-11T08:00", due: "2026-12-13T19:00",
		});
		expect(calendarTask(hit({ boardColumn: "Doing", scheduled: null, due: null,
			text: "Launch @{2026-12-13} @@{19:00}" }), true)).toMatchObject({
			title: "Launch", scheduled: null, due: "2026-12-13T19:00",
		});
	});

	it.each([{ recurrence: "every week" }, { due: null }, { text: "24:00–25:00 Invalid" },
		{ due: "2026-12-10" }])("does not manufacture hours for %o", (fields) => {
		expect(calendarTask(hit(fields), true).scheduled).toBe("2026-12-11");
	});
});
