# 16.4 — In a Fight

Phase 16 (Part H), the stats header (step 2 after Phase 15), unit 16.4: approved by the owner on 10 December 2026 (the step 2 board, round 1 card 5 and round 2 card 3).
Release: 16a (the header). Marker `PART H PHASE 16.4`, switch `FIGHT_LINE_ENABLED`.

## What the player sees

While the Combat page's "Combat active" is ticked, the header adds one line under the stats: "In a fight · Round N · {Stance} stance". Out of a fight the line is not there. Step 4 adds conditions to it.

## How it is built

The line is built once inside the header and redrawn from `SH161.onRender`, reading `isCombatActive()`, `getCombatRound()` and `getCurrentStance()`.

## Checks

`qa/fight-line-harness.cjs` (13 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 and
laptop 1440 × 1000 on Release 15a A03's dense test character. Run with the QA environment (Versions/CLAUDE.md):
`node "qa/fight-line-harness.cjs" [sheet.html]`. The phase's light check (`../qa/build/light.cjs`) covers units 16.1-16.7 together.

Removal proof, the group QA, the device round and qualification follow the grouped QA process and are recorded in
the phase README when run.
