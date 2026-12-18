# Removing 17.7 — Armour With a Type

17.7 is one independently removable unit of Phase 17 (Part H), the Combat tab: armour you own has a type (Light, Heavy, Other) and the sheet applies it (audit question 8).

- **Marker:** `PART H PHASE 17.7`.
- **Tag:** `AR177`.
- **Switch:** `ARMOUR_TYPE_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999207-feat-armour-type.js`. Holds `AR177` and the switch `ARMOUR_TYPE_ENABLED`. |
| Stylesheet | `src/css/1187-armour-type.css` (every rule under `html body.ar177-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `armour-type-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds the save field noted below and no storage key. Its names: `ARMOUR_TYPE_ENABLED`, `AR177`, `ar177-on`, `#ar177Armour`, the hidden field `f_armour177` and the `ar177-*` classes.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `ARMOUR_TYPE_ENABLED = false` in its fragment. Nothing installs and the sheet is as before.

**A save made with it** keeps `f_armour177`; without the unit the sheet ignores it and the Armor & TN fields carry the worn armour as before.

## Dependencies (declared)

- **Trunk:** `f_armorName`, `f_armorTN`, `f_armorRed`, `applyData()`, `resetToBaseline()`, `recalcAll()`, `populateInfoOverlay()`, `ROLL_KINDS`; from revision 1 `appConfirm()`.

**What it needs from other removable work:**

- 17.5 (`OE175`): without it this unit installs nothing.
- Phase 4.5 (Part I) adv-config seat (`advConfigExtendedRollModifiers`): wrapped by the guarded seat pattern; without it the type is shown but no TN rule reaches a roll.

**Who depends on this unit:**

- Phase 18 (Part H), starting equipment: unit 18.2 (`AT182`) adds the Ashigaru and Riding types to `AR177.TYPES` and
  wraps `typeOf`, `modifiers` and `edit` by property; units 18.3, 18.6 and 18.7 put, take off and remove armour through
  `put`, `takeOff` and `remove`. Each installs nothing without this unit; remove them first (the removal chain registry
  does, newest first).
- Phase 18 (Part H), release 18b, for their look only: units 18.11 (`AW1811`), 18.12 and 18.14 (`EW1814`) draw their
  windows with this unit's classes (`ar177-win`, `ar177-field`, `ar177-choice`, `ar177-acts`, `ar177-save`,
  `ar177-remove`), and 18.14 gives each weapon row `ar177-own` and an `ar177-btns` line. These styles wait for
  `body.ar177-on`, so without this unit those windows and rows still work, unstyled. Remove them first all the same
  (the removal chain registry does, newest first).
