# Removing B12.3 (Release 15b)

B12.3 is one independently removable unit of Release 15b, group 5 (the browser print and the colophon): instructions for the screen leave the paper.

- **Marker:** `PART H PHASE 15.2.21`. The number is a marker only; the unit keeps its identifier. It depends on no other unit of the group.
- **Tag:** `SI21`.
- **Switch:** `PRINT_WITHOUT_SCREEN_HINTS_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999983-feat-print-no-screen-hints.js`. Holds `SI21` (`installed`, `enabled()`, `install()`) and the switch; `install()` adds `si21-on` to the body. **Print marks:** on the browser's `beforeprint` (and when `matchMedia('print')` turns on) `SI21.mark()` gives `.si21-hint` to each `.is4535-detail` whose words are exactly `SI21.UNSET` ("Roll Initiative, or type the total you rolled."); on `afterprint` (or the media query turning off) `SI21.unmark()` takes every mark away. Export to PDF's print path goes through `window.print()` and fires the same events. |
| Stylesheet | `src/css/1168-print-no-screen-hints.css`: `.void-pts-block + .void-note`, `#addSchoolHint`, `.is4535-detail.si21-hint`, `.wp-note-custom`, `.hotei4536-note` and `.ht7-note` not drawn, inside `@media print`. |
| Manifest | The two entries naming those files: the stylesheet after B12.2's, the script after B12.2's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `print-no-screen-hints-seam` (a guarded `Object.assign`), right after B12.2's. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`, after B12.2's. |

It adds no save field and no storage key. Its names: `PRINT_WITHOUT_SCREEN_HINTS_ENABLED`, `SI21`, `si21-on`, `si21-hint`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder.
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units of the group come off first, through the removal chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

With the later units off, the rebuild is exactly B12.2's build: 17,895,309 bytes, SHA-256 `19d281d9e17ca3f5a635f0306a643865237ab65d7d8346a5726e74b21e5a3e38`. `qa/test-removal.py` proves that rebuild, that B12.2 removed next gives B12.1's build (`9a5d8f35…b630`) exactly, and that B12.2's remover runs with this unit kept.

**Switching it off instead:** set `PRINT_WITHOUT_SCREEN_HINTS_ENABLED = false`. The class is not added and the print is as before.

## Dependencies (declared)

- **Phase 4.5.36, Weakness and the Curse of Hotei (Part I):** the stylesheet hides its `.hotei4536-note`. That phase's remover names `hotei4536-`, so it refuses while this unit is present: **remove this unit first**. Declared in its `ROLLBACK.md`.
- **Phase 4.5.35, Initiative Score (Part I):** the fragment marks its `.is4535-detail` (by its words, for the print only) and the stylesheet hides the mark; the harness reads `.is4535-detail`. That phase's remover names `is4535-`, so it refuses while this unit is present: **remove this unit first**. Declared in its `ROLLBACK.md`.
- **BUGFIX — Hotei Where the Sheet Spends Void (soft):** the stylesheet hides its `.ht7-note`. Its remover does not name the class, so it runs with this unit present and leaves one rule naming a class no page has (harmless). Declared in its `ROLLBACK.md`.
- **Trunk:** `.void-note`, `#addSchoolHint` and `.wp-note-custom`.
- **The other units of group 5: none.** This unit names none of them; each removes with the others kept (`qa/build/without-each.json`).

## Harnesses that follow this unit (declared, test-only)

None changed.

## Phase 18 (Part H), release 18b (18 December 2026)

Unit 18.15 (One Weapons List) does not draw the Weapons card on screen, so a custom weapon's "Custom weapon — rolls
whatever you type…" (`.wp-note-custom`) is not on screen with or without this unit; on paper this unit still
hides it, as before. While 18.15 is installed (`WL1815.installed`), `SI-SCREEN-UNCHANGED-LAPTOP` and
`SI-SCREEN-UNCHANGED-PHONE` expect that fourth sentence not to be on screen and the other three to show, as before.
Without 18.15 both run exactly as before. Declared in 18.15's `ROLLBACK.md`.
