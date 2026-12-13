# 17.10 — Ranged in the List

Phase 17 (Part H), the Combat tab (step 3 after Phase 15), unit 17.10: approved by the owner on 12 December 2026 (the step 3 board, round 3 card 3).
Release: 17a (actions). Marker `PART H PHASE 17.10`, switch `RANGED_IN_LIST_ENABLED`.

## What the player sees

A bow's row in the Actions card reads "Bow · Willow Leaf · 20 left · range asked when you attack" (the arrow it is loaded with, or the only kind held, and how many). In Full Attack stance it is greyed with "Full Attack: no ranged attacks this round" and its buttons do nothing.

## How it is built

One weapon decorator pushed onto 17.1's `AC171.weaponDecorators`. Arrows are read through Feature 6 (Part C)'s own `arrowFromEquipLabel()` from the Equipment list, which it follows; it also redraws after each attack.

## Revision 1 (13 December 2026)

Approved on the 17a revision board (https://claude.ai/artifact/2RCS72aRKB4C3fteBQ1i7n), from the owner's device round. Card 9 (the owner chose to fix it with these revisions, though it is older than Phase 17): an attack whose roll window is cancelled gives back the arrow it spent (Feature 6 (Part C) spends it when it is picked, before the roll window). A rolled attack still spends it, hit or miss.

Checks added: `RG1710-CANCEL-GIVES-ARROW-BACK`, `RG1710-ROLLED-ARROW-SPENT`.

## Checks

`qa/ranged-in-list-harness.cjs` (9 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 on the Mirumoto Kenji, holding the Yumi. Run with the QA
environment (Versions/CLAUDE.md): `node "qa/ranged-in-list-harness.cjs" [sheet.html]`. Checks marked `// guard` in
`../qa/build/harness-core.cjs` must also pass with the unit removed.

Removal proof, the device round and qualification follow the grouped QA process and are recorded in the phase README
when run.
