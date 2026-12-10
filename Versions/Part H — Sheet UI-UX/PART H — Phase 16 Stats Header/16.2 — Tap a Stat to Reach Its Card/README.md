# 16.2 — Tap a Stat to Reach Its Card

Phase 16 (Part H), the stats header (step 2 after Phase 15), unit 16.2: approved by the owner on 10 December 2026 (the step 2 board, round 1 card 3).
Release: 16a (the header). Marker `PART H PHASE 16.2`, switch `STAT_TAP_ENABLED`.

## What the player sees

Each stat in the header is a button to the card it comes from: Wounds → the Combat page's Wounds; Armor TN and Initiative → the Combat page's Armor & TN, opened; Void → the Void card on Rings & Traits; Spell slots → the Spell Slots page. The page turns, the card scrolls to the top of its page and its heading takes focus for that moment (the Phase 15 rule for buttons that open another page): no ring drawn, no phone keyboard.

## How it is built

The five header cells get `role="button"`, `tabindex="0"`, a description and click and Enter/Space handlers. The page turns with the carousel's own `goToTab()`; after it settles, the card's scrolling box is moved and the heading focused (tabindex -1 given back when it loses focus).

## Checks

`qa/stat-tap-harness.cjs` (16 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 and
laptop 1440 × 1000 on Release 15a A03's dense test character. Run with the QA environment (Versions/CLAUDE.md):
`node "qa/stat-tap-harness.cjs" [sheet.html]`. The phase's light check (`../qa/build/light.cjs`) covers units 16.1-16.7 together.

Removal proof, the group QA, the device round and qualification follow the grouped QA process and are recorded in
the phase README when run.
