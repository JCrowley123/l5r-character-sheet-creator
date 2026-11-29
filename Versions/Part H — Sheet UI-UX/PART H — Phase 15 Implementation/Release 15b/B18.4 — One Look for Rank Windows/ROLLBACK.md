# Removing B18.4 (Release 15b)

B18.4 is one independently removable unit of Release 15b, built on B18.3, B18.2, B18.1 and B18 (one name per button job, round 3): one look for Rank windows.

- **Marker:** `PART H PHASE 15.2.10.4`. The number is a marker only; the unit keeps its identifier.
- **Tag:** `RW15`.
- **Switch:** `RANK_WINDOWS_ALIKE_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.99999999999999999996-feat-rank-windows.js`. Holds `RW15` and the switch; it wraps Phase 4.5.2's `D45.renderModal` (Part I) by property, outermost, and redraws a Rank step after it is drawn. Marks the page (`body.rw15-on`). |
| Stylesheet | `src/css/1158-rank-windows.css`: the Rank label and box (`.rw15-rank-label`, `.rw15-rank-input`), and the Disadvantage window's message box hidden while empty, under `body.rw15-on`. |
| Manifest | The two entries naming those files: the stylesheet after B18.2's (`1157`), the script right after B18.3's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `rank-windows-seam` (a guarded `Object.assign`), right after B18.3's. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`, after B18.3's. |

It adds no save field and no storage key. Its classes are `rw15-on` (the page's body), `rw15-rank-label` (the label it draws) and `rw15-rank-input` (added to Phase 4.5.2's own box, which it keeps: same element, id `d45-rank`, `data-d45-field`, value and caret).

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder.
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>`.
3. Run the scratch copy's `build/recombine.py --verify`.

The rebuild is exactly B18 + B18.1 + B18.2 + B18.3: 17,816,517 bytes, SHA-256 `676f65bd26971cc54201759b94640aa8c90826ae38df414fb568a6add4d13ad6`. `qa/test-removal.py` proves that rebuild, that B18.3 removed next gives the group's tip as the owner checked it exactly (`56b280e2…aab1`), and that B18.3 can be removed with this unit kept.

**Switching it off instead:** set `RANK_WINDOWS_ALIKE_ENABLED = false`. Nothing is wrapped, the body class is not set, and the windows are drawn as before.

## Dependencies (declared)

- **Phase 4.5.2, Disadvantages (Part I), soft:** its `D45.renderModal` draws the window and its `D45.modalState()` says which step is open; this unit reads the step's box by Phase 4.5.2's own `data-d45-field="rank"`. The wrap is guarded (`typeof D45 === 'object'` and both functions present), so without that release this unit does nothing. That release's remover does not name this unit's files (no older remover refuses: `qa/surface-hits.log`), so it can still be removed; remove B18.4 first all the same, as the chain does.
- **Phase 4.5.7 Unlucky (Part I):** its Rank step is the one this unit redraws; the words are this unit's own (`RW15.ENTRIES`), so nothing is read from that release.
- **Phase 4.5.6, Rank Entries (Part I), none:** Wealthy's and Perceived Honor's look is restated under this unit's own classes, not borrowed from `.adv-rank-label` and `.adv-rank-input`, so that release can be removed with this unit kept (the windows then keep this unit's look).
- **The configuration window's own elements** (`#advConfigTitle`, `#advConfigSubtitle`, `#advConfigGrid`, `#advConfigNote`, `#advConfigModalOverlay`) are the trunk's (Phase 4.5's shared window); `d45-modal` is Phase 4.5.2's class on the window.

It does not depend on B18, B18.1, B18.2 or B18.3; it sits on their branch because the owner approved it in B18's round 3.

## Harnesses that follow this unit (declared)

None needed changing: every harness of the live suite passes on the tip with this unit (213/213, 7,562/7,562, `qa/light/full-tip/`), Phase 4.5.2's and Phase 4.5.7's (Part I) included, and the group's other four harnesses pass with it (`qa/light/tip-own/`).
