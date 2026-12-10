# Removing 16.7 — Wounds Leave Initiative Alone

16.7 is one independently removable unit of Phase 16 (Part H), the stats header: wound penalties no longer lower Initiative rolls (audit question 2, option 1).

- **Marker:** `PART H PHASE 16.7`.
- **Tag:** `WI167`.
- **Switch:** `INITIATIVE_WITHOUT_WOUNDS_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999997-feat-initiative-without-wounds.js`. Holds `WI167` and the switch `INITIATIVE_WITHOUT_WOUNDS_ENABLED`. |
| Manifest | The entry naming that file, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `initiative-without-wounds-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field, no storage key and no stylesheet (it draws nothing). Its names: `INITIATIVE_WITHOUT_WOUNDS_ENABLED`, `WI167`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `INITIATIVE_WITHOUT_WOUNDS_ENABLED = false` in its fragment. Nothing installs and the sheet is as before.

## Dependencies (declared)

- **Trunk:** `PREROLL_MODIFIER_REGISTRY`, `registerPreRollModifier()`, `ROLL_KINDS`, the "wounds" seat.

**Who depends on this unit:**

- None.
