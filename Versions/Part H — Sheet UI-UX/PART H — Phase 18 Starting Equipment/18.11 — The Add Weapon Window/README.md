# 18.11 — The Add Weapon Window

Phase 18 (Part H), starting equipment (step 3.5 after Phase 15), unit 18.11: approved by the owner on 17 December 2026 (the step 3.5 round 2 board, card 2: Search and a Skill list; card 6: the weapons list first, as release 18b).
Release: 18b. Marker `PART H PHASE 18.11`, switch `ADD_WEAPON_WINDOW_ENABLED`.

## What the player sees

+ Add Weapon under Weapons you own opens the Add weapon window, in Armour you own's window and look: a Search box (any part of the name; capitals and spaces do not matter), a Skill list (All Skills, then the 13 weapon Skills in the order of the Weapons card's quick add), then every weapon as a button with its Skill, size and dice ("Kenjutsu · Medium · 3k2"; a bow shows its Strength and arrows, "Str 3, Arrow"). Choosing one closes the window and adds the weapon to Weapons you own, owned and not equipped ("Added Yari."). When nothing matches, the window says "No weapon in the list matches."

## How it is built

Unit 17.5's + Add Weapon button holds its own function directly, so a capture-phase click listener on the Weapons you own card takes the click first; `OE175.addWeapon` is also replaced by property, for anything else that asks to add a weapon. The window is unit 17.7's: `populateInfoOverlay`, then a `div.ar177-win` holding `ar177-field` rows and `ar177-choice` buttons (styled while 17.7 is installed); this unit's stylesheet only spaces the list. Choosing a weapon sets the Weapons card's quick add (`#weaponQuickAdd`) and fires its change event, so the row is the one the sheet's own quick add makes (`AW1811-SAME-AS-QUICK-ADD`). `AW1811.extras` lets a later unit add a line at the foot of the list (18.12 does).

## Checks

`qa/add-weapon-window-harness.cjs` (16 checks, pinned in `qa/expected-checks.json`). Run with the QA
environment (Versions/CLAUDE.md): `node "qa/add-weapon-window-harness.cjs" [sheet.html]`. The checks pass on this unit's own stage of the
removal chain, without the units after it (`../qa/build/stages-check.py`).

Removal proof, the device round and qualification are recorded in the phase README.
