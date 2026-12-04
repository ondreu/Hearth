import { moment as createMoment } from "obsidian";
import { t } from "./i18n";

/* A minimal, dependency-free natural-language date parser for task due dates.
 * Understands the everyday phrasings people jot down next to a checkbox or in
 * a TaskNotes `due` field: "today", "tomorrow", "yesterday", "next friday",
 * "friday", "in 3 days", "3 days", "next week", "end of month", "eow", an ISO
 * date (YYYY-MM-DD), or an English/Czech weekday name. Returns YYYY-MM-DD, or
 * null when the input isn't a recognised date expression (so the caller can
 * keep showing the raw text verbatim rather than inventing a date). */

interface Moment {
	format(fmt?: string): string;
	clone(): Moment;
	startOf(unit: string): Moment;
	endOf(unit: string): Moment;
	subtract(amount: number, unit: string): Moment;
	add(amount: number, unit: string): Moment;
	day(): number;
	year(): number;
	diff(other: Moment, unit?: string): number;
	/** moment's isValid is a METHOD. Typed as such so a bare `m.isValid`
	 * (forgetting the call) is caught by the compiler (TS2774) rather than
	 * silently evaluating a truthy function reference. */
	isValid(): boolean;
}
interface MomentFn {
	(input?: string): Moment;
	/** Format-restricted strict parse — never falls back to `new Date()`. */
	(input: string, formats: unknown, strict: boolean): Moment;
	/** Active moment locale name (e.g. "en", "zh-cn") — the same locale
	 * moment already uses for weekday/month names above. */
	locale(): string;
}
const moment = createMoment as unknown as MomentFn;

/** moment's ISO_8601 format constant: strict ISO parsing (dates and
 * datetimes) without the RFC2822/`new Date()` fallback of a bare
 * `moment(string)` call. */
const ISO_8601: unknown = (createMoment as unknown as { ISO_8601?: unknown }).ISO_8601;

/* The human date formats the final fallback accepts, matched strictly. This
 * deliberately replaces bare `moment(raw)`: when input is neither ISO nor
 * RFC2822, that call degrades to engine-dependent `new Date()` parsing AND
 * prints a console deprecation warning for every attempt — and task fields
 * routinely hold non-dates ("📅 [[260801]] #sd"), which spammed the console on
 * every vault scan (#52). Year-less forms default to the current year. */
const FALLBACK_FORMATS = [
	"YYYY-M-D",
	"YYYY/M/D",
	"D.M.YYYY",
	"M/D/YYYY",
	"M/D",
	"MMM D",
	"MMM D YYYY",
	"MMM D, YYYY",
	"MMMM D",
	"MMMM D YYYY",
	"MMMM D, YYYY",
	"D MMM",
	"D MMM YYYY",
	"D MMMM",
	"D MMMM YYYY",
];

const WEEKDAYS: Record<string, number> = {
	// 1=Mon … 7=Sun (ISO weekday)
	sunday: 7, sun: 7,
	monday: 1, mon: 1,
	tuesday: 2, tue: 2, tues: 2,
	wednesday: 3, wed: 3, weds: 3,
	thursday: 4, thu: 4, thur: 4, thurs: 4,
	friday: 5, fri: 5,
	saturday: 6, sat: 6,
	// Czech
	pon: 1, pondeli: 1, "pondělí": 1,
	uto: 2, ut: 2, utery: 2, "úterý": 2,
	st: 3, stra: 3, streda: 3, "středa": 3,
	ct: 4, ctt: 4, ctvrtek: 4, "čt": 4, "čtvrtek": 4,
	pa: 5, pat: 5, patek: 5, "pá": 5, "pátek": 5,
	so: 6, sob: 6, sobota: 6,
	ne: 7, ned: 7, nedele: 7, "ně": 7, "neděle": 7,
};

/**
 * The local calendar day of a timestamp, as `YYYY-MM-DD`. Equivalent to
 * `moment(new Date(ts)).format("YYYY-MM-DD")` but without constructing a moment
 * per call — meaningfully cheaper when mapping a whole vault's file timestamps
 * to days (see activityByDay). Uses the local timezone, matching moment's
 * default, so a file edited at 11pm lands on that local day.
 */
export function localDayKey(ts: number): string {
	const d = new Date(ts);
	const y = d.getFullYear();
	const m = d.getMonth() + 1;
	const day = d.getDate();
	return `${y}-${m < 10 ? "0" : ""}${m}-${day < 10 ? "0" : ""}${day}`;
}

