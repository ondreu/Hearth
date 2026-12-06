import { describe, expect, it } from "vitest";
import {
	cssColorToHex,
	probeColorToHex,
	defaultMatrixPriorities,
	defaultMatrixImportance,
	groupByDeadlineQuadrant,
	groupByQuadrant,
	linePriorityValues,
	matrixArrangement,
	matrixAxisLabels,
	matrixDeadlineUrgent,
	matrixImportanceOf,
	matrixQuadrantForDeadline,
	matrixUrgentDays,
	MATRIX_DEFAULT_URGENT_DAYS,
	MATRIX_NO_PRIORITY,
	matrixMoveNeeded,
	matrixPriorityKey,
	matrixQuadrantFor,
	matrixWriteValue,
	resolveMatrixImportance,
	resolveTaskMatrix,
	sanitizeTaskMatrix,
	toggleMatrixImportance,
	toggleMatrixPriority,
	withQuadrantColor,
	withQuadrantLabel,
} from "../src/taskmatrix";

const LABELS = { do: "Do", schedule: "Schedule", delegate: "Delegate", eliminate: "Eliminate" };

/**
 * The Eisenhower matrix layout reuses the task's own priority: a quadrant is a
 * set of priorities, a drop writes the quadrant's first one. These pin the
 * mapping both ways, per source.
 */
describe("matrixPriorityKey", () => {
	it("compares line priorities by Tasks-plugin level, however written", () => {
		expect(matrixPriorityKey("⏫", "checkbox")).toBe("high");
		expect(matrixPriorityKey("High", "kanban")).toBe("high");
		expect(matrixPriorityKey("urgent", "checkbox")).toBe("high");
		expect(matrixPriorityKey("🔺", "checkbox")).toBe("highest");
	});

	it("compares TaskNotes priorities as written, ignoring case", () => {
		expect(matrixPriorityKey("Normal", "tasknotes")).toBe("normal");
		expect(matrixPriorityKey("normal", "tasknotes")).not.toBe(matrixPriorityKey("medium", "tasknotes"));
	});

	it("treats a missing priority as none", () => {
		expect(matrixPriorityKey(undefined, "checkbox")).toBe(MATRIX_NO_PRIORITY);
		expect(matrixPriorityKey("  ", "tasknotes")).toBe(MATRIX_NO_PRIORITY);
	});
});

describe("defaultMatrixPriorities", () => {
	it("gives the five Tasks levels one each, low and lowest to Eliminate", () => {
		expect(defaultMatrixPriorities(linePriorityValues())).toEqual({
			do: ["highest"],
			schedule: ["high"],
			delegate: ["medium"],
			eliminate: ["low", "lowest"],
		});
	});

	it("lets Eliminate take unprioritized tasks when there are too few levels", () => {
		expect(defaultMatrixPriorities(["high", "normal", "low"])).toEqual({
			do: ["high"],
			schedule: ["normal"],
			delegate: ["low"],
			eliminate: [MATRIX_NO_PRIORITY],
		});
	});
});

describe("resolveTaskMatrix", () => {
	it("fills defaults and keeps a deliberately empty quadrant empty", () => {
		const m = resolveTaskMatrix(
			{ quadrants: { delegate: { priorities: [] }, do: { label: "  Now  " } } },
			linePriorityValues(),
			LABELS,
			"checkbox",
		);
		expect(m.do).toEqual({ label: "Now", priorities: ["highest"] });
		expect(m.delegate.priorities).toEqual([]);
		expect(m.eliminate.label).toBe("Eliminate");
		expect(m.showUnsorted).toBe(true);
	});

	it("gives a value claimed twice to the first quadrant only", () => {
		const m = resolveTaskMatrix(
			{ quadrants: { do: { priorities: ["high"] }, schedule: { priorities: ["⏫", "medium"] } } },
			linePriorityValues(),
			LABELS,
			"checkbox",
		);
		expect(m.do.priorities).toEqual(["high"]);
		expect(m.schedule.priorities).toEqual(["medium"]);
		// The default for Delegate (medium) is already taken.
		expect(m.delegate.priorities).toEqual([]);
	});
});

