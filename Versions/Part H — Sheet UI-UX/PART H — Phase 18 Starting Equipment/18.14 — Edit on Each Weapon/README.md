# 18.14 — Edit on Each Weapon

Phase 18 (Part H), starting equipment (step 3.5 after Phase 15), unit 18.14: approved by the owner on 17 December 2026 (the step 3.5 round 2 board, card 5: Edit on each weapon, as armour has).
Release: 18b. Marker `PART H PHASE 18.14`, switch `EDIT_WEAPON_ENABLED`.

## What the player sees

Each weapon in Weapons you own has its buttons on a line under the name, as Armour you own's rows do: Edit, Equip (or Unequip) and Remove. Edit opens the Edit weapon window: Name, Skill, Attack, Damage, Size and Notes, then Save and Remove. Attack and Damage left empty are worked out by the sheet, as today, and the empty box shows what it works out; a number typed there is used instead, and clearing it hands it back to the sheet. A new name that is a weapon in the list makes it that weapon; any other name only renames it, so a katana you name "Grandfather's Katana" is still a katana and its dice are still worked out. Save changes only what you changed. Remove asks first. A weapon of your own says it rolls the Attack and Damage you give it. Revision 1 (the owner's answer to the release 18b revision board, 18 December 2026, card 3): Notes is a box that wraps and grows to show the whole note (the Katana's fills six lines on the iPhone, and the window still fits the screen); Enter adds nothing, a line break pasted in becomes a space.

## How it is built

Wraps `OE175.ownedRow` by property: the row gets 17.7's `ar177-own` class and a `div.ar177-btns` line holding Edit and 17.5's own Equip/Unequip and Remove buttons. Save writes each changed box of the Weapons card's own row with the events that box answers to; a new name fires the name box's change event (which relinks the weapon) only when the name is a weapon in the list or the weapon is already one of your own, so a renamed list weapon keeps its library key. Remove is `OE175.askRemove`. No stylesheet: the row and the window are 17.7's. Revision 1 adds its stylesheet, for the Notes `textarea` only (drawn as the window's other boxes), and `EW1814.notesBox`/`fit`, which set the box's height from its own scroll height on every input.

## Checks

`qa/edit-weapon-harness.cjs` (14 checks, pinned in `qa/expected-checks.json`). Run with the QA
environment (Versions/CLAUDE.md): `node "qa/edit-weapon-harness.cjs" [sheet.html]`. The checks pass on this unit's own stage of the
removal chain, without the units after it (`../qa/build/stages-check.py`).

Removal proof, the device round and qualification are recorded in the phase README.
