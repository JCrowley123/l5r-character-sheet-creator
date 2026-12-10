# Removing 16.6 — One Stance i

16.6 is one independently removable unit of Phase 16 (Part H), the stats header: one i on the Stance heading, one window for all five stances.

- **Marker:** `PART H PHASE 16.6`.
- **Tag:** `SI166`.
- **Switch:** `ONE_STANCE_I_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999996-feat-one-stance-i.js`. Holds `SI166` and the switch `ONE_STANCE_I_ENABLED`. |
| Stylesheet | `src/css/1179-one-stance-i.css` (every rule under `html body.si166-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `one-stance-i-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `ONE_STANCE_I_ENABLED`, `SI166`, `si166-on`, `#si166StanceInfo` and the `si166-*` classes.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `ONE_STANCE_I_ENABLED = false` in its fragment. Nothing installs and the sheet is as before.

## Dependencies (declared)

- **Trunk:** `#stanceDetails`, `#combatTnInfoBtn` (copied), `populateInfoOverlay()`, `STANCE_LIBRARY`, `getCurrentStance()`, `#stanceInfoOverlay`.
- **Comment-only / look:** the copied i carries Release 15b B18's `bn15-i` class when B18 is in, so it is drawn as B18 draws the others; without B18 this unit's stylesheet draws a plain circled i.

**Who depends on this unit:**

- None.

## Checks in other phases' harnesses made conditional on this unit (declared)

Each asks the seam whether this unit is installed (`window.__L5R_TEST__.SI166.installed`); if not, it runs exactly as before. None is relaxed.

| Harness | Checks | With this unit installed, the check requires |
|---|---|---|
| Release 15b B18, `button-names-harness.js` | `BN-COMBAT-I-PHONE` | the five tile i's keep their names and are not drawn; the heading's one i is named "Stance information", has the ring look, and opens the "Stances" window with the stance unchanged |
| Release 15b B18, `button-names-harness.js` | `BN-COMBAT-I-DESKTOP` | four ring i's on the Combat page (TN, Attack, the weapon, Stance), not eight, the tile i's not drawn |
