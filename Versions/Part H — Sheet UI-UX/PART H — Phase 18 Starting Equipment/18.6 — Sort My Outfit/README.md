# 18.6 — Sort My Outfit

Phase 18 (Part H), starting equipment (step 3.5 after Phase 15), unit 18.6: approved by the owner on 17 December 2026 (the step 3.5 board, card 15 (offer to sort, from the check), and the owner's note 1 (an imported character's Light Armor was missed)).
Release: 18a. Marker `PART H PHASE 18.6`, switch `SORT_OUTFIT_ENABLED`.

## What the player sees

For a character whose outfit is still "Starting outfit" lines in Belongings: the check says "Your starting outfit is in Belongings as plain lines — Sort it: weapons into Weapons you own, armour into Armour you own, koku into Koku." In Manage its line has Sort my outfit. The window lists each line and where it belongs, ticked ("Move to Armour you own"; "Move to Weapons you own as a Katana and a Wakizashi"). A weapon or armour already owned is shown as "Already owned: Katana." and is not added twice. The koku asks "Add 10 to your Koku (now 0)" or "Already in my Koku" (Add is picked when Koku is 0, Already when it is not). A choice can be made there or left; clothing and packs "Stay in Belongings". Nothing moves until Done; Cancel leaves everything as it was. While Sort my outfit is offered, the outfit's choices are in its window, so 18.5's "outfit choice still open" line waits (one reminder per thing, as Release 15a's A01); once sorted with a choice left, that line names it.

## How it is built

One rule pushed onto Phase 5's check (`outfit-sort`, info), the button added as 18.5's is, and a `<dialog id="so186Dialog">`. Done moves each ticked line through 18.3's own functions (`give`, `choose`, `money`) and records it in 18.3's receipt, so applying another School later takes it back as it would an outfit placed by Apply School. It wraps 18.5's `OC185.findings` by property (one reminder). Its rules are under `html body.so186-on`.

## Checks

`qa/sort-outfit-harness.cjs` (11 checks, pinned in `qa/expected-checks.json`). Run with the QA
environment (Versions/CLAUDE.md): `node "qa/sort-outfit-harness.cjs" [sheet.html]`. The checks pass on this unit's own stage of the
removal chain, without the units after it (`../qa/build/stages-check.py`).

Removal proof, the device round and qualification are recorded in the phase README.
