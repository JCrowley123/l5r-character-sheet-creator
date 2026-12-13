# Removing 17.10 — Ranged in the List

17.10 is one independently removable unit of Phase 17 (Part H), the Combat tab: a bow's arrows in the Actions card, greyed in Full Attack with the reason.

- **Marker:** `PART H PHASE 17.10`.
- **Tag:** `RG1710`.
- **Switch:** `RANGED_IN_LIST_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999210-feat-ranged-in-list.js`. Holds `RG1710` and the switch `RANGED_IN_LIST_ENABLED`. |
| Manifest | The entries naming that file, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `ranged-in-list-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `RANGED_IN_LIST_ENABLED`, `RG1710`, `rg1710-on`, the `rg1710-*` classes.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `RANGED_IN_LIST_ENABLED = false` in its fragment. Nothing installs and the sheet is as before.

## Dependencies (declared)

- **Trunk:** `weaponUsesAmmo()`, `getRowArrowType()`, `arrowFromEquipLabel()`, `#equipTable`, `getCurrentStance()`, `performWeaponAttack()`; from revision 1 `spendArrow()` (wrapped, to note an attack's arrows), `addArrowToEquipment()`, `getLastArrowUsed()`, `setLastArrowUsed()`, `setStatus()` (all Feature 6 (Part C) or older).

**What it needs from other removable work:**

- 17.1 (`AC171`): without it this unit installs nothing.

**Who depends on this unit:**

- None.
