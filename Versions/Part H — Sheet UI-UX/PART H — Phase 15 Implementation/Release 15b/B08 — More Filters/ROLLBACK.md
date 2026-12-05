# Removing B08 (Release 15b)

B08 is one independently removable unit of Release 15b, group 4 (Search's controls): "More filters" in four lists' filters.

- **Marker:** `PART H PHASE 15.2.17`. The number is a marker only; the unit keeps its identifier.
- **Tag:** `MF17`.
- **Switch:** `MORE_FILTERS_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.999999999999999999996-feat-more-filters.js`. Holds `MF17` and the switch. Wraps `SEARCHPAGE14.render` (outermost, after B07's wrap) and `SEARCHPAGE14.open`. After each draw, in Advantages, Disadvantages, Ancestors and Weapons (`MF17.MORE`), it keeps one button, "More filters" (`#mf17More`, `.mf17-more`, `data-mf17="more"`, `aria-expanded`, `aria-controls="mf17Box"`, its words in `.mf17-text`, its ▾ / ▴ in `.mf17-arrow`, `aria-hidden`), in the place of the list's Cost, Value or Type filter in Phase 14.1's row (`#s141Bar`), and one box after it (`#mf17Box`, `.mf17-box`, `role="group"`, `aria-label="More filters"`, hidden while shut) into which it moves that filter's own select (`select[data-facet="cost"]` or `select[data-facet="type"]`). Weapons' Type is named "Item type" (its first option "Item type: any" and its `aria-label`; `MF17.NAMES`). The button reads "More filters · N" (aria-label "More filters, N on") while N of the box's filters are on (`FACETPAGE141.filters()`), and is outlined (`.mf17-on`) while shut with one on. The button takes the selects' font (an inline `font-family` copied from the row's first select). A tap opens or shuts the box; it shuts when the list changes (another list, Search's start, a search across lists) or a list is opened afresh (`SEARCHPAGE14.open` with options), and stays as it was while the list is redrawn or an entry is opened and closed. |
| Stylesheet | `src/css/1163-more-filters.css`: the button drawn like Phase 14.1's selects (`.s141-bar > .mf17-more`), outlined while `.mf17-on`, and the box a row of its own under the first (`.s141-bar > .mf17-box`). |
| Manifest | The two entries naming those files: the stylesheet after B07's (`1162`), the script after B07's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `more-filters-seam` (a guarded `Object.assign`), right after B07's. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`, after B07's. |

It adds no save field and no storage key. Its names: `MORE_FILTERS_ENABLED`, `MF17`, `mf17More`, `mf17Box`, `mf17-more`, `mf17-box`, `mf17-text`, `mf17-arrow`, `mf17-on`, `data-mf17`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder.
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>`.
3. Run the scratch copy's `build/recombine.py --verify`.

The rebuild is exactly B07's build: 17,869,444 bytes, SHA-256 `0bff9de75cf28918fc21077398aa61fe78f36227d77fdd3eafbbf7f092975427`. `qa/test-removal.py` proves that rebuild, that B07 removed next gives B19's build exactly (`2fc4e158…6a48`), and that B07's remover runs with this unit kept (below).

**Switching it off instead:** set `MORE_FILTERS_ENABLED = false`. Nothing is wrapped; the four lists' filters are as before, side by side in the first row.

## Dependencies (declared)

- **Phase 14.1, Search Facets (Part K):** it moves one select of Phase 14.1's filter row (`#s141Bar`, `select[data-facet]`) into its box in the same row, renames Weapons' Type, and reads `FACETPAGE141.enabled()` and `.filters()`; its stylesheet starts each rule with `.s141-bar >`. Phase 14.1's `drawBar` finds the selects anywhere in the row (so the moved ones keep their counts), and rebuilds the row only when the list changes (taking the button and the box with it; this unit puts them back after the draw). Phase 14.1's remover names `FACETPAGE141` and `s141…`, so it refuses while this unit is present: remove this unit first. Declared in Phase 14.1's `ROLLBACK.md`.
- **Phase 14, Search (Part K):** it wraps `SEARCHPAGE14.render` and `.open` and calls `.enabled()` and `.state()`. Phase 14's remover names `SEARCHPAGE14`, so it refuses while this unit is present: remove this unit first. Declared in Phase 14's `ROLLBACK.md`.
- **Release 15b B07 ("Filters" in Search's bar) and B19 (Search's bar): none.** This unit does not name either. B07 moves Phase 14.1's whole row into Search's bar and back, and the button and the box go with it (`MF-IN-SEARCH-BAR-PHONE`). B07's remover runs with this unit kept, and the rebuild verifies (`qa/test-removal.py`, `B07-ALONE-REMOVES-WITH-B08-KEPT`).

## Harnesses that follow this unit (declared, test-only)

| Harness | Change |
|---|---|
| `Release 15b/B07 — Filters in Search's Bar/qa/filters-bar-harness.js` | Its oracle for `SBF-SAME-FILTERS-PHONE` (the filters in Search's bar show Phase 14.1's own words and counts, in Weapons) names Weapons' Type "Item type" while this unit is installed (`MF17.installed`), and "Type" otherwise. No count changed; 17/17 with this unit and without it (README). |

No other harness in the suite changed. `PART K — Phase 14.1 Search Facets/qa/checklist-walk.js` (a walk-through script, not in the suite) reads Weapons' filters as `['Skill', 'Type']` in its `F8-OWN-FILTERS`; with this unit it would read `['Skill', 'Item type']`. It was not changed.
