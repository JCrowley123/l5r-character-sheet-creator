# Release 15b · B13 — The Footer Goes

Group 5 (the browser print and the colophon). The audit's B13 ([AUDIT.md](<../../PART H — Phase 15 UI Consistency Audit/AUDIT.md>)) ("Move and update the colophon"); group 5's board ([G5 — Print and About/MOCKUP.md](<../G5 — Print and About/MOCKUP.md>)) answered it with one card per change. This unit is card `b13footer` ("The old footer goes, from the Background page and the paper"). It is its own unit so that it can come out alone; the number is a marker only, and it depends on no other unit of the group.

- **Approved:** card `b13footer`, **Approve**, 7 December 2026 (MOCKUP.md, "The owner's answers"). Follow-up answer: without About, the footer and the mon both just go ("Both just go"). The owner's word to build: "Start building it here".
- **Built:** 7 December 2026 (Claude), on branch `claude/release-15b-g5-build`, stacked on B12.6.
- **Not live.**

## Why

The footer (`footer.note`, with its Export JSON advice and the build stamp) is in the page twice: the Background page's own and the carousel's copy. The owner left About out (card `b13about`), so the footer simply goes.

## What changes (screen and paper)

| Place | Before | With B13 |
|---|---|---|
| The Background page (screen) | the footer, with its advice and build stamp | no footer |
| Paper | the footer prints | no footer |
| About | — | not built (the owner left card `b13about` out) |

**Unchanged:** Export to PDF's template (it writes its own PDF and does not use the print stylesheet), saved characters.

## How it is built

- `src/sheet/209.9999999999999999999987-feat-no-footer.js` holds `FT25` and the switch `FOOTER_REMOVED_ENABLED`. It adds the class `ft25-on` to the page's body; nothing else on screen.
- `src/css/1172-no-footer.css`: `footer.note` not drawn, on screen and on paper (no media query). Every rule starts `html body.ft25-on`.
- One guarded seam block, `no-footer-seam`. Nothing is saved.

## Build

| Build | SHA-256 | Bytes |
|---|---|---|
| With B13 (this branch; all of group 5) | `616f88cbb8e499f62d67b57ccb2a238993a52d7c64026e13a88a61516fc547fb` | 17,910,439 |
| Stage with B13 on top | `d62605f8de342ec9abd70790e17e363f01127bc8d353cbe42eab5a1a4378538e` | 17,908,534 |
| B13 removed (B12.6) | `77f6f686bfe01e5eca3972b997516754b0a683c2ae1bf177bf36710a69b102c9` | 17,906,680 |

## Light checks (7 December 2026)

- **Own harness** `qa/no-footer-harness.js`, ids pinned beforehand (`qa/expected-checks.json`): **10/10** (`qa/run-3.log`, on the group's build). Runs 1 and 2: **9/10** (`qa/run-1.log`, `qa/run-2.log`), from the harness: without the unit's class a laptop shows both copies of the footer, so `FT-CLASS-IS-THE-CHANGE` now asks for at least one. Run 3: **10/10**.
- On a build with only this unit removed from the group (`910711d5…ab86`, 17,908,585 bytes): **5/10** (`qa/without-unit.log`): the 5 checks about the unit fail; the guards pass.
- **Print, the group together** (A03's dense character, A4): 8 pages → 7, at full size; checked word by word in Play and Manage, on a laptop and a phone ([`qa/build/keep/`](<../G5 — Print and About/qa/build/keep/>)): the only words lost are the ones the board names (the buttons, the six instructions, ROLL, the two empty panels' titles, the footer); the only words gained are a running-on table's repeated headings.
- **Light set** (the 25 suite harnesses that touch the print, the footer, the tab bar's mon or the six sentences, with Release 15a A03's page-wide layout harness), on the group's build (`616f88cb…47fb`): **25/25 harnesses, 547/547 checks** ([`light-g5.out`](<../G5 — Print and About/qa/light-g5.out>)). On the same build the group's nine own harnesses: **126/126** ([`own-g5.out`](<../G5 — Print and About/qa/own-g5.out>)).
- **Removal:** `qa/test-removal.py` **10/10** (`qa/removal.log`). Removing B13 alone (with every later unit of the group taken off first) rebuilds B12.6's build exactly; that unit removed next gives B12.5's build (`3d822d82…7f9d`) exactly; that unit's remover runs with B13 kept and the rebuild verifies (no dependency either way).
- **Dependencies:** `feature-dependencies.py` exit 0 (`qa/dependencies.log`): every reference to the unit's names is inside its own blocks.
- **Removal chain registry:** the nine units registered after B08.1, in build order; the registry's `qa/test-chain.py` with all of group 5 registered: **11/11 OK** ([`test-chain-g5.log`](<../G5 — Print and About/qa/test-chain-g5.log>)). Each stage's build was also reproduced exactly by removing the units newest first from a scratch copy of the group's tree (for the device round's previews).
