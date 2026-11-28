import { describe, expect, it } from "vitest";
import {
	checkboxTaskEvents,
	checkboxTaskMeta,
	fencedLineMask,
	parseCheckboxTask,
	parseCheckboxTasks,
	readEmojiField,
	setCheckboxLineSymbol,
	stripTaskMetadata,
	type CheckboxLayerOptions,
} from "../src/checkboxtasks";
import { taskNotesMeta } from "../src/tasknotes";

/** vitest forces TZ=UTC (see vitest.config.ts), so local midnight is UTC. */
const day = (iso: string): number => new Date(`${iso}T00:00:00Z`).getTime();

const layers = (overrides: Partial<CheckboxLayerOptions> = {}): CheckboxLayerOptions => ({
	scheduled: true,
	due: true,
	completed: true,
	color: "#111111",
	dueColor: "",
	...overrides,
});

describe("parseCheckboxTask", () => {
	it("reads the Tasks-format dates, priority and a clean title", () => {
		const task = parseCheckboxTask("a.md", 3, "- [ ] Pay [[Bills/Rent|rent]] #home ⏫ 📅 2026-10-01 ⏳ 2026-09-28");
		expect(task).toMatchObject({
			path: "a.md",
			line: 3,
			title: "Pay rent",
			status: " ",
			done: false,
			due: "2026-10-01",
			scheduled: "2026-09-28",
			priority: "⏫",
			recurrence: null,
		});
	});

	it("skips undated tasks and non-task lines", () => {
		expect(parseCheckboxTask("a.md", 0, "- [ ] No date")).toBeNull();
		expect(parseCheckboxTask("a.md", 0, "- Plain 📅 2026-10-01")).toBeNull();
		expect(parseCheckboxTask("a.md", 0, "- [ ] ")).toBeNull();
	});

	it("treats x and cancelled as done, other statuses as open", () => {
		expect(parseCheckboxTask("a.md", 0, "- [x] A 📅 2026-10-01")?.done).toBe(true);
		expect(parseCheckboxTask("a.md", 0, "- [-] A 📅 2026-10-01")?.done).toBe(true);
		expect(parseCheckboxTask("a.md", 0, "- [/] A 📅 2026-10-01")?.done).toBe(false);
	});

	it("reads recurrence and the done date", () => {
		const task = parseCheckboxTask("a.md", 0, "  * [ ] Water 🔁 every week 📅 2026-10-01 ✅ 2026-09-24");
		expect(task?.recurrence).toBe("every week");
		expect(task?.doneDate).toBe("2026-09-24");
	});


	it("hides the Tasks 7.4 id, depends-on and on-completion markers", () => {
		const task = parseCheckboxTask("a.md", 0, "- [ ] Ship release 🆔 abc-123 ⛔ def-456 🏁 keep 📅 2026-12-01");
		expect(task).toMatchObject({ title: "Ship release", due: "2026-12-01" });
	});

	it("reads the id, depends-on, on-completion, created and cancelled markers", () => {
		const task = parseCheckboxTask(
			"a.md",
			0,
			"- [ ] Ship it 🆔 abc ⛔ def1,def2 🏁 keep ➕ 2026-01-01 ❌ 2026-02-02 📅 2026-03-01",
		);
		expect(task).toMatchObject({
			id: "abc",
			dependsOn: ["def1", "def2"],
			onCompletion: "keep",
			createdDate: "2026-01-01",
			cancelledDate: "2026-02-02",
			due: "2026-03-01",
		});
	});

	it("cuts a trailing hashtag off the id, depends-on and on-completion", () => {
		expect(parseCheckboxTask("a.md", 0, "- [ ] x ⛔ def1 #home 📅 2026-10-01")?.dependsOn).toEqual(["def1"]);
		expect(parseCheckboxTask("a.md", 0, "- [ ] x 🆔 abc #home 📅 2026-10-01")?.id).toBe("abc");
		expect(parseCheckboxTask("a.md", 0, "- [ ] x 🏁 keep #home 📅 2026-10-01")?.onCompletion).toBe("keep");
	});

	it("cuts a trailing hashtag off the created and cancelled dates", () => {
		const task = parseCheckboxTask(
			"a.md",
			0,
			"- [ ] x ➕ 2026-01-01 #home ❌ 2026-02-02 #home 📅 2026-03-01",
		);
		expect(task?.createdDate).toBe("2026-01-01");
		expect(task?.cancelledDate).toBe("2026-02-02");
	});

	it("treats a marker followed only by a tag as absent", () => {
		expect(parseCheckboxTask("a.md", 0, "- [ ] x 🆔 #home 📅 2026-10-01")?.id).toBeNull();
		expect(parseCheckboxTask("a.md", 0, "- [ ] x ⛔ #home 📅 2026-10-01")?.dependsOn).toEqual([]);
	});

	it("stops an id value at the next marker instead of swallowing it", () => {
		// Without 🆔 ⛔ 🏁 in the marker class the 📅 value would run on into
		// them and stop parsing as a date at all.
		const task = parseCheckboxTask("a.md", 0, "- [ ] Ship it 📅 2026-03-01 🆔 abc ⛔ def");
		expect(task?.due).toBe("2026-03-01");
		expect(task?.id).toBe("abc");
		expect(task?.dependsOn).toEqual(["def"]);
	});

	it("leaves the new markers absent when the line has none", () => {
		const task = parseCheckboxTask("a.md", 0, "- [ ] Pay rent 📅 2026-10-01");
		expect(task).toMatchObject({
			id: null,
			dependsOn: [],
			onCompletion: null,
			createdDate: null,
			cancelledDate: null,
		});
	});
});

