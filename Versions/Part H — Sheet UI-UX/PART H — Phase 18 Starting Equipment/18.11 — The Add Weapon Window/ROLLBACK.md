# Removing 18.11 — The Add Weapon Window

18.11 is one independently removable unit of Phase 18 (Part H), starting equipment: Weapons you own's + Add Weapon opens a window: a Search box, a Skill list, then the weapons.

- **Marker:** `PART H PHASE 18.11`.
- **Tag:** `AW1811`.
- **Switch:** `ADD_WEAPON_WINDOW_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999311-feat-add-weapon-window.js`. Holds `AW1811` and the switch `ADD_WEAPON_WINDOW_ENABLED`. |
| Stylesheet | `src/css/1217-add-weapon-window.css` (every rule under `html body.aw1811-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `add-weapon-window-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `ADD_WEAPON_WINDOW_ENABLED`, `AW1811`, `aw1811-on`, `#aw1811Win` and the `aw1811-*` classes.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `ADD_WEAPON_WINDOW_ENABLED = false` in its fragment. Nothing installs: + Add Weapon opens the Weapons card at its quick add, as in release 18a (and 18.12 and 18.15 install nothing).

## Dependencies (declared)

- **Trunk:** `WEAPON_LIBRARY`, `WEAPON_SKILL_ORDER`, `findWeapon()`, `populateInfoOverlay()`, `closeStanceInfo()`, `#weaponQuickAdd`.

**What it needs from other removable work:**

- 17.5 (`OE175`: `installed`, `owned`, `addWeapon`, `render`): without it this unit installs nothing.
- 17.7, for its look only (the `ar177-win`, `ar177-field` and `ar177-choice` styles wait for `body.ar177-on`): without it the window works, unstyled.

**Who depends on this unit:**

- 18.12 (`OW1812`) adds Something else… through `AW1811.extras`, and 18.15 (`WL1815`) needs a way to add a weapon on screen: each installs nothing without this unit; remove them first (the removal chain registry does, newest first).
