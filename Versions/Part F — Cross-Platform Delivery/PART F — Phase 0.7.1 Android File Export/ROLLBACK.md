# Rolling back Part F, Phase 0.7.1 — Android File Export

## The quick way: the switch

In `PART F — Phase 0.7 Native Android App/app/android/app/src/main/java/com/jcrowley/l5rcharactercreator/FileExportPlugin.java`
set

```java
static final boolean FILE_EXPORT_ENABLED = false;
```

and push. The next APK loads nothing of this phase: Android puts nothing into the page, and
the app behaves exactly as Phase 0.7 did. That includes Export JSON and the PDF buttons doing
nothing, which was the fault this phase fixed. The website is not affected either way.

## The full way: surgical removal

```bash
cd "Versions/Part F — Cross-Platform Delivery/PART F — Phase 0.7.1 Android File Export"
python build/remove_0_7_1.py            # dry run: lists what it would do, changes nothing
python build/remove_0_7_1.py --check    # proves it on a scratch copy first
python build/remove_0_7_1.py --apply    # does it
```

Then delete this folder (`PART F — Phase 0.7.1 Android File Export/`) and push.

What `--apply` does:

| Where | What |
|---|---|
| Phase 0.7: `.../l5rcharactercreator/FileExportPlugin.java` | deleted (this phase's own file) |
| Phase 0.7: `.../src/main/res/raw/l5r_file_export.js` | deleted (this phase's own file); the `raw/` folder too, once empty |
| Phase 0.7: `.../l5rcharactercreator/MainActivity.java` | the one block from `PART F PHASE 0.7.1 BEGIN register-file-export` to `END PART F PHASE 0.7.1` removed, then the file written back from `originals/MainActivity.java` |
| Phase 0.7: `ROLLBACK.md` | its one section between the same two markers (the note that this phase lives there) removed |
| `Versions/BUGFIX — PDF Save and Print Workflow/ROLLBACK.md` | its one section between the same two markers (the dependency note, below) removed |

The remover **asserts** as it goes, and refuses rather than guess:

- each file it deletes must open with this phase's marker;
- each marked block must be found exactly once and carry no other phase's marker;
- `MainActivity.java` without its block must have the same Java tokens as the original;
- each `ROLLBACK.md` without its section must be byte-identical to its copy in `originals/`.

`--check` copies Phase 0.7's files and the PDF fix's `ROLLBACK.md` to a scratch folder, removes the
phase there and compares the result with git commit `cfec2496` (main at the start of step 3.4).
Measured 16 December 2026: **64 of 64 files byte-identical, and the PDF fix's ROLLBACK.md
byte-identical.** Five spoilt copies each make it fail for the right reason: a stray line in
MainActivity, another phase's marker inside the block, a change to another Phase 0.7 file, an own
file with its marker taken off, and an edit to the PDF fix's ROLLBACK outside the note. Those are
in `check_unit.py` (34 checks).

If a later phase has added its own marked block to `MainActivity.java`, the token comparison will
refuse. That is on purpose. Remove this phase's block by hand, leaving the other phase's, and compare.

## What removal leaves

- **The website: unchanged, because it was never changed.** This phase touched nothing in Phases
  0, 0.5 or 0.6, and the page the app ships is byte-identical to the website's. `check_unit.py`
  proves both by hash.
- **The Android app: as Phase 0.7 built it.** It still installs, opens, and keeps its characters.
  Export JSON, Save PDF and Open PDF to print go back to doing nothing.
- **No saved data is involved.** This phase stores nothing and changes no save format. A character
  exported while it was in place is an ordinary `.l5r.json` file and imports anywhere.

## Dependencies

**On Phase 0.7 (Part F): hard, by design.** This phase's code lives inside Phase 0.7's Android
project. That is the only place an Android app's Java can live, and the APK build compiles that
folder and no other. So:

- deleting Phase 0.7's folder deletes this phase's code with it. Delete this folder too, or its
  remover has nothing left to remove;
- Phase 0.7's `ROLLBACK.md` says so, in a marked section this phase added
  (`<!-- PART F PHASE 0.7.1 BEGIN dependency-note -->`).

**On the PDF save dialog (`BUGFIX — PDF Save and Print Workflow`): soft, read-only, declared in
both ROLLBACK files.** In the Android app only, the page half reads that dialog's file-name box
(`#ps7-name`) to name the job on Android's print screen. It never writes to it, and falls back to
"Character sheet.pdf" when it is not there. Removing the PDF fix breaks no code of this phase. Its
`ROLLBACK.md` says so, in a marked section this phase added.

**On the page's export routes: behavioural, checked rather than declared.** The page half calls no
function of the sheet's. It answers the three browser features the sheet already uses to save a
file: `navigator.share` with a file (Phase 11's Characters export on touch, and the PDF dialog's
Save PDF); a click on an `<a download>` blob link (Phase 7's `VersionManager.download`, and the PDF
writer's download); and `window.open` on a PDF (the PDF dialog's Open PDF to print). It also hides
the web view's own `showSaveFilePicker` in the app, because the PDF dialog's Save PDF tries that
first and the app cannot serve it (revision 1, after Android 13's web view failed in BlueStacks).
If a later change makes the sheet save a file some other way, the Android app could stop exporting
again, while the website still works. `qa/run-checks.py` presses the sheet's real buttons in a
browser set up like Android's web views, old and new, so run it after any change to how the sheet
exports. It is not yet part of the
web suite; adding it is a decision for the owner.

**Who depends on this phase:** nothing. No other phase calls it or reads its seam
(`window.__L5R_ANDROID_EXPORT__`).

## Restore points

| File | sha256 |
|---|---|
| `originals/MainActivity.java` (Phase 0.7's, at `cfec2496`) | `892c614bf316096f173cbcf794962b3f4181a7cd4d9fc00dc381128f1a9b8b0b` |
| `originals/Phase-0.7-ROLLBACK.md` (at `cfec2496`) | `fab33e3b06e53e1477fad7b0dbc168db5f7c23b666c12f7f10e0c5d8f9cbce4d` |
| `originals/PDF-Save-ROLLBACK.md` (at `cfec2496`) | `939bd04d9d5f00f3c1a8196b185d0053a70053a2ee781408b668194bb48e7f58` |

The whole-file copies in `originals/` are a fallback. Copying one back silently removes anything a
later phase has added to the same file. The remover only writes one back after checking nothing
else changed.

## Verifying the rollback

```bash
python build.py                       # the site still builds
python build.py --check-drift         # the committed build still matches its sources
```

Then push and let GitHub build an APK (Phase 0.7's workflow). It must build and sign as before.
Both belong to earlier phases and must pass unchanged.

## The signing key

This phase does not touch the signing key, the keystore or the version numbering. An APK built
after removal still installs over one built with this phase, and keeps its characters. Phase 0.7's
`ROLLBACK.md` explains why the key must never change.
