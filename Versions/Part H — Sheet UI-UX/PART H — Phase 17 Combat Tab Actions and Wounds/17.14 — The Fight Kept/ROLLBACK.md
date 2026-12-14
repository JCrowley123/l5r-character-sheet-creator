# Removing 17.14 — The Fight Kept

17.14 is one independently removable unit of Phase 17 (Part H), the Combat tab: your fight kept if the app closes or the page reloads.

- **Marker:** `PART H PHASE 17.14`.
- **Tag:** `FK1714`.
- **Switch:** `FIGHT_KEPT_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999214-feat-fight-kept.js`. Holds `FK1714` and the switch `FIGHT_KEPT_ENABLED`. |
| Stylesheet | `src/css/1194-fight-kept.css` (every rule under `html body.fk1714-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `fight-kept-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds one top-level save key (`fight1714`, below) and no storage key. Its names: `FIGHT_KEPT_ENABLED`, `FK1714`, `fk1714-on`, `#fk1714Kept`, `#fk1714Close` and the `fk1714-*` classes; the save key `fight1714`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `FIGHT_KEPT_ENABLED = false` in its fragment. Nothing installs and the sheet is as before, except as noted under Dependencies.

## Dependencies (declared)

- **Trunk:** `collectData()`, `applyData()`, `resetToBaseline()` and `setCombatActive()` (wrapped), `isCombatActive()`, `getCombatRound()`, `getRoundLedger()`, `getCurrentStance()`, `STANCE_LIBRARY`, `resetCombatRound()`, the hidden fight fields above, `renderCombatRoundUI()`, `renderStanceTiles()`, `renderVoidPanel()`, `recalcAll()`.

**What it needs from other removable work:**

- 17.12 (`WL1712`), soft: the wound log.
- 17.8 (`RA178`), soft. Restore the called Raises in `RA178.last` or clear them on a fresh load.

**Who depends on this unit:**

- Feature 4.5.35 (Part I): its save check sets this unit's key aside when this unit is in the build (declared change).

## Checks in other phases' harnesses made conditional on this unit (declared)

Asks the seam whether this unit is installed (`window.__L5R_TEST__.FK1714.installed`); if not, it runs exactly as before.
Passes on the 17b build and on 17a as live (`6f47ff28`), 14 December 2026.

| Harness | Checks | With this unit installed, the check requires |
|---|---|---|
| Feature 4.5.35 (Part I), `initiative-score-harness.js` | `IS-NOTHING-SAVED` | the rest of the save unchanged by an initiative roll, with this unit's own key (`fight1714`, the fight in progress) set aside: the harness rolls in a fight, and the roll is part of the Round this unit keeps |

## The save key

A save made with this unit may carry `fight1714`. Without the unit the sheet ignores it and loads the character as it did before (the fight is not brought back). A save from before this unit has no key and opens out of combat at Round 1. In revision 1 removing this unit also removes the fix for fights carrying over between characters. As nothing else in the save changed, no save-format step (Phase 7 (Part J)) is needed.
