import { describe, expect, it } from "vitest";
import "../src/cards";
import { setCheckboxSymbol } from "../src/cards/tasks";

async function move(line: string, text: string) {
	let saved = line;
	const vault = { read: async () => saved, modify: async (_f: unknown, c: string) => void (saved = c) };
	const ok = await setCheckboxSymbol({ app: { vault } } as never, { file: {}, line: 0, text } as never, "/", false, false);
	return { ok, saved };
}

describe("setCheckboxSymbol with inline tags", () => {
	it("moves a tagged task and keeps its tag", async () => {
		expect(await move("- [ ] Write report #日常事务", "Write report")).toEqual({ ok: true, saved: "- [/] Write report #日常事务" });
	});
	it("still refuses a line whose text changed", async () => {
		expect((await move("- [ ] Other #work", "Write report")).ok).toBe(false);
	});
});
