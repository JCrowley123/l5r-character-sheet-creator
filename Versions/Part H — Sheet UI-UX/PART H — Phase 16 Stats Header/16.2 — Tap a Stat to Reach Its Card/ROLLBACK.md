# Removing 16.2 — Tap a Stat to Reach Its Card

16.2 is one independently removable unit of Phase 16 (Part H), the stats header: tap a stat in the header to reach its card.

- **Marker:** `PART H PHASE 16.2`.
- **Tag:** `TS162`.
- **Switch:** `STAT_TAP_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999992-feat-stat-tap.js`. Holds `TS162` and the switch `STAT_TAP_ENABLED`. |
| Stylesheet | `src/css/1175-stat-tap.css` (every rule under `html body.ts162-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `stat-tap-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `STAT_TAP_ENABLED`, `TS162`, `ts162-on`, `data-ts162`, `data-ts162-target`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `STAT_TAP_ENABLED = false` in its fragment. Nothing installs and the sheet is as before.

## Dependencies (declared)

- **Hard, on unit 16.1** (`SH161.cells`): without the header it installs nothing.
- **Trunk / carousel:** `window.__L5R_CAROUSEL__.goToTab()` and `whenSettled()`, `.wound-section`, `#armorTnDetails`, the Void card, `#spellSlotsSection`.

**Who depends on this unit:**

- None.

## Later dependants: Phase 17 (Part H), release 17b (14 December 2026)

- **Unit 17.11 (Phase 17 (Part H), the Wounds window)** soft: it wraps `TS162.go` so that tapping Wounds opens the Wounds window over the page you are on instead of turning to Combat. Without this unit the window still opens from its own buttons. This unit's own check of the Wounds tap (TS162-PHONE-WOUNDS / -LAPTOP-WOUNDS) asks the seam whether 17.11 is installed (declared there).
