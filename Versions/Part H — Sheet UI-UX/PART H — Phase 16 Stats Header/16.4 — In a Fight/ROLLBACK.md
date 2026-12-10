# Removing 16.4 — In a Fight

16.4 is one independently removable unit of Phase 16 (Part H), the stats header: in a fight, the header adds the Round and your Stance.

- **Marker:** `PART H PHASE 16.4`.
- **Tag:** `IF164`.
- **Switch:** `FIGHT_LINE_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999994-feat-fight-line.js`. Holds `IF164` and the switch `FIGHT_LINE_ENABLED`. |
| Stylesheet | `src/css/1177-fight-line.css` (every rule under `html body.if164-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `fight-line-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `FIGHT_LINE_ENABLED`, `IF164`, `if164-on`, `.if164-fight`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `FIGHT_LINE_ENABLED = false` in its fragment. Nothing installs and the sheet is as before.

## Dependencies (declared)

- **Hard, on unit 16.1** (`SH161.wrap`, `SH161.onRender`).
- **Trunk:** `isCombatActive()`, `getCombatRound()`, `getCurrentStance()`.

**Who depends on this unit:**

- None.
