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
