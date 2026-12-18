# 18.15 — One Weapons List

Phase 18 (Part H), starting equipment (step 3.5 after Phase 15), unit 18.15: approved by the owner on 17 December 2026 (the step 3.5 round 2 board, card 1: Weapons you own becomes the one weapons list; the Weapons card leaves the screen).
Release: 18b. Marker `PART H PHASE 18.15`, switch `ONE_WEAPON_LIST_ENABLED`.

## What the player sees

The Equipment page shows one list of weapons, Weapons you own. The Weapons card (its quick add, table and own + Add Weapon) is not drawn on screen: weapons are added with 18.11's window, made with 18.12's form and changed with 18.14's Edit. The Attack & Damage i sits at the right-hand end of the Weapons you own heading and opens the same window, whose last sentence now says where things are with one list ("A weapon added with + Add Weapon fills its DR, Size and Skill automatically; a number typed in Edit's Attack or Damage box is rolled exactly as typed.") in place of the card's dropdown and boxes. Remove asks "Remove Katana? It leaves Weapons you own." Saves, Export, the PDF and the printed sheet are unchanged: the card is still in the page, and printing still shows it.

## How it is built

Its stylesheet hides `#weaponsDetails` under `@media screen` only. The i (`#combatAttackInfoBtn`) is moved by element into unit 17.5's Weapons you own heading, so its own click listener and Phase 16's name for it go with it; the heading becomes a flex row with the i at its end. `OE175.askRemove` is replaced by property with the same steps and the one-list wording. `showCombatFormulaInfo` is rebound (as Phase 16's Armor TN breakdown and 18.13 rebind it) to swap the window's last sentence for 'attack' only, and only when it finds the sentence exactly as the sheet writes it.

## Checks

`qa/one-weapon-list-harness.cjs` (11 checks, pinned in `qa/expected-checks.json`). Run with the QA
environment (Versions/CLAUDE.md): `node "qa/one-weapon-list-harness.cjs" [sheet.html]`. The checks pass on this unit's own stage of the
removal chain, without the units after it (`../qa/build/stages-check.py`).

Removal proof, the device round and qualification are recorded in the phase README.
