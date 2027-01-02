import { describe, expect, test } from "vitest";
import { setCheckboxLineSymbol, withDoneDate } from "../src/checkboxtasks";

describe("withDoneDate", () => {
	test("preserves a full-width space before a trailing inline tag", () => {
		const line = "买牛奶　#日常事务";
		expect(withDoneDate(line, false, "2026-01-01")).toBe(line);
	});

	test("stamps and clears the done date without touching other spacing", () => {
		const line = "买牛奶　#日常事务";
		expect(withDoneDate(line, true, "2026-01-01")).toBe("买牛奶　#日常事务 ✅ 2026-01-01");
		expect(withDoneDate("task ✅ 2025-12-31 #home", false, "2026-01-01")).toBe("task #home");
	});
});

describe("setCheckboxLineSymbol", () => {
	test("round-trips a tagged line byte for byte when moving columns", () => {
		const line = "- [ ] 买牛奶　#日常事务";
		const moved = setCheckboxLineSymbol(line, "/", null);
		expect(moved).toBe("- [/] 买牛奶　#日常事务");
		// Moving back must reproduce the original line exactly, so the
		// post-write file matches the pre-move snapshot (#559).
		expect(setCheckboxLineSymbol(moved, " ", null)).toBe(line);
	});

	test("stamps the done date while keeping the inline tag", () => {
		const moved = setCheckboxLineSymbol("- [ ] 买牛奶　#日常事务", "x", {
			done: true,
			today: "2026-01-01",
		});
		expect(moved).toBe("- [x] 买牛奶　#日常事务 ✅ 2026-01-01");
	});
});