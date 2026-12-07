# Release 15b · B12.6 — No Empty Panels on Paper

Group 5 (the browser print and the colophon). The audit's B12 ([AUDIT.md](<../../PART H — Phase 15 UI Consistency Audit/AUDIT.md>)) ("Make browser print complete and compact", from the owner's notes FT-30 and FT-35); group 5's board ([G5 — Print and About/MOCKUP.md](<../G5 — Print and About/MOCKUP.md>)) answered it with one card per change. This unit is card `b12empty` ("Empty Stance and Void panels leave the paper"). It is its own unit so that it can come out alone; the number is a marker only, and it depends on no other unit of the group.

- **Approved:** card `b12empty`, **Approve**, 7 December 2026 (MOCKUP.md, "The owner's answers"). The owner's word to build: "Start building it here".
- **Built:** 7 December 2026 (Claude), on branch `claude/release-15b-g5-build`, stacked on B12.5.
- **Not live.**

## Why

The Combat tab's Stance and Void panels print their titles over nothing when everything in them is screen-only.

## What changes (paper only)

| Place | Before | With B12.6 |
|---|---|---|
| An empty Stance or Void panel on paper | its title over an empty box | not on paper |
| A panel with something in it that prints | prints | unchanged: prints |

**Unchanged:** the screen, Export to PDF's template (it writes its own PDF and does not use the print stylesheet), saved characters, and every other part of the print.

## How it is built

- `src/sheet/209.9999999999999999999986-feat-print-no-empty-panels.js` holds `EP24` and the switch `PRINT_WITHOUT_EMPTY_PANELS_ENABLED`. It adds the class `ep24-on` to the page's body; nothing else on screen.
- `src/css/1171-print-no-empty-panels.css`: `#stanceDetails` and `#voidDetails` not drawn while their `.combat-details-body` holds nothing that prints (no child that is not `.print-hide` and not `[hidden]`), inside `@media print`. Every rule starts `html body.ep24-on`.
- One guarded seam block, `print-no-empty-panels-seam`. Nothing is saved.

## Build

| Build | SHA-256 | Bytes |
|---|---|---|
| With B12.6 (this branch; all of group 5) | `616f88cbb8e499f62d67b57ccb2a238993a52d7c64026e13a88a61516fc547fb` | 17,910,439 |
| Stage with B12.6 on top | `77f6f686bfe01e5eca3972b997516754b0a683c2ae1bf177bf36710a69b102c9` | 17,906,680 |
| B12.6 removed (B12.5) | `3d822d82fe75caa6cec03507bc38f3b56900fff23f75927499a27bb336a37f9d` | 17,904,475 |

## Light checks (7 December 2026)

- **Own harness** `qa/no-empty-panels-harness.js`, ids pinned beforehand (`qa/expected-checks.json`): **11/11** (`qa/run-3.log`, on the group's build). Run 1: **11/11** (`qa/run-1.log`); runs 2 and 3 the same.
- On a build with only this unit removed from the group (`2eb402aa…a6a8`, 17,908,234 bytes): **7/11** (`qa/without-unit.log`): the 4 checks about the unit fail; the guards pass.
- **Print, the group together** (A03's dense character, A4): 8 pages → 7, at full size; checked word by word in Play and Manage, on a laptop and a phone ([`qa/build/keep/`](<../G5 — Print and About/qa/build/keep/>)): the only words lost are the ones the board names (the buttons, the six instructions, ROLL, the two empty panels' titles, the footer); the only words gained are a running-on table's repeated headings.
- **Light set** (the 25 suite harnesses that touch the print, the footer, the tab bar's mon or the six sentences, with Release 15a A03's page-wide layout harness), on the group's build (`616f88cb…47fb`): **25/25 harnesses, 547/547 checks** ([`light-g5.out`](<../G5 — Print and About/qa/light-g5.out>)). On the same build the group's nine own harnesses: **116/116** ([`own-g5.out`](<../G5 — Print and About/qa/own-g5.out>)).
- **Removal:** `qa/test-removal.py` **10/10** (`qa/removal.log`). Removing B12.6 alone (with every later unit of the group taken off first) rebuilds B12.5's build exactly; that unit removed next gives B12.4's build (`166c8a78…4dae`) exactly; that unit's remover runs with B12.6 kept and the rebuild verifies (no dependency either way).
- **Dependencies:** `feature-dependencies.py` exit 0 (`qa/dependencies.log`): every reference to the unit's names is inside its own blocks.
- **Removal chain registry:** the nine units registered after B08.1, in build order; the registry's `qa/test-chain.py` with all of group 5 registered: **11/11 OK** ([`test-chain-g5.log`](<../G5 — Print and About/qa/test-chain-g5.log>)). Each stage's build was also reproduced exactly by removing the units newest first from a scratch copy of the group's tree (for the device round's previews).
