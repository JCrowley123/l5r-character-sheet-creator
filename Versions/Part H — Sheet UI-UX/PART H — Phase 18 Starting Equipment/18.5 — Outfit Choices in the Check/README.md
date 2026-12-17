# 18.5 — Outfit Choices in the Check

Phase 18 (Part H), starting equipment (step 3.5 after Phase 15), unit 18.5: approved by the owner on 17 December 2026 (the step 3.5 board, card 4 (a choice left for later is fixed in Manage mode)).
Release: 18a. Marker `PART H PHASE 18.5`, switch `OUTFIT_CHOICES_ENABLED`.

## What the player sees

The character check on Identity: "Kakita Bushi: 1 outfit choice still open — Still to choose: any 1 weapon." In Manage mode the line has Choose outfit, which opens the wizard's own choice boxes in a window (as Choose School Skills does); a pick goes where it belongs, and Done closes it. In Play the line is there without the button. While the wizard is open the check leaves it out: the wizard's Review lists it already; when the wizard closes, the check is drawn again, so a choice left for later is named at once. While Sort my outfit (18.6) is offered for an older character, the Sort window holds the choice and this line waits.

## How it is built

One rule pushed onto Phase 5's (Part J) `CHARACTER_VALIDATOR_RULES` (`outfit-choices`, info). `renderValidationReport` and `MODES12.set` are wrapped to add or take away the button, as Phase 11.2.5 (Part K) does for School Skills, and the wizard's `CW112.close` to draw the check again when the wizard closes. The rule calls `OC185.findings` by property at each run, so a later unit can wrap it (18.6 does). The window is a `<dialog id="oc185Dialog">` drawn with 18.4's `WO184.slot()`; its rules are under `html body.oc185-on`.

## Checks

`qa/outfit-choices-harness.cjs` (8 checks, pinned in `qa/expected-checks.json`). Run with the QA
environment (Versions/CLAUDE.md): `node "qa/outfit-choices-harness.cjs" [sheet.html]`. The checks pass on this unit's own stage of the
removal chain, without the units after it (`../qa/build/stages-check.py`).

Removal proof, the device round and qualification are recorded in the phase README.
