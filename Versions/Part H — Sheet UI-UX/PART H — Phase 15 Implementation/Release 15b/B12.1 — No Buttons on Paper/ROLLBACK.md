# Removing B12.1 (Release 15b)

B12.1 is one independently removable unit of Release 15b, group 5 (the browser print and the colophon): buttons and picker arrows leave the paper.

- **Marker:** `PART H PHASE 15.2.19`. The number is a marker only; the unit keeps its identifier. It depends on no other unit of the group.
- **Tag:** `PC19`.
- **Switch:** `PRINT_WITHOUT_CONTROLS_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999981-feat-print-no-controls.js`. Holds `PC19` (`installed`, `enabled()`, `install()`) and the switch; `install()` adds `pc19-on` to the body. |
| Stylesheet | `src/css/1166-print-no-controls.css`: inside `.section`, every `button` except `.void-pip`, `.spell-pip`, `.spell-bonus-pip` and `.school-affinity-badge` hidden, and the badges' `.badge-hint` hidden; every `select` drawn without its arrow (`appearance: none`, no background picture); a `select` whose chosen option has the value "" printed in transparent ink; all inside `@media print`. |
| Manifest | The two entries naming those files: the stylesheet after B12's, the script after B12's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `print-no-controls-seam` (a guarded `Object.assign`), right after B12's. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`, after B12's. |

It adds no save field and no storage key. Its names: `PRINT_WITHOUT_CONTROLS_ENABLED`, `PC19`, `pc19-on`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder.
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units of the group come off first, through the removal chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

With the later units off, the rebuild is exactly B12's build: 17,890,345 bytes, SHA-256 `28bb5f8988a02b03c4a32e13bb021dbc8271f83ad7e304c5706d7b442cd789c9`. `qa/test-removal.py` proves that rebuild, that B12 removed next gives B08.1's build (`099e5041…24fb`) exactly, and that B12's remover runs with this unit kept.

**Switching it off instead:** set `PRINT_WITHOUT_CONTROLS_ENABLED = false`. The class is not added and the print is as before.

## Dependencies (declared)

- **Trunk only.** `.void-pip`, `.spell-pip`, `.spell-bonus-pip`, `.school-affinity-badge` and `.badge-hint` are the trunk's (the badge's i is also styled by Release 15b B06.1, which this unit names nowhere).
- **The other units of group 5: none.** This unit names none of them; each removes with the others kept (`qa/build/without-each.json`).

## Harnesses that follow this unit (declared, test-only)

None changed.