/** Parse a natural-language date expression to YYYY-MM-DD (null if not a date). */
export function parseNaturalDate(input: string): string | null {
	let text = input.trim();
	// Task fields often carry trailing tags ("2026-08-01 #home") and dates are
	// often written as links to daily notes ("[[2026-08-01]]", with or without
	// an |alias). Peel both off to get at the date-bearing text; a link whose
	// note name still isn't a recognisable date falls through to null like any
	// other non-date.
	text = stripTrailingTags(text);
	const link = /^\[\[([^\]|]+)(?:\|[^\]]*)?\]\]$/.exec(text);
	if (link) text = (link[1].split("/").pop() ?? "").trim();
	const raw = text.toLowerCase();
	if (!raw) return null;

	// Already an ISO date — pass through so existing YYYY-MM-DD entries work.
	const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
	if (iso) {
		const m = moment(`${iso[1]}-${iso[2]}-${iso[3]}`);
		if (!m.isValid()) return null;
		return m.format("YYYY-MM-DD");
	}

	const today = moment();

	// Bare weekday → the next occurrence (today's weekday rolls to next week).
	const wd = WEEKDAYS[raw];
	if (wd != null) return nextWeekday(today, wd).format("YYYY-MM-DD");
	if (raw.startsWith("next ")) {
		const w = WEEKDAYS[raw.slice(5).trim()];
		if (w != null) return nextWeekday(today, w, 1).format("YYYY-MM-DD");
	}
	// "this friday" → the same weekday this week (or today if it matches today).
	if (raw.startsWith("this ")) {
		const w = WEEKDAYS[raw.slice(5).trim()];
		if (w != null) return thisWeekday(today, w).format("YYYY-MM-DD");
	}

	const single: Record<string, () => string> = {
		today: () => today.format("YYYY-MM-DD"),
		tomorrow: () => today.clone().add(1, "day").format("YYYY-MM-DD"),
		tmrw: () => today.clone().add(1, "day").format("YYYY-MM-DD"),
		yesterday: () => today.clone().subtract(1, "day").format("YYYY-MM-DD"),
		tonight: () => today.format("YYYY-MM-DD"),
		now: () => today.format("YYYY-MM-DD"),
	};
	if (single[raw]) return single[raw]();

	// "next week" / "next month" / "next year"
	const nextUnit = /^next\s+(week|month|year)$/.exec(raw);
	if (nextUnit) return today.clone().add(1, nextUnit[1]).format("YYYY-MM-DD");

	// "in 3 days", "in 2 weeks", "in 1 month"
	const inN = /^in\s+(\d+)\s+(day|days|week|weeks|month|months|year|years)$/.exec(raw);
	if (inN) {
		const unit = inN[2].endsWith("s") ? inN[2].slice(0, -1) : inN[2];
		return today.clone().add(parseInt(inN[1], 10), unit).format("YYYY-MM-DD");
	}
	// "3 days", "2 weeks", "1 month" (implicit "in")
	const nUnits = /^(\d+)\s+(day|days|week|weeks|month|months|year|years)$/.exec(raw);
	if (nUnits) {
		const unit = nUnits[2].endsWith("s") ? nUnits[2].slice(0, -1) : nUnits[2];
		return today.clone().add(parseInt(nUnits[1], 10), unit).format("YYYY-MM-DD");
	}

	// "end of week/month/year" + short forms
	const eow = /^end\s+of\s+(week|month|year)$/.exec(raw);
	if (eow) return today.clone().endOf(eow[1]).format("YYYY-MM-DD");
	const eowShort: Record<string, string> = { eow: "week", eom: "month", eoy: "year" };
	if (eowShort[raw]) return today.clone().endOf(eowShort[raw]).format("YYYY-MM-DD");

	// "start of week/month/year"
	const sow = /^start\s+of\s+(week|month|year)$/.exec(raw);
	if (sow) return today.clone().startOf(sow[1]).format("YYYY-MM-DD");

	// Anything else: the strict, warning-free moment parse — but only accept a
	// date within a sane window (±5 years) so stray words don't get silently
	// coerced into weird dates. Parse the case-preserved text: ISO's "T"
	// separator is case-sensitive, and strict month-name matching handles case
	// itself.
	const guessed = strictMoment(text);
	if (guessed) {
		const diff = Math.abs(guessed.diff(today, "year"));
		return diff <= 5 ? guessed.format("YYYY-MM-DD") : null;
	}
	return null;
}

/** Strict, warning-free moment parse: ISO first (dates and datetimes), then
 * FALLBACK_FORMATS. Never reaches moment's `new Date()` fallback, so it cannot
 * print the RFC2822/ISO deprecation warning no matter what the input is.
 * Returns null when nothing matches. */
function strictMoment(text: string): Moment | null {
	for (const formats of [ISO_8601, FALLBACK_FORMATS]) {
		const m = moment(text, formats, true);
		if (m.isValid()) return m;
	}
	return null;
}

/** Strip whitespace-separated trailing #tag tokens ("due 2026-08-01 #home
 * #errand" → "due 2026-08-01"). Leading/only-tag strings are left alone —
 * they're not dates and fail parsing on their own. */
