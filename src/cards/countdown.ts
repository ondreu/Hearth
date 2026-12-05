import { Component, Setting } from "obsidian";
import type { CardHost } from "../cardhost";
import {
	COUNTDOWN_FORMATS,
	COUNTDOWN_STYLES,
	type CountdownFormat,
	type CountdownLabels,
	type CountdownParts,
	type CountdownSegment,
	type CountdownStyle,
	countdownParts,
	countdownSegments,
	countdownTargetValue,
	effectiveCountdownFormat,
	formatCountdown,
	formatCountdownTarget,
	normalizeCountdownTarget,
	parseCountdownTarget,
} from "../countdown";
import { t } from "../i18n";
import { type DashboardCard, motionAllowed, timersAllowed } from "../types";
import { type CardDefinition, type CardEditorContext } from "./definition";

/** The format a card is showing after a click, kept for as long as the card
 * object lives (a board rebuild makes a fresh one, so the card's own setting
 * wins again). Same view-state pattern as the RSS card's active tab. */
const clickedFormat = new WeakMap<DashboardCard, CountdownFormat>();

/** The locale's countdown labels, in the shape the pure formatter wants. */
export function countdownLabels(): CountdownLabels {
	const c = t().countdown;
	return {
		year: c.year,
		month: c.month,
		day: c.day,
		hour: c.hour,
		minute: c.minute,
		second: c.second,
		short: c.short,
		now: c.now,
		ago: c.ago,
	};
}

/** Set an element's text only when it changed — a countdown ticks every
 * second, but a card showing days writes nothing between them. */
function textSetter(el: Element): (text: string) => void {
	let last: string | null = null;
	return (text) => {
		if (text === last) return;
		el.textContent = last = text;
	};
}

/** A cell's value as the blocks style prints it. */
function segmentJoin(segments: CountdownSegment[], short: boolean): string {
	return segments.map((s) => `${s.value} ${short ? s.short : s.label}`).join(", ");
}

/** The month band and weekday on a calendar-page style, from the target. */
function calendarPage(target: Date): { month: string; day: string; weekday: string } {
	return {
		month: new Intl.DateTimeFormat(undefined, { month: "short" }).format(target).toUpperCase(),
		day: String(target.getDate()),
		weekday: new Intl.DateTimeFormat(undefined, { weekday: "short" }).format(target).toUpperCase(),
	};
}

/** What a style built once, and what the tick rewrites. */
interface CountdownChrome {
	/** Rewrite the countdown itself. */
	paint: (parts: CountdownParts, format: CountdownFormat, labels: CountdownLabels) => void;
}

function buildBig(wrap: HTMLElement): CountdownChrome {
	const main = wrap.createDiv("hearth-cd-main");
	const value = textSetter(main.createDiv("hearth-cd-value"));
	const unit = textSetter(main.createDiv("hearth-cd-unit"));
	const rest = textSetter(wrap.createDiv("hearth-cd-rest"));
	return {
		paint(parts, format, labels) {
			const segments = countdownSegments(parts, format, labels);
			const primary = segments[0];
			value(primary.value);
			unit(primary.label);
			rest(segmentJoin(segments.slice(1), true));
		},
	};
}

function buildBlocks(wrap: HTMLElement): CountdownChrome {
	const row = wrap.createDiv("hearth-cd-blocks");
	let signature = "";
	let cells: { num: (text: string) => void; unit: (text: string) => void }[] = [];
	return {
		paint(parts, format, labels) {
			const segments = countdownSegments(parts, format, labels, true);
			const next = segments.map((s) => s.unit).join("|");
			if (next !== signature) {
				signature = next;
				row.empty();
				cells = segments.map((segment) => {
					const tile = row.createDiv(`hearth-cd-tile is-${segment.unit}`);
					const num = textSetter(tile.createDiv("hearth-cd-tile-num"));
					const unit = textSetter(tile.createDiv("hearth-cd-tile-unit"));
					unit(segment.short);
					return { num, unit };
				});
			}
			segments.forEach((segment, i) => cells[i]?.num(segment.value));
		},
	};
}

