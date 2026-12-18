# 18.16 — Buttons Beside the Name on Wider Screens

Phase 18 (Part H), starting equipment (step 3.5 after Phase 15), unit 18.16: approved by the owner on 18 December 2026 (the release 18b revision board, card 4: wider screens, both lists; card 2: both lists), from the owner's comment in the device round.
Release: 18b. Marker `PART H PHASE 18.16`, switch `BUTTONS_BESIDE_ENABLED`.

## What the player sees

On a screen 768 px wide or more (an iPad held upright, a laptop), each row of Weapons you own and Armour you own has its Edit, Equip (or Unequip, Wear, Take off) and Remove buttons beside the name and its grey line, so each row takes one line's height on a laptop (110 px to 55 px measured); the three buttons take one width (88 px at least), so Edit, Equip and Remove form columns down both lists. On a phone the buttons stay under the line, which keeps the row's full width. And Armour you own's grey line keeps each fact whole, as unit 18.13 does for weapons ("Light armour · +5 Armor TN · Reduction 3 ·", then "Athletics and Stealth TN +5").

## How it is built

Its stylesheet, under `@media screen and (min-width: 768px)`, keeps `#oe175Owned` and `#ar177Armour`'s `.ar177-own` rows on one line (unit 17.7's revision 1 and unit 18.14 put the buttons in `div.ar177-btns` on a line of their own) and gives each button a 88 px minimum width. Its fragment wraps `AR177.render` by property: after 17.7 draws the list, each armour row's grey line is drawn fact by fact (`BB1816.dress`, a `span.bb1816-fact` each, a whole piece by the stylesheet), from the line's own text; nothing in 17.7's state or save changes.

## Checks

`qa/buttons-beside-harness.cjs` (10 checks, pinned in `qa/expected-checks.json`). Run with the QA
environment (Versions/CLAUDE.md): `node "qa/buttons-beside-harness.cjs" [sheet.html]`. The checks pass on this unit's own stage of the
removal chain, without the units after it (`../qa/build/stages-check.py`).

Removal proof, the device round and qualification are recorded in the phase README.
