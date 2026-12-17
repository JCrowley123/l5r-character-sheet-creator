# Removing 18.5 — Outfit Choices in the Check

18.5 is one independently removable unit of Phase 18 (Part H), starting equipment: a choice left for later is named by the character check, with Choose outfit in Manage.

- **Marker:** `PART H PHASE 18.5`.
- **Tag:** `OC185`.
- **Switch:** `OUTFIT_CHOICES_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999305-feat-outfit-choices.js`. Holds `OC185` and the switch `OUTFIT_CHOICES_ENABLED`. |
| Stylesheet | `src/css/1215-outfit-choices.css` (every rule under `html body.oc185-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `outfit-choices-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `OUTFIT_CHOICES_ENABLED`, `OC185`, `oc185-on`, `#oc185Dialog`, `#oc185Body`, `#oc185Done` and the `oc185-*` classes.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `OUTFIT_CHOICES_ENABLED = false` in its fragment. Nothing installs: a choice left for later stays a Belongings line, without a check line.

## Dependencies (declared)

- **Trunk:** `recalcAll()`.

**What it needs from other removable work:**

- 18.4 (`WO184.slot`) and 18.3 (`OP183`): without them this unit installs nothing.
- Phase 5 (Part J), the character check (`CHARACTER_VALIDATOR_RULES`, `validationFinding`, `validateCharacter`, `renderValidationReport`): without it this unit installs nothing.
- Phase 12 (Part K), Play and Manage modes (`MODES12.set`, `isPlay`): without it this unit installs nothing.
- Phase 11.2 (Part K) (`CW112.isOpen`, `CW112.close`), soft: without it there is no wizard to leave the line out for.

**Who depends on this unit:**

- 18.6 (`SO186`) wraps `OC185.findings` by property, so the line waits while Sort my outfit is offered; without this unit 18.6 is unchanged.