function buildCalendar(wrap: HTMLElement, target: Date): CountdownChrome {
	const page = calendarPage(target);
	const sheet = wrap.createDiv("hearth-cd-sheet");
	sheet.createDiv({ cls: "hearth-cd-sheet-month", text: page.month });
	sheet.createDiv({ cls: "hearth-cd-sheet-day", text: page.day });
	sheet.createDiv({ cls: "hearth-cd-sheet-weekday", text: page.weekday });
	const line = textSetter(wrap.createDiv("hearth-cd-line"));
	return {
		paint(parts, format, labels) {
			line(formatCountdown(parts, format, labels));
		},
	};
}

function buildMinimal(wrap: HTMLElement): CountdownChrome {
	const line = textSetter(wrap.createDiv("hearth-cd-line"));
	return {
		paint(parts, format, labels) {
			line(formatCountdown(parts, format, labels));
		},
	};
}

export function renderCountdown(
	view: CardHost,
	card: DashboardCard,
	body: HTMLElement,
	component: Component,
): void {
	const cfg = card.countdown ?? {};
	const labels = countdownLabels();
	const style: CountdownStyle = cfg.style ?? "big";
	const target = parseCountdownTarget(cfg.target);

	body.addClass("hearth-countdown-host");
	const wrap = body.createDiv(`hearth-countdown is-style-${style}`);
	const label = cfg.label?.trim();
	if (label) wrap.createDiv({ cls: "hearth-cd-label", text: label });

	if (!target) {
		// An empty card says what it wants rather than ticking at zero.
		wrap.addClass("is-empty");
		wrap.createDiv({ cls: "hearth-cd-empty", text: t().countdown.noTarget });
		wrap.createDiv({ cls: "hearth-cd-empty-hint", text: t().countdown.noTargetHint });
		return;
	}

	const chrome =
		style === "blocks"
			? buildBlocks(wrap)
			: style === "calendar"
				? buildCalendar(wrap, target)
				: style === "minimal"
					? buildMinimal(wrap)
					: buildBig(wrap);

	// When the countdown is up or past, every style says it in words, in the
	// locale's own order ("3 days ago", "vor 3 Tagen") rather than splitting a
	// value and a unit that only English orders that way.
	const past = textSetter(wrap.createDiv("hearth-cd-past"));
	if (cfg.showTarget !== false) {
		wrap.createDiv({ cls: "hearth-cd-target", text: formatCountdownTarget(target) });
	}

	const motion = motionAllowed(view.plugin.settings);
	let chosen = clickedFormat.get(card) ?? cfg.format ?? "auto";

	const paint = () => {
		const format = effectiveCountdownFormat(chosen, motion);
		const now = new Date();
		const parts = countdownParts(now, target);
		wrap.toggleClass("is-now", parts.isNow);
		wrap.toggleClass("is-past", parts.remaining < 0 && !parts.isNow);
		if (parts.isNow) past(labels.now);
		else if (parts.remaining < 0) past(formatCountdown(parts, format, labels));
		chrome.paint(parts, format, labels);
	};
	paint();

	if (timersAllowed(view.plugin.settings)) {
		component.registerInterval(window.setInterval(paint, 1000));
	}

	if (cfg.clickSwitch && !view.arrangeMode) {
		const cycle = () => {
			const index = COUNTDOWN_FORMATS.indexOf(chosen);
			chosen = COUNTDOWN_FORMATS[(index + 1) % COUNTDOWN_FORMATS.length];
			clickedFormat.set(card, chosen);
			paint();
		};
		wrap.addClass("is-clickable");
		wrap.setAttribute("role", "button");
		wrap.setAttribute("tabindex", "0");
		wrap.setAttribute("aria-label", t().editors.countdown.clickSwitch);
		wrap.addEventListener("click", cycle);
		wrap.addEventListener("keydown", (event) => {
			if (event.key !== "Enter" && event.key !== " ") return;
			event.preventDefault();
			cycle();
		});
	}
}

