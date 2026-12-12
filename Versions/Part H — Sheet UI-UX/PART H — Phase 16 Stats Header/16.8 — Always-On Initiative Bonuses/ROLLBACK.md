# Removing 16.8 — Always-On Initiative Bonuses

16.8 is one independently removable unit of Phase 16 (Part H), the stats header: the always-on Initiative bonuses the sheet can see (audit question 7, option 1).

- **Marker:** `PART H PHASE 16.8`.
- **Tag:** `IB168`.
- **Switch:** `INITIATIVE_BONUSES_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999998-feat-initiative-bonuses.js`. Holds `IB168` and the switch `INITIATIVE_BONUSES_ENABLED`. |
| Stylesheet | `src/css/1180-initiative-bonuses.css` (every rule under `html body.ib168-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `initiative-bonuses-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `INITIATIVE_BONUSES_ENABLED`, `IB168`, `ib168-on`, `#ib168Line`, modifier sources `ib168-*` and `polearms`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `INITIATIVE_BONUSES_ENABLED = false` in its fragment. Nothing installs and the sheet is as before.

## Dependencies (declared)

- **Trunk:** `getSchoolsList()`, `getCharacterSkillRank()`, `getCombatRound()`, `formatRollNotation()`, `getTraitValueByName()`, `getStanceInitiativeBonus()`, `getVoidInitiativeBonus()`, `#weaponsBody` rows (`.wp-skill`, `.wp-key`, `findWeapon()`).
- **Phase 4.5 (Part I)** (`advConfigExtendedRollModifiers`): without it this unit installs nothing.
- **Soft, on Feature 4.5.35 (Part I)** (`IS4535.SOURCES`) and **Feature 4.5.36** (`weakness4536Reflexes`).

**Who depends on this unit:**

- **Soft: Phase 17 (Part H), unit 17.5 Owned and Equipped (12 December 2026).** While 17.5 is installed it replaces
  `IB168.polearmListed` (by property, guarded) with a test that counts only equipped weapons, so a Polearm you own but
  do not hold no longer gives Polearms 3's Round 1 bonus. Without this unit 17.5 replaces nothing; without 17.5 this
  unit reads every weapon row, as before. Declared in 17.5's `ROLLBACK.md`. This unit's `IB168-POLEARMS-ROUND-1` is
  conditional on 17.5 (`OE175.installed`): the added Nagamaki gives no bonus while only owned, and once equipped it
  gives the +5 as before. Without 17.5 the check runs exactly as before.

## The ruling, and the option not chosen

Asked 10 December 2026: three bonuses need something the sheet cannot see (Inner Gift: Foresight is free text on its Advantage row; no weapon has a Swift quality; the sheet has no "kata on" state for Striking as Void).

- **Chosen: "Build what it can see".** Those three wait for step 6, where choices made in play are built, with Ox Bushi (mounted), Ujina and Yotsu. Pro: nothing new to design now; no control the owner has not seen. Con: those three still have to be added by hand until step 6.
- **Not chosen: "Add small ticks now"** (three ticks: "I have Foresight", "I'm holding a Swift weapon", "Striking as Void is on"). Pro: all ten bonuses at once. Con: new controls not on the board, so a mock-up first; step 6 would likely replace them.

Interpretations, stated on the lines: Hiruma Scout's bonus applies unless the player is surprised, which the sheet cannot see; Polearms counts while a Polearms weapon is in the Weapons list (no "held" state).

## Device-round fix (owner's board, 10 December 2026, card 4, approved)

On the device round the line looked cramped. Cause: it was placed inside the Initiative row, which is a flex row, and squeezed the box to an empty 20 px square on a phone. Now the line goes after the row (`row.after(line)`), so the box keeps its full width (270 px phone, 231 px laptop), and reads as a small "Always on" label followed by one bonus per line: the name and amount in bold, then shorter words (for example "Kakita Bushi Technique +6: twice your Iaijutsu Rank (3), Core p.109"; "Polearms mastery +5: Round 1, with a polearm listed, Core p.142"). The labels drop "(Rank 3)" and "(Rank 5)"; the notes no longer repeat the amount. The roll preview shows the same words. Not chosen: leave it for the Combat tab overhaul (step 3) - it is a bug, not a design choice.
