# Removing 17.6 — Hand Slots

17.6 is one independently removable unit of Phase 17 (Part H), the Combat tab: Main hand and Off hand slots decide what you hold; a bow takes both hands.

- **Marker:** `PART H PHASE 17.6`.
- **Tag:** `HS176`.
- **Switch:** `HAND_SLOTS_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999206-feat-hand-slots.js`. Holds `HS176` and the switch `HAND_SLOTS_ENABLED`. |
| Stylesheet | `src/css/1186-hand-slots.css` (every rule under `html body.hs176-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `hand-slots-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `HAND_SLOTS_ENABLED`, `HS176`, `hs176-on`, the `hs176-*` classes.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `HAND_SLOTS_ENABLED = false` in its fragment. Nothing installs and the sheet is as before.

## Dependencies (declared)

- **Trunk:** `.wp-hand` selects, `getRowHand()`, `weaponUsesAmmo()`, `WEAPON_LIBRARY` notes, `populateInfoOverlay()`, `closeStanceInfo()`, `applyData()`, `isDualWieldActive()` (read by checks).

**What it needs from other removable work:**

- 17.5 (`OE175`): without it this unit installs nothing. From revision 1 it also sets `OE175.handLines` and `OE175.canDraw` (17.5's Hands window).

**Who depends on this unit:**

- None.

## Checks in other phases' harnesses made conditional on this unit (declared)

Each asks the seam whether this unit is installed (`window.__L5R_TEST__.HS176.installed`); if not, it runs exactly as
before. None is relaxed.

| Harness | Check | With this unit installed, the check requires |
|---|---|---|
| BUGFIX — Printed Weapon Columns, `printed-weapon-columns-harness.js` | `PWC-DATA-UNCHANGED` | the data snapshot taken after this unit has settled the two added rows, before any print; the print must change nothing |
| BUGFIX — Printed Weapon Text, `printed-weapons-harness.js` | `PW-DATA-UNCHANGED` | the data snapshot taken after this unit has settled the three added rows, before any print; the print must change nothing |
