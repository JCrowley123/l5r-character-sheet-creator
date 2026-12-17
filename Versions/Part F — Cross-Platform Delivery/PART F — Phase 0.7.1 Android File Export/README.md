# Part F, Phase 0.7.1 — Android File Export

Step 3.4 of the work order after Phase 15. In the Android app, **Export JSON** and the PDF's
**Save PDF** and **Open PDF to print** did nothing. A player reported it on 14 December 2026, on
APK 1.0.1000. This phase makes all three work in the app. The website is not changed in any way.

**Status (17 December 2026): live.** Qualified with every stage passing first time (`qa/qualify/README.md`), and
live on the owner's word: `main` fast-forwarded to `f87362e9`; production 7,897/7,897, smoke 22/22; the APK from
`main` is 1.0.1016 (*Production* below). Revision 1 (APK 1.0.1012) passed its BlueStacks re-check on Android 13 and Nougat. The
owner skipped the player's phone round ("let's skip the players tests for now and assume that they pass") and
accepted the unit on BlueStacks' results. APK 1.0.1008 did nothing in BlueStacks: the app's half never put the page's half
into the page (see *The first device check* below). Corrected the same day, and 1.0.1010 passed
every row on Pie and Nougat (see *The BlueStacks re-check* below). On Android 13 it failed: Save PDF
said "Cancelled." at once, because that newer web view has a save picker of its own that the app
cannot serve, and on a phone without printing Open PDF to print said "PDF opened." with nothing
opened. Revision 1 fixes both, on the owner's choices (see *The Android 13 round, and revision 1*
below). Every check that can run on the laptop passes as pinned (numbers below), including new ones
that fail on 1.0.1008's and 1.0.1010's code. The device check is `DEVICE-CHECKS.md`, and the
owner's Claude Doc it mirrors.

---

## Why it did nothing

The Android app is Phase 0.7 (Part F): the website's page inside Android's WebView, wrapped by
Capacitor. The page is shipped **byte-identical** to the website's. That is Phase 0.7's rule, and
this phase keeps it.

The page saves a file in one of three ways, and Android's WebView supports none of them:

| What the page tries | On a phone's browser | In the Android app before this phase |
|---|---|---|
| `navigator.share()` with the file (Export JSON on touch; Save PDF) | the share sheet | WebView has no `navigator.share`, so the page falls through |
| `<a download>` on a blob address (Export JSON's fallback; Save PDF's last step) | a download | WebView asks the app what to do with a download; Phase 0.7's app had no answer, so nothing happened |
| `window.open()` on the PDF (Open PDF to print) | a new tab with the browser's PDF viewer | WebView has no tabs; Capacitor hands it to nobody, so nothing happened |
| `window.showSaveFilePicker()` (Save PDF tries it first) | a save dialog, where the browser has one | older WebViews have none, so the page moves on; newer ones (Android 13's, version 158) have one the app cannot serve, and it ends at once as cancelled (found in revision 1's round) |

Every export route in the sheet goes through one of these. They are: the ⋯ menu's Export JSON, the
Characters row's Export JSON, Print / Export PDF's Save PDF and Open PDF to print, and the
Characters row's Export to PDF (the same dialog). The sheet's `window.print()` fallbacks are not
reached while the PDF dialog is on.

## What it does now

| You press | The app shows | Then |
|---|---|---|
| Export JSON (⋯ menu or a Characters row) | Android's **Save** screen, with the file's name filled in | choose a folder (Downloads by default) and tap Save; the sheet says `Exported "<name>.l5r.json".` |
| Save PDF (in Print / Export PDF) | Android's **Save** screen, for the PDF | the sheet says `PDF shared or saved.` |
| Open PDF to print | Android's **print** screen, with the PDF in it | choose a printer, or **Save as PDF** |
| Back, on the Save screen | — | the sheet says `Export cancelled.` (JSON) or `Cancelled. Your PDF is ready when you need it.` (PDF) |
| Open PDF to print, on a phone that cannot print | a short Android message: `This phone cannot print. Use Save PDF instead.` | the dialog still shows the page's own words (revision 1) |

