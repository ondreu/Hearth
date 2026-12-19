import { describe, expect, it } from "vitest";
// The assertions below are the frozen "before" behavior and must not change
// across the refactor; only these import paths moved to the registry barrel.
import {
	CARD_CATEGORIES,
	CARD_DEFINITIONS,
	CARD_TEMPLATES,
	TEMPLATE_MENU_ORDER,
	cardDefinition,
	cloneCard,
	templateCategory,
	templateDescription,
	templateName,
	unmetRequirement,
} from "../src/cards";
import type { App } from "obsidian";
import type { DashboardCard } from "../src/types";

/**
 * Characterization tests for the card registry refactor (issue #103).
 *
 * They pin two behaviors:
 *   1. the "Add card" picker — every template's id, icon, category, dependency
 *      and build() output, in the exact order they are offered;
 *   2. cloneCard() deep-clones every nested config array/object, so mutating a
 *      copy never reaches the original. (The RSS config is the one addition
 *      over the old cloner, which missed it — a clone shared `rss.sources`
 *      with its original.)
 */

describe("CARD_TEMPLATES (add-card menu)", () => {
	it("offers every template, grouped in picker order, with the same build output", () => {
		const snapshot = CARD_TEMPLATES.map((tpl) => ({
			id: tpl.id,
			icon: tpl.icon,
			category: templateCategory(tpl.id),
			requires: tpl.requires?.name ?? null,
			build: tpl.build(),
		}));
		expect(snapshot).toEqual([
			// ---- Notes & files ----
			{ id: "note", icon: "file-text", category: "notes", requires: null, build: { kind: "embed", title: "Note", target: "", w: 6, h: 3 } },
			{ id: "daily", icon: "calendar", category: "notes", requires: null, build: { kind: "daily", w: 6, h: 4 } },
			{
				id: "periodic",
				icon: "calendar-range",
				category: "notes",
				requires: "Periodic Notes",
				build: { kind: "periodic", periodic: { granularity: "week" }, w: 6, h: 4 },
			},
			{
				id: "journal",
				icon: "notebook-pen",
				category: "notes",
				requires: "Journals",
				build: { kind: "periodic", periodic: { source: "journals" }, w: 6, h: 4 },
			},
			{ id: "image", icon: "image", category: "notes", requires: null, build: { kind: "embed", title: "Image", target: "", w: 4, h: 3 } },
			{
				id: "slideshow",
				icon: "images",
				category: "notes",
				requires: null,
				build: { kind: "slideshow", title: "Slideshow", slideshow: { slides: [] }, w: 4, h: 3 },
			},
			{
				id: "slideshow-notes",
				icon: "file-text",
				category: "notes",
				requires: null,
				build: { kind: "slideshow", title: "Slideshow", slideshow: { slides: [], source: "notes" }, w: 5, h: 4 },
			},
			{ id: "canvas", icon: "layout-dashboard", category: "notes", requires: null, build: { kind: "embed", title: "Canvas", target: "", w: 6, h: 4 } },
			{ id: "excalidraw", icon: "pen-tool", category: "notes", requires: null, build: { kind: "embed", title: "Drawing", target: "", w: 6, h: 4 } },
			{ id: "base", icon: "database", category: "notes", requires: null, build: { kind: "embed", title: "Base", target: "", w: 6, h: 4 } },
			{ id: "recent", icon: "history", category: "notes", requires: null, build: { kind: "recent", title: "Recent", count: 8, w: 4, h: 3 } },
			{ id: "recent-modified", icon: "file-clock", category: "notes", requires: null, build: { kind: "recent-modified", title: "Recently modified", count: 8, w: 4, h: 3 } },
			{ id: "folder", icon: "folder-tree", category: "notes", requires: null, build: { kind: "folder", title: "Folder", folder: {}, w: 4, h: 4 } },
			{ id: "favorites", icon: "star", category: "notes", requires: null, build: { kind: "favorites", title: "Favorites", fileView: "list", w: 4, h: 3 } },
			{ id: "bookmarks", icon: "bookmark", category: "notes", requires: null, build: { kind: "bookmarks", title: "Bookmarks", w: 4, h: 3 } },

			// ---- Planning ----
			{ id: "tasks", icon: "list-todo", category: "planning", requires: null, build: { kind: "tasks", title: "Tasks", tasks: { matrix: { urgencyFrom: "deadline" } }, w: 4, h: 4 } },
			{ id: "schedule", icon: "calendar-range", category: "planning", requires: null, build: { kind: "schedule", title: "Calendar", schedule: {}, w: 8, h: 6 } },
			{ id: "calendar", icon: "calendar-days", category: "planning", requires: null, build: { kind: "calendar", title: "Calendar", w: 4, h: 4 } },
			{ id: "clock", icon: "clock", category: "planning", requires: null, build: { kind: "clock", title: "", w: 4, h: 2 } },
			{ id: "countdown", icon: "hourglass", category: "planning", requires: null, build: { kind: "countdown", title: "", w: 4, h: 2 } },

			// ---- Vault insight ----
			{ id: "search", icon: "search", category: "vault", requires: null, build: { kind: "search", title: "Query", savedSearch: { query: "" }, w: 4, h: 4 } },
			{ id: "searchbar", icon: "text-cursor-input", category: "vault", requires: null, build: { kind: "searchbar", title: "", searchBar: {}, w: 6, h: 1 } },
			{ id: "stats", icon: "bar-chart-3", category: "vault", requires: null, build: { kind: "stats", title: "Stats", w: 4, h: 2 } },
			{ id: "heatmap", icon: "activity", category: "vault", requires: null, build: { kind: "heatmap", title: "Activity", heatmap: {}, w: 6, h: 3 } },

			// ---- Tools ----
			// The launchpad-like cards are built on the scaled button style:
			// a card added today sizes its buttons as a fraction of itself. Cards
			// stored before that carry no `tileSizing` and keep the fixed style.
			{ id: "links", icon: "layout-grid", category: "tools", requires: null, build: { kind: "links", title: "Links", links: [], tileSizing: "scale", w: 6, h: 2 } },
			{ id: "text", icon: "pencil", category: "tools", requires: null, build: { kind: "text", title: "Notes", text: "", w: 4, h: 2 } },
			{ id: "calculator", icon: "calculator", category: "tools", requires: null, build: { kind: "calculator", title: "Calculator", calculator: {}, w: 4, h: 3 } },
			{ id: "web", icon: "globe", category: "tools", requires: null, build: { kind: "web", title: "Web", url: "", w: 6, h: 4 } },

			// ---- Integrations ----
			{
				id: "templater",
				icon: "file-plus-2",
				category: "integrations",
				requires: "Templater",
				build: { kind: "templater", title: "New note", templater: { items: [] }, tileSizing: "scale", w: 6, h: 2 },
			},
			{ id: "dataview", icon: "database", category: "integrations", requires: "Dataview", build: { kind: "dataview", title: "Dataview", dataview: {}, w: 6, h: 4 } },
			{ id: "datacore", icon: "database-zap", category: "integrations", requires: "Datacore", build: { kind: "datacore", title: "Datacore", datacore: {}, w: 6, h: 4 } },
			{
				id: "git",
				icon: "git-branch",
				category: "integrations",
				requires: "Git",
				build: { kind: "git", title: "Git", git: {}, w: 4, h: 4 },
			},
			{
				id: "jira",
				icon: "ticket",
				category: "integrations",
				requires: null,
				build: {
					kind: "jira",
					title: "Jira",
					jira: {
						apiBasePath: "/rest/api/latest",
						controls: ["status", "assignee", "priority", "issueType", "sprint", "fixVersion"],
						maxResults: 50,
						refreshMin: 0,
						cacheMin: 5,
					},
					w: 6,
					h: 5,
				},
			},
			{ id: "rss", icon: "rss", category: "integrations", requires: null, build: { kind: "rss", title: "RSS", rss: { sources: [] }, w: 4, h: 5 } },
			{
				id: "weather",
				icon: "cloud-sun",
				category: "integrations",
				requires: null,
				build: { kind: "weather", title: "Weather", weather: {}, w: 4, h: 3 },
			},
			{
				id: "market",
				icon: "trending-up",
				category: "integrations",
				requires: null,
				build: {
					kind: "market",
					title: "Markets",
					market: {
						items: [
							{ symbol: "^GSPC", provider: "yahoo", name: "S&P 500" },
							{ symbol: "EURUSD=X", provider: "yahoo", name: "EUR/USD" },
							{ symbol: "BTC-USD", provider: "yahoo", name: "Bitcoin" },
						],
					},
					w: 4,
					h: 3,
				},
			},
			{
				id: "tension",
				icon: "thermometer",
				category: "integrations",
				requires: null,
				build: { kind: "tension", title: "World tension", tension: {}, w: 3, h: 3 },
			},
			{
				id: "music-stereo",
				icon: "radio",
				category: "integrations",
				requires: "Stereo",
				build: {
					kind: "music",
					title: "Music",
					music: { source: "stereo", look: "cover" },
					w: 4,
					h: 4,
				},
			},
			{
				id: "operon-tasks",
				icon: "list-checks",
				category: "integrations",
				requires: "Operon",
				build: { kind: "operon", title: "Operon tasks", operon: { view: "list" }, w: 4, h: 4 },
			},
			{
				id: "operon-board",
				icon: "columns-3",
				category: "integrations",
				requires: "Operon",
				build: { kind: "operon", title: "Operon board", operon: { view: "board" }, w: 8, h: 5 },
			},
			{
				id: "operon-agenda",
				icon: "calendar-clock",
				category: "integrations",
				requires: "Operon",
				build: { kind: "operon", title: "Operon agenda", operon: { view: "agenda" }, w: 4, h: 5 },
			},
			{
				id: "operon-timer",
				icon: "timer",
				category: "integrations",
				requires: "Operon",
				build: { kind: "operon", title: "Operon timer", operon: { view: "timer" }, w: 3, h: 2 },
			},
			{
				id: "leaf",
				icon: "layout-panel-left",
				category: "integrations",
				requires: "Hostable side-panel views",
				build: { kind: "leaf", title: "Plugin view", leafView: {}, w: 5, h: 4 },
			},
			{
				id: "graph",
				icon: "git-fork",
				category: "integrations",
				requires: "Graph view",
				build: { kind: "leaf", title: "Graph", leafView: { viewType: "graph" }, w: 5, h: 5 },
			},
			{
				id: "taskchute",
				icon: "timer",
				category: "integrations",
				requires: "TaskChute Plus",
				build: { kind: "taskchute", title: "TaskChute", taskchute: {}, w: 5, h: 7 },
			},
			{
				id: "taskchute-overview",
				icon: "bar-chart-3",
				category: "integrations",
				requires: "TaskChute Plus",
				build: { kind: "taskchute", title: "TaskChute overview", taskchute: { view: "overview" }, w: 4, h: 4 },
			},
			{
				id: "taskchute-heatmap",
				icon: "flame",
				category: "integrations",
				requires: "TaskChute Plus",
				build: { kind: "taskchute", title: "TaskChute heatmap", taskchute: { view: "heatmap" }, w: 6, h: 3 },
			},

			// ---- Fun ----
			{ id: "music", icon: "music", category: "fun", requires: null, build: { kind: "music", title: "Music", music: { source: "folder", look: "cover" }, w: 4, h: 4 } },
			{ id: "pet", icon: "cat", category: "fun", requires: null, build: { kind: "pet", title: "Pet", pet: {}, w: 3, h: 4 } },
			{
				id: "vault-pet",
				icon: "egg",
				category: "fun",
				requires: "Vault Pet",
				build: { kind: "vaultpet", title: "Vault Pet", vaultPet: {}, w: 3, h: 4 },
			},
			{
				id: "vault-pet-house",
				icon: "house",
				category: "fun",
				requires: "Vault Pet",
				build: { kind: "vaultpet", title: "Pet house", vaultPet: { display: "house" }, w: 5, h: 6 },
			},
		]);
	});

	// TEMPLATE_MENU_GROUPS is the one enumeration the registry does not
	// compile-enforce: CARD_TEMPLATES is derived from it, so a preset declared in
	// a module but missing from the groups silently vanishes from the picker.
	// Pin the round-trip so that omission — or a duplicate id — fails here.
	it("TEMPLATE_MENU_GROUPS covers every registered template id exactly once", () => {
		const declared = Object.values(CARD_DEFINITIONS)
			.flatMap((def) => def.templates.map((tpl) => tpl.id))
			.sort();
		expect([...TEMPLATE_MENU_ORDER].sort()).toEqual(declared);
		expect(new Set(TEMPLATE_MENU_ORDER).size).toBe(TEMPLATE_MENU_ORDER.length);
	});

	// Every card is offered whether or not its dependency is installed (that is
	// the point of `requires` replacing the old `available` gate), so the picker
	// must never consult a requirement to decide *whether* to list a template —
	// only how to badge it.
	it("offers plugin-backed cards even when the plugin is missing", () => {
		const app = { plugins: { enabledPlugins: new Set<string>(), plugins: {} } } as unknown as App;
		for (const id of ["dataview", "datacore", "git", "templater"]) {
			const template = CARD_TEMPLATES.find((tpl) => tpl.id === id);
			expect(template, id).toBeDefined();
			expect(unmetRequirement(app, template!)?.name, id).toBeTruthy();
		}
	});

	// The picker shows a description under every name and searches on it, so a
	// template with no matching locale key would read as a blank half-tile.
	it("has a localized name and description for every template", () => {
		for (const template of CARD_TEMPLATES) {
			expect(templateName(template), template.id).toBeTruthy();
			expect(templateDescription(template), template.id).toBeTruthy();
		}
	});

	// Not every category needs to be crowded, but an empty one is a rail entry
	// that leads to a blank page.
	// The card editor mutates a card's nested config in place, so a template
	// that hands out the same object twice ties those cards together (#394).
	it("builds a fresh nested config on every call", () => {
		for (const tpl of CARD_TEMPLATES) {
			const a = tpl.build() as unknown as Record<string, unknown>;
			const b = tpl.build() as unknown as Record<string, unknown>;
			for (const [key, value] of Object.entries(a)) {
				if (value && typeof value === "object") {
					expect(b[key], `${tpl.id}.${key}`).not.toBe(value);
				}
			}
		}
	});

	it("gives every category at least one template", () => {
		for (const category of CARD_CATEGORIES) {
			expect(
				CARD_TEMPLATES.some((tpl) => templateCategory(tpl.id) === category),
				category,
			).toBe(true);
		}
	});
});

