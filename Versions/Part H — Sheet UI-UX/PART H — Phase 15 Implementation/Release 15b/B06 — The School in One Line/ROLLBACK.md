# Removing B06 (Release 15b)

B06 is one independently removable unit of Release 15b, group 3 (reference text), built on B18.4 (live since 29 November 2026): the School in one line.

- **Marker:** `PART H PHASE 15.2.11`. The number is a marker only; the unit keeps its identifier.
- **Tag:** `SL15`.
- **Switch:** `SCHOOL_ONE_LINE_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.99999999999999999997-feat-school-one-line.js`. Holds `SL15` and the switch. Draws the instruction line (`#sl15Hint`) after the card's own instruction, and the School line (`#sl15School`, with its i `#sl15Info`) after the School paragraph; redraws the line whenever 080's `renderSchoolInfo` rewrites the paragraph (a `MutationObserver` on `#cfs_schoolInfo` that writes only outside it); shows the instruction line only while the card's Apply School button is shown (an observer on the page's class and the button's attributes, writing only the line's `hidden`). Marks the page (`body.sl15-on`) and the card's own instruction (`.sl15-own-hint`). |
| Stylesheet | `src/css/1159-school-one-line.css`: on screen only, the card's own instruction and the School paragraph hidden; the instruction line hidden in Play; the School line's layout. |
| Manifest | The two entries naming those files: the stylesheet after B18.4's (`1158`), the script right after B18.4's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `school-one-line-seam` (a guarded `Object.assign`), right after B18.4's. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`, after B18.4's. |

It adds no save field and no storage key, and it edits no existing element's text: the card's own instruction and School paragraph are left as drawn and only hidden on screen. Its names: `sl15-on`, `sl15-own-hint`, `sl15-hint`, `sl15-row`, `sl15-text`, `sl15Hint`, `sl15School`, `sl15Info`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder.
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>`.
3. Run the scratch copy's `build/recombine.py --verify`.

The rebuild is exactly B18.4's live build: 17,822,452 bytes, SHA-256 `92dbe6531e6c386f197380a71bcfe3664c562b145970ee4edbd9bb28af713e82`. `qa/test-removal.py` proves that rebuild, that B18.4 removed next gives B18.3's build exactly (`676f65bd…3ad6`), and that B18.4 can be removed with this unit kept.

**Switching it off instead:** set `SCHOOL_ONE_LINE_ENABLED = false`. Nothing is drawn, the body class is not set, and the card shows its own instruction and paragraph as before.

## Dependencies (declared)

- **The trunk:** the card's markup (`10-swipe-tab-shell.html`: `#cfsSection`, its `.hint`, `#cfs_schoolInfo`), 080's `renderSchoolInfo` (the paragraph the line is read from) and 180's `populateInfoOverlay` (the information window). Normal trunk dependencies.
- **Phase 9.1, School flavour (Part H), none by name:** the description and its page are read from the paragraph as drawn (its last line, drawn as its own span, "<description> (<book> p.<n>)"); nothing of Phase 9.1's is named, so its remover does not refuse while this unit is present (`qa/surface-hits.log`). Without it the window has no description and no page.
- **Phase 12, Play and Management Modes (Part K), none by name:** the instruction line shows only while the card's own Apply School button is shown (it follows the page's class and the button's attributes), which Phase 12 hides in Play. Nothing of Phase 12's is named. Without Phase 12 the button, and so the line, shows in both modes.
- **Release 15a A04, One Information Pattern, soft (look only):** the i is the sheet's `.adv-config-info`, which A04 draws as the ring i with its 44 px touch area. With all of 15a removed it is Phase 4.54's small i (Part I), and it still opens the window.
- **Release 15b B18.2 (look only):** the i sits at the right end of its row, B18.2's rule, by this unit's own stylesheet; nothing is read from B18.2.
- **Phase 11.1, Export to PDF (Part K), none:** its print rule hides `#cfs_schoolInfo` on paper; this unit's elements carry `print-hide`, so paper is unchanged with or without either.

No older remover names this unit's files.

## Harnesses that follow this unit (declared)

None needed changing (see the README's light checks).
