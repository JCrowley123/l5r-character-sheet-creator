# 18.2 — Ashigaru and Riding Armour

Phase 18 (Part H), starting equipment (step 3.5 after Phase 15), unit 18.2: approved by the owner on 17 December 2026 (the step 3.5 board, card 14 (two new types)).
Release: 18a. Marker `PART H PHASE 18.2`, switch `MORE_ARMOUR_TYPES_ENABLED`.

## What the player sees

Armour you own's Edit window offers Light, Heavy, Ashigaru, Riding and Other. Ashigaru Armor is +3 Armor TN, Reduction 1, no TN rule. Riding Armor is +4, Reduction 4 and counts as heavy armour: the TN of every Agility or Reflexes Skill roll, attacks included, is 5 higher ("Riding armour" in the roll window, −5 to the total), never damage (Core p.198). An armour typed as 3/1 or 4/4 into the Armor & TN fields reads as Ashigaru or Riding. Riding armour's +12 on horseback, and its rule lifted when mounted, wait for mounted combat (FT-54).

## How it is built

Added to unit 17.7 from outside, by property: its `TYPES` table (two entries), `typeOf`, `modifiers` (the Riding rule, through the same adv-config seat) and `edit` (the two options inserted before Other, and the window's line "Light, Heavy, Ashigaru and Riding use the book's numbers"). No element, no stylesheet, no save field: the type is saved in 17.7's own `f_armour177`.

## Checks

`qa/more-armour-types-harness.cjs` (9 checks, pinned in `qa/expected-checks.json`). Run with the QA
environment (Versions/CLAUDE.md): `node "qa/more-armour-types-harness.cjs" [sheet.html]`. The checks pass on this unit's own stage of the
removal chain, without the units after it (`../qa/build/stages-check.py`).

Removal proof, the device round and qualification are recorded in the phase README.
