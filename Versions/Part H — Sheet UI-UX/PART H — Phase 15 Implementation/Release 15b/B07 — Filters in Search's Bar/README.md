# Release 15b · B07 — Filters in Search's Bar

Group 4 (Search's controls). The audit's B07 ([AUDIT.md](<../../PART H — Phase 15 UI Consistency Audit/AUDIT.md>), from the owner's notes FT-17 and FT-18) asked for Search's controls to stay in reach in a long list. Group 4's board ([G4 — Search Controls/MOCKUP.md](<../G4 — Search Controls/MOCKUP.md>)) answered it with B19's bar, plus one addition:

- **Approved:** card `b07filters` ("Search’s bar gets a Filters button that opens the list’s filters"), **Approve** at 02:16 UTC on 5 December 2026, no note. Card `b07b19`: "B19’s bar is B07’s answer". Card `b07top` ("↑ Top"): **Leave it out**, so there is none. The board read the bar's count ("Filters · 1") as part of card 2. The owner's word to build: "Build here".
- **Built:** 5 December 2026 (Claude), on branch `claude/affectionate-chebyshev-7353d2`, stacked on B19 (finished in the same group, on group 3 as live).
- **Not live.**

## What changes (screen only)

| Place | Before (B19) | With B07 |
|---|---|---|
| Search's bar, in a list that has filters | "‹ Back", the box, "Home" | "‹ Back", the box, **"Filters"**, "Home", on the one row |
| "Filters" tapped | — | the list's own filters (the same selects, with the same counts, moved, not copied) open on a row of their own under the bar's row, and stay at the top with the bar; "Filters" is underlined while they are open |
| Tapped again, Escape, or any change of page (an entry, Back, Home, a search, another list) | — | they close and are back at the top of the list, where they always were |
| A filter on | the select is outlined | as before, and the button reads **"Filters · 1"** (the number on) |
| Scrolling down with them open | — | they go with the bar (B19's slide), and come back with it, still open |
| Search's start, a search across categories, an entry | — | no "Filters" (there are no list filters there) |

The list does not move when the filters open or close: in the bar they have the same room above them as at the list's top. On a phone the box is 129 px wide with "Filters" (200 px with B19 alone; the board's drawing said 143 and 209) and 106 px while it reads "Filters · 1". **Unchanged:** what the filters do, their counts, combinations and "Clear filters", B19's bar and its slide, Escape in an entry, focus after Back, paper and saved characters.

## How it is built

- `src/sheet/209.999999999999999999995-feat-search-bar-filters.js` holds `SBF16` and the switch `SEARCH_BAR_FILTERS_ENABLED`; it wraps `SEARCHPAGE14.render` outermost (after B19) and keeps the button after each draw. Opening moves Phase 14.1's own filter row into the bar; closing puts it back after the category line. ROLLBACK.md lists everything it does.
- `src/css/1162-search-bar-filters.css`, screen only: the button drawn like the bar's own, and the open bar's second row.
- One guarded seam block, `search-bar-filters-seam`. Nothing is saved.

## Build

| Build | SHA-256 | Bytes |
|---|---|---|
| With B07 (this branch) | `0bff9de75cf28918fc21077398aa61fe78f36227d77fdd3eafbbf7f092975427` | 17,869,444 |
| B07 removed (B19 on group 3 as live) | `2fc4e158dcc5abd82165240a63ebc2297563663bb63202b84ee2ff06bd7d6a48` | 17,861,809 |

## Light checks (5 December 2026)

- **Own harness** `qa/filters-bar-harness.js`, ids pinned beforehand (`qa/expected-checks.json`): **17/17** (`qa/run-4.log`). Phone checks run without scroll anchoring, as on an iPhone's Safari (Chromium's own would hide a list that moved).
  - Run 1, 16/16 (`qa/run-1.log`), on the unit's first version, which also held the list in place by script and kept B19's bar from sliding away after that small scroll. Breaking those two parts on purpose changed nothing: the list does not move anyway (the filters have the same room above them in the bar as at the list's top), and Chromium's scroll anchoring hid any jump. Both were removed (the unit's one change), and the harness turned scroll anchoring off on the phone.
  - `SBF-SAME-FILTERS-PHONE` was tightened after run 1 to require the filters to be in the bar (it passed without the unit). Run 2 (first version): 16/16; run 3 (the unit as it stands): 16/16. Five more deliberate breakages (`qa/mutations.log`): a larger gap above the filters' row, the box not keeping the first row, the count not shown, Escape not closing, and the filters not closing when one list changes straight to another (as a link into Search can). The first four were caught; the fifth was not, so `SBF-CLOSES-ON-LIST-CHANGE-PHONE` was added (declared in the pins) and catches it. Run 4: 17/17.
  - On the build without the unit (B19's): **5/17** (`qa/without-unit.log`): the 12 checks about the unit fail; the five guards pass (no "Filters" on Search's start, in a search or after Home; nothing saved; no errors on phone or laptop).
- **Removal:** `qa/test-removal.py` **10/10** (`qa/removal.log`). Removing B07 rebuilds B19's build exactly; B19 removed next gives group 3 as live exactly (`598a70f0…a727`); B19's remover refuses while B07 is present and writes nothing (the declared hard dependency).
- **Dependencies:** exit 0 (`qa/dependencies.log`). B19's, Phase 14's and Phase 14.1's removers name this unit's surface, so each refuses while it is present; declared in all four ROLLBACK files.
- **B19's harness:** `SB-LIST-BAR-PHONE` now expects "Filters" in a list while B07 is installed (test-only, declared in ROLLBACK.md): 16/16 with B07 (`qa/b19-harness.log`), 16/16 without it.
- **The Search-touching harnesses** (`G4 — Search Controls/qa/touched.py`, 23 harnesses) with Release 15a A03's page-wide `compact-skills-harness.js`, on a copy of B07's build: **24/24 harnesses, 742/742 checks** (`qa/light-touched.out`). With B19's and this unit's own harnesses, 26/26.
- **Removal chain registry:** B07 registered after B19.

## Restacked on B19 revision 1 (6 December 2026)

B19 changed under this unit (its input listener: the owner's check-8 card; [B19's README](<../B19 — Search's Bar at the Top/README.md>), "Revision 1"). This unit's own files are unchanged.

- Own harness on the revision build (`099e5041…24fb`): **17/17** (`G4 — Search Controls/qa/own-rev1.out`).
- `qa/test-removal.py`: its predecessor re-pinned to B19 revision 1 alone on group 3 as live, `be13efbf…da11` (17,863,592; before it `2fc4e158…6a48`); the one before that to B06.1 revision 1, unchanged. **10/10** (`qa/rev1-removal.log`).
- The group's removal matrix with the stages as revised: passed (`G4 — Search Controls/qa/removal-matrix-rev1.out`).
