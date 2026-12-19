# View switcher: centre placement and header tabs

Issue: #540 (feature request left after triage). Decided with the maintainer on
2026-12-19 from two hand sketches: view-switcher tabs can replace a card's
header, or sit beside the card's title, and the floating switcher gains a
top-centre position.

## Intent

A card with several views already draws a switcher: a segmented pill row that
sits in the header (titled card), or floats in one of four corners (reveal on
hover). Three needs are not covered today:

1. A floating switcher centred along the top edge of the card (#540).
2. Tabs that read as folder tabs in the header, right after the card's title.
3. Tabs that take the header's place entirely — no title bar, the tab strip is
   the top edge of the card.

"Taby jsou views": the tabs are the card's views (the existing switcher's
tabs), not a new kind of tab.

## Goals

- Three new values in the **Position** dropdown: `header-tabs`
  ("In the header, beside the title"), `header-replace` ("Instead of the
  header") and `top-center` ("Top center").
- The two header-tab placements draw **folder tabs** (the same visual language
  as the Tasks card's filter tabs): rounded tops, a border on three sides, the
  active tab filled with the card surface and open at the bottom, sitting on a
  tinted shelf.
- `header-replace` hides the card title; on an **untitled** card it still draws
  the tab row (it is the header).
- `top-center` floats like the corner placements (hover reveal by default).
- The existing `header` placement stays exactly as it is today (pill row, right
  end of the header).

## Non-goals

- No new style value (tabs/dropdown/dots/icons stay as they are).
- No change to `auto`, corner placements, swipe, rotation or `narrow`.
- No new setting field: the three values extend `ViewSwitcherPlacement`.

## Approaches

- **Extend `ViewSwitcherPlacement` with three values** (picked). One dropdown,
  one list, one sanitizer; old data untouched. The folder-tab look is implied by
  the placement, so the Style dropdown is hidden in the settings for these two
  placements.
- A separate `headerTabs` setting next to `placement`. Rejected: two controls
  for one choice, more validation surface for no gain.
- A new switcher *style* ("folder tabs"). Rejected: "instead of the header"
  removes the title, which is a placement concern, not a look.

## Decisions

- Placement names in code: `header-tabs`, `header-replace`, `top-center`.
- For `header-tabs` / `header-replace`, the resolved `style` is always
  `"tabs"`; `label` (label / icon / both) still applies.
- Resolved `reveal` is `"always"` for both header-tab placements (like
  `header`).
- Fallbacks (same spirit as the existing `header` fallback):
  - `header-tabs` on a card without a visible header (untitled or seamless) →
    `top-right`.
  - `header-replace` on an untitled card stays `header-replace`; on a seamless
    card (no frame at all) → `top-right`.
  - `auto` is unchanged.
- `resolveViewSwitcher` learns the header state as `"titled" | "untitled" |
  "none"` (`none` = seamless) instead of a boolean.
- A card that becomes multi-view (a view added, another card merged in) starts
  on `header-replace`: `applyDefaultViewSwitcher` writes the placement when
  the card has two or more views and carries no placement of its own. Existing
  multi-view cards keep `auto`; an explicit choice is never overwritten.
- Settings: with `header-tabs` / `header-replace` the Style dropdown is hidden
  (the tabs are the look); the Label dropdown still shows; Reveal is hidden
  (always shown), like `header` today.
- Locales: all six files get the three new labels.

## Constraints

- `Translations = typeof en` — a missing key in any locale fails `tsc`.
- Never change `font-weight` on the active tab (reflows the row).
- Folder tabs must reuse the card-surface token so classic and Expressive
  frames both keep working; render check from `styles.css` before the vault.
- Existing tests for the resolver pass a boolean today; they move to the header
  state string.

## Left to the builder

Exact CSS numbers (padding, radius) tuned against the render harness; markup
stays the existing `.hearth-view-switch` / `.hearth-view-switch-btn` structure
so the draw/keyboard code needs no changes.
