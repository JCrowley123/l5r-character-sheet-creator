# 18.1 — The Outfit Reader

Phase 18 (Part H), starting equipment (step 3.5 after Phase 15), unit 18.1: approved by the owner on 17 December 2026 (the step 3.5 board, cards 9 to 14 (Knife is a Tanto; a Bow is a Yumi with its arrows counted; counts in Notes, pairs as two; a magari-yari as a Yari; "any 1 weapon" offers every weapon and Something else; the book's numbers for armour)).
Release: 18a. Marker `PART H PHASE 18.1`, switch `OUTFIT_READER_ENABLED`.

## What the player sees

Nothing by itself: it is the reading the other units use. Daisho reads as a Katana and a Wakizashi; Knife as a Tanto; Bow as a Yumi, with its arrows counted ("Bow and 20 arrows"); "spear (magari-yari)" as a Yari named Magari-yari; "ten nage-yari" as one Nage-yari with "10 carried" in its Notes; "pair of jo" and "2 Knives" as two weapons. "any 1 weapon" offers every weapon of the + Add Weapon list but Unarmed, by Skill, and Something else…; "any Spear", "Heavy Weapon or Polearm" and the like offer only their kinds. Armour lines carry the book's numbers (Light +5/3, Heavy +10/5, Ashigaru +3/1, Riding +4/4).

## How it is built

One object, `OR181`, with no element and no stylesheet. `read(line)` and `readOutfit(outfit)` return each line's kind and contents; `pool(choice)` the weapons a choice offers, in the + Add Weapon order (`WEAPON_SKILL_ORDER`); `pick(choice, value)` what a picked option gives. All 105 Schools' outfits read with no weapon or armour left as a plain item (the one "Fan" is a Kakita Artisan's, not a war fan).

## Checks

`qa/outfit-reader-harness.cjs` (16 checks, pinned in `qa/expected-checks.json`). Run with the QA
environment (Versions/CLAUDE.md): `node "qa/outfit-reader-harness.cjs" [sheet.html]`. The checks pass on this unit's own stage of the
removal chain, without the units after it (`../qa/build/stages-check.py`).

Removal proof, the device round and qualification are recorded in the phase README.
