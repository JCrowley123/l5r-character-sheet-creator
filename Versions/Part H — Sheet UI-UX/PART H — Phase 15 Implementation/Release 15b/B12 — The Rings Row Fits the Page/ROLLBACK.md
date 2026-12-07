# Removing B12 (Release 15b)

B12 is one independently removable unit of Release 15b, group 5 (the browser print and the colophon): the Rings row fits the page.

- **Marker:** `PART H PHASE 15.2.18`. The number is a marker only; the unit keeps its identifier. It depends on no other unit of the group.
- **Tag:** `RF18`.
- **Switch:** `PRINT_RINGS_FIT_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.999999999999999999998-feat-print-rings-fit.js`. Holds `RF18` (`installed`, `enabled()`, `install()`) and the switch; `install()` adds `rf18-on` to the body. |
| Stylesheet | `src/css/1165-print-rings-fit.css`: five equal columns for `.rings` under `body.rf18-on.car-active .car-page`, each `.ring-card` free to shrink (`min-width: 0`, 12 × 8 px padding), the trait labels on one line with less letter spacing, the trait boxes 30 px wide; all inside `@media print`. |
| Manifest | The two entries naming those files: the stylesheet after B08.1's, the script after B08.1's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `print-rings-fit-seam` (a guarded `Object.assign`), right after B08.1's. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`, after B08.1's. |

It adds no save field and no storage key. Its names: `PRINT_RINGS_FIT_ENABLED`, `RF18`, `rf18-on`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder.
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units of the group come off first, through the removal chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

With the later units off, the rebuild is exactly B08.1's build: 17,887,824 bytes, SHA-256 `099e504170b56f6c1d93fd021069e7188d846213a9fe8fb121cee127ce1424fb`. `qa/test-removal.py` proves that rebuild, that B08.1 removed next gives B08 on B19 revision 1 (`c153768b…2f00`) exactly, and that B08.1's remover runs with this unit kept.

**Switching it off instead:** set `PRINT_RINGS_FIT_ENABLED = false`. The class is not added and the print is as before.

## Dependencies (declared)


- **The other units of group 5: none.** This unit names none of them; each removes with the others kept (`qa/build/without-each.json`).

## Harnesses that follow this unit (declared, test-only)

None changed.
