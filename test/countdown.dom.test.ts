/**
 * @vitest-environment jsdom
 *
 * The Countdown card drawn in both designs, under jsdom with Obsidian's DOM
 * helpers: every style, the past and "now" states, the seconds gate, and the
 * click that steps through the formats.
 */
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { installObsidianDom } from "./support/obsidian-dom";
import type { CountdownConfig } from "../src/countdown";
import type { DashboardCard } from "../src/types";

let renderCountdown: typeof import("../src/cards/countdown").renderCountdown;

beforeAll(async () => {
	installObsidianDom();
	({ renderCountdown } = await import("../src/cards/countdown"));
});

afterEach(() => {
	vi.useRealTimers();
	document.body.empty();
});

function draw(
	countdown: CountdownConfig,
	options: { design?: "classic" | "expressive"; tier?: "full" | "reduced" | "minimal"; arrange?: boolean } = {},
): { body: HTMLElement; wrap: HTMLElement } {
	vi.useFakeTimers();
	// 4 December 2026, noon.
	vi.setSystemTime(new Date(2026, 11, 4, 12, 0, 0));
	const view = {
		plugin: {
			settings: {
				dashboards: [{ id: "a", cards: [] }],
				activeDashboardId: "a",
				cardDesign: options.design ?? "classic",
				performanceTier: options.tier ?? "full",
			},
		},
		arrangeMode: options.arrange ?? false,
	};
	const card = { id: "c", kind: "countdown", countdown } as unknown as DashboardCard;
	const body = document.body.createDiv("hearth-card-body");
	const component = { registerInterval: (id: number) => id };
	renderCountdown(view as never, card, body, component as never);
	const wrap = body.querySelector(".hearth-countdown") as HTMLElement;
	return { body, wrap };
}

const target = { target: "2026-12-18T18:30" };

describe("the Countdown card", () => {
	it("draws each style with the countdown its format asks for", () => {
		for (const style of ["big", "blocks", "calendar", "minimal"] as const) {
			const { body } = draw({ ...target, style, format: "daysHoursMinutes" });
			expect(body.hasClass("hearth-countdown-host"), style).toBe(true);
			expect(body.querySelector(`.hearth-countdown.is-style-${style}`), style).not.toBeNull();
		}
	});

	it("puts the biggest unit and its unit beside it", () => {
		const { wrap } = draw({ ...target, format: "daysHoursMinutes" });
		expect(wrap.querySelector(".hearth-cd-value")?.textContent).toBe("14");
		expect(wrap.querySelector(".hearth-cd-unit")?.textContent).toBe("days");
		expect(wrap.querySelector(".hearth-cd-rest")?.textContent).toBe("6 h, 30 min");
	});

	it("boxes one cell per unit, zeros padded", () => {
		const { wrap } = draw({ ...target, style: "blocks", format: "daysHoursMinutes" });
		const numbers = Array.from(wrap.querySelectorAll(".hearth-cd-tile-num")).map((n) => n.textContent);
		const units = Array.from(wrap.querySelectorAll(".hearth-cd-tile-unit")).map((n) => n.textContent);
		expect(numbers).toEqual(["14", "06", "30"]);
		expect(units).toEqual(["d", "h", "min"]);
	});

	it("draws the target's page", () => {
		const { wrap } = draw({ target: "2026-12-18T12:00", style: "calendar" });
		expect(wrap.querySelector(".hearth-cd-sheet-day")?.textContent).toBe("18");
		expect(wrap.querySelector(".hearth-cd-sheet-month")?.textContent).toBe("DEC");
		expect(wrap.querySelector(".hearth-cd-line")?.textContent).toBe("14 days");
	});

	it("says one line in the minimal style", () => {
		const { wrap } = draw({ ...target, style: "minimal", format: "daysHoursMinutes" });
		expect(wrap.querySelector(".hearth-cd-line")?.textContent).toBe("14 days, 6 hours, 30 minutes");
	});

	it("shows the label and the target, and can hide the target", () => {
		const { wrap } = draw({ ...target, label: "Laura's birthday" });
		expect(wrap.querySelector(".hearth-cd-label")?.textContent).toBe("Laura's birthday");
		expect(wrap.querySelector(".hearth-cd-target")?.textContent).toContain("18");
		const hidden = draw({ ...target, showTarget: false }).wrap;
		expect(hidden.querySelector(".hearth-cd-target")).toBeNull();
	});

	it("says a past countdown and Now in the locale's words", () => {
		const past = draw({ target: "2026-12-01T12:00" }).wrap;
		expect(past.hasClass("is-past")).toBe(true);
		expect(past.querySelector(".hearth-cd-past")?.textContent).toBe("3 days ago");

		const now = draw({ target: "2026-12-04T12:00" }).wrap;
		expect(now.hasClass("is-now")).toBe(true);
		expect(now.querySelector(".hearth-cd-past")?.textContent).toBe("Now");
	});

	it("drops seconds when the performance tier does not allow motion", () => {
		const moving = draw({ target: "2026-12-18T18:30:40", format: "full" }).wrap;
		expect(moving.querySelector(".hearth-cd-rest")?.textContent).toContain("40 s");

		const still = draw({ target: "2026-12-18T18:30:40", format: "full" }, { tier: "reduced" }).wrap;
		expect(still.querySelector(".hearth-cd-rest")?.textContent).toBe("6 h, 30 min");
	});

	it("ticks without rebuilding the card", () => {
		const { wrap } = draw({ target: "2026-12-18T18:30:40", format: "full" });
		expect(wrap.querySelector(".hearth-cd-rest")?.textContent).toBe("6 h, 30 min, 40 s");
		vi.advanceTimersByTime(1000);
		// The document is not stale data: the same nodes, with the seconds moved.
		expect(wrap.querySelector(".hearth-cd-rest")?.textContent).toBe("6 h, 30 min, 39 s");
	});

	it("steps through the formats on click, and not while arranging", () => {
		const { wrap } = draw({ ...target, clickSwitch: true });
		expect(wrap.hasClass("is-clickable")).toBe(true);
		expect(wrap.getAttribute("role")).toBe("button");
		expect(wrap.querySelector(".hearth-cd-rest")?.textContent).toBe("");
		wrap.dispatchEvent(new MouseEvent("click", { bubbles: true }));
		expect(wrap.querySelector(".hearth-cd-rest")?.textContent).toBe("6 h");

		const arranging = draw({ ...target, clickSwitch: true }, { arrange: true }).wrap;
		expect(arranging.hasClass("is-clickable")).toBe(false);
	});

	it("asks for a date when it has none", () => {
		const { wrap } = draw({});
		expect(wrap.hasClass("is-empty")).toBe(true);
		expect(wrap.querySelector(".hearth-cd-empty")?.textContent).not.toBe("");
	});
});
