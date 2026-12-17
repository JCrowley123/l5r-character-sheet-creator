# Removing 18.2 — Ashigaru and Riding Armour

18.2 is one independently removable unit of Phase 18 (Part H), starting equipment: Ashigaru and Riding armour join Light, Heavy and Other, with the book's numbers.

- **Marker:** `PART H PHASE 18.2`.
- **Tag:** `AT182`.
- **Switch:** `MORE_ARMOUR_TYPES_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999302-feat-more-armour-types.js`. Holds `AT182` and the switch `MORE_ARMOUR_TYPES_ENABLED`. |
| Manifest | The entries naming that file, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `more-armour-types-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `MORE_ARMOUR_TYPES_ENABLED`, `AT182`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `MORE_ARMOUR_TYPES_ENABLED = false` in its fragment. Nothing installs: the Edit window offers Light, Heavy and Other, as before.

A save made with it can hold an armour of type Ashigaru or Riding in `f_armour177`; without the unit, 17.7 reads it as Other with its numbers (its own rule for an unknown type).

## Dependencies (declared)

- **Trunk:** `ROLL_KINDS`.

**What it needs from other removable work:**

- 17.7 (`AR177`: `TYPES`, `typeOf`, `modifiers`, `edit`, `render`, `state`, `worn`): without it this unit installs nothing.

**Who depends on this unit:**

- None. (Unit 18.3 places an Ashigaru or Riding armour as Other, with the same numbers, when this unit is absent.)
