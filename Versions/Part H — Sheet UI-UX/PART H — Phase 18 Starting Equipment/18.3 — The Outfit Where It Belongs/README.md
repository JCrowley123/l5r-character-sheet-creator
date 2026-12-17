# 18.3 — The Outfit Where It Belongs

Phase 18 (Part H), starting equipment (step 3.5 after Phase 15), unit 18.3: approved by the owner on 17 December 2026 (the step 3.5 board, cards 5 to 8 (where the outfit goes; card 6 answered "Nothing equipped"; a Daisho is a Katana and a Wakizashi; koku into Koku, zeni into Zeni)).
Release: 18a. Marker `PART H PHASE 18.3`, switch `OUTFIT_PLACED_ENABLED`.

## What the player sees

After Apply School (by hand, or the wizard's School step): the outfit's weapons are in Weapons you own (a Daisho as a Katana and a Wakizashi), its armour in Armour you own, its koku added to Koku and a temple's zeni to Zeni. Nothing is equipped or worn: the player equips and wears on Equipped, as for any weapon added since unit 17.5's revision 1. A bow's arrows are a Belongings row ("Arrow — Willow Leaf", the sheet's own arrow rows). Clothing, packs, tools and mounts stay in Belongings as "Starting outfit" lines, as before; so does a choice until it is chosen ("any 2 weapons" becomes two lines, one pick each). The status line says where it went: "outfit placed: 2 weapons, 1 armour, 10 koku, 3 lines in Belongings (1 choice still open)." Applying another School takes back exactly what this one gave (never below 0 for money) and places the new School's outfit.

## How it is built

Wraps `saveSchoolApplied` (Apply School's last step, when the outfit's Belongings rows exist) to route each row the reader (18.1) says belongs elsewhere; wraps `revertSchoolApplied` (the next Apply School's first step) to take it back; wraps `setStatus` once, for Apply School's message; `applyData` and `resetToBaseline` for its field. What moved is kept in a receipt, the hidden field `f_outfit183` (JSON `{v:1, school, lines}`), so the trunk's save, load and reset carry it. Weapons are made with the trunk's `makeWeaponRow` (owned, `data-oe175="0"`, marked `data-op183`); armour through 17.7's `put`, taken off again if nothing was worn before.

## Checks

`qa/outfit-placed-harness.cjs` (16 checks, pinned in `qa/expected-checks.json`). Run with the QA
environment (Versions/CLAUDE.md): `node "qa/outfit-placed-harness.cjs" [sheet.html]`. The checks pass on this unit's own stage of the
removal chain, without the units after it (`../qa/build/stages-check.py`).

Removal proof, the device round and qualification are recorded in the phase README.
