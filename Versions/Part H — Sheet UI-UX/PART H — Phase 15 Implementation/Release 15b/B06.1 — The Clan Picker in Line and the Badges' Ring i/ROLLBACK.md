# Removing B06.1 (Release 15b)

B06.1 is one independently removable unit of Release 15b, group 3 (reference text), built on B16: B06's revision after the owner's device round, the Clan picker in line and the badges' ring i.

- **Marker:** `PART H PHASE 15.2.11.1`. The number is a marker only; the unit keeps its identifier.
- **Tag:** `LR15`.
- **Switch:** `CLAN_LINE_BADGE_RING_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.999999999999999999993-feat-clan-line-badge-ring.js`. Holds `LR15` and the switch. Marks each Affinity and Deficiency badge's circled character (`.badge-hint`) with `.lr15-ring` and `aria-hidden="true"`, and marks them again each time 050's `renderAppliedSchoolAffinity()` draws the badges (a `MutationObserver` on `#cfs_appliedAffinity`, child list only, writing only the new badges' attributes). Marks the page `body.lr15-on`. |
| Stylesheet | `src/css/1160-clan-line-badge-ring.css`: on screen only, the Clan & School card's row of pickers lined up at the top (`#cfsSection > .grid`); each marked character hidden (`display: none`; revision 1, the owner's round-4 answer: no i on the badges). |
| Manifest | The two entries naming those files: the stylesheet after B06's (`1159`), the script after B16's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `clan-line-badge-ring-seam` (a guarded `Object.assign`), right after B16's. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`, after B16's. |

It adds no save field and no storage key, and it changes no text: the badges keep their character, hidden on screen only (revision 1: nothing drawn in its place). Its names: `CLAN_LINE_BADGE_RING_ENABLED`, `LR15`, `lr15-on`, `lr15-ring`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder.
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>`.
3. Run the scratch copy's `build/recombine.py --verify`.

The rebuild is exactly B16's build: 17,845,403 bytes, SHA-256 `7df755ec1c389abbc337ccc2d3e19468b060741b95edfdc79a8d8033d480ee56`. `qa/test-removal.py` proves that rebuild, that B16 removed next gives B11.1's build exactly (`7443b163…8242`), and that B16 can be removed with this unit kept.

**Switching it off instead:** set `CLAN_LINE_BADGE_RING_ENABLED = false`. Nothing is marked, the body class is not set, and the card and badges look as they did.

## Dependencies (declared)

- **The trunk:** the card's markup (`10-swipe-tab-shell.html`: `#cfsSection`, its `.grid`, `#cfs_appliedAffinity`) and 050's `renderAppliedSchoolAffinity()` (the badges and their `.badge-hint`). Normal trunk dependencies.
- **Part D's carousel layer, none by name:** its rule `body.car-active .car-page .grid { align-items: end }` (`30-carousel-mobile.css`) is what this unit's stylesheet overrides for the one row; nothing of the carousel's is named.
- **Release 15b B06, none:** B06.1 revises what the owner saw on B06's device round, but names nothing of B06's; either can be removed alone. Release 15a A04 (the ring i's look) is matched in this unit's own stylesheet, not read.

No older remover names this unit's files (`qa/surface-hits.log`).

## Harnesses that follow this unit (declared)

- **Release 15a A03, Top-Aligned Columns and Compact Skill Cards**, `qa/compact-skills-harness.js`, check `OTHER-GRIDS-UNCHANGED`: it checks that every grid outside Adv & Disadv keeps the carousel's bottom alignment, and this unit starts the Clan & School pickers row (`#cfsSection > .grid`) at the top. It now expects that row at the top while this unit is installed (`body.lr15-on`) and at the bottom otherwise. Found by group 3's full pass (4 December 2026, run 1, 36/37); the unit's light checks had not run A03's harness, which reads every grid without naming any. Same ids, same count (37); 37/37 with and without this unit (group 3's `qa/qualify/a03-grids-validation/`).
