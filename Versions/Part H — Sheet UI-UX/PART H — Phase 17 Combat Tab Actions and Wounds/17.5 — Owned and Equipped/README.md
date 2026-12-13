# 17.5 — Owned and Equipped

Phase 17 (Part H), the Combat tab (step 3 after Phase 15), unit 17.5: approved by the owner on 12 December 2026 (the step 3 board, round 2 card 1).
Release: 17a (actions). Marker `PART H PHASE 17.5`, switch `OWNED_EQUIPPED_ENABLED`.

## What the player sees

The Equipment page opens with Equipped (what you hold) and Weapons you own (each with its hand badge and Equip or Unequip, then + Add Weapon). The full Weapons table moves to the Equipment page, closed, under them. Only equipped weapons appear on Combat. On Combat, Draw or put away a weapon's › opens a Hands window over Combat (revision 1, below).

## How it is built

Each weapon row carries `data-oe175` ('1' equipped, '0' owned); `collectData()` saves it as `weapons[i].equipped` and `makeWeaponRow()` reads it back (a save without it loads every weapon equipped). `weaponRows()` (dual-wielding) and Phase 16.8's Polearm check (`IB168.polearmListed`) read only equipped weapons. Sets 17.1's `weaponFilter` and `handsTarget`. Redraws on `recalcAll()` and the Weapons table's changes.

## Revision 1 (13 December 2026)

Approved on the 17a revision board (https://claude.ai/artifact/2RCS72aRKB4C3fteBQ1i7n), from the owner's device round. Card 3: a weapon you add (+ Add Weapon, the quick add, or anything else that adds a row outside a load) is owned only: you equip it yourself. A load (a save, an import, an undo) keeps each weapon as saved. Card 4: Draw or put away a weapon's › opens a Hands window over Combat instead of going to the Equipment page: "Medium or large: a Simple action. Small: a Free action.", In your hands (each held weapon with Put away) and Also yours (the others with Draw; with 17.6, Draw is off with the reason when there is no free hand). Put away and Draw are this page's own Unequip and Equip; the window stays open and redraws. Card 7: each row of Weapons you own gets Remove, which asks first (the sheet's own confirm window) and then removes the weapon as the Weapons card's own remove button does.

Checks changed: `OE175-HANDS-GOES-TO-EQUIPMENT` (the old rule) gives way to `OE175-HANDS-WINDOW`, `-HANDS-PUT-AWAY` and `-HANDS-DRAW`; added `OE175-REMOVE-ON-EACH-ROW`, `-NEW-WEAPON-OWNED-ONLY`, `-REMOVE-ASKS` and `-REMOVE-REMOVES`. The clicks on a row's Equip or Unequip now name that button, since each row has two.

## Checks

`qa/owned-equipped-harness.cjs` (21 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 and laptop 1440 × 1000 on the Mirumoto Kenji. Run with the QA
environment (Versions/CLAUDE.md): `node "qa/owned-equipped-harness.cjs" [sheet.html]`. Checks marked `// guard` in
`../qa/build/harness-core.cjs` must also pass with the unit removed.

Removal proof, the device round and qualification follow the grouped QA process and are recorded in the phase README
when run.
