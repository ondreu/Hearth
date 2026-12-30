/**
 * Countdown arithmetic and formatting, with no Obsidian and no DOM.
 *
 * The card draws what these functions return; keeping the maths here means the
 * sticky parts — calendar months, plural labels, the leading-zero rule — are
 * unit-testable in plain Node (see test/countdown.test.ts).
 */

/** How a countdown card draws its content. Every style has a Classic, an
 * Expressive and a terminal look; the style only says what the content is. */
export type CountdownStyle = "big" | "blocks" | "calendar" | "minimal";

/** Every style, in the order the card editor offers them. */
export const COUNTDOWN_STYLES: readonly CountdownStyle[] = ["big", "blocks", "calendar", "minimal"];

/**
 * How much of the remaining time a countdown card spells out.
 *
 * - `auto`        — the biggest unit, or months and days once a calendar month
 *                   is in the span: "9 months", "1 month, 28 days", "14 days",
 *                   "10 hours".
 * - `monthsDays`  — "9 months, 12 days" (years when the span is that long).
 * - `daysHours`   — "14 days, 6 hours" (total days, not just the month remainder).
 * - `daysHoursMinutes` — "14 days, 6 hours, 12 minutes".
 * - `full`        — days, hours, minutes and seconds.
 */
export type CountdownFormat = "auto" | "monthsDays" | "daysHours" | "daysHoursMinutes" | "full";

/** Every format, in the order the card editor offers them. */
export const COUNTDOWN_FORMATS: readonly CountdownFormat[] = [
	"auto",
	"monthsDays",
	"daysHours",
	"daysHoursMinutes",
	"full",
];

/** A unit a countdown can be spelled in. */
export type CountdownUnit = "year" | "month" | "day" | "hour" | "minute" | "second";

/** Per-card configuration for a "countdown" card. */
export interface CountdownConfig {
	/**
	 * The moment counted down to, as a local wall-clock value in
	 * `YYYY-MM-DDTHH:mm` form (the value of a `datetime-local` input).
	 * Absent means the card asks for a date.
	 */
	target?: string;
	/** A label drawn above the countdown. Empty means none. */
	label?: string;
	/** How the card draws itself. Default "big". */
	style?: CountdownStyle;
	/** How much of the remaining time is spelled out. Default "auto". */
	format?: CountdownFormat;
	/** Show the target date under the countdown. Default true. */
	showTarget?: boolean;
	/** Clicking the card steps through the formats. Default false. */
	clickSwitch?: boolean;
}

const MS_SECOND = 1000;
const MS_MINUTE = 60 * MS_SECOND;
const MS_HOUR = 60 * MS_MINUTE;
const MS_DAY = 24 * MS_HOUR;

/** The remaining time, split into every unit the card may need. */
export interface CountdownParts {
	/** Milliseconds left; negative once the target has passed. */
	remaining: number;
	/** True when the countdown is close enough to the target to read "Now". */
	isNow: boolean;
	/** Whole calendar years in the span. */
	years: number;
	/** Whole calendar months left after the years. */
	months: number;
	/** Calendar days left after the years and months — what "9 months, 12
	 * days" means by its days. */
	spanDays: number;
	/** Whole days in the remaining time, for the day/hour/minute formats. */
	days: number;
	hours: number;
	minutes: number;
	seconds: number;
}

/** A date parsed from a countdown target, or null when it is not one. */
export function parseCountdownTarget(value: string | undefined | null): Date | null {
	const match = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?)?$/.exec(value?.trim() ?? "");
	if (!match) return null;
	const year = Number(match[1]);
	const month = Number(match[2]);
	const day = Number(match[3]);
	const hour = Number(match[4] ?? "0");
	const minute = Number(match[5] ?? "0");
	const second = Number(match[6] ?? "0");
	if (month < 1 || month > 12 || day < 1 || day > 31) return null;
	if (hour > 23 || minute > 59 || second > 59) return null;
	const date = new Date(year, month - 1, day, hour, minute, second, 0);
	// Reject a date the calendar does not have (31 February): constructing it
	// rolls over, so a round trip that disagrees with the input is invalid.
	if (
		date.getFullYear() !== year ||
		date.getMonth() !== month - 1 ||
		date.getDate() !== day ||
		date.getHours() !== hour ||
		date.getMinutes() !== minute ||
		date.getSeconds() !== second
	) {
		return null;
	}
	return date;
}

