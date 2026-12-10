# 16.7 — Wounds Leave Initiative Alone

Phase 16 (Part H), the stats header (step 2 after Phase 15), unit 16.7: approved by the owner on 10 December 2026 (the combat groundwork audit, question 2 (answered 9 December 2026)).
Release: 16a (the header). Marker `PART H PHASE 16.7`, switch `INITIATIVE_WITHOUT_WOUNDS_ENABLED`.

## What the player sees

Wound penalties no longer come off Initiative rolls (the owner's answer to the combat groundwork audit's question 2, option 1, audit row I02). Wound penalties raise TNs (Core pp.81-82) and the owner's house rule takes them off totals instead; an Initiative roll has no TN. Every other roll keeps the penalty exactly as before.

## How it is built

The pre-roll registry's "wounds" seat (Feature 3 (Part C), priority 40) is registered again under the same id and priority with a function that gives nothing for an Initiative roll and hands every other roll to the function the seat held before. The registry keeps its seven seats (Phase 1.5 (Part G)'s baseline).

## Checks

`qa/initiative-without-wounds-harness.cjs` (7 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 and
laptop 1440 × 1000 on Release 15a A03's dense test character. Run with the QA environment (Versions/CLAUDE.md):
`node "qa/initiative-without-wounds-harness.cjs" [sheet.html]`. The phase's light check (`../qa/build/light.cjs`) covers units 16.1-16.7 together.

Removal proof, the group QA, the device round and qualification follow the grouped QA process and are recorded in
the phase README when run.