describe("quadrant placement and writes", () => {
	const m = resolveTaskMatrix(undefined, linePriorityValues(), LABELS, "checkbox");

	it("places tasks by priority, unclaimed ones nowhere", () => {
		expect(matrixQuadrantFor("🔺", m, "checkbox")).toBe("do");
		expect(matrixQuadrantFor("lowest", m, "checkbox")).toBe("eliminate");
		expect(matrixQuadrantFor(undefined, m, "checkbox")).toBeNull();
		expect(matrixQuadrantFor("banana", m, "checkbox")).toBeNull();
	});

	it("writes the quadrant's first value, clears for none, skips an empty one", () => {
		expect(matrixWriteValue(m, "eliminate")).toBe("low");
		const custom = resolveTaskMatrix(
			{ quadrants: { eliminate: { priorities: [MATRIX_NO_PRIORITY, "lowest"] }, delegate: { priorities: [] } } },
			linePriorityValues(),
			LABELS,
			"checkbox",
		);
		expect(matrixWriteValue(custom, "eliminate")).toBeNull();
		expect(matrixWriteValue(custom, "delegate")).toBeUndefined();
	});

	it("leaves a task alone when it is dropped where it already is", () => {
		expect(matrixMoveNeeded("lowest", m, "eliminate", "checkbox")).toBe(false);
		expect(matrixMoveNeeded("lowest", m, "do", "checkbox")).toBe(true);
		expect(matrixMoveNeeded(undefined, m, null, "checkbox")).toBe(false);
	});

	it("groups in order", () => {
		const items = [{ p: "high" }, { p: "" }, { p: "highest" }, { p: "⏫" }];
		const { quadrants, unsorted } = groupByQuadrant(items, (i) => i.p, m, "checkbox");
		expect(quadrants.schedule).toEqual([items[0], items[3]]);
		expect(quadrants.do).toEqual([items[2]]);
		expect(unsorted).toEqual([items[1]]);
	});
});

describe("toggleMatrixPriority", () => {
	const options = [...linePriorityValues(), MATRIX_NO_PRIORITY];
	const start = defaultMatrixPriorities(linePriorityValues());

	it("moves a value from its quadrant to the one it is turned on in", () => {
		const next = toggleMatrixPriority(start, "do", "high", options, "checkbox");
		expect(next.do).toEqual(["highest", "high"]);
		expect(next.schedule).toEqual([]);
	});

	it("keeps lists in option order, so the first is the highest", () => {
		const next = toggleMatrixPriority(start, "eliminate", "medium", options, "checkbox");
		expect(next.eliminate).toEqual(["medium", "low", "lowest"]);
	});

	it("turns a value off", () => {
		expect(toggleMatrixPriority(start, "eliminate", "low", options, "checkbox").eliminate).toEqual(["lowest"]);
	});
});

describe("sanitizeTaskMatrix", () => {
	it("keeps known shapes and drops the rest", () => {
		expect(
			sanitizeTaskMatrix({
				showUnsorted: false,
				quadrants: { do: { label: " Now ", priorities: ["high", 3, ""] }, bogus: { label: "x" }, schedule: "no" },
			}),
		).toEqual({ showUnsorted: false, quadrants: { do: { label: "Now", priorities: ["high"] } } });
		expect(sanitizeTaskMatrix({})).toBeUndefined();
		expect(sanitizeTaskMatrix("x")).toBeUndefined();
	});

	it("round-trips a quadrant colour, keeping only a trimmed non-empty string", () => {
		expect(
			sanitizeTaskMatrix({
				quadrants: {
					do: { color: "  #ff0000  ", label: "Now" },
					schedule: { color: 5 },
					delegate: { color: "" },
					eliminate: { color: "red" },
				},
			}),
		).toEqual({ quadrants: { do: { color: "#ff0000", label: "Now" }, eliminate: { color: "red" } } });
	});

	it("caps a stored colour at 64 chars so a crafted import cannot persist junk", () => {
		const fitting = `red${"x".repeat(61)}`;
		expect(fitting).toHaveLength(64);
		expect(sanitizeTaskMatrix({ quadrants: { do: { color: `  ${fitting}  ` } } })).toEqual({
			quadrants: { do: { color: fitting } },
		});
		expect(sanitizeTaskMatrix({ quadrants: { do: { color: `${fitting}y` } } })).toBeUndefined();
		expect(sanitizeTaskMatrix({ quadrants: { do: { color: "var(--my-brand)" } } })).toEqual({
			quadrants: { do: { color: "var(--my-brand)" } },
		});
	});
});