/** A target's value in the form a `datetime-local` input wants, or "". */
export function countdownTargetValue(date: Date | null): string {
	if (!date) return "";
	const pad = (n: number) => String(n).padStart(2, "0");
	return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** Canonical storage form of a target: `YYYY-MM-DDTHH:mm`, or undefined when
 * the value is not a valid date and time. */
export function normalizeCountdownTarget(value: unknown): string | undefined {
	if (typeof value !== "string") return undefined;
	const date = parseCountdownTarget(value);
	return date ? countdownTargetValue(date) : undefined;
}

/** Add months without letting a 31st roll into the next month. */
function addMonths(date: Date, count: number): Date {
	const out = new Date(date.getTime());
	const day = out.getDate();
	out.setDate(1);
	out.setMonth(out.getMonth() + count);
	const last = new Date(out.getFullYear(), out.getMonth() + 1, 0).getDate();
	out.setDate(Math.min(day, last));
	return out;
}

/** Whole calendar years and months from `from` to `to` (`from` <= `to`). */
function calendarMonths(from: Date, to: Date): { years: number; months: number; cursor: Date } {
	let years = Math.max(0, to.getFullYear() - from.getFullYear());
	let cursor = addMonths(from, years * 12);
	if (cursor.getTime() > to.getTime()) {
		years = Math.max(0, years - 1);
		cursor = addMonths(from, years * 12);
	}
	let months = 0;
	while (months < 12 && addMonths(cursor, 1).getTime() <= to.getTime()) {
		cursor = addMonths(cursor, 1);
		months += 1;
	}
	return { years, months, cursor };
}

/** Split the time between `now` and `target` into countdown units. */
export function countdownParts(now: Date, target: Date): CountdownParts {
	const remaining = target.getTime() - now.getTime();
	const ms = Math.abs(remaining);
	const days = Math.floor(ms / MS_DAY);
	const hours = Math.floor((ms % MS_DAY) / MS_HOUR);
	const minutes = Math.floor((ms % MS_HOUR) / MS_MINUTE);
	const seconds = Math.floor((ms % MS_MINUTE) / MS_SECOND);
	const earlier = remaining < 0 ? target : now;
	const later = remaining < 0 ? now : target;
	const { years, months, cursor } = calendarMonths(earlier, later);
	const spanDays = Math.floor((later.getTime() - cursor.getTime()) / MS_DAY);
	return {
		remaining,
		isNow: Math.abs(remaining) < MS_SECOND,
		years,
		months,
		spanDays,
		days,
		hours,
		minutes,
		seconds,
	};
}

/** The labels a formatted countdown reads in, supplied by the locale. */
export interface CountdownLabels {
	year: (n: number) => string;
	month: (n: number) => string;
	day: (n: number) => string;
	hour: (n: number) => string;
	minute: (n: number) => string;
	second: (n: number) => string;
	/** Short forms for the blocks style: "d", "h", "min". */
	short: Record<CountdownUnit, string>;
	now: string;
	/** Wraps a formatted span that already happened: "3 days" → "3 days ago". */
	ago: (text: string) => string;
}

/** One unit of a formatted countdown. */
export interface CountdownSegment {
	unit: CountdownUnit;
	/** The digits, already padded when the style keeps a fixed width. */
	value: string;
	/** The number without padding, for tests and primary values. */
	count: number;
	/** The plural unit label: "days". */
	label: string;
	/** The short unit label: "d". */
	short: string;
}

/** The units a format spells out, coarse to fine. */
function formatUnits(format: CountdownFormat, parts: CountdownParts): CountdownUnit[] {
	switch (format) {
		case "monthsDays":
			if (parts.years > 0) {
				// A whole year still keeps its remainder: "1 year, 12 days" reads
				// better than dropping the days when the months happen to be 0.
				if (parts.months > 0) return ["year", "month"];
				return parts.spanDays > 0 ? ["year", "day"] : ["year"];
			}
			if (parts.months > 0) return parts.spanDays > 0 ? ["month", "day"] : ["month"];
			return parts.days >= 1 ? ["day", "hour"] : ["hour", "minute"];
		case "daysHours":
			return ["day", "hour"];
		case "daysHoursMinutes":
			return ["day", "hour", "minute"];
		case "full":
			return ["day", "hour", "minute", "second"];
		case "auto":
		default:
			// From one calendar month up, auto spells out the months with the
			// days left over ("1 month, 28 days"), the way people say a date
			// two months out. A span with no whole month stays in the biggest
			// single unit ("14 days", "10 hours").
			if (parts.years > 0 || parts.months >= 1) return formatUnits("monthsDays", parts);
			return [autoUnit(parts)];
	}
}

/** The biggest single unit for a span whose calendar months are all zero. */
function autoUnit(parts: CountdownParts): CountdownUnit {
	if (parts.days >= 1) return "day";
	if (parts.hours >= 1) return "hour";
	if (parts.minutes >= 1) return "minute";
	return "second";
}

/** The unit a span of under one of `unit` is better said in. */
const FINER: Record<CountdownUnit, CountdownUnit> = {
	year: "month",
	month: "day",
	day: "hour",
	hour: "minute",
	minute: "second",
	second: "second",
};

// Calendar remainders belong to the calendar formats — monthsDays, and auto
// once its span reaches a calendar month; the day-based formats show total days.
function countFor(unit: CountdownUnit, parts: CountdownParts, format: CountdownFormat): number {
	switch (unit) {
		case "year":
			return parts.years;
		case "month":
			return parts.months;
		case "day":
			return (format === "monthsDays" || format === "auto") && (parts.years > 0 || parts.months > 0)
				? parts.spanDays
				: parts.days;
		case "hour":
			return parts.hours;
		case "minute":
			return parts.minutes;
		case "second":
			return parts.seconds;
	}
}

function labelFor(unit: CountdownUnit, count: number, labels: CountdownLabels): string {
	switch (unit) {
		case "year":
			return labels.year(count);
		case "month":
			return labels.month(count);
		case "day":
			return labels.day(count);
		case "hour":
			return labels.hour(count);
		case "minute":
			return labels.minute(count);
		case "second":
			return labels.second(count);
	}
}

/**
 * The units a countdown shows, coarse to fine.
 *
 * Fixed mode keeps every unit the format names, zero-padded, so a blocks row
 * does not change width as the countdown runs. Otherwise leading zero units are
 * dropped — "6 hours, 12 minutes", not "0 days, 6 hours, 12 minutes" — and a
 * span under the format's smallest unit steps one rung finer ("30 minutes"
 * rather than "0 hours").
 */
export function countdownSegments(
	parts: CountdownParts,
	format: CountdownFormat,
	labels: CountdownLabels,
	fixed = false,
): CountdownSegment[] {
	const units = formatUnits(format, parts);
	const make = (unit: CountdownUnit, pad: boolean): CountdownSegment => {
		const count = countFor(unit, parts, format);
		const value = pad && (unit === "hour" || unit === "minute" || unit === "second")
			? String(count).padStart(2, "0")
			: String(count);
		return { unit, count, value, label: labelFor(unit, count, labels), short: labels.short[unit] };
	};
	if (fixed) return units.map((unit) => make(unit, true));
	const first = units.findIndex((unit) => countFor(unit, parts, format) > 0);
	if (first === -1) {
		// Under the smallest unit the format names: say it in the next one down.
		const fallback = FINER[units[units.length - 1]];
		return [make(fallback, false)];
	}
	const shown = units.slice(first);
	// Trim zeros at the fine end too: "6 hours", not "6 hours, 0 minutes".
	while (shown.length > 1 && countFor(shown[shown.length - 1], parts, format) === 0) shown.pop();
	return shown.map((unit) => make(unit, false));
}

/** A whole countdown as one line: "14 days, 6 hours", or "3 days ago". */
export function formatCountdown(
	parts: CountdownParts,
	format: CountdownFormat,
	labels: CountdownLabels,
	short = false,
): string {
	if (parts.isNow) return labels.now;
	const segments = countdownSegments(parts, format, labels);
	const text = segments.map((s) => `${s.value} ${short ? s.short : s.label}`).join(", ");
	return parts.remaining < 0 ? labels.ago(text) : text;
}

/** The target date as the card spells it: "Fri, 1 Jan 2027", with the time
 * when it is not midnight. */
export function formatCountdownTarget(date: Date, locale?: string): string {
	const midnight = date.getHours() === 0 && date.getMinutes() === 0;
	const opts: Intl.DateTimeFormatOptions = midnight
		? { weekday: "short", day: "numeric", month: "short", year: "numeric" }
		: { weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" };
	return new Intl.DateTimeFormat(locale, opts).format(date);
}

/** The format a card actually shows: seconds need motion, so from the
 * `reduced` performance tier down `full` reads as days, hours and minutes. */
export function effectiveCountdownFormat(
	format: CountdownFormat | undefined,
	motion: boolean,
): CountdownFormat {
	const chosen = format ?? "auto";
	return chosen === "full" && !motion ? "daysHoursMinutes" : chosen;
}
