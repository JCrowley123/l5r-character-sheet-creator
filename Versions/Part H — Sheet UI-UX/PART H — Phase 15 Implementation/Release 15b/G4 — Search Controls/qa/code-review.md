# Release 15b group 4 · read-only code review of the group's diff

5 December 2026 (Claude), in this session, before the owner's device round, as the 6 November amendment asks.

**Scope:** the diff from `main` at `c9e3e90b` (group 3's check tidy-ups) to this branch, in the Phase 0 sources and the manifest. That is:
- the four scripts (B19 `SB15`, B07 `SBF16`, B08 `MF17`, B08.1 `CF171`) and their four stylesheets;
- the four seam blocks;
- the older harnesses made to follow the group, all test-only and declared: B19's `SB-LIST-BAR-PHONE` (expects "Filters" while B07 is installed) and B07's `SBF-SAME-FILTERS-PHONE` (names Weapons' Type "Item type" while B08 is installed).

Each finding below was checked against the code and, where it says so, in the browser.

## Checked, no change needed

| # | Unit | Question | Answer |
|---|---|---|---|
| 1 | All | Do the four units run after every draw of Search's page, in the order they need? | Yes. Each wraps `SEARCHPAGE14.render` by property, and every redraw goes through it (group 3's review, finding 1). They install in fragment order, so each runs after the one before it: B19 puts its bar in place, B07 puts "Filters" in the bar, then B08 and B08.1 keep their controls in Phase 14.1's row. B08 and B08.1 find that row by its id (`#s141Bar`) wherever B07 has put it, so their order against B07 does not matter (`MF-IN-SEARCH-BAR-PHONE`, `CF-IN-SEARCH-BAR-PHONE`). |
| 2 | B08.1 | Who else reads `FACETS141.query`, which B08.1 wraps? | Only Phase 14.1's page (`refresh`, one call site). The wrap changes the answer only for Clans & Families with a kind chosen; every other call goes straight to Phase 14.1 (`CF-ONLY-CLANS-LIST-PHONE`). |
| 3 | B08.1 | Do the Clan filter's numbers follow Phase 14.1's own rule? | Yes. With a kind chosen, each Clan option counts what it would leave within that kind, with the other filters kept and its own set aside, as Phase 14.1 counts (`CF-CLAN-COUNTS-WITHIN-KIND-PHONE`). |
| 4 | B08 | Does Phase 14.1 still find a select once B08 has moved it into the box? | Yes. Phase 14.1 rebuilds its row only when the list changes, and otherwise finds each select by `select[data-facet]` anywhere in the row, so a moved select keeps its counts and its value (`MF-ONE-SELECT-PHONE`, `MF-COMBINE-COUNT-PHONE`). |
| 5 | B08, B08.1 | Do the box and the choice start afresh with the filters? | Yes. `SEARCHPAGE14.open()` with options is where Phase 14.1 clears its filters; B08 shuts its box in the same place, and B08.1's choice is one of those filters, so it clears with them. An entry opened and closed keeps all three (`MF-STAYS-OPEN-ON-REDRAW-PHONE`, `CF-KEPT-AFTER-ENTRY-PHONE`). |
| 6 | B07, B08.1 | What does "Filters · N" count when a kind is chosen? | The kind, as one filter on, as the board's card `b08keep` has it ("filters still combine, count and clear as they do today"); "Clear filters" shows for it too and goes back to All (`CF-CLEAR-PHONE`). |
| 7 | B08, B08.1 | Do the new buttons look like the selects beside them on an iPhone? | Yes, by construction. A select takes the device's own font, not the sheet's; each button copies the select's font when it is made, so on Safari both are the system font (`MF-FIRST-ROW-LAPTOP`, `CF-ROW-LAPTOP`: the deliberate breakage that drops the copy is caught in both units). |
| 8 | All | Can each unit come out alone? | Yes, where nothing depends on it. B07 needs B19 (declared; B19's remover refuses while B07 is present). B08 and B08.1 name neither each other nor B07 or B19; each remover runs with the others kept, and each rebuild verifies (each unit's `qa/test-removal.py`, 10/10). No stylesheet rule is shared between two units. |
| 9 | All | Marker-shaped prose? | None. Comments name other layers as "Phase 14, Part K" or "Phase 14.1"; every unit's `feature-dependencies.py` run exits 0. |
| 10 | All | Is anything saved? | No. B08.1's choice lives in Phase 14.1's filters, in memory; B08's box state and B07's open state are each a variable in the unit (`MF-NOTHING-SAVED-PHONE`, `CF-NOTHING-SAVED-PHONE`). |

## Low, left as they are (for the record)

| # | Unit | Finding | Why it stays |
|---|---|---|---|
| 11 | B19 | Typing in the bar's box from inside an entry opens the results afresh (`SEARCHPAGE14.open` with options), so the list's filters, B08's box and B08.1's choice all clear. Typing on the list itself keeps them. | It is Phase 14.1's rule for a list opened afresh, and the board's B19 card asked only that typing leave the entry. Worth a look on the device round; a change would be B19's, a small one (leave the entry without `open`). |
| 12 | B08.1 | With a kind chosen, each draw of Clans & Families asks Phase 14.1 one question for the list and one per Clan option (about 27); without a kind, one for the buttons' numbers. | Measured: each keystroke stays under 50 ms on a 4× slower processor (`CF-KEYSTROKE-UNDER-50MS-LAPTOP`, the bound Phase 14.1 sets for its own). |
| 13 | B08 | `PART K — Phase 14.1 Search Facets/qa/checklist-walk.js` (a walk-through script, not in the suite) would read Weapons' filters as `['Skill', 'Item type']` where it expects `['Skill', 'Type']`. | Declared in B08's ROLLBACK. It is not run by any suite. |

## Nothing changed by this review

No finding needed a change to a unit.