/** A card carrying every nested config the cloner touches. */
function maximalCard(): DashboardCard {
	return {
		id: "orig",
		x: 0,
		y: 0,
		w: 4,
		h: 4,
		kind: "tasks",
		title: "Everything",
		links: [{ label: "A", href: "a" } as never],
		templater: {
			items: [{ id: "t1", label: "Meeting", icon: "file-plus-2", template: "Templates/Meeting.md" }],
		},
		views: [{ id: "v1", kind: "text", x: 0, y: 0, w: 1, h: 1, text: "hello", links: [{ label: "V", href: "v" } as never] }],
		viewSwitcher: { style: "dots" },
		slideshow: { slides: [{ id: "s1", path: "Photos/a.png", caption: "A" }] },
		periodic: { granularity: "week" },
		tasks: {
			folders: ["f1"],
			kanbanOrder: ["k1"],
			kanbanHidden: ["k2"],
			kanbanDoneColumns: ["Done"],
			kanbanColumnSort: { Todo: { key: "due", reverse: false } },
			sortRules: [{ field: "due", reverse: false }],
		} as never,
		calendar: {
			sources: [{ url: "u" } as never],
			eventNote: { fields: [{ name: "n" } as never] },
		},
		schedule: {
			views: ["month", "week"],
			sources: [{ url: "u" } as never],
			chips: { time: false },
			taskNotes: { enabled: true },
			eventNote: { fields: [{ name: "n" } as never] },
		},
		savedSearch: { query: "q" },
		folder: { path: "Projects", sort: "name" },
		heatmap: { field: "h" } as never,
		stats: {
			builtins: ["notes"] as never,
			attachmentTypes: ["png"],
			queries: [{ label: "Q", query: "x" } as never],
		},
		clock: { format: "24" } as never,
		calculator: { keypad: "basic" } as never,
		dataview: { columnWidths: [1, 2, 3] },
		datacore: { query: "@page and #project", language: "query", pageSize: 25 },
		rss: { sources: [{ id: "s1", name: "Feed", url: "https://example.com/feed" }] },
		jira: {
			controls: ["status"],
			selections: { status: ["Open"] },
		} as never,
		weather: { place: { name: "Prague", lat: 50.08, lon: 14.44 } },
		git: { sections: ["status", "actions"], actions: ["commit", "push"] },
		pet: { species: "fox", name: "Vulpes" },
		operon: {
			pipelineIds: ["p1"],
			statusIds: ["s1"],
			priorityIds: ["pr1"],
			checkbox: ["open"],
			boardOrder: ["s1"],
			boardHidden: ["s2"],
		},
	};
}

