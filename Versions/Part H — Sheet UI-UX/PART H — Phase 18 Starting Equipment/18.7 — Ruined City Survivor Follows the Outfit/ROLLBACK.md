# Removing 18.7 — Ruined City Survivor Follows the Outfit

18.7 is one independently removable unit of Phase 18 (Part H), starting equipment: Ruined City Survivor loses two outfit lines wherever they went.

- **Marker:** `PART H PHASE 18.7`.
- **Tag:** `RS187`.
- **Switch:** `SURVIVOR_OUTFIT_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999307-feat-survivor-outfit.js`. Holds `RS187` and the switch `SURVIVOR_OUTFIT_ENABLED`. |
| Manifest | The entries naming that file, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `survivor-outfit-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `SURVIVOR_OUTFIT_ENABLED`, `RS187`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `SURVIVOR_OUTFIT_ENABLED = false` in its fragment. Nothing installs: Ruined City Survivor marks only Belongings lines, as before (since 18.3, the outfit's koku is in Koku and is not taken).

A save made with it keeps, in the Disadvantage's own configuration, what was taken; without the unit, 4.5.40 restores what it can find by name (Belongings lines) and ignores the rest.

## Dependencies (declared)

- **Trunk:** `refreshAllWeaponRows()`, `f_koku`.

**What it needs from other removable work:**

- 18.3 (`OP183`: `receipt`, `saveReceipt`, `money`, `addWeapon`, `removeWeapon`, `takeBack`) and 18.1 (`OR181.NOTE`): without 18.3 this unit installs nothing.
- Feature 4.5.40 (Part I) (`SUPP4540`: `markMissing`, `restoreMissing`, `survivor`, `equipRows`, `cell`, `MISSING_NOTE`): without it this unit installs nothing.
- 17.5 (`OE175.render`) and 17.7 (`AR177.put`, `remove`, `takeOff`, `state`).

**Who depends on this unit:**

- None.
