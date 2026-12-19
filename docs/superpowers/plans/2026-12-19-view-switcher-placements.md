# View Switcher Placements Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add three view-switcher positions — top centre (floating) and two folder-tab header modes ("beside the title" and "instead of the header") — to Hearth.

**Architecture:** Three new values in `ViewSwitcherPlacement`, resolved from a header state (`titled` / `untitled` / `none`) in `resolveViewSwitcher`. `mountViewSwitcher` puts the two header-tab placements into the card header with a `has-<placement>` class on the header; CSS restyles the existing switcher markup into folder tabs. Locale labels are added to all six locale files. The Style dropdown is hidden for the two folder-tab placements.

**Tech Stack:** TypeScript, esbuild, vitest + jsdom, plain CSS in `styles.css`.

**Spec:** `docs/superpowers/specs/2026-12-19-view-switcher-placements-design.md`

## Global Constraints

- `Translations = typeof en` (src/locales/index.ts): every locale object must carry every key `en.ts` has — TypeScript is the gate.
- Never change `font-weight` on the active tab (reflows the row).
- Tabs must use `--hearth-card-surface` so both Classic and Expressive frames work.
- The existing `header` placement and `auto` behaviour must stay byte-for-byte the same in the resolved settings.
- No new config field: only three new string-literal values in `ViewSwitcherPlacement`.

## Review Focus

- An untitled card with `header-replace` must show its tab row (not stay hidden under `.is-untitled`) — covered by a DOM test asserting `has-header-replace` on the header, and by the render harness for the `display` override.
- A saved `style` value (e.g. `dropdown`) must not leak into the header-tab placements — covered by the resolver test.
- A seamless card with `header-replace` must fall back to `top-right`, not draw tabs on a frame it does not paint — covered by the resolver test.
- A long card title beside header tabs must truncate, leaving the tabs scrollable — covered by the render harness measurement (not a unit test).
- A collapsed card in the stacked layout keeps its chevron inside the replaced header row — covered by the render harness (the switcher is only mounted once expanded; the chevron lives in the same header element).

---

### Task 1: Placement values, header state and resolver

**Files:**
- Modify: `src/types.ts:1820-1827` (the `ViewSwitcherPlacement` union and its doc comment)
- Modify: `src/cardviews.ts:178-186` (`VIEW_SWITCHER_PLACEMENTS`), `:201-216` (`resolveViewSwitcher`)
- Test: `test/cardviews.test.ts` (`describe("the switcher's settings")`)

**Interfaces:**
- Produces: `type SwitcherHeader = "titled" | "untitled" | "none"` (exported from `src/cardviews.ts`), `resolveViewSwitcher(card: DashboardCard, header: SwitcherHeader): ResolvedViewSwitcher`, `usesHeaderTabs(placement: ViewSwitcherPlacement): boolean` (exported from `src/cardviews.ts`).

- [ ] **Step 1: Update the type union so the new values exist**

  `src/types.ts` — `ViewSwitcherPlacement` becomes:

  ```ts
  export type ViewSwitcherPlacement =
  	| "auto"
  	| "header"
  	| "header-tabs"
  	| "header-replace"
  	| "top-left"
  	| "top-center"
  	| "top-right"
  	| "bottom-left"
  	| "bottom-right"
  	| "hidden";
  ```

  Extend its doc comment: `"header-tabs"` draws folder tabs in the header after the title; `"header-replace"` draws folder tabs instead of the header (no title); `"top-center"` floats centred on the top edge.

- [ ] **Step 2: Write the failing resolver tests** in `test/cardviews.test.ts` (update the existing calls to pass `"titled"` / `"untitled"`):

  ```ts
  it("floats a top-center switcher on hover", () => {
  	const host = threeViews();
  	host.viewSwitcher = { placement: "top-center" };
  	expect(resolveViewSwitcher(host, "titled")).toMatchObject({ placement: "top-center", reveal: "hover" });
  });

  it("draws folder tabs in the header whatever the saved style says", () => {
  	const host = threeViews();
  	host.viewSwitcher = { placement: "header-tabs", style: "dropdown" };
  	expect(resolveViewSwitcher(host, "titled")).toMatchObject({ placement: "header-tabs", style: "tabs", reveal: "always" });
  	host.viewSwitcher = { placement: "header-replace", style: "dots" };
  	expect(resolveViewSwitcher(host, "titled")).toMatchObject({ placement: "header-replace", style: "tabs", reveal: "always" });
  });

  it("moves header-tabs off a headerless card, but lets header-replace stand in for a missing title", () => {
  	const host = threeViews();
  	host.viewSwitcher = { placement: "header-tabs" };
  	expect(resolveViewSwitcher(host, "untitled").placement).toBe("top-right");
  	expect(resolveViewSwitcher(host, "none").placement).toBe("top-right");
  	host.viewSwitcher = { placement: "header-replace" };
  	expect(resolveViewSwitcher(host, "untitled").placement).toBe("header-replace");
  	expect(resolveViewSwitcher(host, "none").placement).toBe("top-right");
  });

  it("names the placements that draw header tabs", () => {
  	expect(usesHeaderTabs("header-tabs")).toBe(true);
  	expect(usesHeaderTabs("header-replace")).toBe(true);
  	expect(usesHeaderTabs("header")).toBe(false);
  	expect(usesHeaderTabs("top-center")).toBe(false);
  });
  ```

  And add to the sanitize test: `expect(sanitizeViewSwitcher({ placement: "top-center" })).toEqual({ placement: "top-center" });`

