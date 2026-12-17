# Removing 18.3 — The Outfit Where It Belongs

18.3 is one independently removable unit of Phase 18 (Part H), starting equipment: Apply School puts the outfit where it belongs, with nothing equipped or worn.

- **Marker:** `PART H PHASE 18.3`.
- **Tag:** `OP183`.
- **Switch:** `OUTFIT_PLACED_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999303-feat-outfit-placed.js`. Holds `OP183` and the switch `OUTFIT_PLACED_ENABLED`. |
| Manifest | The entries naming that file, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `outfit-placed-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds the save field noted below and no storage key. Its names: `OUTFIT_PLACED_ENABLED`, `OP183`, `op183-on`, the hidden field `f_outfit183` and the row attribute `data-op183`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `OUTFIT_PLACED_ENABLED = false` in its fragment. Nothing installs: Apply School puts every outfit line into Belongings, as before.

A save made with it keeps `f_outfit183`; without the unit the sheet ignores it. Its weapons, armour and koku are ordinary rows and numbers and stay.

## Dependencies (declared)

- **Trunk:** `makeWeaponRow()`, `makeEquipRow()`, `refreshAllWeaponRows()`, `saveSchoolApplied()`, `revertSchoolApplied()`, `getSchoolApplied()`, `setStatus()`, `applyData()`, `resetToBaseline()`, `recalcAll()`, `f_koku`, `f_zeni`, `#weaponsBody`, `#equipBody`, and Feature 6's (Part C) arrow rows (`ARROW_LIBRARY`, `arrowEquipLabel()`).

**What it needs from other removable work:**

- 18.1 (`OR181`): without it this unit installs nothing.
- 17.5 (`OE175`: `installed`, `signature`, `render`, the row flag `data-oe175`): without it this unit installs nothing.
- 17.7 (`AR177`: `put`, `takeOff`, `remove`, `state`, `TYPES`): without it this unit installs nothing.

**Who depends on this unit:**

- 18.4 (`WO184`), 18.5 (through 18.4), 18.6 (`SO186`) and 18.7 (`RS187`): each installs nothing without it.
