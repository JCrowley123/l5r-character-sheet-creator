# Removing 18.13 — Each Weapon's Facts on Its Row

18.13 is one independently removable unit of Phase 18 (Part H), starting equipment: each weapon's Attack, Damage, range and size on its row in Weapons you own, and its own rule in the Attack & Damage window.

- **Marker:** `PART H PHASE 18.13`.
- **Tag:** `WF1813`.
- **Switch:** `WEAPON_FACTS_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999313-feat-weapon-facts.js`. Holds `WF1813` and the switch `WEAPON_FACTS_ENABLED`. |
| Stylesheet | `src/css/1218-weapon-facts.css` (every rule under `html body.wf1813-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `weapon-facts-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `WEAPON_FACTS_ENABLED`, `WF1813`, `wf1813-on`, `#wf1813Rules` and the `wf1813-*` classes.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `WEAPON_FACTS_ENABLED = false` in its fragment. Nothing installs: the line under each weapon reads its Skill and size, as in release 18a, and the Attack & Damage window ends with its sums.

## Dependencies (declared)

- **Trunk:** `findWeapon()`, `findArrow()`, `weaponUsesAmmo()`, `getRowArrowType()`, `DEFAULT_ARROW`, `showCombatFormulaInfo()`.

**What it needs from other removable work:**

- 17.5 (`OE175`: `installed`, `ownLine`, `rows`, `name`, `signature`, `render`): without it this unit installs nothing.

**Who depends on this unit:**

- None.

## Checks in other phases' harnesses made conditional on this unit (declared)

Each asks the seam whether this unit is installed (`window.__L5R_TEST__.WF1813.installed`); if not, it runs exactly as
before. None is relaxed. Measured on 18 December 2026: each harness passes in full on the build with all of release
18b, on 18b without 18.15, and on release 18a's build (no 18b unit).

| Harness | Check | With this unit installed, the check requires |
|---|---|---|
| Phase 17 (Part H), unit 17.5, `qa/build/harness-core.cjs` (run by `owned-equipped-harness.cjs`) | `OE175-OWNED-LIST` | the grey line under each weapon gives its Skill, then Attack and Damage, then its size ("Kenjutsu · Attack 6k3 · Damage 6k2 · Medium"), each "·" joined to the fact before it by a no-break space (revision 1); the names, badges and Equip/Unequip are as before |