- [ ] **Step 3: Run the test to verify it fails**

  `cd /opt/data/cache/Hearth && npx vitest run test/cardviews.test.ts`
  Expected: FAIL — `Swi…` type errors / `usesHeaderTabs` not exported / `placement: "header-tabs"` not matched.

- [ ] **Step 4: Implement** in `src/cardviews.ts`

  - `VIEW_SWITCHER_PLACEMENTS`: add `"header-tabs"`, `"header-replace"` after `"header"`, `"top-center"` between `"top-left"` and `"top-right"`.
  - Add and export:

    ```ts
    /** What a card gives a header switcher to sit in: a titled header, an untitled
     * card's hidden one, or nothing at all (a seamless card paints no frame). */
    export type SwitcherHeader = "titled" | "untitled" | "none";

    /** Whether `placement` draws folder tabs in the card's header (beside the title
     * or in its place). Those two always draw tabs, whatever `style` says. */
    export function usesHeaderTabs(placement: ViewSwitcherPlacement): boolean {
    	return placement === "header-tabs" || placement === "header-replace";
    }
    ```

  - `resolveViewSwitcher(card, header: SwitcherHeader)`:

    ```ts
    const cfg: ViewSwitcherConfig = card.viewSwitcher ?? {};
    let placement = cfg.placement ?? "auto";
    if (placement === "auto") placement = header === "titled" ? "header" : "top-right";
    // A header switcher on a card with no header would have nowhere to go.
    if (placement === "header" && header !== "titled") placement = "top-right";
    if (placement === "header-tabs" && header !== "titled") placement = "top-right";
    // "Instead of the header" draws its own row, so an untitled card suits it;
    // only a seamless card, which paints no frame, has nowhere for it.
    if (placement === "header-replace" && header === "none") placement = "top-right";
    const folderTabs = usesHeaderTabs(placement);
    const inHeader = placement === "header" || folderTabs;
    return {
    	placement,
    	style: folderTabs ? "tabs" : (cfg.style ?? "tabs"),
    	label: cfg.label ?? "label",
    	reveal: inHeader ? "always" : (cfg.reveal ?? "hover"),
    	...
    };
    ```

- [ ] **Step 5: Run the test to verify it passes**

  `npx vitest run test/cardviews.test.ts` — all pass. `npx tsc -noEmit -skipLibCheck` will still fail until Task 2 updates the call sites; that is expected until then.

- [ ] **Step 6: Commit**

  ```bash
  git add src/types.ts src/cardviews.ts test/cardviews.test.ts
  git commit -m "feat(switcher): add header-tabs, header-replace and top-center placements"
  ```

### Task 2: Mount the new placements and thread the header state

**Files:**
- Modify: `src/dashboard.ts:340-343` (compute `header`, pass it), `:388` (`.narrow` call)
- Modify: `src/viewswitcher.ts:80-100` (`ViewSwitcherHost.header`, mount branches)
- Modify: `src/viewseditor.ts:289-292` (`header` argument)
- Test: `test/viewswitcher.dom.test.ts`

**Interfaces:**
- Consumes: `SwitcherHeader`, `resolveViewSwitcher(card, header)`, `usesHeaderTabs` from Task 1.
- Produces: `ViewSwitcherHost.header: SwitcherHeader` replaces `titled: boolean`; DOM contract — header gets `has-header-tabs` / `has-header-replace`, switcher gets `is-header-tabs` / `is-header-replace` in the header or `is-floating is-top-center` on the card.

