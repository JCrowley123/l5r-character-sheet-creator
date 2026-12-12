# 17.4 — Move

Phase 17 (Part H), the Combat tab (step 3 after Phase 15), unit 17.4: approved by the owner on 12 December 2026 (the step 3 board, round 1 card 5 (combat audit question 9, "Show Move with distances")).
Release: 17a (actions). Marker `PART H PHASE 17.4`, switch `MOVE_IN_LIST_ENABLED`.

## What the player sees

Move in Simple actions, "Up to N ft (Water W × 10)", and in Free actions, "Up to N ft (Water W × 5); at most N ft a Round" (Core p.86). Lame, Blind and Small lower the Water Ring for movement as their library text says, and the line names it ("Water 3, counted as 1 for Lame").

## How it is built

Two providers registered with 17.1. The Water Ring is read from `#ring_water`; the Disadvantages from `#disadvList`, which a MutationObserver follows.

## Checks

`qa/move-in-list-harness.cjs` (7 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 on the Mirumoto Kenji and on the dense test character (Blind). Run with the QA
environment (Versions/CLAUDE.md): `node "qa/move-in-list-harness.cjs" [sheet.html]`. Checks marked `// guard` in
`../qa/build/harness-core.cjs` must also pass with the unit removed.

Removal proof, the device round and qualification follow the grouped QA process and are recorded in the phase README
when run.
