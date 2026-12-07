# Removing B12.4 (Release 15b)

B12.4 is one independently removable unit of Release 15b, group 5 (the browser print and the colophon): advantages start at the top of the page, beside Disadvantages.

- **Marker:** `PART H PHASE 15.2.22`. The number is a marker only; the unit keeps its identifier. It depends on no other unit of the group.
- **Tag:** `AT22`.
- **Switch:** `PRINT_ADVANTAGES_AT_TOP_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999984-feat-print-advantages-top.js`. Holds `AT22` (`installed`, `enabled()`, `install()`) and the switch; `install()` adds `at22-on` to the body. |
| Stylesheet | `src/css/1169-print-advantages-top.css`: the two-column grid holding `#advList` aligned to the top (`align-items: start`), inside `@media print`. |
| Manifest | The two entries naming those files: the stylesheet after B12.3's, the script after B12.3's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `print-advantages-top-seam` (a guarded `Object.assign`), right after B12.3's. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`, after B12.3's. |

It adds no save field and no storage key. Its names: `PRINT_ADVANTAGES_AT_TOP_ENABLED`, `AT22`, `at22-on`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder.
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units of the group come off first, through the removal chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

With the later units off, the rebuild is exactly B12.3's build: 17,899,630 bytes, SHA-256 `e5ca042a782b5c705013b76d9343a3ed12ca38e3109fa0cd1826cae3afd1c323`. `qa/test-removal.py` proves that rebuild, that B12.3 removed next gives B12.2's build (`19d281d9…3e38`) exactly, and that B12.3's remover runs with this unit kept.

**Switching it off instead:** set `PRINT_ADVANTAGES_AT_TOP_ENABLED = false`. The class is not added and the print is as before.

## Dependencies (declared)

- **Trunk only** (`#advList`, the `.grid.g-2` columns).
- **The other units of group 5: none.** This unit names none of them; each removes with the others kept (`qa/build/without-each.json`).

## Harnesses that follow this unit (declared, test-only)

None changed.
