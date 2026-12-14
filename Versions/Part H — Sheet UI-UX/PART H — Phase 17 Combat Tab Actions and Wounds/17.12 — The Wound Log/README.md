# 17.12 — The Wound Log

Phase 17 (Part H), the Combat tab (step 3 after Phase 15), unit 17.12: approved by the owner on 12 December 2026 (the step 3 board, round 1 cards 14 (the log) and 15 (Undo), with the owner's cap of 10 entries).
Release: 17b (wounds and rest). Marker `PART H PHASE 17.12`, switch `WOUND_LOG_ENABLED`.

## What the player sees

Under Take damage and Heal, a Wound log: one line for each change, newest first, "Round 2 · took 9 (12 − Reduction 3) → Hurt" (the Round only in a fight). Undo on the latest line only ("Only the latest entry can be undone."); undoing a hit that spent a Void Point gives the Void Point back. "Adjust total" (a link) opens today's −, slider and +; Done logs one line, "total set to 11 (was 9)". Back to no Wounds, the log keeps only the line that brought you there; the next Wound starts a new log. At most 10 lines. The slider and its − and + are no longer shown on screen (the printed sheet keeps them).

## How it is built

Listens to unit 17.11's `WD1711.listeners` and keeps its own list (`WL1712.entries`, 10 at most); Undo calls `WD1711.revert()`. Adjust total shows the trunk's own `.wound-controls` (a class on `.wound-section`) and records one entry when it closes or before the next window change (it wraps `WD1711.open`). It wraps `applyData()` and `resetToBaseline()` so another character starts with an empty log. `WL1712.load(list)` is unit 17.14's way in.

## Checks

`qa/wound-log-harness.cjs` (16 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 on the Mirumoto Kenji, and the print view. Run with the QA
environment (Versions/CLAUDE.md): `node "qa/wound-log-harness.cjs" [sheet.html]`. Checks marked `// guard` in
`../qa/build/harness-core-17b.cjs` must also pass with the unit removed.

Removal proof, the device round and qualification follow the grouped QA process and are recorded in the phase README
when run.
