# Removing B11.1 (Release 15b)

B11.1 is one independently removable unit of Release 15b, group 3 (reference text), built on B11: every counted requirement in Search.

- **Marker:** `PART H PHASE 15.2.13.1`. The number is a marker only; the unit keeps its identifier.
- **Tag:** `RQ15`.
- **Switch:** `COUNTED_REQUIREMENTS_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.999999999999999999991-feat-counted-requirements.js`. Holds `RQ15`, the switch and its 23-entry table (the board's words). Wraps `SEARCH14.get` (outermost at its place in the manifest): in the copy of each of the 23 records that `get` returns, the table's words are added to Requirements (after "; "), or, where the record has no Requirements, a Requirements row is put before "Also required", "Note" or "On this sheet". Marks the page `body.rq15-on`. |
| Manifest | The one entry naming that file, right after B11's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `counted-requirements-seam` (a guarded `Object.assign`), right after B11's. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`, after B11's. |

It adds no stylesheet, no save field and no storage key. `SEARCH14.get` returns a fresh copy each call, so the index itself is not changed. Its names: `COUNTED_REQUIREMENTS_ENABLED`, `RQ15`, `rq15-on`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder.
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>`.
3. Run the scratch copy's `build/recombine.py --verify`.

The rebuild is exactly B11's build: 17,837,379 bytes, SHA-256 `2f7e6cb844a63464db13062aab6bf0064b78db88c9903282e3743482220c5565`. `qa/test-removal.py` proves that rebuild, that B11 removed next gives B10's build exactly (`bb28614b…342d`), and that B11 can be removed with this unit kept (the two markers, 15.2.13 and 15.2.13.1, are told apart).

**Switching it off instead:** set `COUNTED_REQUIREMENTS_ENABLED = false`. Nothing is wrapped, the body class is not set, and the 23 entries read as before.

## Dependencies (declared)

- **Phase 14, Search (Part K):** it wraps `SEARCH14.get`. Phase 14's remover names `SEARCH14`, so it refuses while this unit is present: remove this unit first. Declared in Phase 14's `ROLLBACK.md` ("Depended on by Release 15b B11.1").
- **Phase 4.6 Alternate Paths and Phases 4.7 and 4.7.1 Advanced Schools (Part I), none by name:** the words are this unit's own copy of what their checks count (read on 30 November for the board). Nothing of theirs is read; if one of their checks changes, this table does not follow by itself.
- **Release 15b B11, none:** both wrap `SEARCH14.get`; the Instigator is not in this unit's table, and either unit can be removed alone.

No older remover other than Phase 14's names this unit's file (`qa/surface-hits.log`).

## Harnesses that follow this unit (declared)

None needed changing (see the README's light checks).
