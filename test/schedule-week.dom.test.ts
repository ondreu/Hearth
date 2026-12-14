/** @vitest-environment jsdom */
import { expect, it, vi } from "vitest";
import type { IcsOccurrence } from "../src/ics";
import type { IcsContext } from "../src/calendarsource";
import type { DashboardCard } from "../src/types";
import { installObsidianDom } from "./support/obsidian-dom";

vi.mock("obsidian", async (original) => ({ ...await original<object>(), setTooltip: vi.fn() }));

it("joins a timed start, intermediate days and a deadline in the week band", async () => {
	installObsidianDom();
	await import("../src/cards/index");
	const { renderSchedule, scheduleState } = await import("../src/cards/schedule");
	const calendar = await import("../src/calendarsource");
	const day = (d: number) => new Date(2026, 11, d).getTime();
	const entry: IcsOccurrence = {
		uid: "task", summary: "Report", allDay: true, start: day(1), end: day(2),
		location: "", description: "", url: "",
		meta: { path: "Report.md", kind: "scheduled", range: { start: day(1), end: day(4), color: "red" } },
	};
	const events: Record<string, IcsOccurrence[]> = {
		"2026-12-01": [{ ...entry, allDay: false, start: day(1) + 9 * 3600000, end: day(1) + 10 * 3600000 }],
		"2026-12-02": [{ ...entry, start: day(2), end: day(3) },
			{ ...entry, uid: "other", summary: "Holiday", start: day(2), end: day(3), meta: undefined }],
		"2026-12-03": [{ ...entry, start: day(3), end: day(4) }],
	};
	const context = {
		on: (key: string) => events[key] ?? [], eventColor: () => "red",
		onLoaded: vi.fn(), start: vi.fn(), expand: vi.fn(),
	};
	const source = vi.spyOn(calendar, "buildIcsContext").mockReturnValue(context as unknown as IcsContext);
	try {
		const card = { id: "week-range", design: "classic", schedule: {
			view: "week", firstDay: 1, hideWeekends: true, hideToolbar: true, nowLine: false,
			dailyNotes: false, checkboxTasks: { enabled: true },
		} } as DashboardCard;
		scheduleState(card, card.schedule!).anchor = day(2);
		const body = document.body.createDiv();
		renderSchedule({ plugin: { settings: {} } } as never, card, body, {} as never);
		const band = body.querySelector(".hearth-sched-alldaycols")!;
		const bars = band.querySelectorAll<HTMLElement>(".hearth-sched-rangebar");
		expect(bars).toHaveLength(1);
		expect(bars[0].textContent).toBe("Report");
		expect(bars[0].style.gridColumn).toBe("2 / span 3");
		expect(band.querySelector(".hearth-sched-alldaycol")?.textContent).toBe("Holiday");
		expect(body.querySelector(".hearth-sched-blocktitle")?.textContent).toBe("Report");
	} finally {
		source.mockRestore();
	}
});

it("keeps full intervening dates in the week grid but only in the header in day view", async () => {
	installObsidianDom();
	await import("../src/cards/index");
	const { renderSchedule, scheduleState } = await import("../src/cards/schedule");
	const calendar = await import("../src/calendarsource");
	const date = (d: number, hour = 0) => new Date(2026, 11, d, hour).getTime();
	const event: IcsOccurrence = {
		uid: "sprint", summary: "Sprint", allDay: false, start: date(11, 8), end: date(13, 19),
		location: "", description: "", url: "",
		meta: { path: "Sprint.md", kind: "scheduled", range: { start: date(11), end: date(14), color: "blue", timed: true } },
	};
	const context = {
		on: (key: string) => ["2026-12-11", "2026-12-12", "2026-12-13"].includes(key) ? [event] : [],
		eventColor: () => "blue", onLoaded: vi.fn(), start: vi.fn(), expand: vi.fn(),
	};
	const source = vi.spyOn(calendar, "buildIcsContext").mockReturnValue(context as unknown as IcsContext);
	try {
		for (const [view, anchor] of [["week", 12], ["day", 11], ["day", 12], ["day", 13], ["month", 12]] as const) {
			const card = { id: "interval-" + view, design: "classic", schedule: {
				view, firstDay: 1, hideToolbar: true, nowLine: false, clock: "24",
				dailyNotes: false, tasksCardId: "qa", tasksCardRange: true,
			} } as DashboardCard;
			scheduleState(card, card.schedule!).anchor = date(anchor);
			const body = document.body.createDiv();
			renderSchedule({ plugin: { settings: {} } } as never, card, body, {} as never);
			const bars = body.querySelectorAll<HTMLElement>(".hearth-sched-rangebar");
			expect(bars).toHaveLength(view === "day" && anchor !== 12 ? 0 : 1);
			if (view !== "day") expect(bars[0].style.gridColumn).toBe("5 / span 3");
			if (bars.length && view !== "month") {
				expect(bars[0].querySelector(".hearth-sched-chiptitle")?.textContent).toBe("Sprint");
				expect(bars[0].title).toBe("Sprint · Dec 11 08:00 → Dec 13 19:00");
				expect(bars[0].querySelector(".hearth-sched-interval")?.textContent).toContain("Dec 13 19:00");
			}
			const times = Array.from(body.querySelectorAll(".hearth-sched-blocktime"), el => el.textContent);
			if (view === "week") {
				expect(times).toEqual(["08:00–24:00", "00:00–24:00", "00:00–19:00"]);
				const middle = body.querySelectorAll<HTMLElement>(".hearth-sched-block")[1];
				expect(middle.style.getPropertyValue("--ev-top")).toBe("0%");
				expect(middle.style.getPropertyValue("--ev-height")).toBe("100%");
			} else if (anchor === 11) expect(times).toEqual(["08:00–24:00"]);
			else if (anchor === 13) expect(times).toEqual(["00:00–19:00"]);
			else expect(times).toEqual([]);
		}
	} finally {
		source.mockRestore();
	}
});
