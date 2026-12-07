# Removing B12.5 (Release 15b)

B12.5 is one independently removable unit of Release 15b, group 5 (the browser print and the colophon): sections run on from page to page.

- **Marker:** `PART H PHASE 15.2.23`. The number is a marker only; the unit keeps its identifier. It depends on no other unit of the group.
- **Tag:** `RO23`.
- **Switch:** `PRINT_SECTIONS_RUN_ON_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999985-feat-print-sections-run-on.js`. Holds `RO23` (`installed`, `enabled()`, `install()`) and the switch; `install()` adds `ro23-on` to the body. |
| Stylesheet | `src/css/1170-print-sections-run-on.css`: `.section` may break (`break-inside: auto`); headings (`h2`, `h3`) and `.combat-summary` not left at a page's foot (`break-after: avoid-page`); `.entry`, `tr`, `.ring-card`, `#ringsWrap`, `.rank-block`, `.cp7-card`, `.field`, `.combat-details`, `.spell-slot-row` and `.void-pts-block` never split (`break-inside: avoid`); `#advList`, `#disadvList` and `.entry-list` kept with what is above them; a field's label kept with its field; all inside `@media print`. |
| Manifest | The two entries naming those files: the stylesheet after B12.4's, the script after B12.4's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `print-sections-run-on-seam` (a guarded `Object.assign`), right after B12.4's. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`, after B12.4's. |

It adds no save field and no storage key. Its names: `PRINT_SECTIONS_RUN_ON_ENABLED`, `RO23`, `ro23-on`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder.
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units of the group come off first, through the removal chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

With the later units off, the rebuild is exactly B12.4's build: 17,901,441 bytes, SHA-256 `166c8a78e30530595d8bc183b1da549b66bd5b69c87e0166f938661eebbb4dae`. `qa/test-removal.py` proves that rebuild, that B12.4 removed next gives B12.3's build (`e5ca042a…c323`) exactly, and that B12.4's remover runs with this unit kept.

**Switching it off instead:** set `PRINT_SECTIONS_RUN_ON_ENABLED = false`. The class is not added and the print is as before.

## Dependencies (declared)

- **BUGFIX — Compact Characteristic Controls (soft):** the stylesheet keeps its `.cp7-card` (the Honour, Glory, Status and Taint boxes) whole, and the harness lists it among the boxes it checks are never split. Its remover does not name the class, so it runs with this unit present; afterwards the rule names a class no page has (harmless) and the harness has no box of that kind to check. Declared in its `ROLLBACK.md`.
- **Trunk:** `.section`, `.entry`, `.ring-card`, `#ringsWrap`, `.rank-block`, `.field`, `.combat-details`, `.combat-summary`, `.spell-slot-row`, `.void-pts-block`, `#advList`, `#disadvList`, `.entry-list`.
- **The other units of group 5: none.** This unit names none of them; each removes with the others kept (`qa/build/without-each.json`).

## Harnesses that follow this unit (declared, test-only)

None changed.
