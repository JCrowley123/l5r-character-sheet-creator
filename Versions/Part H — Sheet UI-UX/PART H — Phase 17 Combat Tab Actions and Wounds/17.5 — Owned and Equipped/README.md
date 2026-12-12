# 17.5 — Owned and Equipped

Phase 17 (Part H), the Combat tab (step 3 after Phase 15), unit 17.5: approved by the owner on 12 December 2026 (the step 3 board, round 2 card 1).
Release: 17a (actions). Marker `PART H PHASE 17.5`, switch `OWNED_EQUIPPED_ENABLED`.

## What the player sees

The Equipment page opens with Equipped (what you hold) and Weapons you own (each with its hand badge and Equip or Unequip, then + Add Weapon). The full Weapons table moves to the Equipment page, closed, under them. Only equipped weapons appear on Combat. On Combat, Draw or put away a weapon's › goes to the Equipment page.

## How it is built

Each weapon row carries `data-oe175` ('1' equipped, '0' owned); `collectData()` saves it as `weapons[i].equipped` and `makeWeaponRow()` reads it back (a save without it loads every weapon equipped). `weaponRows()` (dual-wielding) and Phase 16.8's Polearm check (`IB168.polearmListed`) read only equipped weapons. Sets 17.1's `weaponFilter` and `handsTarget`. Redraws on `recalcAll()` and the Weapons table's changes.

## Checks

`qa/owned-equipped-harness.cjs` (15 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 and laptop 1440 × 1000 on the Mirumoto Kenji. Run with the QA
environment (Versions/CLAUDE.md): `node "qa/owned-equipped-harness.cjs" [sheet.html]`. Checks marked `// guard` in
`../qa/build/harness-core.cjs` must also pass with the unit removed.

Removal proof, the device round and qualification follow the grouped QA process and are recorded in the phase README
when run.
