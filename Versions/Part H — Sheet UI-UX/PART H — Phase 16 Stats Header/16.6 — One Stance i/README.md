# 16.6 — One Stance i

Phase 16 (Part H), the stats header (step 2 after Phase 15), unit 16.6: approved by the owner on 10 December 2026 (the step 2 board, round 1 card 7).
Release: 16a (the header). Marker `PART H PHASE 16.6`, switch `ONE_STANCE_I_ENABLED`.

## What the player sees

The Stance card's five i's (one under each tile) become one i at the right-hand end of the "Stance" heading. It opens one window listing all five stances in the sheet's own words, the one you are in marked ("Your stance now") and scrolled to.

## How it is built

The i is a copy of the Armor & TN heading's i (so it is drawn the same, as Release 15b B18 draws it), named "Stance information". It fills the sheet's own stance window through `populateInfoOverlay()` and then lists the stances from `STANCE_LIBRARY`. `populateInfoOverlay()` is wrapped so the next window opened through it is plain text again. The five tile i's stay in the page, hidden by the stylesheet. The new i carries no text of its own (its glyph is drawn by the stylesheet), so the heading still reads "Stance": Release 15b B12.6 finds the panel by those words when printing.

## Checks

`qa/one-stance-i-harness.cjs` (12 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 and
laptop 1440 × 1000 on Release 15a A03's dense test character. Run with the QA environment (Versions/CLAUDE.md):
`node "qa/one-stance-i-harness.cjs" [sheet.html]`. The phase's light check (`../qa/build/light.cjs`) covers units 16.1-16.7 together.

Removal proof, the group QA, the device round and qualification follow the grouped QA process and are recorded in
the phase README when run.