describe("deadline-driven urgency", () => {
	const matrix = resolveTaskMatrix(undefined, linePriorityValues(), LABELS, "checkbox");
	const importance = resolveMatrixImportance(undefined, matrix, "checkbox");

	it("defaults importance to the priority rows the matrix already has", () => {
		expect(defaultMatrixImportance(matrix, "checkbox")).toEqual({
			important: ["highest", "high"],
			notImportant: ["medium", "low", "lowest"],
		});
		expect(importance).toEqual(defaultMatrixImportance(matrix, "checkbox"));
	});

	it("keeps a configured group and falls back for the other", () => {
		expect(
			resolveMatrixImportance({ importance: { important: ["medium"] } }, matrix, "checkbox"),
		).toEqual({ important: ["medium"], notImportant: ["low", "lowest"] });
	});

	it("gives a priority claimed by both groups to the first only", () => {
		expect(
			resolveMatrixImportance(
				{ importance: { important: ["high"], notImportant: ["high", "low"] } },
				matrix,
				"checkbox",
			),
		).toEqual({ important: ["high"], notImportant: ["low"] });
	});

	it("toggles a priority between the two groups", () => {
		const next = toggleMatrixImportance(importance, "notImportant", "high", linePriorityValues(), "checkbox");
		expect(next.important).toEqual(["highest"]);
		expect(next.notImportant).toEqual(["high", "medium", "low", "lowest"]);
		expect(matrixImportanceOf("high", next, "checkbox")).toBe("notImportant");
		expect(matrixImportanceOf("banana", next, "checkbox")).toBeNull();
	});

	it("counts overdue, today and the last day of the window as urgent", () => {
		expect(matrixDeadlineUrgent("2026-12-03", "2026-12-04", 3)).toBe(true);
		expect(matrixDeadlineUrgent("2026-12-04", "2026-12-04", 3)).toBe(true);
		expect(matrixDeadlineUrgent("2026-12-07", "2026-12-04", 3)).toBe(true);
		expect(matrixDeadlineUrgent("2026-12-08", "2026-12-04", 3)).toBe(false);
	});

	it("treats a missing or unreadable deadline as not urgent", () => {
		expect(matrixDeadlineUrgent(null, "2026-12-04", 3)).toBe(false);
		expect(matrixDeadlineUrgent(undefined, "2026-12-04", 3)).toBe(false);
		expect(matrixDeadlineUrgent("someday", "2026-12-04", 3)).toBe(false);
		expect(matrixDeadlineUrgent("2026-12-04T10:00", "2026-12-04", 0)).toBe(true);
	});

	it("clamps the stored window and falls back to the default", () => {
		expect(matrixUrgentDays(undefined)).toBe(MATRIX_DEFAULT_URGENT_DAYS);
		expect(matrixUrgentDays({ urgentWithinDays: 7 })).toBe(7);
		expect(matrixUrgentDays({ urgentWithinDays: -5 })).toBe(0);
		expect(matrixUrgentDays({ urgentWithinDays: 900 })).toBe(365);
		expect(matrixUrgentDays({ urgentWithinDays: 2.6 })).toBe(3);
	});

	it("crosses importance with urgency into the four quadrants", () => {
		const today = "2026-12-04";
		expect(matrixQuadrantForDeadline("highest", "2026-12-05", importance, "checkbox", today, 3)).toBe("do");
		expect(matrixQuadrantForDeadline("highest", "2027-02-01", importance, "checkbox", today, 3)).toBe("schedule");
		expect(matrixQuadrantForDeadline("medium", "2026-12-05", importance, "checkbox", today, 3)).toBe("delegate");
		expect(matrixQuadrantForDeadline("medium", "2027-02-01", importance, "checkbox", today, 3)).toBe("eliminate");
		expect(matrixQuadrantForDeadline("medium", null, importance, "checkbox", today, 3)).toBe("eliminate");
		expect(matrixQuadrantForDeadline("banana", "2026-12-05", importance, "checkbox", today, 3)).toBeNull();
		expect(matrixQuadrantForDeadline(undefined, "2026-12-05", importance, "checkbox", today, 3)).toBeNull();
	});

	it("sends an unprioritized task to the group that claims no priority", () => {
		const mapped = resolveMatrixImportance(
			{ importance: { important: ["highest"], notImportant: ["none"] } },
			matrix,
			"checkbox",
		);
		expect(matrixQuadrantForDeadline(undefined, null, mapped, "checkbox", "2026-12-04", 3)).toBe("eliminate");
		expect(matrixQuadrantForDeadline(undefined, "2026-12-04", mapped, "checkbox", "2026-12-04", 3)).toBe("delegate");
	});

	it("groups tasks in order, unclaimed priorities in the unsorted strip", () => {
		const items = [
			{ p: "highest", d: "2026-12-04" },
			{ p: "highest", d: "2027-01-01" },
			{ p: "medium", d: "2027-01-01" },
			{ p: "banana", d: "2026-12-04" },
		];
		const { quadrants, unsorted } = groupByDeadlineQuadrant(
			items,
			(i) => i.p,
			(i) => i.d,
			importance,
			"checkbox",
			"2026-12-04",
			3,
		);
		expect(quadrants.do).toEqual([items[0]]);
		expect(quadrants.schedule).toEqual([items[1]]);
		expect(quadrants.eliminate).toEqual([items[2]]);
		expect(unsorted).toEqual([items[3]]);
	});

	it("keeps the deadline settings through sanitizing, within bounds", () => {
		expect(
			sanitizeTaskMatrix({
				urgencyFrom: "deadline",
				urgentWithinDays: 7.6,
				importance: { important: ["high", "  "], notImportant: ["low", 3] },
			}),
		).toEqual({
			urgencyFrom: "deadline",
			urgentWithinDays: 8,
			importance: { important: ["high"], notImportant: ["low"] },
		});
		expect(sanitizeTaskMatrix({ urgencyFrom: "someday", urgentWithinDays: -2 })).toEqual({ urgentWithinDays: 0 });
		expect(sanitizeTaskMatrix({ importance: {} })).toBeUndefined();
	});
});

