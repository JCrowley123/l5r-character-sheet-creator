# Removing B12.6 (Release 15b)

B12.6 is one independently removable unit of Release 15b, group 5 (the browser print and the colophon): empty Stance and Void panels leave the paper.

- **Marker:** `PART H PHASE 15.2.24`. The number is a marker only; the unit keeps its identifier. It depends on no other unit of the group.
- **Tag:** `EP24`.
- **Switch:** `PRINT_WITHOUT_EMPTY_PANELS_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999986-feat-print-no-empty-panels.js`. Holds `EP24` (`installed`, `enabled()`, `install()`) and the switch; `install()` adds `ep24-on` to the body. |
| Stylesheet | `src/css/1171-print-no-empty-panels.css`: `#stanceDetails` and `#voidDetails` not drawn while their `.combat-details-body` holds nothing that prints (no child that is not `.print-hide` and not `[hidden]`), inside `@media print`. |
| Manifest | The two entries naming those files: the stylesheet after B12.5's, the script after B12.5's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `print-no-empty-panels-seam` (a guarded `Object.assign`), right after B12.5's. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`, after B12.5's. |

It adds no save field and no storage key. Its names: `PRINT_WITHOUT_EMPTY_PANELS_ENABLED`, `EP24`, `ep24-on`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder.
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units of the group come off first, through the removal chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

With the later units off, the rebuild is exactly B12.5's build: 17,904,475 bytes, SHA-256 `3d822d82fe75caa6cec03507bc38f3b56900fff23f75927499a27bb336a37f9d`. `qa/test-removal.py` proves that rebuild, that B12.5 removed next gives B12.4's build (`166c8a78…4dae`) exactly, and that B12.5's remover runs with this unit kept.

**Switching it off instead:** set `PRINT_WITHOUT_EMPTY_PANELS_ENABLED = false`. The class is not added and the print is as before.

## Dependencies (declared)

- **Trunk only** (`#stanceDetails`, `#voidDetails`, `.combat-details-body`, `.print-hide`).
- **The other units of group 5: none.** This unit names none of them; each removes with the others kept (`qa/build/without-each.json`).

## Harnesses that follow this unit (declared, test-only)

None changed.

## Phase 17 (Part H), unit 17.1 (12 December 2026)

17.1's Actions card takes the Void card's spends and round controls, and the Void card is no longer drawn. This unit's
harness asks the seam whether 17.1 is installed (`AC171.installed`); while it is, `EP-SCREEN-UNCHANGED-LAPTOP`,
`EP-SCREEN-UNCHANGED-PHONE` and `EP-CLASS-IS-THE-CHANGE` hold the Void panel to exactly 0 characters on screen and on
paper; every other expectation is unchanged, and without 17.1 they run exactly as before. Declared in 17.1's
`ROLLBACK.md`.
