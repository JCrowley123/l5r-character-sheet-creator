# Release 15b · B11.1 — Every Counted Requirement in Search

Group 3 (reference text), unit 4 of 5: B11's job sheet-wide (Phase 15 is a consistency pass).

- **Approved:** the group 3 board, card `b11wide` ("Search names what the picker counts for 13 more Advanced Schools and 10 Paths"), **"Approve, as its own unit (B11.1)"** at 16:04 UTC on 30 November 2026, no note, with the words in the board's table. Records: [MOCKUP.md](<../G3 — Reference Text/MOCKUP.md>) ("B11.1: the 23 entries"); board https://claude.ai/artifact/V2Kf2ryyYF54A85HoWN42j. The owner's word to build: "Build here", then "Resume after reset".
- **Built:** 1 December 2026 (Claude), on branch `claude/release-15b-b11-1`, stacked on B11 (`claude/release-15b-b11`, `4dff9c46`).
- **Not live.**

## What changes (screen only)

For 13 Advanced Schools and 10 Alternate Paths, the School picker's check counts a requirement that Search's Requirements left out. Search's entry now names it, in the board's words: added after the entry's own Requirements (after "; "), or, where the entry had none (six Paths), as a Requirements row placed before "Also required", "Note" or "On this sheet". For example:

| Entry | Before | With B11.1 |
|---|---|---|
| The Lion's Pride (Core p.248) | “Agility 5; Strength 5; Battle 5; Honor 6; Family: Matsu” | “Agility 5; Strength 5; Battle 5; Honor 6; Family: Matsu; 4 different Weapon Skills at Rank 3” |
| Scorpion Weaponmaster [Bushi] (Strongholds of the Empire pp.152–153) | no Requirements row | Requirements: “three Weapon Skills at Rank 2” |

All 23, with their words, are in the board's table (MOCKUP.md, "B11.1: the 23 entries"). **Unchanged:** each entry's citation; who can join, and the picker's checks themselves; every other entry (nine other Advanced Schools and ten other Paths checked word for word against the board's 30 November reading; the Instigator is B11's).

## How it is built

- `src/sheet/209.999999999999999999991-feat-counted-requirements.js` holds `RQ15`, the switch `COUNTED_REQUIREMENTS_ENABLED` and the 23-entry table. It wraps `SEARCH14.get` (Phase 14, Part K), which hands Search's entry page a fresh copy of each record, and changes only those 23 copies. The words are the table's, not read from the checks: the checks read the character, and Search describes the requirement. Marks the page `body.rq15-on`.
- One guarded seam block, `counted-requirements-seam`. No stylesheet. Nothing is saved.

## Build

| Build | SHA-256 | Bytes |
|---|---|---|
| With B11.1 (this branch) | `7443b16328a5b62ba0b460997176435129732b99ecd90cddb76fbc50e3d28242` | 17,842,654 |
| B11.1 removed (B11) | `2f7e6cb844a63464db13062aab6bf0064b78db88c9903282e3743482220c5565` | 17,837,379 |

## Light checks (1 December 2026)

- **Own harness** `qa/counted-requirements-harness.js`: **14/14** (`qa/run-1.log`), ids pinned beforehand (`qa/expected-checks.json`), first run. Its oracles are the board's table (copied into the harness) and the board's own reading of the live build on 30 November (`G3 — Reference Text/qa/mockup/probe-wide.json`): every one of the 23 says exactly its old words, then the table's; the row order; the words once only when asked again; the 19 others word for word; citations kept; The Lion's Pride and Scorpion Weaponmaster on the page at phone size, The Lion's Pride at laptop size; and the picker's checks for both reporting what they did on 30 November. On the build without the unit (B11): **6/14** (`qa/without-unit.log`): the eight checks about the unit fail, the six guards pass.
- **Removal:** `qa/test-removal.py` **10/10** (`qa/removal.log`). Removing B11.1 rebuilds B11's build exactly; B11 removed next gives B10's build exactly (`bb28614b…342d`); B11 removed with B11.1 kept verifies.
- **Dependencies:** exit 0 (`qa/dependencies.log`). Phase 14's remover names this unit's file (`SEARCH14`; `qa/surface-hits.log`), so it refuses while B11.1 is present; declared in both ROLLBACK files. No other older remover names it.
- **The layers it touches** (`qa/light/touched/`, group 3's runner over B18's frozen list, every leaf with the suite's two preloads): **13/13 harnesses, 973/973 checks**: Instigator Blackmail Count 14/14, Alternate Paths 175/175, Advanced Schools 196/196, Supplemental Advanced Schools 156/156, Search 62/62, Search Facets 44/44 and its dependency harness 14/14, Skill Traits 38/38 and 8/8, School, Technique, Clan and Family References 40/40 and 26/26, Library 187/187, Inheritance and the Printed Heirlooms 13/13. None needed changing.
- **Removal chain registry:** B11.1 registered after B11.
