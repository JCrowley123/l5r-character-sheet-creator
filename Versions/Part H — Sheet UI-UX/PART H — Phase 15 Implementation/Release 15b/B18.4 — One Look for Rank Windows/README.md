# Release 15b · B18.4 — One Look for Rank Windows

Round 3 of B18 (one name per button job): the second of the owner's two device-round notes, and the two places the same question reaches.

- **Where it came from:** the owner's note on the device checklist (27 November 2026, card “‘Reset session’ reads ‘Reset’”, verbatim): "I have noticed when picking unlucky the rank is not the same picker as any other rank picker". In the chat the same evening: "I have rerun the checks and the test pass but I think we should remove the "i" from lucky and I think the rank picker for unlucky need to chandd".
- **Approved:** round 3, cards `unlucky` ("Unlucky’s rank window looks like the other rank windows", 16:10 UTC), `imbalance` ("Elemental Imbalance’s Rank step looks the same", 16:10 UTC) and `emptybar` ("The empty bar goes from the other Disadvantage windows", 16:11 UTC), each **Approve** on 29 November 2026, no notes. Records: [MOCKUP.md](<../B18 — One Name per Button Job/MOCKUP.md>); board https://claude.ai/artifact/33HybUMniMLz5BZDX6Cyf6.
- **Built:** 29 November 2026 (Claude), on branch `claude/release-15b-b18-4`, stacked on `claude/release-15b-b18-3`. The group's tip.
- **Not live.**

## What changes

The sheet has three kinds of Rank window: Rank cards (Luck, Magic Resistance, Kharmic Tie: a fixed ladder), a number box (Wealthy, Perceived Honor: no top Rank), and Phase 4.5.2's Disadvantage window (Part I), which asked Unlucky's Rank and Elemental Imbalance's in its own way. Those two now look like Wealthy's and Perceived Honor's (Unlucky has no top Rank either: the agreed design, audit D05, says not to borrow Luck's):

| Window | Before | With B18.4 |
|---|---|---|
| Unlucky | headed “Unlucky”, “Rank — 2 XP per rank, one use per rank — step 1 of 1”, the label again over the box, an empty bar | “Choose a Rank”, “Unlucky — choose how many Ranks.”, the bold “Rank — 2 XP per rank” over the box, and the note “Once per session for each Rank, the GM may force a reroll of one of your rolls, keeping the second result.” |
| Elemental Imbalance, first step | headed “Elemental Imbalance”, “Rank — 2 XP per rank — step 1 of 2”, the label over the box, an empty bar | “Choose a Rank”, “Elemental Imbalance — choose how many Ranks.”, the bold label over the box, no note; Next as before |
| Every Disadvantage window with no note (Dependant, Antisocial, Elemental Imbalance's Element step, …) | an empty bar under the choices | no bar until there is a message (“Enter a whole number of 1 or greater.” still shows there) |

The label and the box are drawn the same as Perceived Honor's, measured: every computed style compared is the same on a phone and a laptop. **Unchanged:** what can be chosen and what it costs; the box itself (Phase 4.5.2's own element, id, value and caret), so what is read, checked and saved is the same; Elemental Imbalance's second step; Luck's, Wealthy's and Perceived Honor's windows.

## How it is built

- `src/sheet/209.99999999999999999996-feat-rank-windows.js` holds `RW15` and the switch `RANK_WINDOWS_ALIKE_ENABLED`. It wraps Phase 4.5.2's `D45.renderModal` by property, outermost: after the window is drawn, if its step asks for a Rank as a number (`D45.modalState()`, the box's `data-d45-field="rank"`), the heading and line are set, the label is drawn over the box and the box is kept, and Unlucky's note is set. The words are the unit's own table (`RW15.ENTRIES`), as the owner approved them. It marks the page (`body.rw15-on`).
- `src/css/1158-rank-windows.css`: the label and box declarations of Phase 4.5.6's Rank box (Part I), restated under this unit's own classes (not borrowed), and the Disadvantage window's message box hidden while empty (`#advConfigModalOverlay.d45-modal #advConfigNote:empty`). No `!important`, no observer, no timer; nothing is saved.

## Light checks (29 November 2026)

- **Own harness** `qa/rank-windows-harness.js`: **13/13** (`qa/run-2.log`), ids pinned beforehand. Run 1: 12/13, one recipe miss (it read a summary class Disadvantage rows do not use; the saved Rank was right). On the build without the unit (B18.3's, `676f65bd…3ad6`): 4/13 (`qa/without-unit.log`): the nine checks about the unit fail, as they should. With all 26 Release 15a units removed: 13/13 (`qa/light/tip-15a-removed/`).
- **The group on the new tip** (`92dbe653…3e82`): B18 35/35, B18.1 11/11, B18.2 11/11, B18.3 12/12, B18.4 13/13; the same with all of Release 15a removed (`af0ef66c…df88`) (`qa/light/tip-own/`, `qa/light/tip-15a-removed/`).
- **Removal:** `qa/test-removal.py` **10/10** (`qa/removal.log`). Removing B18.4 rebuilds B18.3's build exactly (`676f65bd…3ad6`, 17,816,517 bytes); B18.3 removed next gives the checked tip exactly (`56b280e2…aab1`); B18.3 removed with B18.4 kept verifies.
- **Dependencies:** exit 0 (`qa/dependencies.log`); no older remover names it (`qa/surface-hits.log`).
- **The live suite on the new tip:** **213/213 harnesses, 7,562/7,562 checks**, four at a time with the suite's preloads, the live-site leaves included (`qa/light/full-tip/`). No older harness pins the old window, so none was changed for this unit.
