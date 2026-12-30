import { describe, expect, it } from "vitest";
import {
	COUNTDOWN_FORMATS,
	COUNTDOWN_STYLES,
	type CountdownLabels,
	countdownParts,
	countdownSegments,
	countdownTargetValue,
	effectiveCountdownFormat,
	formatCountdown,
	formatCountdownTarget,
	normalizeCountdownTarget,
	parseCountdownTarget,
} from "../src/countdown";

const labels: CountdownLabels = {
	year: (n) => (n === 1 ? "year" : "years"),
	month: (n) => (n === 1 ? "month" : "months"),
	day: (n) => (n === 1 ? "day" : "days"),
	hour: (n) => (n === 1 ? "hour" : "hours"),
	minute: (n) => (n === 1 ? "minute" : "minutes"),
	second: (n) => (n === 1 ? "second" : "seconds"),
	short: { year: "y", month: "mo", day: "d", hour: "h", minute: "min", second: "s" },
	now: "Now",
	ago: (text) => `${text} ago`,
};

describe("countdown target", () => {
	it("parses a date, a date and time, and both separators", () => {
		expect(parseCountdownTarget("2027-01-01")).toEqual(new Date(2027, 0, 1, 0, 0));
		expect(parseCountdownTarget("2027-01-01T18:30")).toEqual(new Date(2027, 0, 1, 18, 30));
		expect(parseCountdownTarget("2027-01-01 18:30:15")).toEqual(new Date(2027, 0, 1, 18, 30, 15));
	});

	it("rejects dates the calendar does not have and impossible times", () => {
		expect(parseCountdownTarget("2027-02-31")).toBeNull();
		expect(parseCountdownTarget("2027-13-01")).toBeNull();
		expect(parseCountdownTarget("2027-01-01T24:00")).toBeNull();
		expect(parseCountdownTarget("next friday")).toBeNull();
		expect(parseCountdownTarget(undefined)).toBeNull();
	});

	it("stores a canonical local value and feeds a datetime-local input", () => {
		expect(normalizeCountdownTarget("2027-01-01 9:05")).toBeUndefined();
		expect(normalizeCountdownTarget("2027-01-01 09:05")).toBe("2027-01-01T09:05");
		expect(countdownTargetValue(new Date(2027, 0, 1, 9, 5))).toBe("2027-01-01T09:05");
		expect(countdownTargetValue(null)).toBe("");
	});

	it("knows the styles and formats it offers", () => {
		expect(COUNTDOWN_STYLES).toEqual(["big", "blocks", "calendar", "minimal"]);
		expect(COUNTDOWN_FORMATS).toEqual(["auto", "monthsDays", "daysHours", "daysHoursMinutes", "full"]);
	});
});

describe("countdownParts", () => {
	it("splits days, hours and minutes from the remaining time", () => {
		const parts = countdownParts(new Date(2026, 11, 4, 12, 0), new Date(2026, 11, 18, 18, 30));
		expect(parts.days).toBe(14);
		expect(parts.hours).toBe(6);
		expect(parts.minutes).toBe(30);
		expect(parts.remaining).toBeGreaterThan(0);
		expect(parts.isNow).toBe(false);
	});

	it("counts calendar months, not thirty-day blocks", () => {
		const parts = countdownParts(new Date(2026, 0, 15, 12, 0), new Date(2026, 9, 27, 12, 0));
		expect(parts.years).toBe(0);
		expect(parts.months).toBe(9);
		expect(parts.spanDays).toBe(12);
	});

	it("keeps whole years and months apart", () => {
		const parts = countdownParts(new Date(2026, 0, 10), new Date(2027, 2, 12));
		expect(parts.years).toBe(1);
		expect(parts.months).toBe(2);
	});

	it("goes negative after the target, and reads Now on it", () => {
		const past = countdownParts(new Date(2026, 0, 4, 12, 0), new Date(2026, 0, 1, 12, 0));
		expect(past.remaining).toBeLessThan(0);
		expect(past.days).toBe(3);
		const now = countdownParts(new Date(2026, 0, 1, 12, 0), new Date(2026, 0, 1, 12, 0));
		expect(now.isNow).toBe(true);
	});
});

