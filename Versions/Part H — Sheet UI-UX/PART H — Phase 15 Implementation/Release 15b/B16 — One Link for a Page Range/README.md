# Release 15b · B16 — One Link for a Page Range

Group 3 (reference text), unit 5 of 5: the audit's B16, "Keep a citation range together".

- **Approved:** the group 3 board, card `b16` ("The whole page range is one link, with the Library badge after it"), **Approve** at 16:03 UTC on 30 November 2026, no note. Records: [MOCKUP.md](<../G3 — Reference Text/MOCKUP.md>); board https://claude.ai/artifact/V2Kf2ryyYF54A85HoWN42j. The owner's word to build: "Build here", then "Resume after reset".
- **Built:** 1 December 2026 (Claude), on branch `claude/release-15b-b16`, stacked on B11.1 (`claude/release-15b-b11-1`, `072a7e66`).
- **Not live.**

## What changes (screen only)

| Place | Before | With B16 |
|---|---|---|
| Scorpion Instigator's entry in Search, book not in the Library | “Core Rulebook pp.249 [not in Library] -250”; heard “Core Rulebook pp.249, not in your Library” | “Core Rulebook pp.249-250 [not in Library]”; heard “Core Rulebook pp.249-250, not in your Library” |
| The same, book on the shelf | the link “Core Rulebook pp.249”, then “-250” | the link “Core Rulebook pp.249-250”, opening at p.249 |
| Scorpion Weaponmaster's entry, on a phone | “-153” on a line of its own after the mark | “Strongholds of the Empire pp.152-153 [not in Library]” |

Every range the Library links follows: of the 46 range citations the board counted in Search (records and section notes), 44 were split by the link before and none are with B16; the other two (Tsume Pikemen's “Imperial Histories pp.275-276”, twice) name no volume on a page the Library knows, so they were never linked. **Unchanged:** the page a tap opens (the first), the book, the question a tap asks (“Core Rulebook is not in your Library” / “Add the PDF of your copy, and this link opens it at p.249.”), a single page, a list of pages (“pp.249, 252” stays linked to its first page only), and the record text itself.

## How it is built

- `src/sheet/209.999999999999999999992-feat-page-range-link.js` holds `PR15` and the switch `PAGE_RANGE_LINK_ENABLED`. It wraps `LIB13.citations`, Phase 13's citation parser (Part K), whose one caller is the Library's linking of Search's citation lines: a "pp." citation followed by "-250", "–243" or " – 243" (to a later page) is carried to the range's end. The citation's page stays the first. Marks the page `body.pr15-on`.
- One guarded seam block, `page-range-link-seam`. No stylesheet. Nothing is saved.

## Build

| Build | SHA-256 | Bytes |
|---|---|---|
| With B16 (this branch) | `7df755ec1c389abbc337ccc2d3e19468b060741b95edfdc79a8d8033d480ee56` | 17,845,403 |
| B16 removed (B11.1) | `7443b16328a5b62ba0b460997176435129732b99ecd90cddb76fbc50e3d28242` | 17,842,654 |

## Light checks (1 December 2026)

- **Own harness** `qa/page-range-harness.js`: **12/12** (`qa/run-2.log`), ids pinned beforehand (`qa/expected-checks.json`). Run 1: 10/12 (`qa/run-1.log`), two recipe misses in the harness, not the unit: its expected offset for the citation in "Cliff’s Edge Student, Book of Water pp.176-177" was one short (the citation starts at 22), and `PR-ROW-LINK-PHONE` read Scorpion Weaponmaster's result row, which is a button and is never linked; the board pictured the entry, and the check now reads the entry (its pinned id kept). On the build without the unit (B11.1): **5/12** (`qa/without-unit.log`): the seven checks about the unit fail (44 of 46 ranges split), the five guards (a single page and a list unchanged, the tap's question, nothing saved, no errors on either size) pass.
- **Removal:** `qa/test-removal.py` **10/10** (`qa/removal.log`). Removing B16 rebuilds B11.1's build exactly; B11.1 removed next gives B11's build exactly (`2f7e6cb8…5565`); B11.1 removed with B16 kept verifies.
- **Dependencies:** exit 0 (`qa/dependencies.log`). Phase 13's remover names this unit's file (`LIB13`; `qa/surface-hits.log`), so it refuses while B16 is present; declared in both ROLLBACK files. No other older remover names it.
- **The layers it touches** (`qa/light/touched/`, group 3's runner over B18's frozen list, every leaf with the suite's two preloads): **14/14 harnesses, 547/547 checks**: Library 187/187 and its dependency harness 7/7, Search 62/62, Search Facets 44/44 and 14/14, Kata and Kiho References 30/30 and 20/20, Search Focus on Close 12/12 and 15/15, Skill, Weapon and Spell References 32/32 and 23/23, School, Technique, Clan and Family References 40/40 and 26/26, B18 35/35 (it renames the Library's "+Book"). None needed changing.
- **Removal chain registry:** B16 registered after B11.1.

## After go-live: one check renamed (5 December 2026)

`PR-ROW-LINK-PHONE` became `PR-WEAPONMASTER-ENTRY-LINK-PHONE`, in `qa/page-range-harness.js` and
`qa/expected-checks.json` (same place in the list, still 12 checks). Since run 2 the check has read
Scorpion Weaponmaster's entry, because a result row is a button and is never linked; the new id says
so. Nothing else in the check changed, and the unit's own code is untouched. On the live build
(`main` `50c0e461`, application `598a70f0…a727`): **12/12** (`qa/run-3.log`). The earlier logs and
group 3's records keep the old id as they ran.
