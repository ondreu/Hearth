/**
 * @vitest-environment jsdom
 *
 * Custom task fields reading the line metadata (#518.5): the Note chip naming
 * the file a task lives in, and the When-empty label drawing a chip where a
 * field drew nothing. Mounted through the real card render so the fallback and
 * click wiring are exercised, not just the pure helpers in taskfields.test.ts.
 */
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { TFile } from "obsidian";
import { installObsidianDom } from "./support/obsidian-dom";

installObsidianDom();

vi.mock("../src/opener", async (importOriginal) => ({
	...(await importOriginal<Record<string, unknown>>()),
	openFile: vi.fn(async () => {}),
}));

let tasks: typeof import("../src/cards/tasks");
let opener: typeof import("../src/opener");
let types: typeof import("../src/types");

beforeAll(async () => {
	await import("../src/cards/index");
	tasks = await import("../src/cards/tasks");
	opener = await import("../src/opener");
	types = await import("../src/types");
});

beforeEach(() => {
	document.body.empty();
	vi.clearAllMocks();
});

const fileAt = (path: string): TFile => {
	const file = new TFile();
	(file as { path: string }).path = path;
	(file as { basename: string }).basename = path.split("/").pop()?.replace(/\.md$/, "") ?? path;
	(file as { stat: unknown }).stat = { ctime: 0 };
	return file;
};

/** A stand-in view exposing what this card path reads. */
function viewWith(files: Record<string, string>) {
	const fileObjs = Object.entries(files).map(([path]) => fileAt(path));
	const contents = new Map(Object.entries(files));
	return {
		app: {
			plugins: { enabledPlugins: new Set<string>(), plugins: {} },
			vault: {
				getMarkdownFiles: () => fileObjs,
				cachedRead: async (file: TFile) => contents.get((file as unknown as { path: string }).path) ?? "",
				read: async (file: TFile) => contents.get((file as unknown as { path: string }).path) ?? "",
				modify: async () => {},
				getAbstractFileByPath: (path: string) => fileObjs.find((f) => (f as unknown as { path: string }).path === path) ?? null,
			},
			metadataCache: {
				getFileCache: () => ({ listItems: [{ task: " " }] }),
				getFirstLinkpathDest: () => null,
			},
			commands: { listCommands: [] },
			fileManager: { processFrontMatter: async () => {} },
		},
		plugin: { settings: structuredClone(types.DEFAULT_SETTINGS), saveData: vi.fn(async () => {}) },
		arrangeMode: false,
	} as never;
}

const flush = async () => {
	for (let i = 0; i < 10; i++) await Promise.resolve();
	await new Promise((r) => window.setTimeout(r, 0));
};

describe("custom task fields reading line metadata", () => {
	it("draws a Normal chip only where the priority field drew nothing", async () => {
		const view = viewWith({
			"Notes/Tasks.md": "- [ ] plain 📅 2026-11-20\n- [ ] urgent one ⏫ 📅 2026-11-20\n",
		});
		const card = {
			kind: "tasks",
			title: "Tasks",
			tasks: {
				source: "checkbox",
				taskFieldsEnabled: true,
				taskFields: [
					{
						id: "p",
						name: "Priority",
						display: "pill",
						keys: [{ source: "builtin:priority", emptyLabel: "Normal" }],
					},
				],
			},
		} as never;
		const body = document.body.createDiv();
		tasks.renderTasks(view, card, body);
		await flush();

		const chips = Array.from(body.querySelectorAll(".hearth-task-chip")).filter((el) =>
			el.textContent?.includes("Normal"),
		);
		// One Normal chip for the unmarked task; the ⏫ task draws its own chip.
		expect(chips).toHaveLength(1);
		expect(body.querySelectorAll(".hearth-task-priority")).toHaveLength(1);
	});

	it("draws a note chip naming the file, opening it on click instead of a picker", async () => {
		const view = viewWith({
			"Notes/Tasks.md": "- [ ] plain 📅 2026-11-20\n",
		});
		const card = {
			kind: "tasks",
			title: "Tasks",
			tasks: {
				source: "checkbox",
				taskFieldsEnabled: true,
				taskFields: [{ id: "n", name: "Note", keys: [{ source: "builtin:note" }] }],
			},
		} as never;
		const body = document.body.createDiv();
		tasks.renderTasks(view, card, body);
		await flush();

		const chip = body.querySelector(".hearth-task-note");
		expect(chip).not.toBeNull();
		expect(chip?.textContent).toContain("Tasks");
		expect(chip?.getAttribute("title")).toBe("Notes/Tasks.md");
		// Display-only: never the value-picker affordance of an editable chip.
		expect(chip?.classList.contains("is-editable")).toBe(false);

		(chip as HTMLElement).click();
		await flush();
		expect(opener.openFile).toHaveBeenCalledTimes(1);
		const [, file] = vi.mocked(opener.openFile).mock.calls[0];
		expect((file as unknown as { path: string }).path).toBe("Notes/Tasks.md");
	});

	it("draws each tag with its hash and each dependency as its own chip", async () => {
		const view = viewWith({
			"Notes/Tasks.md": "- [ ] ship it 🆔 abc ⛔ def1,def2 📅 2026-11-20 #home\n",
		});
		const card = {
			kind: "tasks",
			title: "Tasks",
			tasks: {
				source: "checkbox",
				taskFieldsEnabled: true,
				taskFields: [
					{ id: "t", name: "Tags", keys: [{ source: "builtin:tags" }] },
					{ id: "d", name: "Deps", keys: [{ source: "builtin:dependsOn" }] },
				],
			},
		} as never;
		const body = document.body.createDiv();
		tasks.renderTasks(view, card, body);
		await flush();

		expect(body.textContent).toContain("#home");
		expect(body.textContent).toContain("def1");
		expect(body.textContent).toContain("def2");
	});
});
