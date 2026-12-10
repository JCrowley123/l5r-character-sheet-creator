# 16.1 — Your Stats Under Your Name

Phase 16 (Part H), the stats header (step 2 after Phase 15), unit 16.1: approved by the owner on 10 December 2026 (the step 2 board, round 1 cards 1-2 and round 2 cards 1-2).
Release: 16a (the header). Marker `PART H PHASE 16.1`, switch `STATS_HEADER_ENABLED`.

## What the player sees

Your key stats sit under your name on every page, drawn in the sheet's own materials (its small capitals and hairlines, the Void card's dots, an ink shield round Armor TN, a small copy of the Combat page's wound track). Phone: the name and its buttons share one line (a long name shrinks to fit, down to three-quarters of its size, and only then ends in "…") and two lines of stats sit under it. Laptop: the same stats in the name row's empty middle. Wounds turn red once hurt. Initiative shows the Initiative Score once one is set, otherwise the dice. Spell slots show for casters only (every slot left, the shared Bonus slots included). While the moon is full (Lord Moon's Curse) Void adds "+ the moon’s", as Quick Access did.

## How it is built

One fragment builds the header once (`#sh161Header`) and refreshes its values after the sheet's own render functions run (recalcAll, refreshAllAdvConfigControls, renderWounds, renderVoidPips, renderSpellPips, renderCombatRoundUI, the Initiative Score's refresh) and when the Wounds box is typed in. It reads every value from the element the sheet treats as the authority; it computes nothing for the rules and saves nothing. Other units add to it through `SH161.onRender` and its elements (`SH161.wrap`, `band`, `stats`, `cells`).

## Checks

`qa/stats-header-harness.cjs` (34 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 and
laptop 1440 × 1000 on Release 15a A03's dense test character. Run with the QA environment (Versions/CLAUDE.md):
`node "qa/stats-header-harness.cjs" [sheet.html]`. The phase's light check (`../qa/build/light.cjs`) covers units 16.1-16.7 together.

Removal proof, the group QA, the device round and qualification follow the grouped QA process and are recorded in
the phase README when run.
