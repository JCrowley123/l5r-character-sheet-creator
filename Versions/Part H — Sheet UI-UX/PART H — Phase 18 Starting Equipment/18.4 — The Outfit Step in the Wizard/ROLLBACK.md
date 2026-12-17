# Removing 18.4 — The Outfit Step in the Wizard

18.4 is one independently removable unit of Phase 18 (Part H), starting equipment: the creation wizard gets an Outfit step, for every School, just before Review.

- **Marker:** `PART H PHASE 18.4`.
- **Tag:** `WO184`.
- **Switch:** `WIZARD_OUTFIT_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999304-feat-wizard-outfit.js`. Holds `WO184` and the switch `WIZARD_OUTFIT_ENABLED`. |
| Stylesheet | `src/css/1214-wizard-outfit.css` (every rule under `html body.wo184-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `wizard-outfit-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `WIZARD_OUTFIT_ENABLED`, `WO184`, `wo184-on` and the `wo184-*` classes.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `WIZARD_OUTFIT_ENABLED = false` in its fragment. Nothing installs: the wizard has no Outfit step, and the outfit is placed by 18.3 all the same.

## Dependencies (declared)

- **Trunk:** `findAnySchoolLibraryEntry()`.

**What it needs from other removable work:**

- 18.3 (`OP183`) and 18.1 (`OR181`): without 18.3 this unit installs nothing.
- Phase 11.2 (Part K), the creation wizard (`CW112`: `steps`, `render`, `appliedSchool`, `start`): without it this unit installs nothing.
- Phase 11.2.2 (Part K) (`CW1122`: `openFor`, `allOpen`, `openBox`), soft: without it the step works, but Next does not ask and Review does not list it.
- Phase 11.2.1's (Part K) stylesheet, for the look of the boxes only (`cw1121-slot`, `cw1121-select`, `cw1121-slot-label`).

**Who depends on this unit:**

- 18.5 (`OC185`) draws its boxes with `WO184.slot()`; it installs nothing without this unit.

## Checks in other phases' harnesses made conditional on this unit (declared)

Each asks the seam whether this unit is installed (`window.__L5R_TEST__.WO184.installed`, or the Outfit step being
there); if not, it runs exactly as before. None is relaxed. Measured on 17 December 2026: each harness passes in
full both on the build with this unit and on stage 3 (units 18.1 to 18.3, no Outfit step).

| Harness | Check | With this unit installed, the check requires |
|---|---|---|
| Phase 11.2.1 (Part K), `qa/wizard2-harness.js` | `CW1-STEPS-INSERTED` | the step list with `outfit` just before `review` |
| Phase 11.2.2 (Part K), `qa/wizard3-harness.js` | `CW2-BUSHI-NO-EXTRA-STEPS`, `CW2-SHUGENJA-STEPS`, `CW2-MONK-STEPS` | each step list with `outfit` just before `review` |
| Phase 11.2.2 (Part K), `qa/wizard3-harness.js` | `CW2-REVIEW-LISTS-OPEN`, `CW2-REVIEW-LISTS-KIHO` | Review's open choices end with the outfit's own ("Outfit: any 1 weapon"; the monk's "Outfit: Bo (or pair of jo)") |
| Phase 11.2.2 (Part K), `qa/wizard3-harness.js` | `CW2-REVIEW-ALL-MADE` (the Kakita scenario) | the outfit's Katana is picked on the Outfit step too, so that every choice is made before Review says so |
| Release 15a A01 (Part H), `qa/review-reminder-harness.js` | `MATSU-EACH-OPEN-ONCE`, `MONK-UNIQUE-AS-CARDS`, `MONK-EACH-OPEN-ONCE`, `MONK-REMINDERS-BESIDE-SCHOOL`, `MONK-KIHO-CLEARS`, `MONK-OVERSPENT` | the open outfit choice is one more open item, named once, as its own reminder after the School's |
| Release 15a A01 (Part H), `qa/wizard-drive.cjs` | `MATSU-COMPLETE-DONE-LINE`, `MONK-COMPLETE-DONE-LINE` (filling every choice) | the driver fills the Outfit step as it fills Skills, Spells and Kiho, with the first weapon offered |
