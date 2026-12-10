# 16.5 — The Combat i's at the End of Their Headings

Phase 16 (Part H), the stats header (step 2 after Phase 15), unit 16.5: approved by the owner on 10 December 2026 (the step 2 board, round 1 card 6).
Release: 16a (the header). Marker `PART H PHASE 16.5`, switch `COMBAT_I_AT_END_ENABLED`.

## What the player sees

On the Combat page, the i on the "Armor & TN" and "Weapons" headings sits at the right-hand end of the heading, where the other cards' i sits. The buttons, their names and their windows are unchanged.

## How it is built

Layout only: `margin-left:auto` on the two buttons (the headings are already flex rows). The fragment is the switch and the seam.

## Checks

`qa/combat-i-end-harness.cjs` (8 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 and
laptop 1440 × 1000 on Release 15a A03's dense test character. Run with the QA environment (Versions/CLAUDE.md):
`node "qa/combat-i-end-harness.cjs" [sheet.html]`. The phase's light check (`../qa/build/light.cjs`) covers units 16.1-16.7 together.

Removal proof, the group QA, the device round and qualification follow the grouped QA process and are recorded in
the phase README when run.