The messages are the page's own, word for word, because the page is unchanged. One reads oddly in
the app: after **Open PDF to print** the dialog says `PDF opened. Use the PDF viewer’s Print
command.` The print screen has already opened by then. Changing those words would mean changing the
page, which Phase 0.7's rule does not allow. The device check asks the owner whether it matters.

## How it works

Two halves, both inside Phase 0.7's Android project:

| File | Half | What it does |
|---|---|---|
| `app/android/app/src/main/java/com/jcrowley/l5rcharactercreator/FileExportPlugin.java` | the app's half | A Capacitor plugin. Opens Android's Save screen (`ACTION_CREATE_DOCUMENT`) and writes the file where the player chose; opens Android's print screen (`PrintManager`) with the PDF, or, when there is none to open, says so in a short Android message (a Toast). Puts the page's half into the page each time a page loads. Holds the switch. |
| `app/android/app/src/main/res/raw/l5r_file_export.js` | the page's half | Runs in the app's page, never on the website. Hides the web view's own `showSaveFilePicker` where it has one; supplies `navigator.share` for one JSON or PDF file; catches a click on an `<a download>` whose address is a JSON or PDF blob; catches `window.open` on a PDF blob. Each one hands the file to the app's half and reports back to the page exactly as the browser would: saved, cancelled (an `AbortError`, which the page already treats as "you cancelled") or failed. |
| `MainActivity.java` (one marked block) | wiring | Registers the plugin before Capacitor starts, by its name, so the activity still compiles if the plugin's file is removed. |

The page's half is not in the page. The app puts it there after the page loads (on Android's
"page visible" and "page loaded" events; the second time it sees itself already there and does
nothing). The plugin hands that listener to Capacitor when the app starts (`handleOnStart`), not
when the plugin loads; *The first device check* below says why. So `dist/index.html`, the website's page and the app's page are all still the same file,
with the same sha256. The checks prove that, below.

### The switch

`FileExportPlugin.FILE_EXPORT_ENABLED` (true). Set it to false and rebuild: the plugin loads nothing,
puts nothing into the page, and the app behaves exactly as Phase 0.7 did, export buttons doing
nothing included.

### The seam