describe("parseCheckboxTasks", () => {
	it("keeps line numbers and skips fenced code", () => {
		const note = [
			"# Todo",
			"- [ ] One 📅 2026-10-01",
			"```",
			"- [ ] Not a task 📅 2026-10-01",
			"```",
			"- [ ] Two ⏳ 2026-10-02",
		].join("\n");
		expect(parseCheckboxTasks("a.md", note).map((t) => [t.title, t.line])).toEqual([
			["One", 1],
			["Two", 5],
		]);
	});
});

describe("checkboxTaskEvents", () => {
	const windowStart = day("2026-09-01");
	const windowEnd = day("2026-11-01");

	it("draws one all-day entry per date, once when both fall on the same day", () => {
		const tasks = parseCheckboxTasks(
			"a.md",
			["- [ ] Split ⏳ 2026-09-28 📅 2026-10-01", "- [ ] Same ⏳ 2026-10-05 📅 2026-10-05"].join("\n"),
		);
		const events = checkboxTaskEvents(tasks, layers({ dueColor: "#ff0000" }), windowStart, windowEnd);
		expect(events.map((e) => [e.summary, e.start, e.allDay])).toEqual([
			["Split", day("2026-09-28"), true],
			["Split", day("2026-10-01"), true],
			["Same", day("2026-10-05"), true],
		]);
		const due = checkboxTaskMeta(taskNotesMeta(events[1]));
		expect(due).toMatchObject({ kind: "due", line: 0, color: "#ff0000", dayKey: "2026-10-01" });
	});

	it("honours the layer toggles, the window and hidden completed tasks", () => {
		const tasks = parseCheckboxTasks(
			"a.md",
			["- [ ] A ⏳ 2026-09-28 📅 2026-10-01", "- [x] Done 📅 2026-10-02", "- [ ] Late 📅 2027-01-01"].join("\n"),
		);
		const events = checkboxTaskEvents(tasks, layers({ scheduled: false, completed: false }), windowStart, windowEnd);
		expect(events.map((e) => [e.summary, e.start])).toEqual([["A", day("2026-10-01")]]);
	});

	it("marks a recurring task done only on the day it was completed", () => {
		const tasks = parseCheckboxTasks("a.md", "- [ ] Water 🔁 every week 📅 2026-10-01 ✅ 2026-10-01");
		const [ev] = checkboxTaskEvents(tasks, layers(), windowStart, windowEnd);
		expect(taskNotesMeta(ev)).toMatchObject({ recurring: true, done: true });
	});
});

describe("shared emoji helpers", () => {
	it("read one field and strip them all", () => {
		expect(readEmojiField("Do it 📅 tomorrow ⏫", "📅")).toBe("tomorrow");
		expect(stripTaskMetadata("Do it 📅 2026-10-01 ⏫")).toBe("Do it");
	});


	it("stops a field at an id marker and strips the new markers", () => {
		expect(readEmojiField("Do it 📅 2026-12-01 🆔 abc-123", "📅")).toBe("2026-12-01");
		expect(stripTaskMetadata("Do it 🆔 abc-123 ⛔ def-456 🏁 keep 📅 2026-12-01")).toBe("Do it");
	});
});


describe("setCheckboxLineSymbol (issue #400)", () => {
	const today = "2026-10-17";

	it("keeps the space after the checkbox when stamping the done date", () => {
		expect(setCheckboxLineSymbol("- [ ] Item", "x", { done: true, today })).toBe("- [x] Item ✅ 2026-10-17");
	});

	it("keeps the space when the status is set without a done date", () => {
		expect(setCheckboxLineSymbol("- [x] Item ✅ 2026-10-01", "/", { done: false, today })).toBe("- [/] Item");
	});

	it("leaves the text untouched in plain mode", () => {
		expect(setCheckboxLineSymbol("  * [ ] Item  📅 2026-10-20", "x", null)).toBe("  * [x] Item  📅 2026-10-20");
	});

	it("returns null for a line that isn't a checkbox", () => {
		expect(setCheckboxLineSymbol("- Item", "x", null)).toBeNull();
	});
});

describe("fencedLineMask (issue #400)", () => {
	it("marks fences and their content, not the lines around them", () => {
		const lines = ["- [ ] real", "```md", "- [ ] example", "~~~", "```", "- [ ] also real"];
		expect(fencedLineMask(lines)).toEqual([false, true, true, true, true, false]);
	});

	it("closes only on a fence at least as long as the opener", () => {
		expect(fencedLineMask(["````", "```", "- [ ] x", "````", "- [ ] y"])).toEqual([true, true, true, true, false]);
	});
});
