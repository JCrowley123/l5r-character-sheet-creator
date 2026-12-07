# Release 15b · B12.1 — No Buttons on Paper

Group 5 (the browser print and the colophon). The audit's B12 ([AUDIT.md](<../../PART H — Phase 15 UI Consistency Audit/AUDIT.md>)) ("Make browser print complete and compact", from the owner's notes FT-30 and FT-35); group 5's board ([G5 — Print and About/MOCKUP.md](<../G5 — Print and About/MOCKUP.md>)) answered it with one card per change. This unit is card `b12controls` ("Buttons and picker arrows leave the paper"). It is its own unit so that it can come out alone; the number is a marker only, and it depends on no other unit of the group.

- **Approved:** card `b12controls`, **Change it**, 7 December 2026 (MOCKUP.md, "The owner's answers"). The owner's note and follow-up answer: no button prints; a picker prints its value only, with no arrow; an unchosen picker prints as an empty line ("Value only"). The owner's word to build: "Start building it here".
- **Built:** 7 December 2026 (Claude), on branch `claude/release-15b-g5-build`, stacked on B12.
- **Not live.**

## Why

Today 14 buttons print (the Advantages' i's, Add koku / Already added, Resist Lord Moon, Cast, ?, Hotei's i, the weapon's eye and others), and every picker prints with its arrow; an unchosen one prints "— choose —".

## What changes (paper only)

| Place | Before | With B12.1 |
|---|---|---|
| Buttons on paper | print, in Play and in Manage | none print, except the Void and spell-slot circles (for pencil) and the Affinity/Deficiency badges; the badges' i does not print |
| A chosen picker | its value with the arrow | its value only, no arrow |
| An unchosen picker ("— choose —", "— No Ancestor —") | prints those words | an empty line |

**Unchanged:** the screen, Export to PDF's template (it writes its own PDF and does not use the print stylesheet), saved characters, and every other part of the print.

## How it is built

- `src/sheet/209.9999999999999999999981-feat-print-no-controls.js` holds `PC19` and the switch `PRINT_WITHOUT_CONTROLS_ENABLED`. It adds the class `pc19-on` to the page's body; nothing else on screen.
- `src/css/1166-print-no-controls.css`: inside `.section`, every `button` except `.void-pip`, `.spell-pip`, `.spell-bonus-pip` and `.school-affinity-badge` hidden, and the badges' `.badge-hint` hidden; every `select` drawn without its arrow (`appearance: none`, no background picture); a `select` whose chosen option has the value "" printed in transparent ink; all inside `@media print`. Every rule starts `html body.pc19-on`.
- One guarded seam block, `print-no-controls-seam`. Nothing is saved.

## Build

| Build | SHA-256 | Bytes |
|---|---|---|
| With B12.1 (this branch; all of group 5) | `616f88cbb8e499f62d67b57ccb2a238993a52d7c64026e13a88a61516fc547fb` | 17,910,439 |
| Stage with B12.1 on top | `9a5d8f35605df3c202a5ce729643b54b6a8c553c8c1dfb6e0cf66472af78b630` | 17,893,230 |
| B12.1 removed (B12) | `28bb5f8988a02b03c4a32e13bb021dbc8271f83ad7e304c5706d7b442cd789c9` | 17,890,345 |

## Light checks (7 December 2026)

- **Own harness** `qa/no-buttons-harness.js`, ids pinned beforehand (`qa/expected-checks.json`): **20/20** (`qa/run-3.log`, on the group's build). Run 1: **16/20** (`qa/run-1.log`), all four from the harness, not the unit: the badges print their words in capitals, so the check reading "Affinity" now reads without case; and `PC-CLASS-IS-THE-CHANGE` now asks that, without the class, an unchosen picker is not printed in transparent ink. Run 2: **20/20**; run 3 the same.
- On a build with only this unit removed from the group (`21ae180e…b8fd`, 17,907,554 bytes): **10/20** (`qa/without-unit.log`): the 10 checks about the unit fail; the guards pass.
- **Print, the group together** (A03's dense character, A4): 8 pages → 7, at full size; checked word by word in Play and Manage, on a laptop and a phone ([`qa/build/keep/`](<../G5 — Print and About/qa/build/keep/>)): the only words lost are the ones the board names (the buttons, the six instructions, ROLL, the two empty panels' titles, the footer); the only words gained are a running-on table's repeated headings.
- **Light set** (the 25 suite harnesses that touch the print, the footer, the tab bar's mon or the six sentences, with Release 15a A03's page-wide layout harness), on the group's build (`616f88cb…47fb`): **25/25 harnesses, 547/547 checks** ([`light-g5.out`](<../G5 — Print and About/qa/light-g5.out>)). On the same build the group's nine own harnesses: **116/116** ([`own-g5.out`](<../G5 — Print and About/qa/own-g5.out>)).
- **Removal:** `qa/test-removal.py` **10/10** (`qa/removal.log`). Removing B12.1 alone (with every later unit of the group taken off first) rebuilds B12's build exactly; that unit removed next gives B08.1's build (`099e5041…24fb`) exactly; that unit's remover runs with B12.1 kept and the rebuild verifies (no dependency either way).
- **Dependencies:** `feature-dependencies.py` exit 0 (`qa/dependencies.log`): every reference to the unit's names is inside its own blocks.
- **Removal chain registry:** the nine units registered after B08.1, in build order; the registry's `qa/test-chain.py` with all of group 5 registered: **11/11 OK** ([`test-chain-g5.log`](<../G5 — Print and About/qa/test-chain-g5.log>)). Each stage's build was also reproduced exactly by removing the units newest first from a scratch copy of the group's tree (for the device round's previews).
