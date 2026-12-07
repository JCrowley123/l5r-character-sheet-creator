# Removing B13 (Release 15b)

B13 is one independently removable unit of Release 15b, group 5 (the browser print and the colophon): the old footer goes, from the Background page and the paper.

- **Marker:** `PART H PHASE 15.2.25`. The number is a marker only; the unit keeps its identifier. It depends on no other unit of the group.
- **Tag:** `FT25`.
- **Switch:** `FOOTER_REMOVED_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999987-feat-no-footer.js`. Holds `FT25` (`installed`, `enabled()`, `install()`) and the switch; `install()` adds `ft25-on` to the body. |
| Stylesheet | `src/css/1172-no-footer.css`: `footer.note` not drawn, on screen and on paper (no media query). |
| Manifest | The two entries naming those files: the stylesheet after B12.6's, the script after B12.6's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `no-footer-seam` (a guarded `Object.assign`), right after B12.6's. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`, after B12.6's. |

It adds no save field and no storage key. Its names: `FOOTER_REMOVED_ENABLED`, `FT25`, `ft25-on`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder.
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units of the group come off first, through the removal chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

With the later units off, the rebuild is exactly B12.6's build: 17,906,680 bytes, SHA-256 `77f6f686bfe01e5eca3972b997516754b0a683c2ae1bf177bf36710a69b102c9`. `qa/test-removal.py` proves that rebuild, that B12.6 removed next gives B12.5's build (`3d822d82…7f9d`) exactly, and that B12.6's remover runs with this unit kept.

**Switching it off instead:** set `FOOTER_REMOVED_ENABLED = false`. The class is not added and the page is as before.

## Dependencies (declared)

- **Trunk only** (`footer.note`, `#buildStamp`). `#buildStamp` is still written by the trunk; nothing reads it on screen now.
- **The other units of group 5: none.** This unit names none of them; each removes with the others kept (`qa/build/without-each.json`).

## Harnesses that follow this unit (declared, test-only)

None changed.
