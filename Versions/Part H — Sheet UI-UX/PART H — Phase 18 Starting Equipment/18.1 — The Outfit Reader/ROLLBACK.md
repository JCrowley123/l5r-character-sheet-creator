# Removing 18.1 — The Outfit Reader

18.1 is one independently removable unit of Phase 18 (Part H), starting equipment: reads a School's outfit line by line: what each line is (a weapon, armour, koku, zeni, a choice or an item) and what it names in the sheet's own lists.

- **Marker:** `PART H PHASE 18.1`.
- **Tag:** `OR181`.
- **Switch:** `OUTFIT_READER_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999301-feat-outfit-reader.js`. Holds `OR181` and the switch `OUTFIT_READER_ENABLED`. |
| Manifest | The entries naming that file, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `outfit-reader-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `OUTFIT_READER_ENABLED`, `OR181`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `OUTFIT_READER_ENABLED = false` in its fragment. Nothing installs, and every unit that reads through it (18.3 to 18.7) installs nothing either: the sheet is as before Phase 18.

## Dependencies (declared)

- **Trunk:** `WEAPON_LIBRARY`, `WEAPON_SKILL_ORDER`.

**What it needs from other removable work:**

- None.

**Who depends on this unit:**

- 18.3 (`OP183`), 18.4 (`WO184`), 18.6 (`SO186`) and 18.7 (`RS187`) read the outfit through it; each installs nothing without it.