- [ ] **Step 1: Write the failing DOM tests** in `test/viewswitcher.dom.test.ts` — change `mount(c, titled = true)` so it takes `header: SwitcherHeader = "titled"` and calls `mountViewSwitcher({ ..., header, ... })`; then add:

  ```ts
  it("puts folder tabs in the header beside the title", () => {
  	const { head, cardEl } = mount(card({ placement: "header-tabs" }), "titled");
  	const el = head.querySelector(".hearth-view-switch.is-header-tabs");
  	expect(el).not.toBeNull();
  	expect(el!.classList.contains("is-style-tabs")).toBe(true);
  	expect(head.classList.contains("has-header-tabs")).toBe(true);
  	expect(cardEl.querySelector(".is-floating")).toBeNull();
  });

  it("replaces the header with folder tabs, also on an untitled card", () => {
  	const { head, cardEl } = mount(card({ placement: "header-replace" }), "untitled");
  	const el = head.querySelector(".hearth-view-switch.is-header-replace");
  	expect(el).not.toBeNull();
  	expect(head.classList.contains("has-header-replace")).toBe(true);
  	expect(cardEl.querySelector(".is-floating")).toBeNull();
  });

  it("floats a top-center switcher on the card, revealed on hover", () => {
  	const { head, cardEl } = mount(card({ placement: "top-center" }));
  	const el = cardEl.querySelector(".hearth-view-switch.is-floating.is-top-center");
  	expect(el).not.toBeNull();
  	expect(el!.classList.contains("is-reveal-hover")).toBe(true);
  	expect(head.querySelector(".hearth-view-switch")).toBeNull();
  });
  ```

- [ ] **Step 2: Run the DOM tests to verify they fail**

  `npx vitest run test/viewswitcher.dom.test.ts`
  Expected: FAIL — the switcher is drawn as `.is-floating.is-header-tabs` on the card instead of in the header (and `header` is not a known host field).

- [ ] **Step 3: Implement**

  - `src/viewswitcher.ts`: import `type SwitcherHeader`; in `ViewSwitcherHost` replace `titled: boolean` with `header: SwitcherHeader`; in `mountViewSwitcher`:

    ```ts
    const settings = resolveViewSwitcher(card, host.header);
    if (settings.placement === "hidden") return { settings, update: () => {} };

    const { placement } = settings;
    let el: HTMLElement;
    if (usesHeaderTabs(placement)) {
    	el = head.createDiv(`hearth-view-switch is-${placement}`);
    	head.addClass(`has-${placement}`);
    } else if (placement === "header") {
    	el = head.createDiv("hearth-view-switch is-header");
    } else {
    	el = cardEl.createDiv(`hearth-view-switch is-floating is-${placement}`);
    }
    ```

  - `src/dashboard.ts:340-343`:

    ```ts
    // A seamless kind hides the header outside arranging, so a header
    // switcher on it would have nowhere to show — and no frame to replace.
    const header = el.hasClass("is-seamless") ? "none" : named ? "titled" : "untitled";
    switcher = mountViewSwitcher({ view, card, cardEl: el, head, header, select });
    ```

    `:388`: `resolveViewSwitcher(card, "titled").narrow === "split"`.
  - `src/viewseditor.ts:291`: `const resolved = resolveViewSwitcher(card, titled ? "titled" : "untitled");`

- [ ] **Step 4: Run the tests, then typecheck**

  `npx vitest run test/viewswitcher.dom.test.ts test/cardviews.test.ts` → PASS
  `npx tsc -noEmit -skipLibCheck` → clean.

- [ ] **Step 5: Commit**

  ```bash
  git add src/dashboard.ts src/viewswitcher.ts src/viewseditor.ts test/viewswitcher.dom.test.ts
  git commit -m "feat(switcher): mount header tabs and the top-center placement"
  ```

### Task 3: Settings — hide the style choice for folder tabs

**Files:**
- Modify: `src/viewseditor.ts:314-355` (`renderSwitcherSettings`)
- Test: typecheck via existing suite (no viewseditor unit harness); behaviour is conditional UI, verified in the render/vault pass.

**Interfaces:**
- Consumes `usesHeaderTabs` (Task 1) and `resolved` from Task 2.

- [ ] **Step 1: Implement**

  In `renderSwitcherSettings`:
  - `const folderTabs = usesHeaderTabs(resolved.placement);`
  - Wrap the Style `dropdown(...)` call in `if (!folderTabs) { … }`. The Label dropdown stays inside `if (resolved.style === "tabs")` — the resolver makes that true for folder tabs.
  - Change `if (resolved.placement !== "header")` for Reveal to `if (resolved.placement !== "header" && !folderTabs)`.

- [ ] **Step 2: Verify**

  `npx tsc -noEmit -skipLibCheck` and `npx vitest run test/cardviews.test.ts test/viewswitcher.dom.test.ts` → clean/pass.

- [ ] **Step 3: Commit**

  ```bash
  git add src/viewseditor.ts
  git commit -m "feat(switcher): hide the style row for header tabs in the card editor"
  ```

### Task 4: Labels in all six locales

**Files:**
- Modify: `src/locales/{en,de,fr,ko,zh,zh-tw}.ts` — the `views.editor.placements` object.