function stripTrailingTags(s: string): string {
	let out = s;
	for (;;) {
		const m = /\s+#[^\s]+$/.exec(out);
		if (!m) break;
		out = out.slice(0, m.index);
	}
	return out.trim();
}

/** Format a YYYY-MM-DD (or datetime) as a short, human-relative label for the
 *  tasks card: "Today", "Tomorrow", "Yesterday", the weekday name for the
 *  rest of the week ("Friday"), "Next Friday" / "Last Friday" for the week
 *  after that, and a locale-ordered absolute date beyond (e.g. "Aug 15", or
 *  "Jan 5, 2027" when the year differs from this year's — "2027年1月5日"
 *  under a Chinese locale, where the year comes first). The caller adds
 *  the ↻ recurring suffix and the overdue tint; this returns only the date
 *  wording. Falls back to the raw string when it can't be parsed as a date. */
export function formatRelativeDate(dateStr: string): string {
	// TaskNotes scheduled values reach here as raw frontmatter strings, so this
	// must tolerate arbitrary text — strictMoment (unlike bare moment()) can't
	// spam the console with deprecation warnings for non-dates (#52).
	const iso = dateStr.slice(0, 10);
	const target = strictMoment(iso);
	if (!target) return dateStr;
	const today = moment().startOf("day");
	const m = target.startOf("day");
	const diff = Math.round(m.diff(today, "day"));
	if (diff === 0) return t().dates.today;
	if (diff === 1) return t().dates.tomorrow;
	if (diff === -1) return t().dates.yesterday;
	if (diff >= 2 && diff <= 6) return capitalize(m.format("dddd"));
	if (diff <= -2 && diff >= -6) return t().dates.daysAgo(Math.abs(diff));
	if (diff >= 7 && diff <= 13) return t().dates.nextWeekday(capitalize(m.format("dddd")));
	if (diff <= -7 && diff >= -13) return t().dates.lastWeekday(capitalize(m.format("dddd")));
	return formatAbsoluteDate(m, today);
}

/** Absolute fallback for dates beyond the relative window, rendered in the
 * locale's own field order via Intl.DateTimeFormat (day + short month, plus
 * the year when it differs from today's year) — so Chinese shows
 * "2027年1月5日" instead of a hardcoded "D MMM" order. The Date is built
 * from the parsed day at local noon, which keeps DST-boundary midnights
 * from shifting the day (a whole-day skip such as Pacific/Apia 2011-12-30
 * remains an edge). Intl's own spacing/punctuation is kept verbatim (French
 * narrow no-break spaces, the en comma) — the locale's formatting is the
 * point. */
const absoluteFormatters = new Map<string, Intl.DateTimeFormat>();
function absoluteFormatter(sameYear: boolean): Intl.DateTimeFormat {
	// The locale only changes on a full reload, so keying on it cannot go
	// stale within a session; the map just avoids rebuilding the formatter
	// on every date field of every task render.
	const key = `${moment.locale()}|${sameYear ? "y" : "n"}`;
	let f = absoluteFormatters.get(key);
	if (!f) {
		f = new Intl.DateTimeFormat(moment.locale(), {
			day: "numeric",
			month: "short",
			...(sameYear ? {} : { year: "numeric" as const }),
		});
		absoluteFormatters.set(key, f);
	}
	return f;
}
function formatAbsoluteDate(m: Moment, today: Moment): string {
	const sameYear = m.format("YYYY") === today.format("YYYY");
	const date = new Date(`${m.format("YYYY-MM-DD")}T12:00:00`);
	return absoluteFormatter(sameYear).format(date);
}

function capitalize(s: string): string {
	return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

/** The next occurrence of weekday `target` (ISO 1..7). If `target` equals
 * today's weekday, `minForward` controls whether it rolls to next week (1) or
 * stays today (0). */
function nextWeekday(today: Moment, target: number, minForward = 0): Moment {
	const cur = isoWeekday(today);
	let diff = target - cur;
	if (diff < minForward) diff += 7;
	return today.clone().add(diff, "day");
}

function thisWeekday(today: Moment, target: number): Moment {
	const cur = isoWeekday(today);
	let diff = target - cur;
	if (diff < 0) diff += 7;
	return today.clone().add(diff, "day");
}

function isoWeekday(m: Moment): number {
	// moment's isoWeekday(): 1..7 (Mon..Sun). Fall back to day()+1 mapping if
	// the method isn't present on the (narrowly typed) Moment surface.
	const anyM = m as unknown as { isoWeekday?: () => number };
	if (typeof anyM.isoWeekday === "function") return anyM.isoWeekday();
	const d = m.day(); // 0..6 (Sun..Sat) in moment
	return d === 0 ? 7 : d;
}
