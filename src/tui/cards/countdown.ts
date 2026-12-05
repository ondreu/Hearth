/**
 * The Countdown card as text.
 *
 * Every style has a text form: `big` sets the first unit in block digits,
 * `blocks` boxes each unit of the chosen format, `calendar` draws the target's
 * page and the countdown under it, and `minimal` is the one formatted line.
 * A countdown that is up or past is said in words, in the locale's order.
 *
 * Redraws when the shown text changes — every second with seconds on, on the
 * minute otherwise — and stays still on the `minimal` performance tier.
 */
import { countdownLabels } from "../../cards/countdown";
import {
	type CountdownLabels,
	countdownParts,
	countdownSegments,
	effectiveCountdownFormat,
	formatCountdown,
	formatCountdownTarget,
	parseCountdownTarget,
} from "../../countdown";
import { t } from "../../i18n";
import { motionAllowed, timersAllowed } from "../../types";
import { bigLines, bigWidth, hasBigGlyphs } from "../bigtext";
import type { TuiContext, TuiRenderer } from "../card";
import { centerLine, padEnd, strWidth, type Line, type TuiStyle } from "../text";
import { message } from "./common";

/** `text` padded with spaces on both sides to `width` cells. */
function centred(text: string, width: number): string {
	const space = Math.max(0, width - strWidth(text));
	const left = Math.floor(space / 2);
	return " ".repeat(left) + text + " ".repeat(space - left);
}

/** A row of boxes, three rows tall: one per countdown unit. */
function boxRow(cells: { text: string; style?: TuiStyle | TuiStyle[] }[]): Line[] {
	const inner = cells.map((c) => Math.max(3, strWidth(c.text) + 1));
	const top: Line = [{ text: cells.map((_, i) => `┌${"─".repeat(inner[i])}┐`).join(" "), style: "rule" }];
	const mid: Line = [];
	const bottom: Line = [{ text: cells.map((_, i) => `└${"─".repeat(inner[i])}┘`).join(" "), style: "rule" }];
	cells.forEach((cell, i) => {
		if (i > 0) mid.push({ text: " " });
		mid.push(
			{ text: "│", style: "rule" },
			{ text: padEnd(` ${cell.text}`, inner[i]), style: cell.style },
			{ text: "│", style: "rule" },
		);
	});
	return [top, mid, bottom];
}

/** The target's page: a month band, the day, and a line under it. */
function pageBox(month: string, day: string, width: number): Line[] {
	const inner = Math.max(6, width - 2);
	const rule = (left: string, right: string) => `${left}${"─".repeat(inner)}${right}`;
	return [
		[{ text: rule("┌", "┐"), style: "rule" }],
		[{ text: "│", style: "rule" }, { text: centred(month, inner), style: ["accent", "bold"] }, { text: "│", style: "rule" }],
		[{ text: "│", style: "rule" }, { text: centred(day, inner), style: "bold" }, { text: "│", style: "rule" }],
		[{ text: rule("└", "┘"), style: "rule" }],
	];
}

function renderCountdownTui(ctx: TuiContext): ReturnType<TuiRenderer["render"]> {
	const cfg = ctx.card.countdown ?? {};
	const labels: CountdownLabels = countdownLabels();
	const target = parseCountdownTarget(cfg.target);
	if (!target) return { lines: message(t().countdown.noTarget, ctx.cols) };

	const settings = ctx.view.plugin.settings;
	const format = effectiveCountdownFormat(cfg.format, motionAllowed(settings));
	const now = new Date();
	const parts = countdownParts(now, target);
	const full = formatCountdown(parts, format, labels);
	const style = cfg.style ?? "big";

	const head: Line[] = [];
	const label = cfg.label?.trim();
	if (label) head.push(centerLine([{ text: label, style: ["bold", "accent"] }], ctx.cols));

	const tail: Line[] = [];
	if (cfg.showTarget !== false) {
		tail.push(centerLine([{ text: formatCountdownTarget(target), style: "faint" }], ctx.cols));
	}

	let body: Line[];
	const past = parts.remaining < 0 || parts.isNow;
	if (past || style === "minimal") {
		body = [centerLine([{ text: full, style: past ? ["bold", "accent"] : ["bold"] }], ctx.cols)];
	} else if (style === "blocks") {
		const segments = countdownSegments(parts, format, labels, true);
		const cells = segments.map((s) => ({ text: `${s.value}${s.short}`, style: ["bold"] as TuiStyle[] }));
		const inners = cells.map((c) => Math.max(3, strWidth(c.text) + 1));
		const width = inners.reduce((n, w) => n + w + 2, 0) + Math.max(0, cells.length - 1);
		body = width <= ctx.cols ? boxRow(cells) : [centerLine([{ text: full, style: "bold" }], ctx.cols)];
	} else if (style === "calendar") {
		const w = Math.min(ctx.cols, 18);
		if (w < 10 || ctx.rows < 7) {
			body = [centerLine([{ text: full, style: "bold" }], ctx.cols)];
		} else {
			const month = new Intl.DateTimeFormat(undefined, { month: "short" }).format(target).toUpperCase();
			body = [...pageBox(month, String(target.getDate()), w), centerLine([{ text: full, style: "bold" }], ctx.cols)];
		}
	} else {
		const segments = countdownSegments(parts, format, labels);
		const first = segments[0];
		const room = ctx.rows - head.length - tail.length - 1;
		const big = hasBigGlyphs(first.value) && bigWidth(first.value) <= ctx.cols && room >= 7;
		if (!big) {
			body = [centerLine([{ text: full, style: "bold" }], ctx.cols)];
		} else {
			body = [
				...bigLines(first.value).map((l) => centerLine(l, ctx.cols)),
				centerLine([{ text: first.label, style: "dim" }], ctx.cols),
			];
			const rest = segments
				.slice(1)
				.map((s) => `${s.value} ${s.short}`)
				.join(", ");
			if (rest) body.push(centerLine([{ text: rest, style: "dim" }], ctx.cols));
		}
	}

	const block = [...head, ...(head.length ? [[] as Line] : []), ...body, ...(tail.length ? [[], ...tail] : [])];
	const pad = Math.max(0, Math.floor((ctx.rows - block.length) / 2));
	const lines: Line[] = [...Array.from({ length: pad }, () => [] as Line), ...block];

	// The shown text is the whole signature: a day-only countdown writes
	// nothing for 23 hours, a seconds one redraws every second.
	const signature = `${full}|${style}|${format}`;
	if (timersAllowed(settings)) {
		ctx.component.registerInterval(
			window.setInterval(() => {
				const next = countdownParts(new Date(), target);
				const nextFormat = effectiveCountdownFormat(cfg.format, motionAllowed(settings));
				const text = formatCountdown(next, nextFormat, labels);
				if (`${text}|${style}|${nextFormat}` !== signature) ctx.redraw();
			}, 1000),
		);
	}

	return { lines };
}

export const countdownTui: TuiRenderer = { render: renderCountdownTui };
