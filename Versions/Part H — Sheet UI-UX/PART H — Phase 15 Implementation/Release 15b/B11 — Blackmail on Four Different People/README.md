# Release 15b · B11 — Blackmail on Four Different People

Group 3 (reference text), unit 3 of 5: the audit's B11, "Search must say four different Blackmail targets".

- **Approved:** the group 3 board, card `b11` ("Search says the Scorpion Instigator needs Blackmail on 4 different people"), **Approve** at 16:02 UTC on 30 November 2026, no note. Records: [MOCKUP.md](<../G3 — Reference Text/MOCKUP.md>) (including its book check of Core pp.249 and 146); board https://claude.ai/artifact/V2Kf2ryyYF54A85HoWN42j. The owner's word to build: "Build here", then "Resume after reset".
- **Built:** 1 December 2026 (Claude), on branch `claude/release-15b-b11`, stacked on B10 (`claude/release-15b-b10`, `7ce1ab4a`).
- **Not live.**

## What changes (screen only)

| Place | Before | With B11 |
|---|---|---|
| Search's entry for the Scorpion Instigator, Requirements | “… Stealth 4; Blackmail (Advantage); Dark Secret (Disadvantage)” | “… Stealth 4; Blackmail on 4 different people (Advantage); Dark Secret (Disadvantage)” |

The words are the School picker's own (BUGFIX — Instigator Blackmail Count; the owner's ruling R17, 23 October 2026; Core p.249, and p.146: one Blackmail is bought per person). **Unchanged:** the entry's citation (Core Rulebook pp.249-250), who can join and the picker's count, the removed tick box, every other entry, and finding the entry by name.

## How it is built

- `src/sheet/209.99999999999999999999-feat-blackmail-four-people.js` holds `IB15`, the switch `BLACKMAIL_FOUR_PEOPLE_ENABLED` and a one-entry table of the approved words. It wraps `SEARCH14.get` (Phase 14, Part K), which hands Search's entry page a fresh copy of each record, and changes only that copy's Requirements for the Instigator. Marks the page `body.ib15-on`.
- One guarded seam block, `blackmail-four-people-seam`. No stylesheet. Nothing is saved.

## Build

| Build | SHA-256 | Bytes |
|---|---|---|
| With B11 (this branch) | `2f7e6cb844a63464db13062aab6bf0064b78db88c9903282e3743482220c5565` | 17,837,379 |
| B11 removed (B10) | `bb28614b38a0a43c0be3dd5453110b03a3f8fcf0a41c3f0af466c08838f4342d` | 17,834,512 |

## Light checks (1 December 2026)

- **Own harness** `qa/blackmail-words-harness.js`: **10/10** (`qa/run-1.log`), ids pinned beforehand (`qa/expected-checks.json`), first run. On the build without the unit (B10): **6/10** (`qa/without-unit.log`): the four checks about the unit fail, the six guards (citation, still found, the picker's gate, nothing saved, no errors on either size) pass.
- **Removal:** `qa/test-removal.py` **10/10** (`qa/removal.log`). Removing B11 rebuilds B10's build exactly; B10 removed next gives B06's build exactly (`96486d74…66f3`); B10 removed with B11 kept verifies.
- **Dependencies:** exit 0 (`qa/dependencies.log`). Phase 14's remover names this unit's file (`SEARCH14`; `qa/surface-hits.log`), so it refuses while B11 is present; declared in both ROLLBACK files. No other older remover names it.
- **The layers it touches** (`qa/light/touched/`, group 3's runner over B18's frozen list, every leaf with the suite's two preloads): **12/12 harnesses, 798/798 checks**: Instigator Blackmail Count 14/14, Advanced Schools 196/196, Supplemental Advanced Schools 156/156, Search 62/62, Search Facets 44/44 and its dependency harness 14/14, Skill Traits 38/38 and 8/8, School, Technique, Clan and Family References 40/40 and 26/26, Library 187/187, Inheritance and the Printed Heirlooms 13/13. None needed changing.
- **Removal chain registry:** B11 registered after B10.
