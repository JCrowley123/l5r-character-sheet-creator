# Removing B11 (Release 15b)

B11 is one independently removable unit of Release 15b, group 3 (reference text), built on B10: the Scorpion Instigator's Blackmail on four different people in Search.

- **Marker:** `PART H PHASE 15.2.13`. The number is a marker only; the unit keeps its identifier.
- **Tag:** `IB15`.
- **Switch:** `BLACKMAIL_FOUR_PEOPLE_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.99999999999999999999-feat-blackmail-four-people.js`. Holds `IB15`, the switch and its one-entry table (the approved words). Wraps `SEARCH14.get` (outermost at its place in the manifest): in the copy of the Scorpion Instigator's record that `get` returns, "Blackmail (Advantage)" in Requirements becomes "Blackmail on 4 different people (Advantage)". Marks the page `body.ib15-on`. |
| Manifest | The one entry naming that file, right after B10's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `blackmail-four-people-seam` (a guarded `Object.assign`), right after B10's. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`, after B10's. |

It adds no stylesheet, no save field and no storage key. `SEARCH14.get` returns a fresh copy each call, so the index itself is not changed. Its names: `BLACKMAIL_FOUR_PEOPLE_ENABLED`, `IB15`, `ib15-on`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder.
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>`.
3. Run the scratch copy's `build/recombine.py --verify`.

The rebuild is exactly B10's build: 17,834,512 bytes, SHA-256 `bb28614b38a0a43c0be3dd5453110b03a3f8fcf0a41c3f0af466c08838f4342d`. `qa/test-removal.py` proves that rebuild, that B10 removed next gives B06's build exactly (`96486d74…66f3`), and that B10 can be removed with this unit kept.

**Switching it off instead:** set `BLACKMAIL_FOUR_PEOPLE_ENABLED = false`. Nothing is wrapped, the body class is not set, and Search says "Blackmail (Advantage)" as before.

## Dependencies (declared)

- **Phase 14, Search (Part K):** it wraps `SEARCH14.get`. Phase 14's remover names `SEARCH14`, so it refuses while this unit is present: remove this unit first. Declared in Phase 14's `ROLLBACK.md` ("Depended on by Release 15b B11").
- **BUGFIX — Instigator Blackmail Count, none by name:** the words are the ones that fix's picker check uses (the owner's ruling R17, 23 October 2026; Core p.249, and p.146). This unit keeps its own copy of the words and reads nothing of the fix's, so either can be removed without the other.
- **Release 15b B11.1** wraps `SEARCH14.get` after this unit and names nothing of it.

No older remover other than Phase 14's names this unit's file (`qa/surface-hits.log`).

## Harnesses that follow this unit (declared)

None needed changing (see the README's light checks).
