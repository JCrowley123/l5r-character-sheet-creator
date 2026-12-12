# Removing 17.4 — Move

17.4 is one independently removable unit of Phase 17 (Part H), the Combat tab: Free and Simple Move with your distances (audit question 9).

- **Marker:** `PART H PHASE 17.4`.
- **Tag:** `MV174`.
- **Switch:** `MOVE_IN_LIST_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999204-feat-move-in-list.js`. Holds `MV174` and the switch `MOVE_IN_LIST_ENABLED`. |
| Manifest | The entries naming that file, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `move-in-list-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `MOVE_IN_LIST_ENABLED`, `MV174`, `mv174-on`, the `mv174-*` classes.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `MOVE_IN_LIST_ENABLED = false` in its fragment. Nothing installs and the sheet is as before.

## Dependencies (declared)

- **Trunk:** `#ring_water`, `#disadvList`.

**What it needs from other removable work:**

- 17.1 (`AC171`): without it this unit installs nothing.

**Who depends on this unit:**

- None.
