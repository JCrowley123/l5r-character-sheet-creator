# 18.7 — Ruined City Survivor Follows the Outfit

Phase 18 (Part H), starting equipment (step 3.5 after Phase 15), unit 18.7: approved by the owner on 17 December 2026 (the step 3.5 board, card 17 (every outfit line)).
Release: 18a. Marker `PART H PHASE 18.7`, switch `SURVIVOR_OUTFIT_ENABLED`.

## What the player sees

Ruined City Survivor (Strongholds of the Empire p.92) still asks for two outfit lines, now every line of the outfit; a choice shows what it became ("any 1 weapon: Naginata"). A lost weapon or armour leaves Weapons you own or Armour you own, and the outfit's koku comes off Koku (no further than 0); a line still in Belongings is marked Missing, as before. Choosing again, or removing the Disadvantage, puts back what it took. While a line is lost, applying another School does not take it back a second time.

## How it is built

Wraps Feature 4.5.40's (Part I) `SUPP4540.markMissing`, `restoreMissing` and `survivor.steps` by property, and 18.3's `OP183.takeBack`. What it took is recorded in 4.5.40's own `marked` list (each with the string name, notes and quantity 4.5.40 checks, plus what to put back), and the receipt line is flagged while it is lost. No element, no stylesheet.

## Checks

`qa/survivor-outfit-harness.cjs` (7 checks, pinned in `qa/expected-checks.json`). Run with the QA
environment (Versions/CLAUDE.md): `node "qa/survivor-outfit-harness.cjs" [sheet.html]`. The checks pass on this unit's own stage of the
removal chain, without the units after it (`../qa/build/stages-check.py`).

Removal proof, the device round and qualification are recorded in the phase README.
