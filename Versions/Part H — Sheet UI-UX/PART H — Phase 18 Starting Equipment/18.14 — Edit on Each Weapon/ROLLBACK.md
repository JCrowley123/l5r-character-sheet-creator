# Removing 18.14 — Edit on Each Weapon

18.14 is one independently removable unit of Phase 18 (Part H), starting equipment: Edit on each weapon in Weapons you own, as armour has.

- **Marker:** `PART H PHASE 18.14`.
- **Tag:** `EW1814`.
- **Switch:** `EDIT_WEAPON_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999314-feat-edit-weapon.js`. Holds `EW1814` and the switch `EDIT_WEAPON_ENABLED`. |
| Stylesheet | `src/css/1218.5-edit-weapon.css` (every rule under `html body.ew1814-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `edit-weapon-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `EDIT_WEAPON_ENABLED`, `EW1814`, `ew1814-on`, `#ew1814Win` and the `ew1814-*` classes.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `EDIT_WEAPON_ENABLED = false` in its fragment. Nothing installs: each weapon has Equip and Remove beside its name, as in release 18a.

## Dependencies (declared)

- **Trunk:** `findWeapon()`, `getWeaponAttackDice()`, `getWeaponDamageDice()`, `getCharacterSkillRank()`, `getRowArrowType()`, `refreshWeaponRow()`, `recalcAll()`, `setStatus()`, `WEAPON_SKILL_ORDER`, `WEAPON_LIBRARY`.

**What it needs from other removable work:**

- 17.5 (`OE175`: `installed`, `ownedRow`, `button`, `name`, `askRemove`, `signature`, `render`): without it this unit installs nothing.
- 17.7, for its look only (`ar177-own`, `ar177-btns` and the window's classes): without it the buttons stay beside the name and the window is unstyled.

**Who depends on this unit:**

- 18.15 (`WL1815`) needs Edit to change a weapon on screen: it installs nothing without this unit; remove it first (the removal chain registry does).

## Checks in other phases' harnesses made conditional on this unit (declared)

Each asks the seam whether this unit is installed (`window.__L5R_TEST__.EW1814.installed`); if not, it runs exactly as
before. None is relaxed. Measured on 18 December 2026: each harness passes in full on the build with all of release
18b, on 18b without 18.15, and on release 18a's build (no 18b unit).

| Harness | Check | With this unit installed, the check requires |
|---|---|---|
| Phase 17 (Part H), unit 17.5, `qa/build/harness-core.cjs` (run by `owned-equipped-harness.cjs`) | `OE175-OWNED-LIST`, `OE175-REMOVE-ON-EACH-ROW` | each weapon's buttons are Edit, then Equip or Unequip, then Remove; Remove is still the last and inside the row |
