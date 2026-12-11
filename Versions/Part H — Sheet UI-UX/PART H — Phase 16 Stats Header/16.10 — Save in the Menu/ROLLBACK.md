# Removing 16.10 — Save in the Menu

16.10 is one independently removable unit of Phase 16 (Part H), the stats header: Save at the top of the ⋯ menu; a first blank sheet saves itself; the seal stamps on every save (device-round fixes board).

- **Marker:** `PART H PHASE 16.10`.
- **Tag:** `SV1610`.
- **Switch:** `SAVE_IN_MENU_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999-feat-save-in-menu.js`. Holds `SV1610` and the switch `SAVE_IN_MENU_ENABLED`. |
| Manifest | The entry naming that file, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `save-in-menu-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key; the characters it saves are ordinary saves. No stylesheet, deliberately: the ⋯ menu's own rules style Save once it carries their classes. Its names: `SAVE_IN_MENU_ENABLED`, `SV1610`, `sv1610-on`, `sv1610-item`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `SAVE_IN_MENU_ENABLED = false` in its fragment. Nothing installs and the sheet is as before.

## Dependencies (declared)

- **Hard, on Phase 12.8 (Part K)** (`MODES128.menu()`, `#pm128Menu`, `#pm128More`): without the menu this unit installs nothing and Save stays where it was. Declared in that phase's ROLLBACK.md.
- **Hard, on Phase 11 (Part K)** (`CL11.addToolbarButton`, `ready`, `blank`, `snapshot()`, `view`, `write`, `AUTOSAVE_DELAY`): without it this unit installs nothing. Declared in that phase's ROLLBACK.md.
- **Trunk:** `saveCharacter()`, `getIndex()`, `applyData()`, `resetToBaseline()`, `stampSeal()`, `setStatus()`, `currentId`, `#btnSave`, `#seal`.

**Who depends on this unit:**

- None. Unit 16.1's harness picks the long name its shrink check uses by whether this unit is installed (declared in 16.1's ROLLBACK.md).
- **Unit 16.9** soft: a picture chosen on a first blank sheet arms this unit's first save the way a person's change does (`SV1610.timer`, `SV1610.check`, `SV1610.fresh`), through a guard; without this unit the picture is not saved until the character is.

## The test seam's load ends the blank first sheet (qualification correction, 11 December 2026)

The test seam (`window.__L5R_TEST__`) is built before `init()` and keeps the `applyData` that existed then, so a test page's load through it skipped this unit's wrapper and left the blank first sheet on; the test's taps then armed this unit's first save. Release 15a A03's `VALUES-KEPT` failed on it at CPU x4 in Phase 16's first qualification chain (`qa/qualify/VALUES-KEPT-INVESTIGATION.md`). The owner chose the fix: this unit's own seam block wraps the seam's `applyData` to end the blank first sheet (`fresh` false, the timer cleared), exactly as its wrapper does on a real load. The sheet people use is unchanged; the lines go with this block on removal. A reset through the seam is left as it was (it does not make the sheet blank again).

## It revises Phase 12.8 (Part K)

Phase 12.8 put Save in the header on the owner's choice of 30 September 2026. After the Phase 16 device round the owner chose to move it into the ⋯ menu (fixes board card 3, "Approve: a blank sheet saves itself"), so that long names have room. Phase 12.8's code is untouched: this unit moves the button after that phase has placed it, and removing this unit puts it back.

Options not chosen (kept in the phase README with their pros and cons): keeping Save in the header (long names keep less room); opening Create New Character when there are no characters, instead of the blank sheet saving itself (the blank sheet stays reachable from the Sheet tab, so it closes the gap less surely).

## Checks in other phases' harnesses made conditional on this unit (declared)

Each check below pressed Save on screen, or looked for it in the header. Each now asks the seam whether this unit is installed (`window.__L5R_TEST__.SV1610.installed`). If it is, a Save press opens the ⋯ menu first, as a person would, and the check holds the new place exactly. If it is not, the check runs exactly as before. None is relaxed, and each passes both with this unit in the build and with it removed. Harnesses that press Save from a script (`element.click()`) needed no change: a button in a closed menu still answers. Phase 11's (Part K) `CL-AUTOSAVE-SKIPS-UNSAVED` also runs unchanged and still passes: it changes a blank sheet from a script, which this unit never counts as a person's change (a person's first change is what now saves).

The Phase 14 and Phase 11.3 (Part K) rows were added after the first full-suite run on 10 December 2026, which those checks failed: they list the menu's items and had not been given the Save-first term.

| Harness | Checks | With this unit installed, the check requires |
|---|---|---|
| Phase 12.8 (Part K), `toolbar-harness.js` | `PM128-ROW-ORDER` | the row holds Characters and ⋯ only |
| Phase 12.8 (Part K), `toolbar-harness.js` | `PM128-MENU-ITEMS`, `PM128-PLAY-ITEMS` | Save listed first in the menu |
| Phase 12.8 (Part K), `toolbar-harness.js` | `PM128-PLAY-SAVE-SHOWN` | Save shown in the opened menu in Play |
| Phase 12.8 (Part K), `toolbar-harness.js` | every Save press (`SAVE`, `MENU` and `PLAY` scenarios) | ⋯ opened first |
| BUGFIX — Dependant Inline Typing, `dependant-typing-harness.js` | the "Saved immediately" press | ⋯ opened first |
| Release 15a A08, `quick-tap-undo-harness.js` | `QT-SAVE-ENDS-GROUP-DESKTOP` | ⋯ opened first |
| Release 15b B18, `button-names-harness.js` | `BN-PDF-PHONE` | ⋯ opened first |
| Phase 14 (Part K), `search-harness.js` | `S14-MENU-ITEMS-MANAGE`, `S14-MENU-ITEMS-PLAY` | the menu list starts with Save |
| Phase 11.3 (Part K), `appbar-harness.js` | `AB-DUPLICATES-HIDDEN` | the menu list starts with Save |
| Phase 16 (Part H) 16.1, `stats-header-harness.cjs` | `SH161-PHONE-LONG-NAME-SHRINKS`, `SH161-PHONE-NAME-REFITS-ON-RESIZE` | the long name is "Hida Yakamo no Kazuhiro" (else "Kakita Toshimoko") |

## The first full-suite run (10 December 2026)

The first run of the whole suite with this unit built (7,924 of 7,929) found three things. (1) The Apply School Skill Rows sweep applies 106 Schools to a blank sheet; its first click started the first-blank save, which then cleared the status line just as the sweep read "Applied …" for one School. The save no longer touches a message already shown (above), and `SV1610-FIRST-SAVE-KEEPS-STATUS` fails on the first build. (2) Two menu-list harnesses had not been given the Save-first term (the Phase 14 and Phase 11.3 rows above). (3) The splash screen's fade-timing check missed its window once under the suite's load; it passed 3 runs of 3 alone on the same build, and is not this unit's. The phase README's QA section has the figures.
