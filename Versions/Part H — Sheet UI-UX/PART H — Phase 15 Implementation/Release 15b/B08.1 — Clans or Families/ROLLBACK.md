# Removing B08.1 (Release 15b)

B08.1 is one independently removable unit of Release 15b, group 4 (Search's controls): All, Clans or Families in Search's Clans & Families list.

- **Marker:** `PART H PHASE 15.2.17.1`. The number is a marker only; the unit keeps its identifier. It does not depend on B08 (`15.2.17`).
- **Tag:** `CF171`.
- **Switch:** `CLANS_OR_FAMILIES_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.999999999999999999997-feat-clans-or-families.js`. Holds `CF171` and the switch. **Data:** wraps `FACETS141.query`: for category `clans` with a kind in the filters (`filters.kind`, `'Clan'` or `'Family'`, matched on Search's own record `type`), the answer keeps only that kind's entries (total, results, offset and limit as Phase 14.1 gives them), each Clan option counts the entries it would leave within that kind, and `filters` carries the kind back; any other call goes to Phase 14.1's own answer unchanged. **Page:** wraps `SEARCHPAGE14.render` (outermost, after B08's wrap). After each draw of the Clans & Families list it keeps one group at the start of Phase 14.1's filter row (`#s141Bar`): `#cf171Seg`, `.cf171-seg`, `role="group"`, `aria-label="Show"`, holding three buttons (`.cf171-kind`, `data-cf171` = `all`, `Clan`, `Family`, `aria-pressed`), "All (N)", "Clans (N)" and "Families (N)" (`CF171.KINDS`; the numbers from `CF171.counts`, which follow the Clan filter and the typed text). A button sets the kind through `FACETPAGE141.set('kind', …)` (All clears it), so the choice is one of Phase 14.1's filters: "Clear filters" clears it, a new list or a list opened afresh starts on All, and an entry opened and closed keeps it. The buttons take the selects' font (an inline `font-family` copied from the row's select). |
| Stylesheet | `src/css/1164-clans-or-families.css`: the group a row of its own with the selects' border, corners and background, the buttons 44 px tall and of equal width, the chosen one filled (`.s141-bar > .cf171-seg …`). |
| Manifest | The two entries naming those files: the stylesheet after B08's (`1163`), the script after B08's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `clans-or-families-seam` (a guarded `Object.assign`), right after B08's. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`, after B08's. |

It adds no save field and no storage key. Its names: `CLANS_OR_FAMILIES_ENABLED`, `CF171`, `cf171Seg`, `cf171-seg`, `cf171-kind`, `data-cf171`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder.
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>`.
3. Run the scratch copy's `build/recombine.py --verify`.

The rebuild is exactly B08's build: 17,878,178 bytes, SHA-256 `90eb6d965915f33dd817701c250c0e499f050ee35292edefa6ff31fd0fe378b9`. `qa/test-removal.py` proves that rebuild, that B08 removed next gives B07's build exactly (`0bff9de7…5427`), and that B08's remover runs with this unit kept (below).

**Switching it off instead:** set `CLANS_OR_FAMILIES_ENABLED = false`. Nothing is wrapped; Clans & Families shows the Clans and the Families together, with the Clan filter alone.

## Dependencies (declared)

- **Phase 14.1, Search Facets (Part K):** it wraps `FACETS141.query` and calls `FACETS141.enabled()`; it adds its group to Phase 14.1's filter row (`#s141Bar`) and sets and reads the kind through `FACETPAGE141.set()` and `.filters()`; its stylesheet starts each rule with `.s141-bar >`. Phase 14.1 keeps a filter it has no select for ("kind") as it keeps the others, counts it for "Clear filters", and draws the list from the answer while any filter is on. Phase 14.1's remover names `FACETS141`, `FACETPAGE141` and `s141…`, so it refuses while this unit is present: remove this unit first. Declared in Phase 14.1's `ROLLBACK.md`.
- **Phase 14, Search (Part K):** it wraps `SEARCHPAGE14.render`, calls `.enabled()` and `.state()`, and reads Search's records through Phase 14.1's answer (`type`, `Clan` or `Family`). Phase 14's remover names `SEARCHPAGE14`, so it refuses while this unit is present: remove this unit first. Declared in Phase 14's `ROLLBACK.md`.
- **Release 15b B07, B08 and B19: none.** This unit names none of them. B07 moves Phase 14.1's whole row into Search's bar and back, and the group goes with it (`CF-IN-SEARCH-BAR-PHONE`); B07's "Filters · N" counts the kind as one filter on. B08's remover runs with this unit kept, and the rebuild verifies (`qa/test-removal.py`, `B08-ALONE-REMOVES-WITH-B08.1-KEPT`).

## Harnesses that follow this unit (declared, test-only)

None changed.
