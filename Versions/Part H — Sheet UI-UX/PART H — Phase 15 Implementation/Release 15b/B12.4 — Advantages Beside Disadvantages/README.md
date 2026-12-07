# Release 15b · B12.4 — Advantages Beside Disadvantages

Group 5 (the browser print and the colophon). The audit's B12 ([AUDIT.md](<../../PART H — Phase 15 UI Consistency Audit/AUDIT.md>)) ("Make browser print complete and compact", from the owner's notes FT-30 and FT-35); group 5's board ([G5 — Print and About/MOCKUP.md](<../G5 — Print and About/MOCKUP.md>)) answered it with one card per change. This unit is card `b12adv` ("Advantages start at the top of the page, beside Disadvantages"). It is its own unit so that it can come out alone; the number is a marker only, and it depends on no other unit of the group.

- **Approved:** card `b12adv`, **Approve**, 7 December 2026 (MOCKUP.md, "The owner's answers"). The owner's word to build: "Start building it here".
- **Built:** 7 December 2026 (Claude), on branch `claude/release-15b-g5-build`, stacked on B12.3.
- **Not live.**

## Why

On paper the Advantages column is centred against the longer Disadvantages column, so it starts far below it.

## What changes (paper only)

| Place | Before | With B12.4 |
|---|---|---|
| Advantages on paper | start part-way down, level with the middle of Disadvantages | start at the top, beside Disadvantages; entries unchanged |

**Unchanged:** the screen, Export to PDF's template (it writes its own PDF and does not use the print stylesheet), saved characters, and every other part of the print.

## How it is built

- `src/sheet/209.9999999999999999999984-feat-print-advantages-top.js` holds `AT22` and the switch `PRINT_ADVANTAGES_AT_TOP_ENABLED`. It adds the class `at22-on` to the page's body; nothing else on screen.
- `src/css/1169-print-advantages-top.css`: the two-column grid holding `#advList` aligned to the top (`align-items: start`), inside `@media print`. Every rule starts `html body.at22-on`.
- One guarded seam block, `print-advantages-top-seam`. Nothing is saved.

## Build

| Build | SHA-256 | Bytes |
|---|---|---|
| With B12.4 (this branch; all of group 5) | `616f88cbb8e499f62d67b57ccb2a238993a52d7c64026e13a88a61516fc547fb` | 17,910,439 |
| Stage with B12.4 on top | `166c8a78e30530595d8bc183b1da549b66bd5b69c87e0166f938661eebbb4dae` | 17,901,441 |
| B12.4 removed (B12.3) | `e5ca042a782b5c705013b76d9343a3ed12ca38e3109fa0cd1826cae3afd1c323` | 17,899,630 |

## Light checks (7 December 2026)

- **Own harness** `qa/advantages-top-harness.js`, ids pinned beforehand (`qa/expected-checks.json`): **11/11** (`qa/run-3.log`, on the group's build). Run 1: **11/11** (`qa/run-1.log`); runs 2 and 3 the same.
- On a build with only this unit removed from the group (`cb055802…3872`, 17,908,628 bytes): **7/11** (`qa/without-unit.log`): the 4 checks about the unit fail; the guards pass.
- **Print, the group together** (A03's dense character, A4): 8 pages → 7, at full size; checked word by word in Play and Manage, on a laptop and a phone ([`qa/build/keep/`](<../G5 — Print and About/qa/build/keep/>)): the only words lost are the ones the board names (the buttons, the six instructions, ROLL, the two empty panels' titles, the footer); the only words gained are a running-on table's repeated headings.
- **Light set** (the 25 suite harnesses that touch the print, the footer, the tab bar's mon or the six sentences, with Release 15a A03's page-wide layout harness), on the group's build (`616f88cb…47fb`): **25/25 harnesses, 547/547 checks** ([`light-g5.out`](<../G5 — Print and About/qa/light-g5.out>)). On the same build the group's nine own harnesses: **116/116** ([`own-g5.out`](<../G5 — Print and About/qa/own-g5.out>)).
- **Removal:** `qa/test-removal.py` **10/10** (`qa/removal.log`). Removing B12.4 alone (with every later unit of the group taken off first) rebuilds B12.3's build exactly; that unit removed next gives B12.2's build (`19d281d9…3e38`) exactly; that unit's remover runs with B12.4 kept and the rebuild verifies (no dependency either way).
- **Dependencies:** `feature-dependencies.py` exit 0 (`qa/dependencies.log`): every reference to the unit's names is inside its own blocks.
- **Removal chain registry:** the nine units registered after B08.1, in build order; the registry's `qa/test-chain.py` with all of group 5 registered: **11/11 OK** ([`test-chain-g5.log`](<../G5 — Print and About/qa/test-chain-g5.log>)). Each stage's build was also reproduced exactly by removing the units newest first from a scratch copy of the group's tree (for the device round's previews).
