# Removing 17.13 — Rest

17.13 is one independently removable unit of Phase 17 (Part H), the Combat tab: Rest in the header with a campfire; its window shows what a rest brings back; greyed in a fight.

- **Marker:** `PART H PHASE 17.13`.
- **Tag:** `RS1713`.
- **Switch:** `REST_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999213-feat-rest.js`. Holds `RS1713` and the switch `REST_ENABLED`. |
| Stylesheet | `src/css/1193-rest.css` (every rule under `html body.rs1713-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `rest-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `REST_ENABLED`, `RS1713`, `rs1713-on`, `#rs1713Rest`, `#rs1713Why`, `#rs1713Night`, `#rs1713Short`, `#rs1713Undo`, `#rs1713FromHeal` and the `rs1713-*` classes.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `REST_ENABLED = false` in its fragment. Nothing installs and the sheet is as before.

## Dependencies (declared)

- **Trunk:** `#void_current`, `#ring_void`, `ring_<element>`, `SPELL_ELEMENTS`, `spell_used_<element>`, `spell_bonus_used_shared`, `spell_bonus_used_visual_<element>`, `renderVoidPips()`, `renderAllSpellSlots()`, `renderVoidPanel()`, `isCombatActive()`, `populateInfoOverlay()`, `#stanceInfoTitle`, `closeStanceInfo()`, `recalcAll()`, `setStatus()`.

**What it needs from other removable work:**

- 17.11 (`WD1711`): without it this unit installs nothing.
- 16.1 (Part H) (`SH161`): without the header this unit installs nothing.
- Feature 4.5.24 (Part I) (`TR4524`), soft: the short rest.

**Who depends on this unit:**

- None.
