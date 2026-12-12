# 17.9 — Hit or Miss

Phase 17 (Part H), the Combat tab (step 3 after Phase 15), unit 17.9: approved by the owner on 12 December 2026 (the step 3 board, round 3 card 2).
Release: 17a (actions). Marker `PART H PHASE 17.9`, switch `HIT_OR_MISS_ENABLED`.

## What the player sees

A weapon attack's result asks "What did the GM say?" with Hit ("Roll damage 6k2") and Miss. With Raises called, the line under the total reads "N rolled, −X for k Raises (names)" and follows the dice you tap. Hit rolls the damage at once, Increased Damage's dice included; Feint adds half the margin over the Armor TN you type in (at most Insight Rank × 5); Disarm rolls only 2k1 (no Strength). The damage result lists what comes next for each manoeuvre. Miss closes the window.

## How it is built

Wraps `performWeaponAttack()` (after a result, decorate it) and `getWeaponDamageDice()` (adds Increased Damage's dice for the one Hit roll only, through `HM179.pending`). The lines under the totals follow the live total through a MutationObserver that ignores its own writes.

## Checks

`qa/hit-or-miss-harness.cjs` (11 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 on the Mirumoto Kenji. Run with the QA
environment (Versions/CLAUDE.md): `node "qa/hit-or-miss-harness.cjs" [sheet.html]`. Checks marked `// guard` in
`../qa/build/harness-core.cjs` must also pass with the unit removed.

Removal proof, the device round and qualification follow the grouped QA process and are recorded in the phase README
when run.
