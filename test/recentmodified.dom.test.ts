/**
 * @vitest-environment jsdom
 *
 * The Recently modified card (#531): the same file-list card as Recent files,
 * with the source swapped — `stat.mtime` order instead of open history. These
 * tests pin the order (newest first, name tie-break), the shared count and
 * type-filter behaviour, and that the card is wired into the registry with
 * the `vault` liveness that re-sorts it as notes are saved. That opening a
 * note does not move it is Obsidian's own guarantee (opens don't touch mtime);
 * what is asserted here is that the card reads mtime, never the open history.
 *
 * The render itself is exercised through the registry (`cardDefinition`),
 * not by importing `src/cards/recent` directly: that module imports
 * `../editors`, which imports the registry barrel, which imports it back —
 * a direct import would walk into a half-built registry (the cycle
 * `src/cards/README.md` warns about). Importing the barrel first, as the
 * registry test does, loads the whole graph in dependency order.
 */
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { TFile } from "obsidian";
import { installObsidianDom } from "./support/obsidian-dom";
import type { DashboardCard } from "../src/types";

let renderRecentlyModified: (
	view: never,
	card: DashboardCard,
	body: HTMLElement,
	component?: never,
) => void;
let byModifiedDesc: typeof import("../src/recentmodified").byModifiedDesc;

beforeAll(async () => {
	installObsidianDom();
	// The barrel first: it loads the registry (and, through it, every card
	// module) in an order that survives the editors cycle — see the header.
	const { CARD_DEFINITIONS } = await import("../src/cards");
	// `.render` is a method on the definition object; taking it unbound trips
	// the unbound-method lint, so call it through the definition below.
	const def = CARD_DEFINITIONS["recent-modified"];
	// `.bind` erases the precise signature to `any`; keep the typed render by
	// wrapping it in an arrow that calls it as a method.
	renderRecentlyModified = (view, card, body) =>
		def.render(view, card, body, undefined as never);
	({ byModifiedDesc } = await import("../src/recentmodified"));
});

afterEach(() => {
	document.body.empty();
});

interface FileSpec {
	path: string;
	mtime: number;
}

function fileAt({ path, mtime }: FileSpec): TFile {
	const file = new TFile();
	// The shim's TFile is an empty class, so these are plain own properties —
	// the same assignments the other card tests make. name/path/stat are the
	// three the card reads (order, label, mtime).
	Object.assign(file as unknown as Record<string, unknown>, {
		path,
		name: path.split("/").pop() ?? path,
		basename: (path.split("/").pop() ?? path).replace(/\.md$/, ""),
		extension: path.split(".").pop() ?? "",
		stat: { ctime: 0, mtime, size: 1 },
	});
	return file;
}

/** A stand-in view exposing exactly what the modified card reads. */
function viewWith(files: FileSpec[]) {
	const fileObjs = files.map(fileAt);
	return {
		app: {
			plugins: { enabledPlugins: new Set<string>(), plugins: {} },
			vault: { getFiles: () => fileObjs },
			metadataCache: { getFileCache: () => null },
			workspace: {},
		},
		plugin: { settings: {} },
	};
}

function draw(files: FileSpec[], card: Partial<DashboardCard> = {}): HTMLElement {
	const view = viewWith(files);
	const body = document.body.createDiv("hearth-card-body");
	const full = { id: "c", kind: "recent-modified", ...card } as DashboardCard;
	renderRecentlyModified(view as never, full, body);
	return body;
}

/** The row labels, in drawn order. */
const labels = (body: HTMLElement): string[] =>
	Array.from(body.querySelectorAll(".hearth-list-label")).map((el) => el.textContent ?? "");

describe("byModifiedDesc", () => {
	// The helper reads the flat `{name, mtime}` shape; the card flattens
	// `stat.mtime` onto it (see renderRecentlyModified). These pin the order
	// on that shape directly.
	const entry = (name: string, mtime: number) => ({ name, mtime });

	it("sorts newest first and never mutates its input", () => {
		const files = [entry("old.md", 100), entry("new.md", 300), entry("mid.md", 200)];
		expect(byModifiedDesc(files).map((f) => f.name)).toEqual(["new.md", "mid.md", "old.md"]);
		expect(files.map((f) => f.name)).toEqual(["old.md", "new.md", "mid.md"]);
	});

	it("breaks an mtime tie by natural name order, so renders are stable", () => {
		const files = [entry("b2.md", 100), entry("a10.md", 100), entry("a2.md", 100)];
		expect(byModifiedDesc(files).map((f) => f.name)).toEqual(["a2.md", "a10.md", "b2.md"]);
	});
});

describe("the Recently modified card", () => {
	it("lists the vault's files by modification time, newest first", () => {
		const body = draw([
			{ path: "old.md", mtime: 100 },
			{ path: "new.md", mtime: 300 },
			{ path: "mid.md", mtime: 200 },
		]);
		expect(labels(body)).toEqual(["new", "mid", "old"]);
	});

	it("honours the fixed count, and the default when none is set", () => {
		const many = Array.from({ length: 12 }, (_, i) => ({
			path: `f${i}.md`,
			mtime: 1000 - i,
		}));
		expect(labels(draw(many, { count: 3 }))).toHaveLength(3);
		expect(labels(draw(many))).toHaveLength(8);
	});

	it("keeps only the selected file types, newest of those first", () => {
		const body = draw(
			[
				{ path: "note.md", mtime: 500 },
				{ path: "img.png", mtime: 400 },
				{ path: "newer.md", mtime: 600 },
			],
			{ recentTypes: ["markdown"] },
		);
		expect(labels(body)).toEqual(["newer", "note"]);
	});

	it("filters before it caps, so a filtered-out newest file doesn't eat a slot", () => {
		// The newest file overall is an image; with count 1 and markdown only,
		// the card must show the newest markdown file, not nothing.
		const body = draw(
			[
				{ path: "newest.png", mtime: 900 },
				{ path: "note.md", mtime: 500 },
			],
			{ count: 1, recentTypes: ["markdown"] },
		);
		expect(labels(body)).toEqual(["note"]);
	});

	it("shows its empty state in an empty vault", () => {
		const body = draw([]);
		expect(body.querySelector(".hearth-card-empty")).not.toBeNull();
		expect(labels(body)).toEqual([]);
	});
});

describe("the card's registration", () => {
	it("is a vault-liveness kind that redraws on everything but metadata", async () => {
		const { CARD_DEFINITIONS } = await import("../src/cards");
		const def = CARD_DEFINITIONS["recent-modified"];
		expect(def.liveness.mode).toBe("vault");
		if (def.liveness.mode === "vault") {
			const redraw = def.liveness.shouldRedraw ?? (() => true);
			const card = { id: "c", kind: "recent-modified" } as DashboardCard;
			const file = fileAt({ path: "a.md", mtime: 1 });
			expect(redraw(card, { kind: "modify", file })).toBe(true);
			expect(redraw(card, { kind: "create", file })).toBe(true);
			expect(redraw(card, { kind: "delete", file })).toBe(true);
			expect(redraw(card, { kind: "rename", file })).toBe(true);
			expect(redraw(card, { kind: "meta", file })).toBe(false);
		}
		expect(def.expressive).toBe(true);
	});
});
