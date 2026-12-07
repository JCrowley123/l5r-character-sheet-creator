# Release 15b · B12 — The Rings Row Fits the Page

Group 5 (the browser print and the colophon). The audit's B12 ([AUDIT.md](<../../PART H — Phase 15 UI Consistency Audit/AUDIT.md>)) ("Make browser print complete and compact", from the owner's notes FT-30 and FT-35); group 5's board ([G5 — Print and About/MOCKUP.md](<../G5 — Print and About/MOCKUP.md>)) answered it with one card per change. This unit is card `b12rings` ("The Rings row fits the page"). It is its own unit so that it can come out alone; the number is a marker only, and it depends on no other unit of the group.

- **Approved:** card `b12rings`, **Approve**, 7 December 2026 (MOCKUP.md, "The owner's answers"). The owner's word to build: "Start building it here".
- **Built:** 7 December 2026 (Claude), on branch `claude/release-15b-g5-build`, stacked on group 4 (B08.1).
- **Not live.**

## Why

Today the five Ring cards need 763 px of the 703 px an A4 page holds, so the browser shrinks the whole print to 93.5% and Earth is still cut off at the edge of the paper.

## What changes (paper only)

| Place | Before | With B12 |
|---|---|---|
| The Rings row on paper | five cards 128 px and more, the row 763 px wide; the whole print shrunk to 93.5%; Earth cut off at the paper's edge | five equal cards inside the Rings box (`repeat(5, minmax(0, 1fr))`, 8 px apart); the trait names whole on one line; the trait boxes 30 px |
| The print's size | 93.5% | full size (the heading measured 163.4 → 174.8 pt wide on the PDF) |
| Pages (A03's dense character) | 8 | 9 with this unit alone (full size takes more paper); 7 with all seven paper changes |

**Unchanged:** the screen, Export to PDF's template (it writes its own PDF and does not use the print stylesheet), saved characters, and every other part of the print.

## How it is built

- `src/sheet/209.999999999999999999998-feat-print-rings-fit.js` holds `RF18` and the switch `PRINT_RINGS_FIT_ENABLED`. It adds the class `rf18-on` to the page's body; nothing else on screen.
- `src/css/1165-print-rings-fit.css`: five equal columns for `.rings` under `body.rf18-on.car-active .car-page`, each `.ring-card` free to shrink (`min-width: 0`, 12 × 8 px padding), the trait labels on one line with less letter spacing, the trait boxes 30 px wide; all inside `@media print`. Every rule starts `html body.rf18-on`.
- One guarded seam block, `print-rings-fit-seam`. Nothing is saved.

## Build

| Build | SHA-256 | Bytes |
|---|---|---|
| With B12 (this branch; all of group 5) | `616f88cbb8e499f62d67b57ccb2a238993a52d7c64026e13a88a61516fc547fb` | 17,910,439 |
| Stage with B12 on top | `28bb5f8988a02b03c4a32e13bb021dbc8271f83ad7e304c5706d7b442cd789c9` | 17,890,345 |
| B12 removed (B08.1, group 4 as live) | `099e504170b56f6c1d93fd021069e7188d846213a9fe8fb121cee127ce1424fb` | 17,887,824 |

## Light checks (7 December 2026)

- **Own harness** `qa/rings-fit-harness.js`, ids pinned beforehand (`qa/expected-checks.json`): **14/14** (`qa/run-3.log`, on the group's build). Run 1: **14/14** (`qa/run-1.log`), runs 2 and 3 the same.
- On a build with only this unit removed from the group (`9515c87c…75d3`, 17,907,918 bytes): **6/14** (`qa/without-unit.log`): the 8 checks about the unit fail; the guards pass.
- **Print, the group together** (A03's dense character, A4): 8 pages → 7, at full size; checked word by word in Play and Manage, on a laptop and a phone ([`qa/build/keep/`](<../G5 — Print and About/qa/build/keep/>)): the only words lost are the ones the board names (the buttons, the six instructions, ROLL, the two empty panels' titles, the footer); the only words gained are a running-on table's repeated headings.
- **Light set** (the 25 suite harnesses that touch the print, the footer, the tab bar's mon or the six sentences, with Release 15a A03's page-wide layout harness), on the group's build (`616f88cb…47fb`): **25/25 harnesses, 547/547 checks** ([`light-g5.out`](<../G5 — Print and About/qa/light-g5.out>)). On the same build the group's nine own harnesses: **126/126** ([`own-g5.out`](<../G5 — Print and About/qa/own-g5.out>)).
- **Removal:** `qa/test-removal.py` **10/10** (`qa/removal.log`). Removing B12 alone (with every later unit of the group taken off first) rebuilds B08.1's build exactly; that unit removed next gives B08 on B19 revision 1 (`c153768b…2f00`) exactly; that unit's remover runs with B12 kept and the rebuild verifies (no dependency either way).
- **Dependencies:** `feature-dependencies.py` exit 0 (`qa/dependencies.log`): every reference to the unit's names is inside its own blocks.
- **Removal chain registry:** the nine units registered after B08.1, in build order; the registry's `qa/test-chain.py` with all of group 5 registered: **11/11 OK** ([`test-chain-g5.log`](<../G5 — Print and About/qa/test-chain-g5.log>)). Each stage's build was also reproduced exactly by removing the units newest first from a scratch copy of the group's tree (for the device round's previews).
