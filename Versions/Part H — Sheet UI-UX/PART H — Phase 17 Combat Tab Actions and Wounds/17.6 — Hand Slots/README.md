# 17.6 — Hand Slots

Phase 17 (Part H), the Combat tab (step 3 after Phase 15), unit 17.6: approved by the owner on 12 December 2026 (the step 3 board, round 2 card 2).
Release: 17a (actions). Marker `PART H PHASE 17.6`, switch `HAND_SLOTS_ENABLED`.

## What the player sees

Equipped shows a Main hand line and an Off hand line, each with Change (a window listing your weapons and Empty hand). A bow, or a weapon the library calls two-handed, takes both hands ("Both hands — Yumi takes both hands"). Equip puts a weapon in a free hand, or asks which to replace when both are full. The Hand box in the Weapons table is hidden: the slots set it.

## How it is built

Replaces 17.5's `slotLines` and `equip` by property. Placing a weapon sets the row's own `.wp-hand` select and its equipped flag, puts away whatever the hand held, and refreshes. A save loads as saved: a weapon whose hand is already taken loads as owned (an older save with every weapon in the main hand never starts dual-wielding). Something that still sets the hidden Hand box places that weapon.

## Checks

`qa/hand-slots-harness.cjs` (13 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 on the Mirumoto Kenji. Run with the QA
environment (Versions/CLAUDE.md): `node "qa/hand-slots-harness.cjs" [sheet.html]`. Checks marked `// guard` in
`../qa/build/harness-core.cjs` must also pass with the unit removed.

Removal proof, the device round and qualification follow the grouped QA process and are recorded in the phase README
when run.
