# Removing 18.15 — One Weapons List

18.15 is one independently removable unit of Phase 18 (Part H), starting equipment: one weapons list on screen: the Weapons card is not drawn, and its i moves to Weapons you own.

- **Marker:** `PART H PHASE 18.15`.
- **Tag:** `WL1815`.
- **Switch:** `ONE_WEAPON_LIST_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999315-feat-one-weapon-list.js`. Holds `WL1815` and the switch `ONE_WEAPON_LIST_ENABLED`. |
| Stylesheet | `src/css/1219-one-weapon-list.css` (every rule under `html body.wl1815-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `one-weapon-list-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `ONE_WEAPON_LIST_ENABLED`, `WL1815`, `wl1815-on`, `wl1815-head`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `ONE_WEAPON_LIST_ENABLED = false` in its fragment. Nothing installs: the Weapons card stays under Weapons you own, closed, with the i on its heading, as in release 18a.

## Dependencies (declared)

- **Trunk:** `#weaponsDetails`, `#combatAttackInfoBtn`, `showCombatFormulaInfo()`, `appConfirm()`, `recalcAll()`.

**What it needs from other removable work:**

- 18.11 (`AW1811`) and 18.14 (`EW1814`): without them this unit installs nothing.
- 17.5 (`OE175`: `installed`, `owned`, `name`, `askRemove`, `signature`, `render`): without it this unit installs nothing.

**Who depends on this unit:**

- None.

## Checks in other phases' harnesses made conditional on this unit (declared)

Each asks the seam whether this unit is installed (`window.__L5R_TEST__.WL1815.installed`); if not, it runs exactly as
before. None is relaxed. Measured on 18 December 2026: each harness passes in full on the build with all of release
18b, on 18b without 18.15, and on release 18a's build (no 18b unit).

| Harness | Check | With this unit installed, the check requires |
|---|---|---|
| Phase 16 (Part H), unit 16.5, `qa/build/harness-core.cjs` (run by `combat-i-end-harness.cjs`) | `CE165-PHONE-ATTACK-I-AT-END`, `CE165-LAPTOP-ATTACK-I-AT-END` | the Attack & Damage i is in the Weapons you own heading, at its right-hand end (measured against that heading, not the Weapons card's) |
| Release 15b B12.3 (Part H), `qa/screen-hints-harness.js` | `SI-SCREEN-UNCHANGED-LAPTOP`, `SI-SCREEN-UNCHANGED-PHONE` | the fourth sentence, a custom weapon's "Custom weapon — rolls whatever you type…", is not on screen with or without B12.3, as its card is not drawn; the other three show as before |
| Release 15b B18 (Part H), `qa/button-names-harness.js` | `BN-COMBAT-I-PHONE`, `BN-COMBAT-I-DESKTOP` | the Weapons card's row i's are each still named "<weapon> information" and none is shown; the Attack & Damage i is still a 28 px ring i |
| Release 15a A20 (Part H), `qa/skill-trait-choice-harness.js` | `TC-NOT-ON-ATTACK-DESKTOP` | the katana's attack is made from its Attack button in the Combat tab's actions (Phase 17's), not the Weapons card's d10; the roll still offers no Trait choice |
| BUGFIX — Printed Weapon Columns, `qa/printed-weapon-columns-harness.js` | `PWC-SCREEN-UNCHANGED` | on screen the Weapons table has no boxes before, during and after a print (its card is not drawn); it is still the same across the print |
