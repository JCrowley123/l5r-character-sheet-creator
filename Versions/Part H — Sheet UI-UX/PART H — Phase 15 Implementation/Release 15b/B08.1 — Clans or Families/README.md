# Release 15b · B08.1 — Clans or Families

Group 4 (Search's controls). The audit's B08 ([AUDIT.md](<../../PART H — Phase 15 UI Consistency Audit/AUDIT.md>), from the owner's notes FT-25 to FT-27) found Search's Clans & Families list mixing the Clans and the Families in one list (25 Clans and 68 Families) with only a Clan filter. Group 4's board ([G4 — Search Controls/MOCKUP.md](<../G4 — Search Controls/MOCKUP.md>)) answered it with card `b08clans`. It is its own unit, apart from [B08](<../B08 — More Filters/README.md>) ("More filters"), because it changes a different list and Phase 14.1's answer, and either can come out alone; the number is a marker only, and it does not depend on B08.

- **Approved:** card `b08clans` ("Clans & Families can show All, Clans or Families"), **Approve** at 02:19 UTC on 5 December 2026, no note; with card `b08keep` (filters still combine, count and clear as they do today), **Approve**. The owner's word to build: "Build here".
- **Built:** 5 December 2026 (Claude), on branch `claude/affectionate-chebyshev-7353d2`, stacked on B08.
- **Not live.**

## What changes (screen only)

| Place | Before | With B08.1 |
|---|---|---|
| Clans & Families' filters | the Clan filter | three buttons on a row of their own above it, **"All (93)", "Clans (25)", "Families (68)"**, joined in one box drawn like the selects; it opens on All |
| "Families" tapped | — | only the Families (68 entries), "Families" filled; "Clear filters" appears |
| The Clan filter, with Families chosen | — | it narrows the Families (Crab: the Crab Families), and each Clan's number counts its Families |
| The buttons' numbers | — | follow the Clan filter and the typed text |
| "Clear filters" | clears the Clan filter | clears it and goes back to All |
| An entry opened and closed | — | the choice is kept |
| Another list, Search's start, or the list opened afresh | — | All again |

**Unchanged:** every other list, the Clan filter's options, what the list shows on All, B07's "Filters" in Search's bar (the buttons go where the filters go; its count counts the choice as one filter on), paper and saved characters.

## How it is built

- `src/sheet/209.999999999999999999997-feat-clans-or-families.js` holds `CF171` and the switch `CLANS_OR_FAMILIES_ENABLED`. It wraps Phase 14.1's `FACETS141.query` so that Clans & Families' answer reads a chosen kind (one more of the list's filters, `kind`, matched on Search's own record type), and `SEARCHPAGE14.render` (outermost, after B08) to keep the three buttons at the start of Phase 14.1's filter row. ROLLBACK.md lists everything it does.
- `src/css/1164-clans-or-families.css`: the buttons' box and the chosen one filled.
- One guarded seam block, `clans-or-families-seam`. Nothing is saved.

## Build

| Build | SHA-256 | Bytes |
|---|---|---|
| With B08.1 (this branch; all of group 4) | `8968c11794d2b10df57ef6403ebfda15b80ff03efa8da4e90a788ba04228f384` | 17,886,041 |
| B08.1 removed (B08) | `90eb6d965915f33dd817701c250c0e499f050ee35292edefa6ff31fd0fe378b9` | 17,878,178 |

## Light checks (5 December 2026)

- **Own harness** `qa/clans-families-harness.js`, ids pinned beforehand (`qa/expected-checks.json`): **21/21** (`qa/run-2.log`). Run 1 was 20/21 (`qa/run-1.log`): on a 320 px phone the three equal buttons were 96 px each and "Families (68)" needs about 105, so its words were cut. The buttons now share the room equally where it is enough, and where it is not the words keep their width (`min-width: max-content`): 90, 90 and 104 px at 320; equal at 375 (113–114 px) and on a laptop. The numbers the board quoted hold: All (93), Clans (25), Families (68).
  - With Families and a Clan chosen, each keystroke in the box took under 50 ms on a 4× slower processor (`CF-KEYSTROKE-UNDER-50MS-LAPTOP`, the bound Phase 14.1 sets for its own).
  - Nine deliberate breakages (`qa/mutations.log`), all caught: the answer ignoring the kind, the Clan options counting both kinds, the buttons' numbers not following the Clan filter and the text, no button shown as chosen, the kind not handed back as a filter, the buttons after the Clan filter, every list reading a kind, the words cut on a narrow phone, and the buttons in the sheet's font.
- On the build without the unit (B08's): **6/21** (`qa/without-unit.log`): the 15 checks about the unit fail; the six guards pass (the list opens with nothing chosen, no other list affected, nothing saved, no errors on phone or laptop, typing fast enough).
- **Light set** (the 23 suite harnesses that touch Search's page, with Release 15a A03's page-wide layout harness), on the group's build (`8968c117…f384`, all of group 4): **24/24 harnesses, 742/742 checks** ([`light-g4.out`](<../G4 — Search Controls/qa/light-g4.out>)). On the same build the group's four own harnesses: B19 16/16, B07 17/17, B08 18/18, B08.1 21/21 ([`own-g4.out`](<../G4 — Search Controls/qa/own-g4.out>)).
- **Removal:** `qa/test-removal.py` **10/10** (`qa/removal.log`). Removing B08.1 rebuilds B08's build exactly; B08 removed next gives B07's build exactly (`0bff9de7…5427`); B08's remover runs with B08.1 kept and the rebuild verifies (no dependency either way).
- **Dependencies:** exit 0 (`qa/dependencies.log`). Phase 14's and Phase 14.1's removers name this unit's surface, so each refuses while it is present; declared in all three ROLLBACK files.
- **Removal chain registry:** B08.1 registered after B08; the registry's `qa/test-chain.py` with all of group 4 registered: **11/11 OK** ([`test-chain-g4.log`](<../G4 — Search Controls/qa/test-chain-g4.log>)).

## Restacked on B19 revision 1 (6 December 2026)

B19 changed under this unit (its input listener: the owner's check-8 card; [B19's README](<../B19 — Search's Bar at the Top/README.md>), "Revision 1"). This unit's own files are unchanged.

- Own harness on the revision build (`099e5041…24fb`): **21/21** (`G4 — Search Controls/qa/own-rev1.out`).
- `qa/test-removal.py`: its predecessor re-pinned to B08 on B19 revision 1, `c153768b…2f00` (17,879,961; before it `90eb6d96…78b9`); the one before that to B07 on B19 revision 1, `d0a20b9c…ac05` (before it `0bff9de7…5427`). **10/10** (`qa/rev1-removal.log`).
- The group's removal matrix with the stages as revised: passed (`G4 — Search Controls/qa/removal-matrix-rev1.out`).
