# Removing 16.5 — The Combat i's at the End of Their Headings

16.5 is one independently removable unit of Phase 16 (Part H), the stats header: Armor & TN's and Weapons' i at the right end of their headings.

- **Marker:** `PART H PHASE 16.5`.
- **Tag:** `CE165`.
- **Switch:** `COMBAT_I_AT_END_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999995-feat-combat-i-end.js`. Holds `CE165` and the switch `COMBAT_I_AT_END_ENABLED`. |
| Stylesheet | `src/css/1178-combat-i-end.css` (every rule under `html body.ce165-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `combat-i-end-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `COMBAT_I_AT_END_ENABLED`, `CE165`, `ce165-on`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `COMBAT_I_AT_END_ENABLED = false` in its fragment. Nothing installs and the sheet is as before.

## Dependencies (declared)

- **Trunk:** `#combatTnInfoBtn`, `#combatAttackInfoBtn` and their headings.

**Who depends on this unit:**

- None.
