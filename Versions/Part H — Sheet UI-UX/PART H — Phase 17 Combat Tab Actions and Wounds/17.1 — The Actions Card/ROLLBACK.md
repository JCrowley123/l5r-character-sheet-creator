# Removing 17.1 — The Actions Card

17.1 is one independently removable unit of Phase 17 (Part H), the Combat tab: one Actions card on the Combat page: your weapons, Skills, Guard and the Void spends, by kind of action.

- **Marker:** `PART H PHASE 17.1`.
- **Tag:** `AC171`.
- **Switch:** `ACTIONS_CARD_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999201-feat-actions-card.js`. Holds `AC171` and the switch `ACTIONS_CARD_ENABLED`. |
| Stylesheet | `src/css/1182-actions-card.css` (every rule under `html body.ac171-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `actions-card-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `ACTIONS_CARD_ENABLED`, `AC171`, `ac171-on`, `#ac171Actions`, `#ac171Info` and the `ac171-*` classes; the API `AC171.register`, `AC171.weaponFilter`, `AC171.weaponDecorators`, `AC171.handsTarget`, and from revision 1 `AC171.rollUntrained`, `AC171.skillsWindow`, `AC171.trainedSkills`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `ACTIONS_CARD_ENABLED = false` in its fragment. Nothing installs and the sheet is as before, except as noted under Dependencies.

## Dependencies (declared)

- **Trunk:** `#armorTnDetails`, `#voidDetails` (its `.combat-round-box`, `#voidDisabledReason`, `#voidSpendButtons`, `#voidDamageRow`, `#voidPanelNote`), `#combatActiveToggle`, `#weaponsBody`, `#combatTnInfoBtn` (copied), `rollWeaponAttack()`, `rollWeaponDamage()`, `getRowHand()`, `getCurrentStance()`, `populateInfoOverlay()`, `recalcAll()`, `renderCombatRoundUI()`, the carousel's `goToTab()`; from revision 1 `showUntrainedSkillsModal()`, `#untrainedSkillsBody`, `#untrainedSkillsModalOverlay` and its `.untrained-chip` buttons, `#skillsBody` (`.sk-name`, `.sk-rank`, `.sk-trait`, `.sk-roll`), `getTraitValueByName()`, `closeStanceInfo()`.

**What it needs from other removable work:**

- Look only: Release 15b B18's `BN15.ringI()` draws the i as the sheet's others are drawn when B18 is in; without it this unit's stylesheet draws a plain circled i.

**Who depends on this unit:**

- 17.2, 17.3, 17.4 and 17.10 register rows or decorators with `AC171` and install nothing without it.
- 17.5 sets `AC171.weaponFilter` and `AC171.handsTarget` (guarded: without 17.1 it still installs on the Equipment page).
- 17.3's Roll Meditation calls `AC171.rollUntrained` (revision 1, guarded; 17.3 already installs nothing without 17.1).

## Checks in other phases' harnesses made conditional on this unit (declared)

Each asks the seam whether this unit is installed (`window.__L5R_TEST__.AC171.installed`); if not, it runs exactly as
before. None is relaxed; the one marked as the owner's ruling follows a behaviour the owner changed.

| Harness | Checks | With this unit installed, the check requires |
|---|---|---|
| Release 15a A19.1, `damage-row-harness.js` | every check (its measure) | the damage row measured against the Actions card's Void section, where it now sits, instead of `.void-panel`; every bound as before |
| Phase 11.1 (Part K), `pdf-harness.js` | `PDF-COMBAT-EXPANDED` | five Combat cards, all opened for print (the Actions card is the fifth), instead of four |
| Release 15b B12.6, `no-empty-panels-harness.js` | `EP-SCREEN-UNCHANGED-LAPTOP`, `EP-SCREEN-UNCHANGED-PHONE`, `EP-CLASS-IS-THE-CHANGE` | the Void panel at exactly 0 characters on screen and on paper (the card is no longer drawn); everything else as before |
| Release 15b B18.1, `reset-size-harness.js` | `RS-ONE-SIZE-PHONE` | the owner's ruling of 13 December 2026 (revision 1, card 1): on a phone (480 px wide or less) the round counter's Next Round and Reset are held to each other (28 px tall, capitals, the same letters, at least 10 px) instead of to the other Resets, which are held exactly as before; on a laptop nothing changes |
