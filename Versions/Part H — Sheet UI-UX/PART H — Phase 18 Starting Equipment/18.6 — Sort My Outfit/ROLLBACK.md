# Removing 18.6 — Sort My Outfit

18.6 is one independently removable unit of Phase 18 (Part H), starting equipment: a character made before Phase 18 is offered Sort my outfit from the character check.

- **Marker:** `PART H PHASE 18.6`.
- **Tag:** `SO186`.
- **Switch:** `SORT_OUTFIT_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999306-feat-sort-outfit.js`. Holds `SO186` and the switch `SORT_OUTFIT_ENABLED`. |
| Stylesheet | `src/css/1216-sort-outfit.css` (every rule under `html body.so186-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `sort-outfit-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `SORT_OUTFIT_ENABLED`, `SO186`, `so186-on`, `#so186Dialog`, `#so186Body`, `#so186Done`, `#so186Cancel` and the `so186-*` classes.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `SORT_OUTFIT_ENABLED = false` in its fragment. Nothing installs: an older character's outfit stays as Belongings lines.

## Dependencies (declared)

- **Trunk:** `recalcAll()`, `refreshAllWeaponRows()`, `f_koku`, `f_zeni`, `#weaponsBody`.

**What it needs from other removable work:**

- 18.3 (`OP183`) and 18.1 (`OR181`): without them this unit installs nothing.
- 17.5 (`OE175.render`) and 17.7 (`AR177.state`), through 18.3.
- Phase 5 (Part J), the character check, and Phase 12 (Part K), the modes, as 18.5.
- Phase 11.2 (Part K) (`CW112.isOpen`), soft.
- 18.5 (`OC185.findings`), soft: without it there is no choice line to hold back.

**Who depends on this unit:**

- None.
