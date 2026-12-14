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

## The Feint check floored at 0 (owner's word, 14 December 2026)

During release 17b's run of every older check, `HM179-FEINT-ADDED` failed once on a very low attack: 8 rolled, −10 for
two Raises, a total of −2. The check expected a Feint bonus of `Math.min(Math.floor(-2 / 2), 5)` = −1; the sheet adds
+0, because it floors the bonus at 0 (you cannot beat the TN by less than nothing). The sheet was right; the check
missed the floor. On the owner's word ("fix 17a's Feint check so it stops at 0") the expected value in
`qa/build/harness-core.cjs` is now `Math.max(0, …)` of the same expression. Nothing else in the check changed: the
bonus must still equal that value exactly and the total must still be the rolled damage plus it. The check id and
count (11) are unchanged. Shown passing on the 17b build and on 17a as live, with ordinary dice and with every die
forced to 1 (Phase 17's README, release 17b).
