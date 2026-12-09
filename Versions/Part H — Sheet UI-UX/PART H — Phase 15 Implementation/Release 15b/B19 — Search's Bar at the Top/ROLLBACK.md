# Removing B19 (Release 15b)

B19 is one independently removable unit of Release 15b, built for group 3 (reference text) and finished in group 4 (Search's controls), on B06.1 revision 1 (group 3 as live): Search's bar at the top.

- **Marker:** `PART H PHASE 15.2.15`. The number is a marker only; the unit keeps its identifier.
- **Tag:** `SB15`.
- **Switch:** `SEARCH_BAR_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.999999999999999999994-feat-search-bar.js`. Holds `SB15` and the switch. Wraps `SEARCHPAGE14.render` (outermost) and after each draw keeps one bar (`#sb15Bar`, `.sb15-bar`) before Search's results: "‹ Back" (`data-sb15="back"`), Search's own search box (`#s14Input`, moved into the bar) and "Home" (`data-sb15="home"`); Back and Home hidden on Search's start; the box shown in an entry too. Back presses the entry's own Back or the page's own "All categories" (each marked `.sb15-moved`, hidden on screen), or goes to Search's start from a search; Home opens Search's start (`SEARCHPAGE14.open`) at its top. Typing in the box from an entry leaves the entry first through the entry's own Back (a capturing `input` listener on the bar, revision 1), so the list's filters are kept and the box keeps focus, and puts the typed text and caret back; an entry with no Back opens the results (`SEARCHPAGE14.open`) as before. After each change of the box's text Search's scroller goes to its top (revision 1). Listens to the scroller's scroll (and a `ResizeObserver` on it) to slide the bar away while scrolling down (`.sb15-away`) and bring it back on scrolling up, near the top, after each draw (at once, without the slide: `.sb15-instant` for one layout) and while one of its controls has focus; measures the panel's padding into `--sb15-top`, `--sb15-left`, `--sb15-right` and its background into `--sb15-bg`. Marks the page `body.sb15-on`. |
| Stylesheet | `src/css/1161-search-bar.css`: on screen only, the bar (sticky, flush past the panel's padding, its buttons, its slide, none while `.sb15-instant`), and `.sb15-moved` hidden. |
| Manifest | The two entries naming those files: the stylesheet after B06.1's (`1160`), the script after B06.1's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `search-bar-seam` (a guarded `Object.assign`), right after B06.1's. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`, after B06.1's. |

It adds no save field and no storage key. Its names: `SEARCH_BAR_ENABLED`, `SB15`, `sb15-on`, `sb15-bar`, `sb15-btn`, `sb15-away`, `sb15-instant`, `sb15-moved`, `sb15Bar`, `data-sb15`, `--sb15-top`, `--sb15-left`, `--sb15-right`, `--sb15-bg`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder.
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>`.
3. Run the scratch copy's `build/recombine.py --verify`.

The rebuild is exactly B06.1 revision 1's build (group 3 as live, `main` `50c0e461`): 17,849,809 bytes, SHA-256 `598a70f005d824325bcaa6c8d276117bd3397a2c1a06f500e0aa94104fc3a727`. `qa/test-removal.py` proves that rebuild, that B06.1 removed next gives B16's build exactly (`7df755ec…ee56`), and that B06.1 can be removed with this unit kept.

**Switching it off instead:** set `SEARCH_BAR_ENABLED = false`. Nothing is wrapped, the body class is not set, and Search is as before (its own "All categories", the entry's own Back, the box hidden in an entry). The harness changes below work either way.

## Dependencies (declared)

- **Phase 14, Search (Part K):** it wraps `SEARCHPAGE14.render`, calls `SEARCHPAGE14.state` and `.open`, and works with Search's own page (`.s14-page`, `#s14Input`, `[data-s14="up"]`, the entry's `[data-s14="back"]`). Phase 14's remover names these, so it refuses while this unit is present: remove this unit first. Declared in Phase 14's `ROLLBACK.md` ("Depended on by Release 15b B19").
- **Phase 11, Characters List (Part K), and BUGFIX — Characters Screen Top Bar, none by name:** Search scrolls inside their panel; the bar finds the nearest scrolling ancestor and measures it.
- **BUGFIX — Search Focus on Close, none by name:** the bar's Back puts focus on the entry's heading and presses the entry's own Back, so that fix returns focus to the result as before; where it finds no result, focus goes to the bar's Back. Without the fix, focus is lost as it would be without B19.
- **Depended on by Release 15b B07 — Filters in Search's Bar (group 4, 5 December 2026), hard:** its "Filters" button sits in this unit's bar (`#sb15Bar`, before `[data-sb15="home"]`), the list's filters open inside the bar, it calls `SB15.show()`, and its stylesheet waits for `body.sb15-on`. This unit's remover refuses while B07 is present (B07's files name `SB15` and `sb15-…`; measured by B07's `qa/test-removal.py`): remove B07 first. The removal chain does so.
- **Depended on by Release 15b B19.1 — Search Keeps Up with Typing (step 1 after Phase 15, 9 December 2026), hard:** two marked blocks in this unit's fragment (`keeps-pace-top` in the box's input listener; `keeps-pace-measure` before `api.install`, rebinding `findScroller`, `fit` and `api.sync` by name), each handing back with `// PART H PHASE 15.2.15 (continued)`. This unit's remover refuses while that marker is in its fragment (measured by B19.1's `qa/test-removal.py`, `B19-REFUSES-WHILE-B19.1-IS-PRESENT`): remove B19.1 first. The removal chain does so.

## Harnesses that follow this unit (declared, test-only)

With B19 the entry's own "‹ Back" and "‹ All categories" are hidden on screen, so a harness that clicks them by their place clicks the visible Back instead: `'.s14-detail [data-s14="back"]:visible, #sb15Bar [data-sb15="back"]:visible'` (and the same for `.s14-up` / `.s14-crumb [data-s14="up"]`). The selector finds the one on screen with or without this unit. No count changed.

| Harness | Change |
|---|---|
| `PART K — Phase 14 Search/qa/search-harness.js` | two Back clicks and one "All categories" click as above; `S14-DETAIL`'s `inputHidden` now expects the box hidden in an entry only while B19 is not installed (`SB15.installed`) |
| `PART K — Phase 14.1 Search Facets/qa/facets-harness.js` | one Back click and one "All categories" click |
| `PART K — Phase 14.1 Search Facets/qa/dependency-harness.js` | `SEARCH_BAR_ENABLED` joins `LATER_RENDER_WRAPPERS` (as Search Focus's, the Library's and B10's did) |
| `PART K — Phase 14.2 Kata and Kiho References/qa/references-harness.js` | two Back clicks |
| `PART K — Phase 14.3a …/qa/references-harness.js`, `PART K — Phase 14.3b …/qa/references-harness.js` | three Back clicks each |
| `BUGFIX — Search Focus on Close/qa/search-focus-harness.js` and `dependency-harness.js` | three and one Back clicks; in `search-focus-harness.js`, `focusInfo`'s `up` also counts the bar's Back (with B19 the "up a level" job, `SF-STALE-OPENER-FALLBACK`) |
| `BUGFIX — Characters Screen Top Bar/qa/topbar-harness.js`, `BUGFIX — Gift of the Lady per School and Imperial Histories Volumes/qa/gift-ih-harness.js` | one Back click each |
| `Part H — Sheet UI-UX/PART H — Phase 9.1 School Flavour Text/qa/flavour-harness.js` | two Back clicks |
