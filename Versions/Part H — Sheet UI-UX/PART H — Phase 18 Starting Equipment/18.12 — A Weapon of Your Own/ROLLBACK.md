# Removing 18.12 — A Weapon of Your Own

18.12 is one independently removable unit of Phase 18 (Part H), starting equipment: Something else… at the foot of the Add weapon window adds a weapon of your own.

- **Marker:** `PART H PHASE 18.12`.
- **Tag:** `OW1812`.
- **Switch:** `OWN_WEAPON_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999312-feat-own-weapon.js`. Holds `OW1812` and the switch `OWN_WEAPON_ENABLED`. |
| Stylesheet | `src/css/1217.5-own-weapon.css` (every rule under `html body.ow1812-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `own-weapon-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `OWN_WEAPON_ENABLED`, `OW1812`, `ow1812-on`, `#ow1812Win` and the `ow1812-*` classes.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `OWN_WEAPON_ENABLED = false` in its fragment. Nothing installs: the Add weapon window lists only the weapons in the list.

## Dependencies (declared)

- **Trunk:** `makeWeaponRow()`, `refreshAllWeaponRows()`, `recalcAll()`, `setStatus()`, `#weaponsBody`.

**What it needs from other removable work:**

- 18.11 (`AW1811`: `installed`, `extras`, `groups`): without it this unit installs nothing.
- 17.5 (`OE175.render`), through 18.11, and 17.7 for its look.

**Who depends on this unit:**

- None.
