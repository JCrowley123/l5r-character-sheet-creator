# 18.12 — A Weapon of Your Own

Phase 18 (Part H), starting equipment (step 3.5 after Phase 15), unit 18.12: approved by the owner on 17 December 2026 (the step 3.5 round 2 board, card 3: Something else… adds a weapon of your own).
Release: 18b. Marker `PART H PHASE 18.12`, switch `OWN_WEAPON_ENABLED`.

## What the player sees

The last line of the Add weapon window, whatever the search, is "Something else…" ("A weapon of your own: you give its Skill, dice and size"). It opens a form: Name, Skill (the 13 weapon Skills), Attack, Damage, Size (Small, Medium or Large; Medium to start) and Notes, then Save. Save without a name says "Give it a name." and adds nothing. The weapon joins Weapons you own, owned and not equipped, and rolls exactly the Attack and Damage given, as a weapon typed into the Weapons card always has. Revision 1 (the owner's answers to the release 18b revision board, 18 December 2026, cards 1 and 3): "Give it a name." is centred above Save, 15 px, semibold, in the maroon the creation wizard uses for its messages, and the cursor goes to Name; Notes is a box that wraps and grows to show the whole note as it is typed (Enter adds nothing; a line break pasted in becomes a space).

## How it is built

One line pushed onto `AW1811.extras`. Save makes the Weapons card's own kind of row for such a weapon (`makeWeaponRow` with no library key, the typed Attack and Damage marked as typed), then `refreshAllWeaponRows()` and `recalcAll()`, as the card's own + Add Weapon does. No stylesheet: the form is unit 17.7's window and classes. Revision 1 adds its stylesheet (the message, and the Notes `textarea` drawn as the window's other boxes) and `OW1812.notesBox`/`fit`, which set the box's height from its own scroll height on every input.

## Checks

`qa/own-weapon-harness.cjs` (10 checks, pinned in `qa/expected-checks.json`). Run with the QA
environment (Versions/CLAUDE.md): `node "qa/own-weapon-harness.cjs" [sheet.html]`. The checks pass on this unit's own stage of the
removal chain, without the units after it (`../qa/build/stages-check.py`).

Removal proof, the device round and qualification are recorded in the phase README.
