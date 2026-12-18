# 18.13 — Each Weapon's Facts on Its Row

Phase 18 (Part H), starting equipment (step 3.5 after Phase 15), unit 18.13: approved by the owner on 18 December 2026 (the step 3.5 round 3 board, card 1: B, Attack and Damage on the row; card 2: one line, as armour), in place of round 2's i on each weapon (card 4: Change it).
Release: 18b. Marker `PART H PHASE 18.13`, switch `WEAPON_FACTS_ENABLED`.

## What the player sees

No i on any weapon. The grey line under each name in Weapons you own reads "Kenjutsu · Attack 4k3 · Damage 5k2 · Medium", the figures the sheet works out and rolls (they change with the character). A bow adds the arrow it is loaded with ("Damage 4k2 (Willow Leaf)"), a ranged or thrown weapon its range ("Range 250 ft"), and a weapon with no damage dice says "Damage flat" (the Blowgun). A weapon of your own shows what you gave it. Each fact stays whole: a long line wraps between facts, never inside one. The Hands window's "Also yours" lines read the same. The Attack & Damage window (the i with the sums) ends with "Your weapons' own rules": each weapon you own that has one, by name (the Katana's Void, the Wakizashi's throw). Revision 1 (the owner's answer to the release 18b revision board, 18 December 2026, card 2: both lists): a fact never splits across two lines. Each fact moves to the next line whole; only a fact wider than its whole column breaks, and only before its bracket ("Damage 4k2", then "(Willow Leaf)"); each "·" stays with the fact before it. (Device round check 13: with this unit alone the facts sit in a 148 px column beside Equip and Remove on the iPhone, and the Yumi's ")" started a line.)

## How it is built

Replaces `OE175.ownLine` by property (unit 17.5 reads it for each row and for the Hands window, and its redraw signature includes it). The line is built from the Weapons card's own row: its Skill box, its Attack and Damage boxes (which hold what the sheet works out, or what was typed), its library weapon's range, and for a bow `getRowArrowType()` (else `DEFAULT_ARROW`). Facts are joined with " · " and use no-break spaces inside. `showCombatFormulaInfo` is rebound (as Phase 16's Armor TN breakdown already rebinds it) to append the rules for 'attack' only; each rule is the library weapon's own text, once per weapon. Revision 1 also wraps `OE175.ownedRow` by property: each row's grey line is drawn fact by fact (`WF1813.dress`, a `span.wf1813-fact` each, made a whole piece by its stylesheet), with no-break spaces inside a fact but for the one before a bracket. The string `OE175.ownLine` returns is unchanged (the Hands window and the redraw signature read it).

## Checks

`qa/weapon-facts-harness.cjs` (14 checks, pinned in `qa/expected-checks.json`). Run with the QA
environment (Versions/CLAUDE.md): `node "qa/weapon-facts-harness.cjs" [sheet.html]`. The checks pass on this unit's own stage of the
removal chain, without the units after it (`../qa/build/stages-check.py`).

Removal proof, the device round and qualification are recorded in the phase README.
