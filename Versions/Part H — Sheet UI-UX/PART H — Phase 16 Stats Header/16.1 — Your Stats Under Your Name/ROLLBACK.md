# Removing 16.1 — Your Stats Under Your Name

16.1 is one independently removable unit of Phase 16 (Part H), the stats header: your key stats under your name on every page (phone and laptop).

- **Marker:** `PART H PHASE 16.1`.
- **Tag:** `SH161`.
- **Switch:** `STATS_HEADER_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999991-feat-stats-header.js`. Holds `SH161` and the switch `STATS_HEADER_ENABLED`. |
| Stylesheet | `src/css/1174-stats-header.css` (every rule under `html body.sh161-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `stats-header-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `STATS_HEADER_ENABLED`, `SH161`, `sh161-on`, `#sh161Header` and the `sh161-*` classes.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `STATS_HEADER_ENABLED = false` in its fragment. Nothing installs and the sheet is as before.

## Dependencies (declared)

- **Trunk:** `getCurrentWoundLevelName()`, `#woundBar`, `#f_currentTN`, `#f_initiative`, `#voidPips`, `#void_current`, `#ring_void`, `characterCasterLock()`, `SPELL_ELEMENTS`, the spell slot fields, the top bar.
- **Soft, on Feature 4.5.35 (Part I)** (`IS4535.score()`): without it Initiative shows the dice only.
- **Soft, on the Lord Moon's Curse fix** (`LM7.full()`): without it Void never adds "+ the moon’s".
- **Soft, on Phase 12.8 (Part K)'s action row:** the phone rules keep the name and `#pm128Actions` on one line.

**Who depends on this unit:**

- **Units 16.2, 16.3 and 16.4 depend on this unit** (hard): each installs only while `SH161.installed`. Remove them first (the removal chain does). 16.3 then brings Quick Access back by itself.
- **Unit 16.8** soft: it fixes `#f_initiative` before the header reads it; without the header it still works.
