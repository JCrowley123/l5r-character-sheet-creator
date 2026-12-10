# ROLLBACK — PART K Phase 11: Characters List and Save Model

## What it adds

All in `Versions/Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for
Maintainability/`:

- `src/sheet/209.993-feat-characters-list.js`: the whole phase. The Characters screen, autosave,
  the share-aware export, and four wrappers (`saveCharacter`, `loadCharacter`, `applyData`,
  `exportJSON`), each keeping the previous binding.
- `src/css/59.993-feat-characters-list.css`: the screen's own classes (`cl11-*`).
- Two manifest entries, one for each file above.
- Two delimited blocks in `src/sheet/210-test-seam-and-init.js`:
  - `// PART K PHASE 11 BEGIN characters-seam` … `// END CHARLIST11 characters-seam`: the guarded
    seam export.
  - `// PART K PHASE 11 BEGIN characters-init` … `// END CHARLIST11 characters-init`: the guarded
    `initCharactersList()` call at the end of `init()`.
- `expect_sha256` in `build/manifest.json`.

The save format, the storage keys and every existing toolbar control are unchanged, so saved
characters need nothing done to them in either direction.

## Remove it

On a scratch copy of the Phase 0 tree (the remover refuses the live tree):

```bash
cp -r "Versions/Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability" /tmp/p0
python3 "Versions/PART K — Phase 11 Characters List and Save Model/qa/remove-phase.py" /tmp/p0
python3 /tmp/p0/build/recombine.py --verify
```

Measured: the result is byte-identical to `864c5134…` (2,928,189 bytes, commit `a2312e4`), and
`manifest.json` and `210-test-seam-and-init.js` match that commit exactly. Copy the tree back over
the live one, then delete this folder.

Or turn parts off without removing anything:

| Switch | Off means |
|---|---|
| `CHARACTERS_LIST_ENABLED` | No Characters button, no startup screen, no autosave, export downloads as before |
| `CHARACTERS_AUTOSAVE_ENABLED` | Only manual Save writes; the list still works |
| `CHARACTERS_SHARE_ENABLED` | Export JSON always downloads, even on a phone |

## Dependencies

- **Soft, on Phase 9 (Part H):** a row's portrait uses that phase's `CLAN_MON_DATA`. Guarded with
  `typeof`: without Phase 9, rows show the character's initial instead. Nothing else of Phase 9's
  is read. Phase 9 is not affected by this phase.
- **On the trunk:** `collectData`, `applyData`, `resetToBaseline`, `saveCharacter`,
  `loadCharacter`, `exportJSON`, `getIndex`, `setIndex`, `charKey`, `storageGet/Set/Delete`,
  `refreshCharSelect`, `appConfirm`, `appAlert`, `setStatus`, `currentId`.
- **Wraps none of the functions BUGFIX — Spell Slot Accounting wraps**, so that fix's wrappers
  stay outermost although this fragment is now after it in the build.
- **Save format 3.** Phase 4.5.2 raises the written format to 3 through its own `collectData`
  wrapper while `SHEET_SCHEMA_VERSION` stays 2. This phase reads the supported format from what
  `collectData()` writes, so it has no dependency on 4.5.2; `CL-IMPORT-CURRENT-FORMAT` pins it.
- No retained harness was changed.
- **Phase 11.2 (Creation Wizard) depends on this phase, hard.** It rebinds `CL11.createNew` to
  launch itself. Remove 11.2 first: this phase's remover refuses while 11.2's fragment is present
  (measured), and removing 11.2 then this phase reaches `864c5134…` exactly. 11.2 also made one
  check in this phase's harness conditional (the create check closes the wizard if present);
  70/70 with and without 11.2.

## QA files changed later (25 September)

Phase 11.2.3 found this phase's live removal fixture failing once a later Part K stage depended
on it: this phase's remover correctly refuses while one is present. `qa/test-removal.py` now
removes every later Part K stage first, newest first, each with its own remover, and passes
15/15. Its "phase removed" variant in `qa/verify-variants.py` does the same. Declared in 11.2.3's
ROLLBACK.

The Kitsune Shugenja [Mantis] bugfix (25 September) deleted one library line, which changes the
build under every stage, so the same live test also undoes that fix first, with the fix's own
remover (`LATER_FIXES`), and passes 15/15. Declared in that fix's ROLLBACK.

Phase 11.2.4 (25 September) added itself to this phase's `LATER_STAGES`, in `test-removal.py`
and `verify-variants.py`, so both remove it first; 15/15. Declared in 11.2.4's ROLLBACK.

The Import File Picker Filter bugfix (25 September) is listed first in this folder's `LATER_STAGES`, so the
live removal fixture removes it with its own remover before this one. Declared in that fix's ROLLBACK.

## Depended on by (added 25 September)

- **BUGFIX — Import File Picker Filter, soft.** It wraps `CL11.build` by property to lift the
  file filter from `#cl11ImportFile`. This phase's remover refuses while it is present (measured):
  remove the fix first.
- **PART K — Phase 12.8 Play Mode Toolbar, soft (30 September 2026).** It wraps
  `CL11.addToolbarButton` by property and, once this phase has made its Characters button
  (`#cl11Toolbar`), moves that button from the old toolbar row to the header. Without this phase it
  installs nothing, so the old row stays. Remove it first; the removal chain does so in order.
