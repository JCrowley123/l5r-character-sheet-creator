# Removing B12.2 (Release 15b)

B12.2 is one independently removable unit of Release 15b, group 5 (the browser print and the colophon): the Skills table drops its empty Roll column.

- **Marker:** `PART H PHASE 15.2.20`. The number is a marker only; the unit keeps its identifier. It depends on no other unit of the group.
- **Tag:** `RC20`.
- **Switch:** `PRINT_WITHOUT_ROLL_COLUMN_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999982-feat-print-no-roll-column.js`. Holds `RC20` (`installed`, `enabled()`, `install()`) and the switch; `install()` adds `rc20-on` to the body. |
| Stylesheet | `src/css/1167-print-no-roll-column.css`: the Skills table's heading cell second from the end (`#skillsTable > thead > tr > th:nth-last-child(2)`) and every body cell holding the roll button (`td:has(> .sk-roll)`) not drawn, inside `@media print`. |
| Manifest | The two entries naming those files: the stylesheet after B12.1's, the script after B12.1's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `print-no-roll-column-seam` (a guarded `Object.assign`), right after B12.1's. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`, after B12.1's. |

It adds no save field and no storage key. Its names: `PRINT_WITHOUT_ROLL_COLUMN_ENABLED`, `RC20`, `rc20-on`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder.
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units of the group come off first, through the removal chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

With the later units off, the rebuild is exactly B12.1's build: 17,893,230 bytes, SHA-256 `9a5d8f35605df3c202a5ce729643b54b6a8c553c8c1dfb6e0cf66472af78b630`. `qa/test-removal.py` proves that rebuild, that B12.1 removed next gives B12's build (`28bb5f89…89c9`) exactly, and that B12.1's remover runs with this unit kept.

**Switching it off instead:** set `PRINT_WITHOUT_ROLL_COLUMN_ENABLED = false`. The class is not added and the print is as before.

## Dependencies (declared)

- **Trunk only.** `#skillsTable` and `.sk-roll` are the trunk's; Release 15a A03 draws the table as cards on a phone's screen, which this unit does not touch (paper only).
- **The other units of group 5: none.** This unit names none of them; each removes with the others kept (`qa/build/without-each.json`).

## Harnesses that follow this unit (declared, test-only)

None changed.
