# Removing B10 (Release 15b)

B10 is one independently removable unit of Release 15b, group 3 (reference text), built on B06: old spell names kept for Search only.

- **Marker:** `PART H PHASE 15.2.12`. The number is a marker only; the unit keeps its identifier.
- **Tag:** `FN15`.
- **Switch:** `OLD_SPELL_NAMES_HIDDEN_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.99999999999999999998-feat-old-spell-names.js`. Holds `FN15` and the switch. Wraps `SEARCHPAGE14.render` (outermost, after every earlier layer's wrap) and, after each draw, takes any "Formerly …" part out of the page's `.s14-meta` and `.s14-detail-meta` lines. Marks the page `body.fn15-on`. |
| Manifest | The one entry naming that file, right after B06's script. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `old-spell-names-seam` (a guarded `Object.assign`), right after B06's. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`, after B06's. |

It adds no stylesheet, no save field and no storage key, and it changes no record: the "Formerly …" tag stays in the Search record, so the old name is still a search word. Its names: `OLD_SPELL_NAMES_HIDDEN_ENABLED`, `FN15`, `fn15-on`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder.
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>`.
3. Run the scratch copy's `build/recombine.py --verify`.

The rebuild is exactly B06's build: 17,831,540 bytes, SHA-256 `96486d743b2688770aa03ddbcda7f81e4e9607d76d1bc709d2a1fd841a9e66f3`. `qa/test-removal.py` proves that rebuild, that B06 removed next gives B18.4's live build exactly (`92dbe653…2e82`), and that B06 can be removed with this unit kept.

**Switching it off instead:** set `OLD_SPELL_NAMES_HIDDEN_ENABLED = false`. Nothing is wrapped, the body class is not set, and Search shows "Formerly …" as before.

## Dependencies (declared)

- **Phase 14, Search (Part K):** it wraps `SEARCHPAGE14.render` and reads the `s14-meta` and `s14-detail-meta` lines Search draws. Phase 14's remover names these, so it refuses while this unit is present: remove this unit first. Declared in Phase 14's `ROLLBACK.md` ("Depended on by Release 15b B10").
- **Phase 14.1, Search Facets (Part K), none by name:** a category's list is drawn by 14.1 with the same `s14-meta` class and is trimmed the same way; nothing of 14.1's is named.
- **BUGFIX — Spell Names Match the Books, none by name:** that fix adds the "Formerly …" tag this unit hides. Without it there is nothing to trim and the unit does nothing.

No older remover other than Phase 14's names this unit's file (`qa/surface-hits.log`).

## Harnesses that follow this unit (declared)

- **BUGFIX — Spell Names Match the Books**, `qa/spell-names-harness.js`, check `SPN-SEARCH-ROW-SHOWS-FORMER`: it now expects the row to show "Formerly Fill the Emptiness" only while this unit is not installed (`FN15.installed`). The count is unchanged (16; 16/16 with and without this unit). `SPN-SEARCH-NEW-NAMES` and `SPN-SEARCH-FORMER-NAMES` read the record, which this unit does not change, and are as they were.
- **Phase 14.1, Search Facets**, `qa/dependency-harness.js` (test-only): its facets-off variants switch off every later wrapper of `SEARCHPAGE14.render` so that "wrapped" observes Phase 14's own function. This unit's switch joins that list (`LATER_RENDER_WRAPPERS`), as Search Focus's and the Library's did. No expectation changed; 14/14 with and without this unit.
