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
- **Soft, on unit 16.10** (Save in the ⋯ menu): with Save out of the row a phone name has about 214 px instead of 162. This unit's harness measures the name's row against Manage/Done, which stays either way, and picks the name its shrink check uses by whether 16.10 is installed (declared there too).

**Who depends on this unit:**

- **Units 16.2, 16.3 and 16.4 depend on this unit** (hard): each installs only while `SH161.installed`. Remove them first (the removal chain does). 16.3 then brings Quick Access back by itself.
- **Unit 16.8** soft: it fixes `#f_initiative` before the header reads it; without the header it still works.
- **Unit 16.9 depends on this unit** (hard): the picture goes into the header (`SH161.band` on a phone, inside the name's block on a laptop) and installs only while `SH161.installed`. Remove it first (the removal chain does).

## Device-round fixes (owner's board, 10 December 2026)

Asked for after the device round (all checks passed; the owner commented on the shield and on long names) and built on the owner's word the same day.

- **The shield (card 1, approved):** 26 × 29 px for a one-digit Armor TN (was 20 × 22), 33 px wide for two digits, the number at 14.5 px with about 15 px of room either way. The outline stretches to the box (`preserveAspectRatio="none"`) and keeps its line weight (`vector-effect: non-scaling-stroke`); the class `sh161-two` is set on each refresh. The header's height is unchanged (142 px phone, 96 px laptop).
- **Long names (card 2, "C. Both" chosen):** the name shrinks in half-pixel steps until it fits, never below 75% (`SH161.NAME_FLOOR`), and only then ends in "…". It is refitted when its text changes (a MutationObserver on `#headerName`) and when its place changes width (a ResizeObserver; turning the phone, or Save leaving the row). Only the name's own inline font size is written. With unit 16.10 (Save in the ⋯ menu) a phone fits about 26 letters; this unit alone, about 19.

Options not chosen for long names, kept with their pros and cons in the phase README: A (shrink only), B (Save into ⋯ only), D (wrap to two lines), E (the name on its own line).

## Later dependants: Phase 17 (Part H), release 17b (14 December 2026)

- **Unit 17.13 (Phase 17 (Part H), Rest) depends on this unit** (hard): the Rest button goes into `SH161.stats` (phone) or after it in `SH161.band` (laptop), re-placed on each `SH161.onRender`, with its "in a fight" note in `SH161.wrap`; without the header it installs nothing. Remove it first (the removal chain does).
- **Unit 17.11 (Phase 17 (Part H), the Wounds window)** soft: it gives `SH161.cells.wounds` an `aria-description`; without the header the Wounds window still opens from its own buttons.
