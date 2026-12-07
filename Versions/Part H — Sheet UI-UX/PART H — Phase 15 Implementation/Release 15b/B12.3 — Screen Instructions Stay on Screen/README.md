# Release 15b · B12.3 — Screen Instructions Stay on Screen

Group 5 (the browser print and the colophon). The audit's B12 ([AUDIT.md](<../../PART H — Phase 15 UI Consistency Audit/AUDIT.md>)) ("Make browser print complete and compact", from the owner's notes FT-30 and FT-35); group 5's board ([G5 — Print and About/MOCKUP.md](<../G5 — Print and About/MOCKUP.md>)) answered it with one card per change. This unit is card `b12hints` ("Instructions for the screen leave the paper"). It is its own unit so that it can come out alone; the number is a marker only, and it depends on no other unit of the group.

- **Approved:** card `b12hints`, **Approve**, 7 December 2026 (MOCKUP.md, "The owner's answers"). The owner's word to build: "Start building it here".
- **Built:** 7 December 2026 (Claude), on branch `claude/release-15b-g5-build`, stacked on B12.2.
- **Not live.**

## Why

Six sentences that only say how to use the screen print today.

## What changes (paper only)

| Place | Before | With B12.3 |
|---|---|---|
| The Void card | "Click a filled circle…" prints | not on paper |
| Identity | "Purchase the Multiple Schools Advantage to enable this." prints | not on paper |
| The Initiative line, no score set | "Roll Initiative, or type the total you rolled." prints | not on paper (with a score set, the same line holds the score's arithmetic, which prints) |
| A custom weapon | "Custom weapon — rolls whatever you type…" prints | not on paper |
| Hotei's Curse | its two notes about the Void button print | not on paper; Hotei's own line prints |
| Each Ring | "Ring = lower of its two traits (auto)" | unchanged: rules text stays |

**Unchanged:** the screen, Export to PDF's template (it writes its own PDF and does not use the print stylesheet), saved characters, and every other part of the print.

## How it is built

- `src/sheet/209.9999999999999999999983-feat-print-no-screen-hints.js` holds `SI21` and the switch `PRINT_WITHOUT_SCREEN_HINTS_ENABLED`. It adds the class `si21-on` to the page's body; nothing else on screen. **Print marks:** on the browser's `beforeprint` (and when `matchMedia('print')` turns on) `SI21.mark()` gives `.si21-hint` to each `.is4535-detail` whose words are exactly `SI21.UNSET` ("Roll Initiative, or type the total you rolled."); on `afterprint` (or the media query turning off) `SI21.unmark()` takes every mark away. Export to PDF's print path goes through `window.print()` and fires the same events.
- `src/css/1168-print-no-screen-hints.css`: `.void-pts-block + .void-note`, `#addSchoolHint`, `.is4535-detail.si21-hint`, `.wp-note-custom`, `.hotei4536-note` and `.ht7-note` not drawn, inside `@media print`. Every rule starts `html body.si21-on`.
- One guarded seam block, `print-no-screen-hints-seam`. Nothing is saved.

## Build

| Build | SHA-256 | Bytes |
|---|---|---|
| With B12.3 (this branch; all of group 5) | `616f88cbb8e499f62d67b57ccb2a238993a52d7c64026e13a88a61516fc547fb` | 17,910,439 |
| Stage with B12.3 on top | `e5ca042a782b5c705013b76d9343a3ed12ca38e3109fa0cd1826cae3afd1c323` | 17,899,630 |
| B12.3 removed (B12.2) | `19d281d9e17ca3f5a635f0306a643865237ab65d7d8346a5726e74b21e5a3e38` | 17,895,309 |

## Light checks (7 December 2026)

- **Own harness** `qa/screen-hints-harness.js`, ids pinned beforehand (`qa/expected-checks.json`): **13/13** (`qa/run-3.log`, on the group's build). Runs 1 and 2: **9/13** (`qa/run-1.log`, `qa/run-2.log`), all four from the harness: it asked that the six sentences are visible on screen, but Hotei's two notes sit behind Hotei's i on screen (Release 15a A04). The checks now ask that the screen is the same with and without the unit's class, and read the first four on screen (`SI-SCREEN-UNCHANGED-*`, renamed from `SI-SIX-ON-SCREEN-*` and pinned again); `SI-MARKS-CLEARED-AFTER-PRINT-*` compares with that screen reading. Run 3: **13/13**.
- On a build with only this unit removed from the group (`e54e1448…f378`, 17,906,118 bytes): **9/13** (`qa/without-unit.log`): the 4 checks about the unit fail; the guards pass.
- **Print, the group together** (A03's dense character, A4): 8 pages → 7, at full size; checked word by word in Play and Manage, on a laptop and a phone ([`qa/build/keep/`](<../G5 — Print and About/qa/build/keep/>)): the only words lost are the ones the board names (the buttons, the six instructions, ROLL, the two empty panels' titles, the footer); the only words gained are a running-on table's repeated headings.
- **Light set** (the 25 suite harnesses that touch the print, the footer, the tab bar's mon or the six sentences, with Release 15a A03's page-wide layout harness), on the group's build (`616f88cb…47fb`): **25/25 harnesses, 547/547 checks** ([`light-g5.out`](<../G5 — Print and About/qa/light-g5.out>)). On the same build the group's nine own harnesses: **116/116** ([`own-g5.out`](<../G5 — Print and About/qa/own-g5.out>)).
- **Removal:** `qa/test-removal.py` **10/10** (`qa/removal.log`). Removing B12.3 alone (with every later unit of the group taken off first) rebuilds B12.2's build exactly; that unit removed next gives B12.1's build (`9a5d8f35…b630`) exactly; that unit's remover runs with B12.3 kept and the rebuild verifies (no dependency either way).
- **Dependencies:** `feature-dependencies.py` exit 0 (`qa/dependencies.log`): every reference to the unit's names is inside its own blocks.
- **Removal chain registry:** the nine units registered after B08.1, in build order; the registry's `qa/test-chain.py` with all of group 5 registered: **11/11 OK** ([`test-chain-g5.log`](<../G5 — Print and About/qa/test-chain-g5.log>)). Each stage's build was also reproduced exactly by removing the units newest first from a scratch copy of the group's tree (for the device round's previews).
