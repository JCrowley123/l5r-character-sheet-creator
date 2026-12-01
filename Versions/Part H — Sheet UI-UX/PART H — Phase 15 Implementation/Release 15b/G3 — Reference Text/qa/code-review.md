# Release 15b group 3 · read-only code review of the group's diff

1 December 2026 (Claude), in this session, before the owner's device round, as the 6 November amendment asks.

**Scope:** the diff from `main` at `4dadac7c` (B18 live) to `claude/release-15b-b16`, in the Phase 0 sources and the manifest. That is:
- the five scripts (B06 `SL15`, B10 `FN15`, B11 `IB15`, B11.1 `RQ15`, B16 `PR15`) and B06's stylesheet;
- the five seam blocks;
- the two older harnesses made to follow B10 (the Spell Names harness's `SPN-SEARCH-ROW-SHOWS-FORMER`; Search Facets' dependency harness, test-only).

Each finding below was checked against the code and, where it says so, in the browser.

## Checked, no change needed

| # | Unit | Question | Answer |
|---|---|---|---|
| 1 | B10 | Does every way Search redraws its list go through `SEARCHPAGE14.render`, which B10 wraps? | Yes. Typing, "More", Back, a category, `open()` and Phase 14.1's filters all call `api.render()` (a property lookup on `SEARCHPAGE14`), so the outermost wrap runs after each. Phase 14.1's own list is drawn inside `render` too (its wrap's `refresh()`); its one direct `refresh()` is at mount, with no filters set. A record's tags are drawn in only two places, `.s14-meta` and `.s14-detail-meta`, and B10 trims both. |
| 2 | B11, B11.1 | Do the two `SEARCH14.get` wraps change the index? | No. `SEARCH14.get` returns `JSON.parse(JSON.stringify(...))` of the record each call; both units change only that copy. B11.1's `RQ-ADDED-ONCE-PHONE` asks twice and finds the words once. |
| 3 | B11, B11.1 | Do the two units touch the same entry? | No. The Instigator is only in B11's table; B11.1's 23 entries do not include it. Either can be removed alone (each removal proof removes the earlier unit with the later kept). |
| 4 | B16 | Who else calls `LIB13.citations`? | Only the Library's `linkSearch` (one call site). The wider citation therefore reaches only Search's citation lines. |
| 5 | B16 | Do a single page and a list of pages stay as they were? | Yes (`PR-NOT-RANGES-PHONE`): "p.249", "pp.249, 252" and two citations joined by "and" are unchanged. From the code (not a check): a "range" to an earlier page is not joined, nor one that would run into the next citation. |
| 6 | B06 | Does the line's observer feed itself? | No. It observes `#cfs_schoolInfo` and writes only the row after it; the instruction's observer writes only the instruction's own `hidden`. |
| 7 | All | Marker-shaped prose? | None. Comments name other layers as "Phase 14, Part K" or "Phase 13, Part K"; every unit's `feature-dependencies.py` run exits 0. |

## Low, left as they are (for the record)

| # | Unit | Finding | Why it stays |
|---|---|---|---|
| 8 | B11.1 | The added words are shown on the entry, not added to Search's index: typing "three Weapon Skills" does not find Scorpion Weaponmaster. | The board approved the entry's wording; the index is Phase 14's. Finding entries by requirement was not asked for. |
| 9 | B11, B11.1 | Both match records by category and exact name, and B11 by the exact words "Blackmail (Advantage)". If a later data change renames an entry or rewords its Requirements, the unit leaves it as it is. | The intended failure mode: never wrong words, at worst the old ones. Each unit's harness reads the board's words, so such a change would show at the next run. |
| 10 | B11.1 | The words are the unit's own copy of what the picker's checks count (read on 30 November). If a check changes later, Search does not follow by itself. | Declared in its ROLLBACK. The checks read the character; Search describes the requirement, so the words cannot be generated from the checks. |
| 11 | B16 | An abbreviated range ("pp.249-50") would not be joined (50 is below 249). | None exists in Search today: all 44 linked ranges are joined (`PR-ALL-46-FOLLOW-PHONE`). |
| 12 | B06 | The instruction's observer listens to every change of the page's class. | Cheap (one `getComputedStyle` per change) and it writes only one attribute. |
| 13 | B16 | `PR-ROW-LINK-PHONE` reads Scorpion Weaponmaster's entry, not its result row, though its id says "row". | Result rows are buttons and the Library never links inside a button; the board pictured the entry. The pinned id was kept rather than changed after the first run (B16's README). |

## Nothing changed by this review

No finding needed a change to a unit.
