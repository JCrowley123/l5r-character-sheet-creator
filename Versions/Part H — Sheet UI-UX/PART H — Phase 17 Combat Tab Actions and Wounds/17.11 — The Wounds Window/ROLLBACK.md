# Removing 17.11 — The Wounds Window

17.11 is one independently removable unit of Phase 17 (Part H), the Combat tab: a Wounds window: Take damage (Reduction off, Void offered) and Heal (a night's rest shown).

- **Marker:** `PART H PHASE 17.11`.
- **Tag:** `WD1711`.
- **Switch:** `WOUNDS_WINDOW_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999211-feat-wounds-window.js`. Holds `WD1711` and the switch `WOUNDS_WINDOW_ENABLED`. |
| Stylesheet | `src/css/1191-wounds-window.css` (every rule under `html body.wd1711-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `wounds-window-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `WOUNDS_WINDOW_ENABLED`, `WD1711`, `wd1711-on`, `#wd1711Buttons`, `#wd1711OpenTake`, `#wd1711OpenHeal`, `#wd1711Damage`, `#wd1711Void`, `#wd1711Take`, `#wd1711Heal`, `#wd1711HealGo` and the `wd1711-*` classes; the API `WD1711.change`, `WD1711.revert`, `WD1711.listeners`, `WD1711.reverters`, `WD1711.nightLinks`, `WD1711.night`, `WD1711.tabs`, `WD1711.refresh`, `WD1711.show`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `WOUNDS_WINDOW_ENABLED = false` in its fragment. Nothing installs and the sheet is as before, except as noted under Dependencies.

## Dependencies (declared)

- **Trunk:** `#f_woundsTaken`, `#woundBar`, `.wound-section`, `renderWounds()`, `computeWoundThresholds()`, `WOUND_LEVELS`, `#f_armorRed`, `#f_insightRank`, `trait_stamina`, `#advList`, `canSpendVoid()`, `consumeVoidPoint()`, `recordRoundSpend()`, `getRoundSpend()`, `clearRoundSpend()`, `isCombatActive()`, `getCombatRound()`, `renderVoidPanel()`, `renderVoidPips()`, `toggleVoidDamageRow()` (wrapped), `populateInfoOverlay()`, `closeStanceInfo()`, `recalcAll()`, `setStatus()`.

**What it needs from other removable work:**

- 16.1 (Part H) (`SH161`) and 16.2 (Part H) (`TS162`), soft: without them the header does not open the window; the buttons still do.
- Feature 4.5.32 (Part I) (`DSX4532`), soft: the Great Destiny button.

**Who depends on this unit:**

- 17.12 (`WL1712`) uses the tab hook, show, subtitle and refresh in revision 1. Both 17.12 and 17.13 (`RS1713`) install nothing without this unit.
- Release 15a A19 and A19.1, Phase 16 16.2: their checks ask the seam whether this unit is in the build (declared changes).

## Checks in other phases' harnesses made conditional on this unit (declared)

Each asks the seam whether this unit is installed (`window.__L5R_TEST__.WD1711.installed`); if not, it runs exactly as
before. None is relaxed. Each passes on the 17b build and on 17a as live (`6f47ff28`), 14 December 2026.

| Harness | Checks | With this unit installed, the check requires |
|---|---|---|
| Release 15a A19, `void-spend-undo-harness.js` | `VU-TOUCH-SAVE-KEEPS-UNDO-PHONE`, `VU-DAMAGE-UNDO-DESKTOP` | the old damage row opened through the seam (`WD1711.showOldRow()`), since "Reduce damage by 10" now opens the Wounds window; the row and A19's Undo checked as before |
| Release 15a A19.1, `damage-row-harness.js` | every check (its `openRow()`) | the same: the row opened through the seam, then measured as before |
| Phase 16 (Part H) 16.2, Phase 16's `qa/build/harness-core.cjs` | `TS162-PHONE-WOUNDS`, `TS162-LAPTOP-WOUNDS` | tapping Wounds opens the Wounds window over the page you are on (Skills), titled Wounds, instead of turning to Combat |