export function countdownEditor(ctx: CardEditorContext, containerEl: HTMLElement): void {
	const cfg = (ctx.card.countdown ??= {});

	new Setting(containerEl)
		.setName(t().editors.countdown.label)
		.setDesc(t().editors.countdown.labelDesc)
		.addText((text) =>
			text
				.setPlaceholder(t().editors.countdown.labelPlaceholder)
				.setValue(cfg.label ?? "")
				.onChange((value) => {
					cfg.label = value.trim() || undefined;
					ctx.opts.save();
				}),
		);

	const targetSetting = new Setting(containerEl)
		.setName(t().editors.countdown.target)
		.setDesc(t().editors.countdown.targetDesc)
		.addText((text) => {
			// Obsidian's text component is a plain <input>; the browser's own
			// date-and-time picker beats a format the user has to remember.
			text.inputEl.type = "datetime-local";
			text.inputEl.step = "60";
			text.setValue(countdownTargetValue(parseCountdownTarget(cfg.target)));
			text.onChange((value) => {
				if (!value.trim()) {
					cfg.target = undefined;
					ctx.opts.save();
					return;
				}
				const normalized = normalizeCountdownTarget(value);
				if (!normalized) return; // still being typed, or not a real date
				cfg.target = normalized;
				ctx.opts.save();
			});
		});
	if (cfg.target) {
		targetSetting.addButton((button) =>
			button
				.setButtonText(t().editors.countdown.clearTarget)
				.setTooltip(t().editors.countdown.clearTargetDesc)
				.onClick(() => {
					cfg.target = undefined;
					ctx.opts.save();
					ctx.requestRender();
				}),
		);
	}

	const styleLabels: Record<CountdownStyle, string> = {
		big: t().editors.countdown.styleBig,
		blocks: t().editors.countdown.styleBlocks,
		calendar: t().editors.countdown.styleCalendar,
		minimal: t().editors.countdown.styleMinimal,
	};
	new Setting(containerEl)
		.setName(t().editors.countdown.style)
		.setDesc(t().editors.countdown.styleDesc)
		.addDropdown((dropdown) => {
			for (const style of COUNTDOWN_STYLES) dropdown.addOption(style, styleLabels[style]);
			dropdown.setValue(cfg.style ?? "big").onChange((value) => {
				cfg.style = value as CountdownStyle;
				ctx.opts.save();
				ctx.requestRender();
			});
		});

	const formatLabels: Record<CountdownFormat, string> = {
		auto: t().editors.countdown.formatAuto,
		monthsDays: t().editors.countdown.formatMonthsDays,
		daysHours: t().editors.countdown.formatDaysHours,
		daysHoursMinutes: t().editors.countdown.formatDaysHoursMinutes,
		full: t().editors.countdown.formatFull,
	};
	new Setting(containerEl)
		.setName(t().editors.countdown.format)
		.setDesc(t().editors.countdown.formatDesc)
		.addDropdown((dropdown) => {
			for (const format of COUNTDOWN_FORMATS) dropdown.addOption(format, formatLabels[format]);
			dropdown.setValue(cfg.format ?? "auto").onChange((value) => {
				cfg.format = value as CountdownFormat;
				ctx.opts.save();
				ctx.requestRender();
			});
		});

	new Setting(containerEl).setName(t().editors.countdown.showTarget).addToggle((toggle) =>
		toggle.setValue(cfg.showTarget !== false).onChange((value) => {
			cfg.showTarget = value;
			ctx.opts.save();
			ctx.requestRender();
		}),
	);

	new Setting(containerEl)
		.setName(t().editors.countdown.clickSwitch)
		.setDesc(t().editors.countdown.clickSwitchDesc)
		.addToggle((toggle) =>
			toggle.setValue(cfg.clickSwitch === true).onChange((value) => {
				cfg.clickSwitch = value;
				ctx.opts.save();
				ctx.requestRender();
			}),
		);
}

/** A live countdown to a date and time the card holds. */
export const countdownCard: CardDefinition<"countdown"> = {
	kind: "countdown",
	templates: [
		{
			id: "countdown",
			name: "Countdown",
			icon: "hourglass",
			build: () => ({ kind: "countdown", title: "", w: 4, h: 2 }),
		},
	],
	render: (view, card, body, component) => renderCountdown(view, card, body, component),
	renderEditor: (container, ctx) => countdownEditor(ctx, container),
	cloneConfig: (source, copy) => {
		if (source.countdown) copy.countdown = { ...source.countdown };
	},
	expressive: true,
	liveness: { mode: "static" },
};
