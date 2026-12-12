# 17.3 — Kata and Kiho in the List

Phase 17 (Part H), the Combat tab (step 3 after Phase 15), unit 17.3: approved by the owner on 12 December 2026 (the step 3 board, round 1 card 4).
Release: 17a (actions). Marker `PART H PHASE 17.3`, switch `KATA_KIHO_IN_LIST_ENABLED`.

## What the player sees

Each Kata in Simple actions with Activate: tapping it makes it your active Kata (the row and button say so, and its text opens); tapping again clears it; leaving the fight clears it. Each Kiho in Free actions with Use: a window with its text and two ways to activate it, Spend a Void Point (Free) or Roll Meditation (TN 15 Complex, TN 30 Simple).

## How it is built

Two providers registered with 17.1. Kata and Kiho are read from the Techniques list's own entries by their "[Kata — Ring Mastery]" / "[Kiho — Ring Mastery, Type]" description prefix. Use presses the Void card's own "Activate a Kiho" spend, or the Meditation Skill's roll button.

## Checks

`qa/kata-kiho-in-list-harness.cjs` (7 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 on the Mirumoto Kenji, with a Kata and a Kiho added. Run with the QA
environment (Versions/CLAUDE.md): `node "qa/kata-kiho-in-list-harness.cjs" [sheet.html]`. Checks marked `// guard` in
`../qa/build/harness-core.cjs` must also pass with the unit removed.

Removal proof, the device round and qualification follow the grouped QA process and are recorded in the phase README
when run.