describe("matrixArrangement", () => {
	it("is the classic matrix by default: urgent left, important on top", () => {
		expect(matrixArrangement(undefined)).toEqual({
			across: ["urgent", "notUrgent"],
			down: ["important", "notImportant"],
			cells: ["do", "schedule", "delegate", "eliminate"],
		});
	});

	it("puts urgent on the right", () => {
		const a = matrixArrangement({ urgentFirst: false });
		expect(a.across).toEqual(["notUrgent", "urgent"]);
		expect(a.cells).toEqual(["schedule", "do", "eliminate", "delegate"]);
	});

	it("puts important at the bottom", () => {
		expect(matrixArrangement({ importantFirst: false }).cells).toEqual(["delegate", "eliminate", "do", "schedule"]);
	});

	it("runs urgency down the rows, importance across", () => {
		const a = matrixArrangement({ urgency: "rows" });
		expect(a.across).toEqual(["important", "notImportant"]);
		expect(a.down).toEqual(["urgent", "notUrgent"]);
		expect(a.cells).toEqual(["do", "delegate", "schedule", "eliminate"]);
		expect(matrixArrangement({ urgency: "rows", urgentFirst: false, importantFirst: false }).cells).toEqual([
			"eliminate",
			"schedule",
			"delegate",
			"do",
		]);
	});

	it("keeps every quadrant exactly once in every arrangement", () => {
		for (const urgency of ["columns", "rows"] as const)
			for (const urgentFirst of [true, false])
				for (const importantFirst of [true, false]) {
					const cells = matrixArrangement({ urgency, urgentFirst, importantFirst }).cells;
					expect([...cells].sort()).toEqual(["delegate", "do", "eliminate", "schedule"]);
				}
	});
});

