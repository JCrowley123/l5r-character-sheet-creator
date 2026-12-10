# Removing 16.9 — The Character Picture

16.9 is one independently removable unit of Phase 16 (Part H), the stats header: a picture of your character, shown only once chosen (its own release).

- **Marker:** `PART H PHASE 16.9`.
- **Tag:** `CP169`.
- **Switch:** `CHARACTER_PICTURE_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.99999999999999999999991-feat-character-picture.js`. Holds `CP169` and the switch `CHARACTER_PICTURE_ENABLED`. |
| Stylesheet | `src/css/1181-character-picture.css` (every rule under `html body.cp169-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `character-picture-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds one save key, `characterPicture`, written only when a picture is chosen, and no storage key. Its names: `CHARACTER_PICTURE_ENABLED`, `CP169`, `cp169-on`, `#cp169Picture`, `#cp169File`, `cp169`, `cp169-frame`, `cp169-img`, `cp169-add`, `cp169-remove`, `cp169-has`, `cp169-phone`, `cp169-laptop`, `characterPicture`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `CHARACTER_PICTURE_ENABLED = false` in its fragment. Nothing installs and the sheet is as before.

## Dependencies (declared)

- **Hard, on unit 16.1** (`SH161.installed`, `SH161.band`, `SH161.phone()`, `SH161.PHONE`): the picture goes into the header; without it this unit installs nothing. Declared in 16.1's ROLLBACK.md.
- **Soft, on Phase 12 (Part K)** (`MODES12.set`, the `pm12-play` body class): without it the sheet is always in Manage, so the frame always shows. Declared in that phase's ROLLBACK.md.
- **Soft, on Phase 11 (Part K)** (`CL11.schedule()`, `CL11.AUTOSAVE_DELAY`): without it a change of picture is saved with the next save. Declared in that phase's ROLLBACK.md.
- **Soft, on unit 16.10** (`SV1610.installed`, `fresh`, `timer`, `check`): a picture chosen on a first blank sheet arms that unit's first save. Declared in 16.10's ROLLBACK.md.
- **Trunk:** `collectData()`, `applyData()`, `resetToBaseline()`, `appConfirm()`, `setStatus()`, `currentId`, `#headerName`, `#seal` (its colour, through `--shu`).

**Who depends on this unit:**

- None.

## A save with a picture, once this unit is removed

Measured at build (10 December 2026) with `qa/build/picture-removed.cjs`, phone, A03's dense character imported twice through Import (as it is, and carrying `characterPicture`): the save with a picture loads with no error, the header is exactly as with the plain save (top bar and stats, in Play and in Manage), the key is not read, and the next save of that character (Save, or an autosave) writes it without the key, so the picture is dropped then. 6 of 6 checks on the build without this unit (removal-chain stage 9, `b8a059a8`, 17,980,778 bytes, the fixes round's build) and 6 of 6 with the unit switched off (`CHARACTER_PICTURE_ENABLED = false` in the live build, `711ba289`, 17,994,498 bytes).

## Sizes

The board drew the laptop picture at 46 px. The laptop's stats are 45.5 px tall, so 46 px made the header half a pixel taller; it is 45 px, and the header is the same height with or without it (checked on both devices).