describe("cloneCard deep-clone independence", () => {
	it("gives the copy a fresh id and detaches every nested array/object", () => {
		const orig = maximalCard();
		const copy = cloneCard(orig);
		expect(copy.id).not.toBe(orig.id);

		// Mutate every nested structure on the copy...
		copy.links![0].label = "B";
		copy.templater!.items![0].label = "Standup";
		copy.templater!.items!.push({ id: "t2", label: "Book", icon: "book", template: "Templates/Book.md" });
		copy.views![0].text = "changed";
		copy.views![0].links![0].label = "W";
		copy.viewSwitcher!.style = "tabs";
		copy.slideshow!.slides![0].caption = "B";
		copy.slideshow!.slides!.push({ id: "s2", path: "Photos/b.png" });
		copy.periodic!.granularity = "month";
		copy.tasks!.folders!.push("f2");
		copy.tasks!.kanbanOrder!.push("k9");
		copy.tasks!.kanbanHidden!.push("k9");
		copy.tasks!.kanbanDoneColumns!.push("Extra");
		copy.tasks!.kanbanColumnSort!.Todo.reverse = true;
		copy.tasks!.sortRules![0].reverse = true;
		copy.calendar!.sources!.push({ url: "u2" } as never);
		copy.calendar!.eventNote!.fields!.push({ name: "n2" } as never);
		copy.schedule!.views!.push("day");
		copy.schedule!.sources!.push({ url: "u2" } as never);
		copy.schedule!.chips!.source = false;
		copy.schedule!.taskNotes!.enabled = false;
		copy.schedule!.eventNote!.fields!.push({ name: "n2" } as never);
		(copy.savedSearch as { query: string }).query = "q2";
		copy.folder!.path = "Archive";
		(copy.heatmap as { field: string }).field = "h2";
		copy.stats!.builtins!.push("words" as never);
		copy.stats!.attachmentTypes!.push("jpg");
		copy.stats!.queries!.push({ label: "Q2", query: "y" } as never);
		(copy.clock as { format: string }).format = "12";
		(copy.calculator as { keypad: string }).keypad = "sci";
		copy.dataview!.columnWidths!.push(4);
		copy.datacore!.query = "@page and #other";
		copy.rss!.sources!.push({ id: "s2", name: "Feed 2", url: "https://example.com/feed2" });
		copy.jira!.controls!.push("assignee");
		copy.jira!.selections!.status!.push("Closed");
		copy.weather!.place!.name = "Brno";
		copy.git!.sections!.push("log");
		copy.git!.actions!.push("pull");
		copy.pet!.name = "Renard";
		copy.operon!.pipelineIds!.push("p2");
		copy.operon!.statusIds!.push("s3");
		copy.operon!.priorityIds!.push("pr2");
		copy.operon!.checkbox!.push("done");
		copy.operon!.boardOrder!.push("s3");
		copy.operon!.boardHidden!.push("s4");

		// ...and confirm none of it reached the original.
		const pristine = maximalCard();
		expect(orig.links).toEqual(pristine.links);
		expect(orig.templater).toEqual(pristine.templater);
		expect(orig.views).toEqual(pristine.views);
		expect(orig.viewSwitcher).toEqual(pristine.viewSwitcher);
		expect(copy.views![0].id).not.toBe(orig.views![0].id);
		expect(orig.slideshow).toEqual(pristine.slideshow);
		expect(orig.periodic).toEqual(pristine.periodic);
		expect(orig.tasks).toEqual(pristine.tasks);
		expect(orig.calendar).toEqual(pristine.calendar);
		expect(orig.schedule).toEqual(pristine.schedule);
		expect(orig.savedSearch).toEqual(pristine.savedSearch);
		expect(orig.folder).toEqual(pristine.folder);
		expect(orig.heatmap).toEqual(pristine.heatmap);
		expect(orig.stats).toEqual(pristine.stats);
		expect(orig.clock).toEqual(pristine.clock);
		expect(orig.calculator).toEqual(pristine.calculator);
		expect(orig.dataview).toEqual(pristine.dataview);
		expect(orig.datacore).toEqual(pristine.datacore);
		expect(orig.rss).toEqual(pristine.rss);
		expect(orig.jira).toEqual(pristine.jira);
		expect(orig.weather).toEqual(pristine.weather);
		expect(orig.git).toEqual(pristine.git);
		expect(orig.pet).toEqual(pristine.pet);
		expect(orig.operon).toEqual(pristine.operon);
	});
});

