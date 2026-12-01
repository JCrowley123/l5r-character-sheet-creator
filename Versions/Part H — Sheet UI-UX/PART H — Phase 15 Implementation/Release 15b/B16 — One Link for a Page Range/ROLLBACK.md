# Removing B16 (Release 15b)

B16 is one independently removable unit of Release 15b, group 3 (reference text), built on B11.1: one link for a page range.

- **Marker:** `PART H PHASE 15.2.14`. The number is a marker only; the unit keeps its identifier.
- **Tag:** `PR15`.
- **Switch:** `PAGE_RANGE_LINK_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.999999999999999999992-feat-page-range-link.js`. Holds `PR15` and the switch. Wraps `LIB13.citations` (Phase 13's citation parser, whose one caller is Search's linking): a "pp." citation followed by a range ("-250", "–243", with or without spaces, to a later page) is carried to the range's end, so the whole range is one link and the Library's badge follows it. The cited page (the first), the book, and what a tap offers are unchanged. Marks the page `body.pr15-on`. |
| Manifest | The one entry naming that file, right after B11.1's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `page-range-link-seam` (a guarded `Object.assign`), right after B11.1's. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`, after B11.1's. |

It adds no stylesheet, no save field and no storage key. Its names: `PAGE_RANGE_LINK_ENABLED`, `PR15`, `pr15-on`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder.
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>`.
3. Run the scratch copy's `build/recombine.py --verify`.

The rebuild is exactly B11.1's build: 17,842,654 bytes, SHA-256 `7443b16328a5b62ba0b460997176435129732b99ecd90cddb76fbc50e3d28242`. `qa/test-removal.py` proves that rebuild, that B11.1 removed next gives B11's build exactly (`2f7e6cb8…5565`), and that B11.1 can be removed with this unit kept.

**Switching it off instead:** set `PAGE_RANGE_LINK_ENABLED = false`. Nothing is wrapped, the body class is not set, and a range's link stops at its first page as before.

## Dependencies (declared)

- **Phase 13, Library (Part K):** it wraps `LIB13.citations`. Phase 13's remover names `LIB13`, so it refuses while this unit is present: remove this unit first. Declared in Phase 13's `ROLLBACK.md` ("Release 15b B16").
- **Phase 14, Search (Part K), none by name:** the links are drawn by the Library on Search's citation lines; nothing of Search's is named.

## Harnesses that follow this unit (declared)

None needed changing (see the README's light checks).
