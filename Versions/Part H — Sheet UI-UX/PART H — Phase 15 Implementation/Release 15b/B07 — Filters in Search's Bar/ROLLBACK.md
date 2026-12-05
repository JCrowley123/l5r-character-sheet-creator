# Removing B07 (Release 15b)

B07 is one independently removable unit of Release 15b, group 4 (Search's controls), built on B19: "Filters" in Search's bar.

- **Marker:** `PART H PHASE 15.2.16`. The number is a marker only; the unit keeps its identifier.
- **Tag:** `SBF16`.
- **Switch:** `SEARCH_BAR_FILTERS_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.999999999999999999995-feat-search-bar-filters.js`. Holds `SBF16` and the switch. Wraps `SEARCHPAGE14.render` (outermost, after B19's wrap) and after each draw keeps one button, "Filters" (`#sbf16Filters`, `.sbf16-filters`, `data-sbf16="filters"`, `aria-expanded`, `aria-controls="sbf16Drop"`), in B19's bar (`#sb15Bar`) right before its Home, and one row under the bar's row (`#sbf16Drop`, `.sbf16-drop`, hidden while closed). The button shows only in a category list whose filters (Phase 14.1's `#s141Bar`) are shown; it reads "Filters · N" (aria-label "Filters, N on") while N filters are on (`FACETPAGE141.filters()`). A tap moves the list's own `#s141Bar` into `#sbf16Drop` and marks the bar `.sbf16-open`; a second tap, Escape inside the filters or on the button, any page change (an entry, Search's start, a search, another list) moves it back right after the page's category line (`[data-s14="crumb"]`). Calls `SB15.show()` on opening. |
| Stylesheet | `src/css/1162-search-bar-filters.css`: on screen only (after `body.sb15-on`), the button drawn like the bar's own, underlined while open; the open bar wraps (`.sbf16-open`) with the search box keeping the first row (`flex-basis: 0`), and the filters' row its own line with 10 px above it (the page's gap), so the list does not move. |
| Manifest | The two entries naming those files: the stylesheet after B19's (`1161`), the script after B19's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `search-bar-filters-seam` (a guarded `Object.assign`), right after B19's. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`, after B19's. |

It adds no save field and no storage key. Its names: `SEARCH_BAR_FILTERS_ENABLED`, `SBF16`, `sbf16Filters`, `sbf16Drop`, `sbf16-filters`, `sbf16-drop`, `sbf16-open`, `data-sbf16`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder.
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>`.
3. Run the scratch copy's `build/recombine.py --verify`.

The rebuild is exactly B19's build on group 3 as live: 17,861,809 bytes, SHA-256 `2fc4e158dcc5abd82165240a63ebc2297563663bb63202b84ee2ff06bd7d6a48`. `qa/test-removal.py` proves that rebuild, that B19 removed next gives group 3 as live exactly (`598a70f0…a727`), and that B19's remover refuses while this unit is present (below).

**Switching it off instead:** set `SEARCH_BAR_FILTERS_ENABLED = false`. Nothing is wrapped; B19's bar is as before, and the filters stay at the top of the list.

## Dependencies (declared)

- **B19, Search's bar at the top (Release 15b), hard:** the button sits in B19's bar (`#sb15Bar`, before its `[data-sb15="home"]`), the filters open inside it, and opening calls `SB15.show()`; the stylesheet waits for `body.sb15-on`. Without B19 this unit does nothing (`enabled()` is false). **B19's remover refuses while this unit is present** (this unit's files name `SB15` and `sb15-…`), measured by `qa/test-removal.py` (`B19-REFUSES-WHILE-B07-PRESENT`, and it writes nothing): remove this unit first. Declared in B19's `ROLLBACK.md`.
- **Phase 14.1, Search Facets (Part K):** it moves the list's own filters (`#s141Bar`, `role="group"`) and reads `FACETPAGE141.enabled()` and `.filters()`. Phase 14.1's remover names `FACETPAGE141` and `s141…`, so it refuses while this unit is present: remove this unit first. Declared in Phase 14.1's `ROLLBACK.md`.
- **Phase 14, Search (Part K):** it wraps `SEARCHPAGE14.render`, calls `.enabled()` and `.state()`, and puts the filters back after the page's `[data-s14="crumb"]` in `.s14-page`. Phase 14's remover names these, so it refuses while this unit is present: remove this unit first. Declared in Phase 14's `ROLLBACK.md`.

## Harnesses that follow this unit (declared, test-only)

| Harness | Change |
|---|---|
| `Release 15b/B19 — Search's Bar at the Top/qa/search-bar-harness.js` | `SB-LIST-BAR-PHONE` expects the bar to hold "‹ Back", the box, "Filters", "Home" in a list while this unit is installed (`SBF16.installed`), and "‹ Back", the box, "Home" otherwise. No count changed; 16/16 with this unit and without it (README). |

No other harness changed.