describe("liveness classification", () => {
	// The refactor migrated this by hand from the old per-kind branches
	// (card.kind === "web", embed/daily checks, LIVE_KINDS). Pin it: a kind
	// silently drifting between modes would pass every other test while its
	// card stops (or starts) refreshing in the running dashboard.
	it("keeps each kind's live-refresh mode", () => {
		const modes = Object.fromEntries(
			Object.entries(CARD_DEFINITIONS).map(([kind, def]) => [kind, def.liveness.mode]),
		);
		expect(modes).toEqual({
			embed: "watch-file",
			slideshow: "vault",
			daily: "watch-file",
			periodic: "watch-file",
			web: "poll",
			music: "vault",
			bookmarks: "static",
			favorites: "static",
			text: "static",
			recent: "static",
			"recent-modified": "vault",
			folder: "vault",
			links: "static",
			templater: "static",
			clock: "static",
			countdown: "static",
			tasks: "vault",
			calendar: "vault",
			schedule: "vault",
			stats: "vault",
			search: "vault",
		searchbar: "static",
			heatmap: "vault",
			calculator: "static",
			dataview: "static",
			datacore: "static",
			rss: "static",
			jira: "static",
			weather: "static",
			market: "static",
			tension: "static",
			git: "static",
			operon: "vault",
			leaf: "static",
			taskchute: "vault",
			pet: "vault",
			vaultpet: "static",
		});
	});
});

describe("cardDefinition", () => {
	it("serves an inert fallback for a kind this build doesn't know", () => {
		// Persisted data can outrun the code: a data.json written by a newer
		// Hearth (then downgraded), a sync conflict, a hand edit. The lookup must
		// stay total so one alien card can't take down the whole dashboard render.
		const alien = { id: "a", x: 0, y: 0, w: 1, h: 1, kind: "hologram" } as unknown as DashboardCard;
		const def = cardDefinition(alien);
		expect(def).toBeDefined();
		expect(def.liveness).toEqual({ mode: "static" });
		expect("renderEditor" in def).toBe(false);
		expect(() => def.render(null as never, alien, null as never, null as never)).not.toThrow();
	});
});