- **PART J — Phase 7 Save Format and Migration, soft (30 September 2026).** It replaces
  `CL11.fileName` by property, so a file shared from the phone keeps accented letters in its name,
  guarded on `CL11` existing. Import and Save As a copy are converted to the current save format
  through the trunk's `storageSet()`, not through this phase's code. Removing this phase leaves
  Phase 7 working without the share-sheet name (measured: its `--no-list` boundary). The removal
  chain removes Phase 7 first.

## Later-release list moved to the shared registry (25 September 2026)

This folder's removal fixtures no longer keep their own `LATER_STAGES` / `LATER_FIXES` lists. They
read the one shared list in [QA — Removal Chain Registry](../QA%20%E2%80%94%20Removal%20Chain%20Registry/README.md)
and strip every release built after this one, newest first, each by its own remover. A new release
registers itself there once instead of being added here. **This folder's live removal fixture now
depends on that registry**; its ROLLBACK says how to restore the old lists (verbatim copies are in
its `originals/`). The removal method for this release itself is unchanged.

## Fixture changed by Phase 12, part 1 (25 September 2026)

`CL-COPY-INDEPENDENT` opens a copied character from the Characters list and edits its Notes box.
With PART K — Phase 12 Play and Management Modes present that open lands in Play, where Notes is a
Management field, so the check now switches to Management first, **only when `MODES12` exists**.
It reads 70/70 with Phase 12 present and removed (both measured). Declared in Phase 12's ROLLBACK.

## Fixture changed by Phase 12.8 (30 September 2026)

`CL-TOOLBAR-BUTTON-FIRST` checked that the Characters button is first in the old toolbar row. Phase
12.8 (Part K) moves it to the start of the header's actions, so the check now looks in whichever
toolbar the page has (`#pm128Actions` when present, else the old row). Passes with 12.8 present and
removed (both measured). A verbatim copy of the original is in that release's `originals/`.

## Declared dependents (added 9 October 2026)

- Phase 14 Search (Part K) mounts its page into this screen's Search tab by wrapping `CL11.build`, and opens it with `CL11.open('search')` (guarded). Removing this phase leaves Search's data layer working and its page unable to open; remove Phase 14 first for a clean removal (the removal chain does so).


## Dependent added by the small-fix cycle (10–11 October 2026)

Phase 11.1 Export to PDF depends on this phase for character selection, saving, loading and discard cancellation. It wraps `CL11.render` and calls `CL11.openCharacter`; the feature installs only while Characters List and Printed Sheet Ring Layers are enabled. Remove Export to PDF first before surgically removing this phase.

Phase 11.1 also makes `CL-MENU-OPENS` conditional in this phase's harness: the exact list includes Export to PDF after Export JSON only when `PDF111.enabled()` is true. With the feature off or absent the original three-item expectation remains. No checks were removed. The prior harness is retained in Phase 11.1's `originals/`; this test-only conditional can remain after that feature is removed.

**Depended on by BUGFIX — Screen Focus from the App Bar (Cycle 1, 14 October 2026):** it wraps `CL11.open` and reads
`CL11.view` and `CL11.enabled()`; nothing here calls it. Remove it first (its own `ROLLBACK.md`).

## Depended on by (Release 6a)

- **BUGFIX — Clan and School Pickers After Cancel:** wraps `CL11.openCharacter` (guarded). Remove it first.


## Release 8b / SC8 dependency (1 November 2026)

The independently removable layer in `Versions/PART K — Phase 11.2.5 School Choices from the Character Check/` uses this phase to complete starting School choices from Manage. Remove SC8 before removing this prerequisite, or explicitly sever its adapter first. SC8 has its own fragment, switch, seam, remover and tests; removing SC8 alone preserves this phase unchanged.

## Release 15b B18 — one name per button job (26 November 2026)

**Declared fixture correction.** `qa/characters-harness.js` follows B18: while `BN15` is on the seam, `CL-MENU-OPENS` expects the PDF item to read "Export PDF" (the item is Phase 11.1's; B18 renames it). B18 names nothing of this release's. It keeps its ids and count, and with B18 removed every line runs as before.

## Phase 16 (Part H) unit 16.10 — Save in the ⋯ Menu (10 December 2026)

**Depended on by 16.10 (hard).** It installs from `CL11.addToolbarButton` (wrapped by property, guarded), and reads `CL11.ready`, `CL11.blank`, `CL11.snapshot()`, `CL11.view` and `CL11.AUTOSAVE_DELAY`. A first blank sheet with no characters saved saves itself at its first change (through the trunk's `saveCharacter(true)`); from then on this phase's autosave follows it unchanged. It also wraps `CL11.write` (by property) so that each successful autosave write stamps the seal. Nothing here calls it. Remove 16.10 first (the removal chain registry does). No check in this phase's `qa/characters-harness.js` needed a change: it presses Save from a script, which still works with Save in the closed menu.

## Phase 16 (Part H) unit 16.9 — The Character Picture (10 December 2026)

**Used by 16.9 (soft).** After a change of picture it calls `CL11.schedule()` so autosave writes it, and reads
`CL11.AUTOSAVE_DELAY` to arm unit 16.10's first save; both through guards. Without this phase a change of picture is saved
with the next save. Its own ROLLBACK.md declares it.
