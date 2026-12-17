# 18.4 — The Outfit Step in the Wizard

Phase 18 (Part H), starting equipment (step 3.5 after Phase 15), unit 18.4: approved by the owner on 17 December 2026 (the step 3.5 board, cards 1 to 3 and 13 (an Outfit step; for every School; just before Review; a choice left for later)).
Release: 18a. Marker `PART H PHASE 18.4`, switch `WIZARD_OUTFIT_ENABLED`.

## What the player sees

An Outfit step just before Review. "To choose": each choice the outfit leaves, in the same box as a Skill choice, with Leave for later; "any 1 weapon" lists every weapon but Unarmed by Skill, then Something else… to name one the list lacks. "Already on your sheet": Weapons you own, Armour you own, Koku, Zeni and Belongings, as unit 18.3 placed them, and "Nothing is equipped yet: choose what you hold and wear on the Equipment page." Next asks once before leaving a choice open ("Leave for later ›"); Review lists it under Outfit. A School with no outfit in its book (the Hiruma Scout) says so.

## How it is built

One step object pushed into `CW112.steps` before Review, from outside. `CW1122.openFor` and `allOpen` (Phase 11.2.2, Part K) are wrapped by property, so the wizard's own Next reminder and Review list take the Outfit choices. A pick goes through 18.3's `OP183.choose`, so it is placed and recorded as Apply School's own lines are. `WO184.slot()` draws one choice's box; 18.5 reuses it. The boxes use the Skills step's classes (`cw1121-slot`, `cw1121-select`); its own rules are under `html body.wo184-on`.

## Checks

`qa/wizard-outfit-harness.cjs` (19 checks, pinned in `qa/expected-checks.json`). Run with the QA
environment (Versions/CLAUDE.md): `node "qa/wizard-outfit-harness.cjs" [sheet.html]`. The checks pass on this unit's own stage of the
removal chain, without the units after it (`../qa/build/stages-check.py`).

Removal proof, the device round and qualification are recorded in the phase README.
