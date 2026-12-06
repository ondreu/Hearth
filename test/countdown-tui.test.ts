import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { setLanguage } from "../src/i18n";
import { countdownTui } from "../src/tui/cards/countdown";
import { lineWidth, type Line } from "../src/tui/text";
import type { CountdownConfig } from "../src/countdown";
import type { TuiContext } from "../src/tui/card";

function ctx(countdown: CountdownConfig, cols = 52, rows = 14): TuiContext {
	return {
		view: {
			plugin: {
				settings: {
					performanceTier: "minimal",
					dashboards: [{ id: "a", cards: [] }],
					activeDashboardId: "a",
				},
			},
		},
		card: { id: "c", kind: "countdown", countdown },
		component: { registerInterval: () => 0 },
		persistent: { registerInterval: () => 0 },
		cols,
		rows,
		focused: false,
		zoomed: false,
		selected: 0,
		state: {},
		redraw: () => {},
		select: () => {},
	} as unknown as TuiContext;
}

const text = (lines: Line[]) => lines.map((l) => l.map((s) => s.text).join("")).join("\n");

beforeEach(() => {
	vi.useFakeTimers();
	vi.setSystemTime(new Date(2026, 11, 4, 12, 0, 0));
});

afterEach(() => {
	vi.useRealTimers();
	setLanguage("en");
});

describe("the Countdown card as text", () => {
	it("draws every style inside the body", () => {
		for (const style of ["big", "blocks", "calendar", "minimal"] as const) {
			const out = countdownTui.render(ctx({ target: "2026-12-18T18:30", style, label: "Launch" }));
			for (const line of out.lines) expect(lineWidth(line)).toBeLessThanOrEqual(52);
			expect(out.lines.length).toBeLessThanOrEqual(14);
			expect(text(out.lines)).toContain("Launch");
			expect(text(out.lines)).toMatch(/14|days/);
		}
	});

	it("says the countdown in each style's shape", () => {
		expect(text(countdownTui.render(ctx({ target: "2026-12-18T18:30", style: "minimal" })).lines)).toContain("14 days");
		const blocks = text(countdownTui.render(ctx({ target: "2026-12-18T18:30", style: "blocks", format: "daysHoursMinutes" })).lines);
		expect(blocks).toMatch(/14d/);
		expect(blocks).toMatch(/06h/);
		const calendar = text(countdownTui.render(ctx({ target: "2026-12-18T12:00", style: "calendar" })).lines);
		expect(calendar).toContain("DEC");
		expect(calendar).toContain("18");
	});

	it("counts up in words once the date has passed", () => {
		const past = text(countdownTui.render(ctx({ target: "2026-12-01T12:00", style: "big" })).lines);
		expect(past).toMatch(/days?\s+ago/);
	});

	it("keeps its boxes aligned in a wide-character locale", () => {
		setLanguage("zh");
		const out = countdownTui.render(ctx({ target: "2026-12-18T18:30", style: "blocks", format: "full", label: "生日" }));
		const borders = out.lines.filter((l) => l.some((s) => s.text.includes("│") || s.text.includes("┌")));
		expect(new Set(borders.map((l) => lineWidth(l))).size).toBe(1);
	});

	it("asks for a date when it has none", () => {
		expect(text(countdownTui.render(ctx({})).lines).length).toBeGreaterThan(0);
	});
});
