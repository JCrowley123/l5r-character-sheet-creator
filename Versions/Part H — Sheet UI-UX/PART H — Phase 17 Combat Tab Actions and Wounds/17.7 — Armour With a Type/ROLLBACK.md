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
- Phase 18 (Part H), release 18b's revision (18 December 2026): unit 18.16 (`BB1816`) wraps `AR177.render` by
  property, to draw each Armour you own row's grey line fact by fact, and from 768 px wide keeps this unit's
  `ar177-own` rows on one line with their `ar177-btns` beside the name (its own stylesheet, under `body.bb1816-on`).
  It installs nothing without this unit (`AR177.installed`); remove it first (the removal chain registry does).

## Phase 18 (Part H), release 18b's revision (18 December 2026)

One check in this unit's own harness (`qa/build/harness-core.cjs`, section 17.7) follows unit 18.16. With 18.16
installed (`BB1816.installed`), `AR177-OWN-LINE` expects the armour's grey line drawn fact by fact: the same words and
order ("Light armour · +5 Armor TN · Reduction 3 · Athletics and Stealth TN +5"), each fact's spaces no-break and each
"·" joined to the fact before it by a no-break space. Without it the check runs exactly as before. None is relaxed.
Measured: 16/16 on the build with all of 18b (`20396fa0`), on 18b without 18.16 (`44310b7c`), and on 18a's
(`451c53e4`). Declared in 18.16's `ROLLBACK.md`.
