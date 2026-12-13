# 17.7 — Armour With a Type

Phase 17 (Part H), the Combat tab (step 3 after Phase 15), unit 17.7: approved by the owner on 12 December 2026 (the step 3 board, round 2 card 3 (combat audit question 8)).
Release: 17a (actions). Marker `PART H PHASE 17.7`, switch `ARMOUR_TYPE_ENABLED`.

## What the player sees

Armour you own, under Weapons you own: each armour with its type (Light, Heavy or Other), Armor TN bonus, Reduction and rule, and Edit plus Wear or Take off; + Add Armour. Equipped gains a Worn line with Change. Light armour (+5, Reduction 3) makes the TN of Athletics and Stealth rolls 5 higher; Heavy (+10, Reduction 5) makes the TN of every Agility or Reflexes Skill roll 5 higher, attacks included (Core p.198). Shown in the roll window as −5 to the total.

## How it is built

One hidden save field `f_armour177` (JSON `{owned, worn}`) in its card, so the trunk's save, load and reset carry it. An older save (no field) becomes one worn armour from the Armor & TN fields. Wearing writes the worn armour's name and numbers into `f_armorName`, `f_armorTN`, `f_armorRed` (only on an explicit action); typing in those fields updates the worn armour. The TN rule reaches the dice through the adv-config seat (`advConfigExtendedRollModifiers`), SKILL and ATTACK rolls only, never damage.

## Revision 1 (13 December 2026)

Approved on the 17a revision board (https://claude.ai/artifact/2RCS72aRKB4C3fteBQ1i7n), from the owner's device round. Card 6: each piece of Armour you own has Remove on its row (before, only inside Edit's window). Remove asks first wherever it is pressed ("Remove Old Plate? You are wearing it: it is taken off too."); removing the worn piece takes it off. With three buttons (Edit, Wear or Take off, Remove), the buttons sit on a line under the name, so the name and its numbers keep the row's full width.

Checks added: `AR177-REMOVE-ON-ROW`, `-REMOVE-ASKS`, `-REMOVE-WORN-TAKES-OFF`, `-EDIT-REMOVE-ASKS`.

## Checks

`qa/armour-type-harness.cjs` (16 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 on the Mirumoto Kenji. Run with the QA
environment (Versions/CLAUDE.md): `node "qa/armour-type-harness.cjs" [sheet.html]`. Checks marked `// guard` in
`../qa/build/harness-core.cjs` must also pass with the unit removed.

Removal proof, the device round and qualification follow the grouped QA process and are recorded in the phase README
when run.
