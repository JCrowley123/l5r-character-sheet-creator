# Removing 17.12 — The Wound Log

17.12 is one independently removable unit of Phase 17 (Part H), the Combat tab: a wound log with Undo for the latest entry, cleared at no Wounds, at most 10 entries.

- **Marker:** `PART H PHASE 17.12`.
- **Tag:** `WL1712`.
- **Switch:** `WOUND_LOG_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999212-feat-wound-log.js`. Holds `WL1712` and the switch `WOUND_LOG_ENABLED`. |
| Stylesheet | `src/css/1192-wound-log.css` (every rule under `html body.wl1712-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `wound-log-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `WOUND_LOG_ENABLED`, `WL1712`, `wl1712-on`, `#wl1712Log`, `#wl1712Adjust`, `#wl1712Undo` and the `wl1712-*` classes; the API `WL1712.entries`, `WL1712.load`, `WL1712.clear`, `WL1712.adjust`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `WOUND_LOG_ENABLED = false` in its fragment. Nothing installs and the sheet is as before, except as noted under Dependencies.

## Dependencies (declared)

- **Trunk:** `.wound-section`, `.wound-controls`, `#woundStepUp`, `#woundStepDown`, `#woundsTakenSlider`, `#f_woundsTaken`, `#stanceInfoRing`, `populateInfoOverlay()`, `closeStanceInfo()`, `collectData()`, `applyData()` and `resetToBaseline()` (wrapped).

**What it needs from other removable work:**

- 17.11 (`WD1711`), including its tabs, show, subtitle and refresh methods. Without it this unit installs nothing.

**Who depends on this unit:**

- 17.14 (`FK1714`), soft: without this unit the fight is kept without its log.
- Phase 1.6 (Part H) and Release 15a A02: their checks open Adjust total first when this unit is in the build (declared changes).

## Checks in other phases' harnesses made conditional on this unit (declared)

Each asks the seam whether this unit is installed (`window.__L5R_TEST__.WL1712.installed`); if not, it runs exactly as
before. None is relaxed. Each passes on the 17b build and on 17a as live (`6f47ff28`), 14 December 2026.

| Harness | Checks | With this unit installed, the check requires |
|---|---|---|
| Phase 1.6 (Part H), `wound-bar-harness.js` | the + step | the harness opens `WD1711.open('log')`, clicks Adjust total before + and closes the window before testing the rest of the page |
| Release 15a A02, `floating-strip-harness.js` | `COMBAT-WOUND-PLUS-REACHABLE` | the same, before measuring that the floating controls leave + reachable |