`window.__L5R_ANDROID_EXPORT__` in the app's page: `{version: '0.7.1', log: [...], pending: {...},
picker: ...}`. `log` lists each hand-off (method, name, type, size, outcome). `picker` says what was
found of the web view's own save picker: `none`, `hidden`, or `kept` (could not be hidden). It is
for the checks and for anyone debugging on a device. Nothing in the sheet reads it.

### Names agreed between the halves

The checks fail if these drift apart: the bridge name `L5RAndroidFileExport`, the seam name, the
version `0.7.1`, the resource name `l5r_file_export`, and the outcome words `saved`, `printing`,
`cancelled`, `error`.

## The options weighed (owner's choices, 16 December 2026)

The approach was explained to the owner first and agreed before anything was built. Choices made,
and the ones set aside, kept here so they can be revisited:

**Saving a JSON or PDF — chosen: Android's Save screen.**
- *Save screen (chosen).* The player picks the folder and the file lands where they expect. It
  works on every Android from 7, needs no permission, and matches what "Export" means on a laptop.
  One more tap than sharing.
- *Android's share sheet (not chosen).* Closer to what the iPhone does. But the file only ends up
  somewhere if the player picks an app that keeps files, and "Save to Downloads" is not on every
  phone's share sheet. Re-importing then means hunting for the file. It also needs a
  `FileProvider`, a new manifest entry.

**Open PDF to print — chosen: Android's print screen.**
- *Print screen (chosen).* It is what the button's name promises. Every Android has it, and it
  offers **Save as PDF** when there is no printer. No other app is needed.
- *Hand the PDF to a PDF viewer app (not chosen).* The same as the browser's "opens in a new tab".
  But it needs a viewer installed, it needs a `FileProvider`, and "Open with…" varies by phone.

**Device check — chosen: BlueStacks on the owner's laptop first, then a player's phone.**
- BlueStacks (Pie 64-bit, Nougat 32-bit, Android 13 beta) catches anything plainly broken, quickly,
  and on more than one Android version. It is not a phone: its Save screen and print screen are
  Android's own, but its files app and the look of its touch may differ.
- The player's phone is the real test. It is also the only place to check that the update installs
  over 1.0.1000 and keeps their characters (Phase 0.7's device test 6, never run until now).

## Checks

All run on the laptop, against the page the APK ships. One command runs them all:
`qa/run-checks.py`. It ends with `ALL CHECKS AS PINNED` only when every run gives exactly what
`qa/variants.json` pins.

Each harness run is made on two web views: *old*, with no save picker (BlueStacks' Pie and
Nougat), and *new*, with a save picker of its own that ends at once as cancelled (Android 13's
web view 158, as measured in the app).

| Run | Result (16 December 2026, revision 1) |
|---|---|
| `check_unit.py`: the website untouched, only this phase's files changed, the wiring (with the page listener's timing, and that check failing on 1.0.1008's code), the no-print message (and that check failing on 1.0.1010's code), LF only, the removal proof and its five spoilt copies | 34/34 |
| `export-harness.js start` (the page's half put in before the page's own scripts run), old and new | 35/35, 35/35 |
| `export-harness.js after` (put in once the page has loaded; the app may do either, depending on timing), old and new | 35/35, 35/35 |
| `export-harness.js inert` (switch off: nothing changes, the new web view's picker included), old and new | 9/9, 9/9 |
| `export-harness.js none` (no page half: the bug as reported), old and new | 10/35 each; 25 hand-off checks fail, as pinned (on the new web view Save PDF says "Cancelled.", as Android 13 did) |
| Variant *forgets files* (blob addresses not remembered) | 25/35, as pinned |
| Variant *no share* (the share route left out) | 27/35, as pinned |
| Variant *cancel as saved* (a cancel reported as a save) | 33/35, as pinned |
| Variant *no print* (window.open left alone) | 29/35, as pinned |
| Variant *keeps picker* (the web view's own save picker left in place), new web view | 26/35, as pinned: the Android 13 fault |
| 1.0.1010's page half (`aed79006`), new web view | 26/35, the same 9 checks as *keeps picker*: the harness reproduces what Android 13 showed |
| 1.0.1010's page half (`aed79006`), old web view | 34/35; only the new seam field is missing, as Pie and Nougat passed |

**The harness** (`qa/export-harness.js`) opens the real page in Chromium with the share API taken
away, as in Android's WebView, and the save picker either taken away (old) or replaced by one that
gives up at once (new). It adds a stand-in for the
app's half that records each hand-off and answers saved, cancelled or failed. Then it presses the
sheet's real buttons with a test character called *Sairyū* (the accent is on purpose). It checks
what was handed over (the method, the file name, that the JSON is that character, that the PDF
starts `%PDF-`), and what the sheet then said. It runs once as a phone (touch) and once as a mouse,
because Export JSON takes a different route on each. It checks that running the page's half twice
still hands each file over once, and that the page raises no error.

**What these checks cannot cover.** The Java half is not run by them. It compiles, and the
harness's stand-in mimics its answers, but the real Save screen, the real print screen and the file
written to the phone are only proved on a device. The first device check showed what that gap
costs: every laptop check passed on 1.0.1008, and on a device nothing happened. Android 13 showed it
again from the other side: the harness stood in for one kind of web view, and phones have more than
one.

### The first device check (16 December 2026)

The owner installed 1.0.1008 in BlueStacks and pressed Export: nothing happened. Over BlueStacks'
own ADB (`HD-Adb.exe`), on Android 9:

- the Characters row's Export JSON: no Save screen, no message, and no `CREATE_DOCUMENT` in the log;
- Print / Export PDF → Prepare PDF → Open PDF to print: the page's own `PDF opened. Use the PDF
  viewer’s Print command.`, and no print screen. That message only comes when nothing caught
  `window.open`, so the page's half was not in the page.

The cause is in Capacitor 8.5.1, read from its source (`Bridge.java`, `BridgeWebViewClient.java`).
Plugins load inside the bridge's constructor. `Bridge.Builder.create()` then calls
`setWebViewListeners(...)`, which **replaces** the bridge's list of page listeners with the
builder's own. The listener the plugin added in `load()` was dropped without a word, so the
page's half was never run. Capacitor's own log, which would show it, is off in a release build.

The correction: the plugin builds the listener in `load()` and hands it over in `handleOnStart()`,
once (a flag stops a second copy each time the app returns from the Save or print screen). Android
runs `onCreate` and `onStart` in the same step, before the web view can report the page, so the
first page is still caught. `check_unit.py` now checks this (`UX-PAGE-LISTENER-AFTER-THE-BRIDGE`),
and checks that the same test fails on the code 1.0.1008 was built from
(`UX-PAGE-LISTENER-CHECK-CATCHES-1.0.1008`).

Found on the way: BlueStacks' Android 13 has no print service (`com.android.printspooler` is not
installed), so the print rows may fail there for BlueStacks' reasons, not the app's.

### The BlueStacks re-check (16 December 2026)

1.0.1010, installed by the owner over the app already there, driven over ADB:

- **Pie (Android 9, 64-bit):** rows 1–8 and 10–12 pass. Row 9 was not run there, because no app on
  Pie opens PDFs. The PDF it saved was opened on the laptop instead: 5 pages, the character's sheet.
- **Nougat (Android 7.1.1, 32-bit):** rows 2, 7 and 11 pass.
- **Android 13:** not run in that round (the instance was not running); see the next section.

Seen on the way:

- These names come from Android, not the app. Android 9 calls a second file of the same name
  `Sairyū.l5r.json (1)`, with the number after the extension, and calls a second PDF `Sairyū (1).pdf`.
- After Open PDF to print, the dialog still shows the page's own words: `PDF opened. Use the PDF
  viewer’s Print command.` This is the open wording question.
- On screen the ⋯ menu item reads **Print**, and a Characters row's item reads **Export PDF**. The code
  names them `Print / Export PDF` and `Export to PDF`, and later phases rename them on screen.
  The checklist now uses the on-screen names.
- BlueStacks hands out ADB ports in the order its instances start. Port 5556 was Android 13 at
  19:14 and Nougat at 20:55. Check `getprop ro.build.version.release` rather than trusting a port.

### The Android 13 round, and revision 1 (16 December 2026)

The owner chose to run Android 13 before the player's phone. It had 1.0.1008; 1.0.1010 was installed
over it with the owner's OK (`adb install -r`; no uninstall asked). It had no saved character, so
the Sairyū file exported on Nougat was copied to its Downloads and imported.

On 1.0.1010:

- **Pass:** Import JSON; the ⋯ menu's Export JSON (Save screen named `Sairyū.l5r.json`; saved;
  `Exported "Sairyū.l5r.json".`); Back on the Save screen (`Export cancelled.`, no file); a
  Characters row's Export JSON. Android 13 names a second copy `Sairyū.l5r (1).json`, with the
  number before the last extension (Android 9 puts it after).
- **Fail: Save PDF**, from the ⋯ menu's Print and from a row's Export PDF. Prepare PDF worked (4
  pages), then Save PDF said `Cancelled. Your PDF is ready when you need it.` at once, with no Save
  screen and no `CREATE_DOCUMENT` in the log. The row's Export JSON reaching the Save screen showed
  the share route was in place, which left one thing the page tries first: `showSaveFilePicker`.
  Android 13's web view (version 158, updated through the Play Store like a phone's) has one, and
  Pie's and Nougat's do not. Capacitor 8.5.1's `BridgeWebChromeClient.onShowFileChooser` has no save
  mode: it answers every file request with the "open a file" picker, so the web view's save picker
  cannot work in the app. A player's phone, with an up-to-date web view, would very likely have hit
  this.
- **Fail, BlueStacks' own: Open PDF to print.** The log says `Feature android.software.print not
  available`: Android hands back no print job and opens nothing. The app took that for a print
  screen opened, and the sheet said `PDF opened. Use the PDF viewer’s Print command.` The app's
  "This phone cannot print." message could never show, because the sheet writes its own message
  before Android answers (`window.open` must answer at once). Real phones almost always print.

**Revision 1, on the owner's choices (16 December 2026):**

- **Save PDF: hide the web view's save picker in the app (chosen).** The page's half hides
  `window.showSaveFilePicker` when the app's half is there, so Save PDF takes the share route to
  Android's Save screen, the route already proved on Pie and Nougat. The website keeps its picker:
  without the app's half the script stops first (checked: *inert*, new web view). *Set aside:*
  serving the picker natively, by answering the web view's save request with the Save screen. That
  keeps the web view's own picker, but means replacing part of Capacitor's web view handling, which
  file import also uses: a bigger and riskier change for the same Save screen.
- **No printing: an Android message (chosen).** When Android hands back no print job, or the print
  screen cannot open, or the PDF cannot be read, the app shows a short Android message (a Toast):
  `This phone cannot print. Use Save PDF instead.` (or what went wrong) and tells the page it failed.
  The sheet's own words are unchanged. *Set aside:* leaving it, since real phones print.

The harness now runs every mode on both web views, and two new pinned runs prove the fault is
reproduced: the *keeps picker* variant, and 1.0.1010's own page half, fail the same 9 checks on the
new web view, with Save PDF saying `Cancelled.` as on the device. `check_unit.py` checks the no-print
message (`UX-PRINT-SAYS-WHEN-IT-CANNOT`) and that the same check fails on 1.0.1010's code
(`UX-PRINT-CHECK-CATCHES-1.0.1010`). The Java was compiled on the laptop against stand-in Android
classes before pushing; the APK build compiles it for real.

Left in BlueStacks' Android 13 by this round: the imported Sairyū, and in Downloads
`Sairyū.l5r.json`, `Sairyū.l5r (1).json` and `Sairyū.l5r (2).json`.

### The revision 1 re-check (17 December 2026)

1.0.1012 (run #1012, commit `0fa7a43f`) was installed with the owner's OK over 1.0.1010 on
Android 13 and Nougat (`adb install -r`; no uninstall asked; Sairyū kept on both). Its page half
is byte-identical to the commit's (`res/C8.js` in the APK; resources are renamed when built).

- **Android 13:** Save PDF from the ⋯ menu's Print opens the Save screen named `Sairyū.pdf`; Save
  writes a 4-page PDF and the sheet says `PDF shared or saved.` (rows 7, 8). Back on the Save screen
  gives `Cancelled. Your PDF is ready when you need it.` and no file (row 10). Open PDF to print
  shows Android's message `This phone cannot print. Use Save PDF instead.` (row 11; the log still
  says `Feature android.software.print not available`). A row's Export PDF saves `Sairyū (1).pdf`
  (row 12). Export JSON opens the Save screen named `Sairyū.l5r.json`, and Back gives
  `Export cancelled.` (rows 2, 4).
- **Nougat:** Save PDF opens the Save screen, and Back gives the cancel message (rows 7, 10). Open
  PDF to print opens Android's print screen with all 4 pages and no message (row 11), so the print
  path still works where there is a print service.
- **Pie:** closed by then, so not re-run. Revision 1 changes nothing there: its web view has no save
  picker (the page half reports `none`), and its print screen opens as Nougat's did.

Also in Nougat's Downloads: a `Sairyū.l5r.json (1)` from 00:11 that this session did not make.

### How to run them

```bash
export PLAYWRIGHT_BROWSERS_PATH=C:/Users/jcrow/l5r-qa-tools/ms-playwright
export NODE_PATH=C:/Users/jcrow/l5r-qa-tools/node_modules
export PYTHONUTF8=1
unset NODE_OPTIONS
export PATH="/c/Users/jcrow/AppData/Local/Python/pythoncore-3.14-64:$PATH"   # real Python first
cd "Versions/Part F — Cross-Platform Delivery/PART F — Phase 0.7.1 Android File Export"
python qa/run-checks.py          # about 8 minutes
```

`check_unit.py` rebuilds `dist/` through Phase 0.7's own `build_android.py`, the same path the APK
takes, and compares hashes with the live site: application
`bc6fff009a98606b7344d031ab0482c1d742de28fca744156c556c58d168ebdf`, page
`aad8e06e7826a86bd06a587d09ae8f51fe746de6ba45110365ab439152e31f0d`.

## Qualification and production (17 December 2026)

**The owner's word:** "let's skip the players tests for now and assume that they pass. Let's move onto the qualifying
and the go live". The device round's decision is Accept on BlueStacks' results; the player's phone column is Not run.

**Qualified.** Five stages, written down and pushed (`5292876c`) before any ran, each passed on its first attempt:
the candidate; every laptop check (`ALL CHECKS AS PINNED`); the removal, with the website rebuilt at the live hashes
once the unit is gone; the accepted APK 1.0.1012 is the candidate's (page half, web files, permissions, signing
certificate); and GitHub's build of the candidate (#1014). Why these and not a web release's stages, the pins and the
results are in `qa/qualify/README.md`, with each stage's log.

### Production

`main` was fast-forwarded from `cfec2496` to `f87362e9` at 00:33:16 UTC (10 commits, no merge commit, no force).
The website it deploys is unchanged; the Android app built from `main` gains the export.

- **Files:** the deployed page matches the expected build byte for byte: application `bc6fff00…168ebdf`, page
  `aad8e06e…e31f0d` (18,217,786 bytes), service worker build `d5b733aebfeda45a`, as before go-live.
- **Harnesses:** 238 application harnesses passed **7,897/7,897** on the downloaded production files (00:33–01:12
  UTC), the same set as release 17b's live check.
- **Browser/offline smoke:** **22/22**, no page errors (01:13 UTC).
- **APK from `main`:** run #1016, commit `f87362e9`, success on its first attempt (00:33–00:35 UTC): APK 1.0.1016,
  the same code the device round accepted as 1.0.1012.

**Evidence:** `qa/live/live-verification.json`, `qa/live/live-qa.log`, `qa/live/verify-live.log`,
`qa/live/live-browser-smoke.json`, `qa/live/browser-smoke.log`.

**How they ran:** Phase 17's `qa/verify-live.py` (unchanged; it writes into Phase 17's own `qa/live/`, so its two
outputs were copied here and Phase 17's committed files put back as they were) and the Older School Choices browser
smoke (`BUGFIX — Older School Choices/qa/live-browser-smoke.cjs`), given this folder's `qa/live/`.

**Not checked:** the player's phone (skipped on the owner's word), and Pie on 1.0.1012 (BlueStacks' Pie was closed).

## Getting the APK

Every push to `main` or a `claude/…` branch builds a signed APK (Phase 0.7's
`.github/workflows/android.yml`). Open the repository on GitHub → **Actions** → the newest
**Android APK** run for branch `claude/step3-4-android-export-f4a4fb` → **Artifacts** →
`l5r-sheet-apk`. It is a zip with the APK inside. Run #1007 (commit `abf62bfd`) built in 2 min 6 s;
its APK is 1.0.1007. 1.0.1008 (commit `cc448957`) is the one that did nothing on a device; do not
use it or anything older. Run #1009 (commit `261e3458`, the correction) failed on its first attempt
(its log needs a GitHub sign-in) and passed when re-run at 20:46; #1010 (commit `0ebf8499`: the same
code plus a checklist edit) built and signed normally, so it was not the code. 1.0.1010 has the
correction but fails Save PDF on newer web views. **1.0.1012** (run #1012, commit `0fa7a43f`, built
in 2 min 7 s) is the first APK with revision 1; use it or anything later. A later push gives a later
number with the same code unless this file says otherwise.

It is signed with the same key as every earlier build, so it installs **over** the app already on a
phone and keeps its characters. If Android ever says "App not installed" or asks to uninstall
first, **stop**: uninstalling deletes every character saved in the app.

## Security

The app's half is reachable from JavaScript as `window.L5RAndroidFileExport` in every frame of the
app's WebView. That is how Android's `addJavascriptInterface` works. The page is the app's own
local copy and loads nothing from the internet, so only the sheet's own code can reach it. Even
then it can do three things: report its version, open the Save screen, or open the print screen.
Nothing is written until the player chooses a place and taps Save. It cannot read files, list
folders or choose a folder by itself. It asks for no Android permission; the checks fail if the
manifest gains one.

## Removing it

See `ROLLBACK.md`. In short: `python build/remove_0_7_1.py --apply`, then delete this folder.
That gives back Phase 0.7's folder byte for byte as it was at `cfec2496`, and the PDF save fix's
`ROLLBACK.md` too (it carries this phase's one dependency note). Both are proved on a scratch copy
by `--check`, which is part of `check_unit.py`.