describe("countdownSegments", () => {
	const parts = (now: Date, target: Date) => countdownParts(now, target);

	it("spells out the biggest unit that says something", () => {
		expect(countdownSegments(parts(new Date(2026, 11, 4), new Date(2026, 11, 18)), "auto", labels)).toEqual([
			expect.objectContaining({ unit: "day", value: "14", count: 14 }),
		]);
		expect(countdownSegments(parts(new Date(2026, 0, 1), new Date(2026, 9, 1)), "auto", labels)[0]).toMatchObject({
			unit: "month",
			count: 9,
		});
		expect(countdownSegments(parts(new Date(2026, 0, 1, 9), new Date(2026, 0, 1, 19)), "auto", labels)[0]).toMatchObject({
			unit: "hour",
			count: 10,
		});
		// From one calendar month up, auto spells out months and days rather
		// than totalling the days ("1 month, 14 days", not "45 days").
		expect(countdownSegments(parts(new Date(2026, 0, 1), new Date(2026, 1, 15)), "auto", labels).map((s) => [s.unit, s.count])).toEqual([
			["month", 1],
			["day", 14],
		]);
	});

	it("uses total elapsed days for day-based formats after calendar months", () => {
		const fortyFiveDays = parts(new Date(2026, 0, 1), new Date(2026, 1, 15));

		expect(countdownSegments(fortyFiveDays, "auto", labels).map((segment) => [segment.unit, segment.count])).toEqual([
			["month", 1],
			["day", 14],
		]);
		expect(formatCountdown(fortyFiveDays, "auto", labels)).toBe("1 month, 14 days");
		expect(countdownSegments(fortyFiveDays, "daysHours", labels)[0]).toMatchObject({ unit: "day", count: 45 });
		expect(countdownSegments(fortyFiveDays, "daysHoursMinutes", labels)[0]).toMatchObject({ unit: "day", count: 45 });
		expect(countdownSegments(fortyFiveDays, "full", labels)[0]).toMatchObject({ unit: "day", count: 45 });
		expect(formatCountdown(fortyFiveDays, "daysHours", labels)).toBe("45 days");
		expect(countdownSegments(fortyFiveDays, "monthsDays", labels).map((segment) => [segment.unit, segment.count])).toEqual([
			["month", 1],
			["day", 14],
		]);

		// After #547: a 59-day target read as "59 days" in auto; from a month up
		// auto keeps the calendar month and the days left over.
		const fiftyNineDays = parts(new Date(2026, 11, 30, 2, 0), new Date(2027, 1, 27, 20, 19));
		expect(fiftyNineDays.months).toBe(1);
		expect(fiftyNineDays.spanDays).toBe(28);
		expect(formatCountdown(fiftyNineDays, "auto", labels)).toBe("1 month, 28 days");

		const withinMonth = parts(new Date(2026, 0, 1), new Date(2026, 0, 15));
		expect(countdownSegments(withinMonth, "auto", labels)[0]).toMatchObject({ unit: "day", count: 14 });

		const ninetyDays = parts(new Date(2026, 0, 1), new Date(2026, 3, 1));
		expect(countdownSegments(ninetyDays, "daysHours", labels)[0]).toMatchObject({ unit: "day", count: 90 });
		expect(countdownSegments(ninetyDays, "monthsDays", labels).map((segment) => segment.count)).toEqual([3]);
		expect(formatCountdown(ninetyDays, "auto", labels)).toBe("3 months");

		const thirteenMonths = parts(new Date(2026, 0, 1), new Date(2027, 1, 1));
		expect(countdownSegments(thirteenMonths, "daysHours", labels)[0]).toMatchObject({ unit: "day", count: 396 });
		expect(countdownSegments(thirteenMonths, "monthsDays", labels).map((segment) => [segment.unit, segment.count])).toEqual([
			["year", 1],
			["month", 1],
		]);
		expect(formatCountdown(thirteenMonths, "auto", labels)).toBe("1 year, 1 month");
	});

	it("keeps months and days together, then falls back to days and hours", () => {
		expect(countdownSegments(parts(new Date(2026, 0, 1), new Date(2026, 9, 13)), "monthsDays", labels).map((s) => s.unit)).toEqual([
			"month",
			"day",
		]);
		expect(countdownSegments(parts(new Date(2026, 0, 1), new Date(2026, 0, 21, 18)), "monthsDays", labels).map((s) => s.unit)).toEqual([
			"day",
			"hour",
		]);
		expect(countdownSegments(parts(new Date(2026, 0, 1), new Date(2026, 9, 1)), "monthsDays", labels)).toHaveLength(1);
	});

	it("drops leading zero units but never the whole countdown", () => {
		const sixHours = parts(new Date(2026, 0, 1, 0), new Date(2026, 0, 1, 6));
		expect(countdownSegments(sixHours, "daysHoursMinutes", labels).map((s) => s.unit)).toEqual(["hour"]);
		const halfHour = parts(new Date(2026, 0, 1, 0), new Date(2026, 0, 1, 0, 30));
		expect(countdownSegments(halfHour, "daysHoursMinutes", labels)).toEqual([
			expect.objectContaining({ unit: "minute", count: 30 }),
		]);
		const twentySeconds = parts(new Date(2026, 0, 1, 0), new Date(2026, 0, 1, 0, 0, 20));
		expect(countdownSegments(twentySeconds, "daysHoursMinutes", labels)[0]).toMatchObject({ unit: "second", count: 20 });
	});

	it("keeps every unit in fixed mode, padding the clock-like ones", () => {
		const sixHours = parts(new Date(2026, 0, 1, 0), new Date(2026, 0, 1, 6));
		const fixed = countdownSegments(sixHours, "daysHoursMinutes", labels, true);
		expect(fixed.map((s) => [s.unit, s.value])).toEqual([
			["day", "0"],
			["hour", "06"],
			["minute", "00"],
		]);
	});

	it("writes the countdown as one line, and wraps a past one in the locale's words", () => {
		const future = parts(new Date(2026, 11, 4, 12), new Date(2026, 11, 18, 18, 30));
		expect(formatCountdown(future, "daysHoursMinutes", labels)).toBe("14 days, 6 hours, 30 minutes");
		expect(formatCountdown(future, "daysHoursMinutes", labels, true)).toBe("14 d, 6 h, 30 min");
		const past = parts(new Date(2026, 11, 4, 12), new Date(2026, 11, 1, 0));
		expect(formatCountdown(past, "auto", labels)).toBe("3 days ago");
		expect(formatCountdown(parts(new Date(2026, 0, 1), new Date(2026, 0, 1)), "full", labels)).toBe("Now");
	});

	it("says a single unit in the singular", () => {
		const oneDay = parts(new Date(2026, 11, 4, 12), new Date(2026, 11, 5, 12));
		expect(formatCountdown(oneDay, "auto", labels)).toBe("1 day");
	});
});

describe("effectiveCountdownFormat", () => {
	it("drops seconds when motion is not allowed", () => {
		expect(effectiveCountdownFormat("full", true)).toBe("full");
		expect(effectiveCountdownFormat("full", false)).toBe("daysHoursMinutes");
		expect(effectiveCountdownFormat("auto", false)).toBe("auto");
		expect(effectiveCountdownFormat(undefined, true)).toBe("auto");
	});
});

describe("formatCountdownTarget", () => {
	it("leaves the time out at midnight and keeps it otherwise", () => {
		expect(formatCountdownTarget(new Date(2027, 0, 1), "en-GB")).toBe("Fri, 1 Jan 2027");
		expect(formatCountdownTarget(new Date(2027, 0, 1, 18, 30), "en-GB")).toMatch(/18:30/);
	});
});
