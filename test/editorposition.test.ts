import { afterEach, describe, expect, it, vi } from "vitest";
import {
	captureEditorPosition,
	forgetEditorPosition,
	rememberedEditorPosition,
	rememberEditorPosition,
	restoreEditorPosition,
} from "../src/editorposition";

/** A fake editor: the slice of `Editor` the position module reads/writes. */
function fakeEditor(scroll: { top: number; left: number }, cursor: { line: number; ch: number }) {
	return {
		getScrollInfo: vi.fn(() => scroll),
		getCursor: vi.fn(() => cursor),
		scrollTo: vi.fn(),
		setCursor: vi.fn(),
	};
}

afterEach(() => forgetEditorPosition("Notes/Today.md"));

describe("captureEditorPosition", () => {
	it("reads scroll and cursor off the editor", () => {
		const editor = fakeEditor({ top: 412, left: 0 }, { line: 38, ch: 7 });
		expect(captureEditorPosition(editor)).toEqual({
			top: 412,
			left: 0,
			cursor: { line: 38, ch: 7 },
		});
	});

	it("copies the cursor rather than holding the editor's object", () => {
		const cursor = { line: 1, ch: 2 };
		const snapshot = captureEditorPosition(fakeEditor({ top: 0, left: 0 }, cursor));
		cursor.line = 99;
		expect(snapshot.cursor.line).toBe(1);
	});
});

describe("rememberedEditorPosition", () => {
	it("round-trips a snapshot under its path", () => {
		const snapshot = { top: 100, left: 0, cursor: { line: 5, ch: 1 } };
		rememberEditorPosition("Notes/Today.md", snapshot);
		expect(rememberedEditorPosition("Notes/Today.md")).toEqual(snapshot);
	});

	it("is undefined for a path never captured", () => {
		expect(rememberedEditorPosition("Never/seen.md")).toBeUndefined();
	});

	it("ignores a blank path", () => {
		const snapshot = { top: 100, left: 0, cursor: { line: 5, ch: 1 } };
		rememberEditorPosition("", snapshot);
		expect(rememberedEditorPosition("")).toBeUndefined();
	});

	it("a later capture replaces the earlier spot", () => {
		rememberEditorPosition("Notes/Today.md", { top: 10, left: 0, cursor: { line: 1, ch: 0 } });
		rememberEditorPosition("Notes/Today.md", { top: 20, left: 0, cursor: { line: 2, ch: 0 } });
		expect(rememberedEditorPosition("Notes/Today.md")?.top).toBe(20);
	});

	it("forgetting drops the spot", () => {
		rememberEditorPosition("Notes/Today.md", { top: 10, left: 0, cursor: { line: 1, ch: 0 } });
		forgetEditorPosition("Notes/Today.md");
		expect(rememberedEditorPosition("Notes/Today.md")).toBeUndefined();
	});
});

describe("restoreEditorPosition", () => {
	it("puts the remembered scroll and cursor back, in that order", () => {
		const editor = fakeEditor({ top: 0, left: 0 }, { line: 0, ch: 0 });
		restoreEditorPosition(editor, { top: 412, left: 3, cursor: { line: 38, ch: 7 } });
		expect(editor.scrollTo).toHaveBeenCalledWith(3, 412);
		expect(editor.setCursor).toHaveBeenCalledWith({ line: 38, ch: 7 });
		expect(editor.scrollTo.mock.invocationCallOrder[0]).toBeLessThan(
			editor.setCursor.mock.invocationCallOrder[0],
		);
	});

	it("does nothing without a snapshot (first mount of a file)", () => {
		const editor = fakeEditor({ top: 0, left: 0 }, { line: 0, ch: 0 });
		restoreEditorPosition(editor, undefined);
		expect(editor.scrollTo).not.toHaveBeenCalled();
		expect(editor.setCursor).not.toHaveBeenCalled();
	});

	it("does nothing without an editor", () => {
		expect(() =>
			restoreEditorPosition(null, { top: 1, left: 0, cursor: { line: 0, ch: 0 } }),
		).not.toThrow();
		expect(() =>
			restoreEditorPosition(undefined, { top: 1, left: 0, cursor: { line: 0, ch: 0 } }),
		).not.toThrow();
	});
});
