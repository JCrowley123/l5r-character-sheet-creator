# Release 15b · B12.5 — Sections Run On

Group 5 (the browser print and the colophon). The audit's B12 ([AUDIT.md](<../../PART H — Phase 15 UI Consistency Audit/AUDIT.md>)) ("Make browser print complete and compact", from the owner's notes FT-30 and FT-35); group 5's board ([G5 — Print and About/MOCKUP.md](<../G5 — Print and About/MOCKUP.md>)) answered it with one card per change. This unit is card `b12flow` ("Sections run on from page to page"). It is its own unit so that it can come out alone; the number is a marker only, and it depends on no other unit of the group.

- **Approved:** card `b12flow`, **Approve**, 7 December 2026 (MOCKUP.md, "The owner's answers"). The owner's word to build: "Start building it here".
- **Built:** 7 December 2026 (Claude), on branch `claude/release-15b-g5-build`, stacked on B12.4.
- **Not live.**

## Why

Every section is `break-inside: avoid-page` today, so a section that does not fit what is left of a page moves whole to the next, leaving the rest blank.

## What changes (paper only)

| Place | Before | With B12.5 |
|---|---|---|
| A section that does not fit | moves whole to the next page | continues on the next page |
| Never split | — | one entry or table row, a Ring card (and the Rings row), the Honour/Glory/Status/Taint boxes, a Combat panel, a spell-slot row, the Void points, a field and its label |
| A heading | could not be left alone (its section never broke) | never alone at a page's foot; the list under a heading starts with it |
| A table that runs on | — | repeats its headings (so the Equipment table's ITEM, QTY, NOTES print again) |
| Pages (A03's dense character) | 8 | 7 with this unit alone; 7 with all seven |

**Unchanged:** the screen, Export to PDF's template (it writes its own PDF and does not use the print stylesheet), saved characters, and every other part of the print.

## How it is built

- `src/sheet/209.9999999999999999999985-feat-print-sections-run-on.js` holds `RO23` and the switch `PRINT_SECTIONS_RUN_ON_ENABLED`. It adds the class `ro23-on` to the page's body; nothing else on screen.
- `src/css/1170-print-sections-run-on.css`: `.section` may break (`break-inside: auto`); headings (`h2`, `h3`) and `.combat-summary` not left at a page's foot (`break-after: avoid-page`); `.entry`, `tr`, `.ring-card`, `#ringsWrap`, `.rank-block`, `.cp7-card`, `.field`, `.combat-details`, `.spell-slot-row` and `.void-pts-block` never split (`break-inside: avoid`); `#advList`, `#disadvList` and `.entry-list` kept with what is above them; a field's label kept with its field; all inside `@media print`. Every rule starts `html body.ro23-on`.
- One guarded seam block, `print-sections-run-on-seam`. Nothing is saved.

## Build

| Build | SHA-256 | Bytes |
|---|---|---|
| With B12.5 (this branch; all of group 5) | `616f88cbb8e499f62d67b57ccb2a238993a52d7c64026e13a88a61516fc547fb` | 17,910,439 |
| Stage with B12.5 on top | `3d822d82fe75caa6cec03507bc38f3b56900fff23f75927499a27bb336a37f9d` | 17,904,475 |
| B12.5 removed (B12.4) | `166c8a78e30530595d8bc183b1da549b66bd5b69c87e0166f938661eebbb4dae` | 17,901,441 |

## Light checks (7 December 2026)

- **Own harness** `qa/sections-run-on-harness.js`, ids pinned beforehand (`qa/expected-checks.json`): **12/12** (`qa/run-3.log`, on the group's build). Run 1: **12/12** (`qa/run-1.log`); runs 2 and 3 the same.
- On a build with only this unit removed from the group (`a2f38be9…1ffc`, 17,907,405 bytes): **4/12** (`qa/without-unit.log`): the 8 checks about the unit fail; the guards pass.
- **Print, the group together** (A03's dense character, A4): 8 pages → 7, at full size; checked word by word in Play and Manage, on a laptop and a phone ([`qa/build/keep/`](<../G5 — Print and About/qa/build/keep/>)): the only words lost are the ones the board names (the buttons, the six instructions, ROLL, the two empty panels' titles, the footer); the only words gained are a running-on table's repeated headings.
- **Light set** (the 25 suite harnesses that touch the print, the footer, the tab bar's mon or the six sentences, with Release 15a A03's page-wide layout harness), on the group's build (`616f88cb…47fb`): **25/25 harnesses, 547/547 checks** ([`light-g5.out`](<../G5 — Print and About/qa/light-g5.out>)). On the same build the group's nine own harnesses: **126/126** ([`own-g5.out`](<../G5 — Print and About/qa/own-g5.out>)).
- **Removal:** `qa/test-removal.py` **10/10** (`qa/removal.log`). Removing B12.5 alone (with every later unit of the group taken off first) rebuilds B12.4's build exactly; that unit removed next gives B12.3's build (`e5ca042a…c323`) exactly; that unit's remover runs with B12.5 kept and the rebuild verifies (no dependency either way).
- **Dependencies:** `feature-dependencies.py` exit 0 (`qa/dependencies.log`): every reference to the unit's names is inside its own blocks.
- **Removal chain registry:** the nine units registered after B08.1, in build order; the registry's `qa/test-chain.py` with all of group 5 registered: **11/11 OK** ([`test-chain-g5.log`](<../G5 — Print and About/qa/test-chain-g5.log>)). Each stage's build was also reproduced exactly by removing the units newest first from a scratch copy of the group's tree (for the device round's previews).
