# 17.12 — The Wound Log

Phase 17 (Part H), the Combat tab (step 3 after Phase 15), unit 17.12: approved by the owner on 12 December 2026 (the step 3 board, round 1 cards 14 (the log) and 15 (Undo), with the owner's cap of 10 entries).
Release: 17b (wounds and rest). Marker `PART H PHASE 17.12`, switch `WOUND_LOG_ENABLED`.

## What the player sees

Open Take damage or Heal and select Log. The newest change appears first, "Round 2 · took 9 (12 − Reduction 3) → Hurt" (the Round only in a fight). Undo on the latest line only ("Only the latest entry can be undone."); undoing a hit that spent a Void Point gives the Void Point back. "Adjust total" (a link) opens today's −, slider and +; Done logs one line, "total set to 11 (was 9)". Back to no Wounds, the log keeps only the line that brought you there; the next Wound starts a new log. At most 10 lines. The printed sheet keeps the controls in the Wounds section.

## How it is built

Listens to unit 17.11's `WD1711.listeners` and keeps its own list (`WL1712.entries`, 10 at most); Undo calls `WD1711.revert()`. Adjust total moves the original `.wound-controls` into the Log tab. Done, leaving that tab or closing the window records a changed total once and returns the controls to their original position. It wraps `applyData()` and `resetToBaseline()` so another character starts with an empty log. `WL1712.load(list)` is unit 17.14's way in.

## Revision 1 (14 December 2026)

[Release 17b revision board](https://claude.ai/artifact/2zPeaFqzqeyGX9sJUT1DeC). Cards 1 and 2 put the newest ten lines and Correct the total inside Log. While editing, Undo waits for Done so it cannot reverse the wrong entry. Printing uses the original controls in their usual place. A `collectData()` wrapper keeps the Wounds field in its original position in the save while the controls are in the window.

The original 16 checks read the log inside the window. Seven more check placement, one combined correction, updated Heal, returning the controls on close, logging that change, taking damage after Undo and zero autosave writes for an unchanged adjustment. Phase 1.6 and A02 open Log before pressing Adjust total.

## Checks

`qa/wound-log-harness.cjs` (23 checks, pinned in `qa/expected-checks.json`), phone 390 × 844, laptop 1440 × 1000 and the print view on Mirumoto Kenji. Run with the QA
environment (Versions/CLAUDE.md): `node "qa/wound-log-harness.cjs" [sheet.html]`. Checks marked `// guard` in
`../qa/build/harness-core-17b.cjs` must also pass with the unit removed.

Removal proof, the device round and qualification follow the grouped QA process and are recorded in the phase README
when run.
