# Removing 18.16 — Buttons Beside the Name on Wider Screens

18.16 is one independently removable unit of Phase 18 (Part H), starting equipment: Edit, Equip and Remove beside the name from 768 px wide, in Weapons you own and Armour you own; Armour you own's facts kept whole.

- **Marker:** `PART H PHASE 18.16`.
- **Tag:** `BB1816`.
- **Switch:** `BUTTONS_BESIDE_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999316-feat-buttons-beside.js`. Holds `BB1816` and the switch `BUTTONS_BESIDE_ENABLED`. |
| Stylesheet | `src/css/1220-buttons-beside.css` (every rule under `html body.bb1816-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `buttons-beside-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `BUTTONS_BESIDE_ENABLED`, `BB1816`, `bb1816-on` and the `bb1816-*` classes.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `BUTTONS_BESIDE_ENABLED = false` in its fragment. Nothing installs: the buttons are under the name on every screen, and the armour line wraps as before.

## Dependencies (declared)

- **Trunk:** None.

**What it needs from other removable work:**

- 17.7 (`AR177`: `installed`, `render`; the classes `ar177-own`, `ar177-btns`) and 17.5 (`OE175`: `installed`; the classes `oe175-nm`, `oe175-btn`): without them this unit installs nothing.
- 18.14, for the weapons' rows only (its rows carry `ar177-own` and `ar177-btns`): without it the weapons' buttons stay where 17.5 draws them, beside the name already.

**Who depends on this unit:**

- None.

## Checks in other phases' harnesses made conditional on this unit (declared)

Each asks the seam whether this unit is installed (`window.__L5R_TEST__.BB1816.installed`); if not, it runs exactly as
before. None is relaxed. Measured on 18 December 2026: the harness passes in full (16/16) on the build with all of
release 18b (`20396fa0`), on 18b without this unit (`44310b7c`), and on release 18a's build (`451c53e4`).

| Harness | Check | With this unit installed, the check requires |
|---|---|---|
| Phase 17 (Part H), unit 17.7, `qa/build/harness-core.cjs` (run by `armour-type-harness.cjs`) | `AR177-OWN-LINE` | the armour's grey line in the same words and order, drawn fact by fact: each fact's spaces no-break, each "·" joined to the fact before it by a no-break space |