describe("names", () => {
	const defaults = { urgent: "Urgent", notUrgent: "Not urgent", important: "Important", notImportant: "Not important", unsorted: "Unsorted" };

	it("fills the user's axis names over the built-in ones", () => {
		expect(matrixAxisLabels({ axisLabels: { urgent: " Now ", unsorted: "  " } }, defaults)).toEqual({ ...defaults, urgent: "Now" });
	});

	it("sets and clears a quadrant name, keeping its priorities", () => {
		const named = withQuadrantLabel({ quadrants: { do: { priorities: ["high"] } } }, "do", " First ");
		expect(named.quadrants?.do).toEqual({ priorities: ["high"], label: "First" });
		expect(withQuadrantLabel(named, "do", "").quadrants?.do).toEqual({ priorities: ["high"] });
		expect(withQuadrantLabel({ quadrants: { do: { label: "x" } } }, "do", "")).toEqual({});
	});

	it("keeps the layout and the names through sanitizing", () => {
		expect(
			sanitizeTaskMatrix({ urgency: "rows", urgentFirst: false, importantFirst: "no", axisLabels: { urgent: "Now", bogus: "x", important: 3 } }),
		).toEqual({ urgency: "rows", urgentFirst: false, axisLabels: { urgent: "Now" } });
	});

	it("sets and clears a quadrant colour, keeping its other settings", () => {
		const coloured = withQuadrantColor({ quadrants: { do: { priorities: ["high"] } } }, "do", " #ff0000 ");
		expect(coloured.quadrants?.do).toEqual({ priorities: ["high"], color: "#ff0000" });
		expect(withQuadrantColor(coloured, "do", "").quadrants?.do).toEqual({ priorities: ["high"] });
		expect(withQuadrantColor({ quadrants: { do: { color: "#ff0000" } } }, "do", undefined)).toEqual({});
	});

	it("normalises theme and picker colours to picker hex", () => {
		expect(cssColorToHex("#f00")).toBe("#ff0000");
		expect(cssColorToHex("#FF0000")).toBe("#ff0000");
		expect(cssColorToHex("#ff000080")).toBe("#ff0000");
		expect(cssColorToHex("rgb(229, 72, 77)")).toBe("#e5484d");
		expect(cssColorToHex("RGBA(63, 140, 255, 0.5)")).toBe("#3f8cff");
		expect(cssColorToHex("rgb(229 72 77)")).toBe("#e5484d");
		expect(cssColorToHex("rgb(229 72 77 / 0.5)")).toBe("#e5484d");
		expect(cssColorToHex("rgb(100%, 0%, 0%)")).toBe("#ff0000");
		expect(cssColorToHex("rgb(100% 0% 0%)")).toBe("#ff0000");
		expect(cssColorToHex("var(--color-red)")).toBeUndefined();
		expect(cssColorToHex("nope")).toBeUndefined();
		expect(cssColorToHex("")).toBeUndefined();
	});

	it("leaves the probe unresolved without a document to attach to", () => {
		expect(probeColorToHex("red")).toBeUndefined();
		expect(probeColorToHex("red", undefined)).toBeUndefined();
	});
});
