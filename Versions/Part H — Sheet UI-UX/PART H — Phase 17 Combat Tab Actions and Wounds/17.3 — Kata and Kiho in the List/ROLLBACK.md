# Removing 17.3 — Kata and Kiho in the List

17.3 is one independently removable unit of Phase 17 (Part H), the Combat tab: Kata (Simple, Activate) and Kiho (Free, Use) in the Actions card.

- **Marker:** `PART H PHASE 17.3`.
- **Tag:** `KK173`.
- **Switch:** `KATA_KIHO_IN_LIST_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999203-feat-kata-kiho-in-list.js`. Holds `KK173` and the switch `KATA_KIHO_IN_LIST_ENABLED`. |
| Stylesheet | `src/css/1184-kata-kiho-in-list.css` (every rule under `html body.kk173-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `kata-kiho-in-list-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `KATA_KIHO_IN_LIST_ENABLED`, `KK173`, `kk173-on`, the `kk173-*` classes; `KK173.active` (never saved).

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `KATA_KIHO_IN_LIST_ENABLED = false` in its fragment. Nothing installs and the sheet is as before.

## Dependencies (declared)

- **Trunk:** `#techList`, `#voidSpendButtons`, `#voidDisabledReason`, `findSkillRowByName()`, `populateInfoOverlay()`, `closeStanceInfo()`, `#combatActiveToggle`.

**What it needs from other removable work:**

- 17.1 (`AC171`): without it this unit installs nothing. From revision 1, Roll Meditation without a Rank in Meditation uses `AC171.rollUntrained` (guarded; without it, the Skills page as before).

**Who depends on this unit:**

- None.
