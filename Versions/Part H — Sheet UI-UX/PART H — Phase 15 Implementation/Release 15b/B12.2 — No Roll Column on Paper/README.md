# Release 15b · B12.2 — No Roll Column on Paper

Group 5 (the browser print and the colophon). The audit's B12 ([AUDIT.md](<../../PART H — Phase 15 UI Consistency Audit/AUDIT.md>)) ("Make browser print complete and compact", from the owner's notes FT-30 and FT-35); group 5's board ([G5 — Print and About/MOCKUP.md](<../G5 — Print and About/MOCKUP.md>)) answered it with one card per change. This unit is card `b12roll` ("The Skills table drops its empty Roll column"). It is its own unit so that it can come out alone; the number is a marker only, and it depends on no other unit of the group.

- **Approved:** card `b12roll`, **Approve**, 7 December 2026 (MOCKUP.md, "The owner's answers"). The owner's word to build: "Start building it here".
- **Built:** 7 December 2026 (Claude), on branch `claude/release-15b-g5-build`, stacked on B12.1.
- **Not live.**

## Why

On paper the Skills table keeps its ROLL column, whose dice buttons already do not print, so it prints as an empty column.

## What changes (paper only)

| Place | Before | With B12.2 |
|---|---|---|
| The Skills table on paper | a ROLL heading over an empty column | no ROLL column; the other columns share its width |

**Unchanged:** the screen, Export to PDF's template (it writes its own PDF and does not use the print stylesheet), saved characters, and every other part of the print.

## How it is built

- `src/sheet/209.9999999999999999999982-feat-print-no-roll-column.js` holds `RC20` and the switch `PRINT_WITHOUT_ROLL_COLUMN_ENABLED`. It adds the class `rc20-on` to the page's body; nothing else on screen.
- `src/css/1167-print-no-roll-column.css`: the Skills table's heading cell second from the end (`#skillsTable > thead > tr > th:nth-last-child(2)`) and every body cell holding the roll button (`td:has(> .sk-roll)`) not drawn, inside `@media print`. Every rule starts `html body.rc20-on`.
- One guarded seam block, `print-no-roll-column-seam`. Nothing is saved.

## Build

| Build | SHA-256 | Bytes |
|---|---|---|
| With B12.2 (this branch; all of group 5) | `616f88cbb8e499f62d67b57ccb2a238993a52d7c64026e13a88a61516fc547fb` | 17,910,439 |
| Stage with B12.2 on top | `19d281d9e17ca3f5a635f0306a643865237ab65d7d8346a5726e74b21e5a3e38` | 17,895,309 |
| B12.2 removed (B12.1) | `9a5d8f35605df3c202a5ce729643b54b6a8c553c8c1dfb6e0cf66472af78b630` | 17,893,230 |

## Light checks (7 December 2026)

- **Own harness** `qa/no-roll-column-harness.js`, ids pinned beforehand (`qa/expected-checks.json`): **13/13** (`qa/run-3.log`, on the group's build). Run 1: **9/13** (`qa/run-1.log`), all four from the harness: it read the headings with `innerText`, which is empty for a heading that does not print, so it now reads `textContent`. Run 2: **13/13**; run 3 the same.
- On a build with only this unit removed from the group (`238bd7f7…f807`, 17,908,360 bytes): **6/13** (`qa/without-unit.log`): the 7 checks about the unit fail; the guards pass.
- **Print, the group together** (A03's dense character, A4): 8 pages → 7, at full size; checked word by word in Play and Manage, on a laptop and a phone ([`qa/build/keep/`](<../G5 — Print and About/qa/build/keep/>)): the only words lost are the ones the board names (the buttons, the six instructions, ROLL, the two empty panels' titles, the footer); the only words gained are a running-on table's repeated headings.
- **Light set** (the 25 suite harnesses that touch the print, the footer, the tab bar's mon or the six sentences, with Release 15a A03's page-wide layout harness), on the group's build (`616f88cb…47fb`): **25/25 harnesses, 547/547 checks** ([`light-g5.out`](<../G5 — Print and About/qa/light-g5.out>)). On the same build the group's nine own harnesses: **126/126** ([`own-g5.out`](<../G5 — Print and About/qa/own-g5.out>)).
- **Removal:** `qa/test-removal.py` **10/10** (`qa/removal.log`). Removing B12.2 alone (with every later unit of the group taken off first) rebuilds B12.1's build exactly; that unit removed next gives B12's build (`28bb5f89…89c9`) exactly; that unit's remover runs with B12.2 kept and the rebuild verifies (no dependency either way).
- **Dependencies:** `feature-dependencies.py` exit 0 (`qa/dependencies.log`): every reference to the unit's names is inside its own blocks.
- **Removal chain registry:** the nine units registered after B08.1, in build order; the registry's `qa/test-chain.py` with all of group 5 registered: **11/11 OK** ([`test-chain-g5.log`](<../G5 — Print and About/qa/test-chain-g5.log>)). Each stage's build was also reproduced exactly by removing the units newest first from a scratch copy of the group's tree (for the device round's previews).
