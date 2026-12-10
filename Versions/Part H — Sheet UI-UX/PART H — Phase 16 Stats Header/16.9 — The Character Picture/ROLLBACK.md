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

It adds one save key, `characterPicture`, written only when a picture is chosen, and no storage key. Its names: `CHARACTER_PICTURE_ENABLED`, `CP169`, `cp169-on`, `#cp169Picture`, `#cp169File`, `cp169`, `cp169-frame`, `cp169-img`, `cp169-add`, `cp169-remove`, `cp169-has`, `cp169-phone`, `cp169-laptop`, `--cp169-name-shift`, `--cp169-name-fade`, `characterPicture`.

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
- **Trunk:** `collectData()`, `applyData()`, `resetToBaseline()`, `appConfirm()`, `setStatus()`, `currentId`, `#headerName` and its block (the picture is placed inside the block; two custom properties are set on it), the subtitle `.titlebar .sub` (hidden while the picture or frame shows on the laptop layout), `#seal` (its colour, through `--shu`).

**Who depends on this unit:**

- None.

## A save with a picture, once this unit is removed

Measured at build (10 December 2026) with `qa/build/picture-removed.cjs`, phone, A03's dense character imported twice through Import (as it is, and carrying `characterPicture`): the save with a picture loads with no error, the header is exactly as with the plain save (top bar and stats, in Play and in Manage), the key is not read, and the next save of that character (Save, or an autosave) writes it without the key, so the picture is dropped then. 6 of 6 checks on the build without this unit (removal-chain stage 9, `b8a059a8`, 17,980,778 bytes, the fixes round's build) and 6 of 6 with the unit switched off (`CHARACTER_PICTURE_ENABLED = false` in the final build `852e4cdf`: `08fb23d049ed`, 17,999,898 bytes), re-run on the final build.

## Narrower laptop screens (the owner's answer, 10 December 2026)

The board drew the header at 390 px and 1,440 px only. The first full suite with this unit (10 December 2026, 7,926 of 7,929 on `441dcd96`; log kept, not re-run) found that between about 820 and 1,210 px wide (a phone held sideways, a small laptop or tablet) the picture, then 45 px and placed before the name's block, and the frame pushed the laptop header onto a second line, up to 54 px taller, and that a header whose height changed with the mode moved the page sideways for a moment as the carousel re-laid itself (A02's sideways-phone check, Phase 15). The owner was shown the header at 1,180 px and 1,440 px, now and with the subtitle giving way, and chose **Hide the subtitle**.

Built as the picture taking the subtitle's room: hiding the subtitle outright freed more room than the picture took, so the header could also break onto lines differently, and the titlebar spreads a line's items to both ends, which pulled the picture and the name apart at 844 px. With the picture inside the name's block and the subtitle keeping its room, the header is the same at every width: the harness holds its height and every other part's place at 821, 844, 926, 1,024, 1,100, 1,180, 1,280 and 1,440 px, in Play and Manage with the frame and with a picture, on a blank sheet, the dense character and the dense character renamed "Doji Hotaru, Emerald Champion of the Crane" (`CP169-SAME-HEIGHT-ALL-WIDTHS-*`, `CP169-OTHERS-STAY-PUT-*`). Two broken copies of the build prove the checks bite: without the name's -54 px margin, 50 of 53 (the long-name checks fail); with the subtitle removed instead of hidden, 45 of 53.

Options not chosen: **Let the header grow** (keep the subtitle; the header goes onto a second line at those widths in Manage or with a picture, up to 54 px taller; two older checks would need exceptions; it breaks the board's "adds no height"). **No picture there** (below about 1,280 px on the laptop layout, hide the picture and the frame; wide laptops and upright phones unchanged, but a phone held sideways shows no picture).

## Checks in other phases' harnesses made conditional on this unit (declared)

| Harness | Checks | With this unit installed, the check requires |
|---|---|---|
| BUGFIX — Manage Button Clipping, `manage-toggle-harness.js` | the 1024 px scenario (`MT-W1024-*`) | where this unit has put its picture in the name's block, a test-only style sets the picture aside and puts the subtitle and the name back as they are without this unit; every other element of the header is held exactly as before |

By this unit's agreed design the frame shows in Manage only, so the header's contents change with the mode on purpose; this unit's own harness holds that exactly. Declared in that fix's ROLLBACK.md too.
