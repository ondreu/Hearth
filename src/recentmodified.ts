/**
 * The Recently modified card's pure logic (#531): which files it lists, in
 * what order.
 *
 * No Obsidian imports — the card module ({@link "../cards/recent"}) turns the
 * vault's files into this shape and everything here works on plain data, so
 * the ordering rule is directly testable (see the "one exception, for tests"
 * note in `src/cards/README.md`). The card module importing `../editors.ts`
 * sits in a cycle with the registry barrel, so a test that imports the card
 * module directly would walk into a half-built registry; keeping the data-only
 * ordering here keeps it testable, and the TUI renderer shares it the same way.
 */
import { naturalCompare } from "./foldercontents";

/** The one field of a file the ordering reads: its name and modification time. */
export interface ModifiedEntry {
	/** File name, for the tie-break. The full path works too. */
	name: string;
	/** `stat.mtime` — Obsidian's content-modification timestamp, flattened by the caller. */
	mtime: number;
}

/**
 * Order files by last-modified time, newest first. Ties (files written in the
 * same millisecond, e.g. a bulk import) fall back to the natural name order so
 * the list is stable between renders — the same tie-break the folder card's
 * "Date modified" sort uses. Callers pass the file's full path as `name`, so
 * two same-named files in different folders still order lexically. The input
 * is not mutated.
 */
export function byModifiedDesc<T extends ModifiedEntry>(entries: readonly T[]): T[] {
	return [...entries].sort(
		(a, b) => b.mtime - a.mtime || naturalCompare(a.name, b.name),
	);
}
