# 16.3 — Quick Access Goes

Phase 16 (Part H), the stats header (step 2 after Phase 15), unit 16.3: approved by the owner on 10 December 2026 (the step 2 board, round 1 card 4).
Release: 16a (the header). Marker `PART H PHASE 16.3`, switch `QUICK_ACCESS_GONE_ENABLED`.

## What the player sees

Quick Access's floating button (bottom left) and its panel leave the screen: the header now shows the same stats on every page. The floating dice stays, bottom right.

## How it is built

Phase 2 (Part H) is not edited. Its code still builds and refreshes the panel and the features that write into it still do; this unit hides the button and the panel (`display:none`) and closes the panel if it was open. It installs only while the header (16.1) is installed, so removing or switching off the header brings Quick Access back by itself.

## Checks

`qa/quick-access-goes-harness.cjs` (10 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 and
laptop 1440 × 1000 on Release 15a A03's dense test character. Run with the QA environment (Versions/CLAUDE.md):
`node "qa/quick-access-goes-harness.cjs" [sheet.html]`. The phase's light check (`../qa/build/light.cjs`) covers units 16.1-16.7 together.

Removal proof, the group QA, the device round and qualification follow the grouped QA process and are recorded in
the phase README when run.