**Interfaces:**
- Produces the keys `"top-center"`, `"header-tabs"`, `"header-replace"` on `placements` in every locale (insert after `header`, before `"top-left"`).

- [ ] **Step 1: Add the English labels first** in `src/locales/en.ts`:

  ```ts
  "header-tabs": "In the header, beside the title",
  "header-replace": "Instead of the header",
  "top-center": "Top center",
  ```

- [ ] **Step 2: Run typecheck to watch the other locales fail**

  `npx tsc -noEmit -skipLibCheck` → FAIL naming the missing keys in `de.ts`, `fr.ts`, `ko.ts`, `zh.ts`, `zh-tw.ts`.

- [ ] **Step 3: Add the translations**

  | key | de | fr | ko | zh | zh-tw |
  |---|---|---|---|---|---|
  | `header-tabs` | In der Kopfzeile neben dem Titel | Dans l'en-tête, près du titre | 머리글에서 제목 옆 | 标题栏中，紧挨标题 | 標題列中，緊鄰標題 |
  | `header-replace` | Statt der Kopfzeile | À la place de l'en-tête | 머리글 대신 | 代替标题栏 | 代替標題列 |
  | `top-center` | Oben mittig | En haut au centre | 위 가운데 | 顶部居中 | 頂部置中 |

- [ ] **Step 4: Verify** `npx tsc -noEmit -skipLibCheck` → clean.

- [ ] **Step 5: Commit**

  ```bash
  git add src/locales
  git commit -m "feat(i18n): label the header-tab and top-center switcher positions"
  ```

### Task 5: CSS — folder tabs and the centred position

**Files:**
- Modify: `styles.css` (after the existing `.hearth-view-switch.is-bottom-right` block, around line 12662)

**Interfaces:**
- Consumes the DOM contract from Task 2: `.hearth-card-head.has-header-tabs` / `.has-header-replace`, `.hearth-view-switch.is-header-tabs` / `.is-header-replace`, `.hearth-view-switch.is-top-center`.

- [ ] **Step 1: Add the rules** — top centre:

  ```css
  .hearth-view-switch.is-top-center {
  	top: 6px;
  	left: 50%;
  	transform: translateX(-50%);
  }
  ```

- [ ] **Step 2: Add the folder-tab rules** — `.hearth-view-switch.is-header-tabs` is a tinted shelf after the title (`flex: 0 1 auto; min-width: 0; margin-left: 10px; align-self: flex-end; margin-bottom: -1px; padding: 0 4px; border-radius: 10px 10px 0 0; background: color-mix(in srgb, var(--text-normal) 9%, var(--hearth-card-surface, var(--background-primary))); border: none`); `.hearth-card-head.has-header-tabs` gets `align-items: flex-end; padding-bottom: 0;` and its title `align-self: center`. `.hearth-card-head.has-header-replace` becomes the full-width tinted shelf (`align-items: flex-end; padding: 6px 8px 0; background: …`), hides `.hearth-card-title`, and `.hearth-card-head.is-untitled.has-header-replace { display: flex; }` keeps it visible. Buttons in both: `height: 28px; padding: 3px 10px 4px; border: 1px solid transparent; border-bottom: 1px solid var(--background-modifier-border); border-radius: 10px 10px 0 0; background: transparent; color: var(--text-muted); font-size: 0.78rem; box-shadow: none` (fixed weight); active: `background: var(--hearth-card-surface, var(--background-primary)); border-color: var(--background-modifier-border); border-bottom-color: transparent; color: var(--text-normal)`. Expressive overrides: `.hearth-card.is-x-frame .hearth-card-head.has-header-tabs:not(.is-editing), .hearth-card.is-x-frame .hearth-card-head.has-header-replace:not(.is-editing)` repeat our paddings (the expressive header rule is more specific).

- [ ] **Step 3: Render check** — static HTML from the real `styles.css` (markup copied from `src/viewswitcher.ts` + `src/dashboard.ts`: card, head, title, switcher, body) in a browser; screenshot classic + expressive, wide (~600 px) and narrow (~240 px) cards, and an untitled `header-replace`; measure `scrollWidth` on each card (0) and the tab row box; inspect the screenshots. Iterate until the tabs look like the approved sketch.

- [ ] **Step 4: Commit**

  ```bash
  git add styles.css
  git commit -m "feat(switcher): folder-tab header looks and the centred top position"
  ```

### Task 6: Whole verification

- [ ] **Step 1:** `bash /opt/data/skills/software-development/hearth-dev/scripts/verify.sh` (in the clone) → lint, typecheck, tests, build all green; record the test counts.
- [ ] **Step 2:** Review the branch diff against the spec; commit any fixups.
- [ ] **Step 3:** Report with the vault checklist for Ondřej.
