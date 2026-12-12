# Removing 17.9 — Hit or Miss

17.9 is one independently removable unit of Phase 17 (Part H), the Combat tab: the attack result: called Raises shown under the total, then Hit (rolls damage) or Miss.

- **Marker:** `PART H PHASE 17.9`.
- **Tag:** `HM179`.
- **Switch:** `HIT_OR_MISS_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999209-feat-hit-or-miss.js`. Holds `HM179` and the switch `HIT_OR_MISS_ENABLED`. |
| Stylesheet | `src/css/1189-hit-or-miss.css` (every rule under `html body.hm179-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `hit-or-miss-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `HIT_OR_MISS_ENABLED`, `HM179`, `hm179-on`, `#hm179Ask`, `#hm179Next` and the `hm179-*` classes; `HM179.pending`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `HIT_OR_MISS_ENABLED = false` in its fragment. Nothing installs and the sheet is as before.

## Dependencies (declared)

- **Trunk:** `performWeaponAttack()`, `getWeaponDamageDice()`, `rollWeaponDamage()`, `showRollResult()`, `rollDicePool()`, `closeRollModal()`, `#rollTotalDisplay`, `#rollModalBody`, `f_insightRank`.

**What it needs from other removable work:**

- Soft: 17.8 (`RA178.last`), guarded.

**Who depends on this unit:**

- None.
