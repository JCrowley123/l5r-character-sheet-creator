# Removing 17.2 — Spells in the List

17.2 is one independently removable unit of Phase 17 (Part H), the Combat tab: a caster's spells in the Actions card, each with Cast.

- **Marker:** `PART H PHASE 17.2`.
- **Tag:** `SP172`.
- **Switch:** `SPELLS_IN_LIST_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999202-feat-spells-in-list.js`. Holds `SP172` and the switch `SPELLS_IN_LIST_ENABLED`. |
| Manifest | The entries naming that file, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `spells-in-list-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `SPELLS_IN_LIST_ENABLED`, `SP172`, `sp172-on`, the `sp172-*` classes.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `SPELLS_IN_LIST_ENABLED = false` in its fragment. Nothing installs and the sheet is as before.

## Dependencies (declared)

- **Trunk:** `#techList`, each spell entry's `.spell-cast-btn` and its `data-spell-*` attributes, the carousel's `goToTab()`.

**What it needs from other removable work:**

- 17.1 (`AC171`): without it this unit installs nothing.

**Who depends on this unit:**

- None.
