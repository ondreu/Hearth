import type { EditorPosition } from "obsidian";

/** Where one hosted editor was left: its scroll offset and cursor, captured
 * when the leaf is torn down and handed back when a fresh one mounts the same
 * file. In memory only — a restart starts every editor at the top, like before. */
export interface EditorPositionSnapshot {
	/** Vertical scroll offset in pixels. */
	top: number;
	/** Horizontal scroll offset in pixels. */
	left: number;
	/** Cursor head, as the editor reported it. */
	cursor: EditorPosition;
}

/** The slice of Obsidian's `Editor` this module reads, so tests can pass a
 * fake instead of a CodeMirror instance. */
export interface EditorScrollSource {
	getScrollInfo(): { top: number; left: number };
	getCursor(side?: "from" | "to" | "head" | "anchor"): EditorPosition;
}

/** The slice of Obsidian's `Editor` this module writes, so tests can pass a
 * fake instead of a CodeMirror instance. */
export interface EditorScrollSink {
	scrollTo(x?: number | null, y?: number | null): void;
	setCursor(pos: EditorPosition | number, ch?: number): void;
}

/** In-memory position per file path. Keyed by path, not by card: the same
 * file hosted in two cards shares one remembered spot, which is what you'd
 * expect — it's the same document. */
const positions = new Map<string, EditorPositionSnapshot>();

/** Read an editor's current scroll and cursor so they can survive teardown. */
export function captureEditorPosition(editor: EditorScrollSource): EditorPositionSnapshot {
	const { top, left } = editor.getScrollInfo();
	const cursor = editor.getCursor();
	return { top, left, cursor: { line: cursor.line, ch: cursor.ch } };
}

/** Remember a position under its file path. A blank path remembers nothing. */
export function rememberEditorPosition(path: string, snapshot: EditorPositionSnapshot): void {
	if (!path) return;
	positions.set(path, snapshot);
}

/** The remembered position for a path, if any has been captured. */
export function rememberedEditorPosition(path: string): EditorPositionSnapshot | undefined {
	return positions.get(path);
}

/** Put a remembered position back into an editor, silently: no focus, no
 * `scrollIntoView` (which would drag every scrollable ancestor along). A null
 * sink or a missing file (deleted since) is a no-op — capture is best-effort. */
export function restoreEditorPosition(
	sink: EditorScrollSink | null | undefined,
	snapshot: EditorPositionSnapshot | undefined,
): void {
	if (!sink || !snapshot) return;
	sink.scrollTo(snapshot.left, snapshot.top);
	sink.setCursor(snapshot.cursor);
}

/** Forget a remembered position. Used for tests and when a file goes away, so
 * a re-created file of the same path doesn't resurrect a stale spot. */
export function forgetEditorPosition(path: string): void {
	positions.delete(path);
}
