# Release 15b · B19 — Search's Bar at the Top

Group 3 (reference text): a new unit from the owner's device-round comment of 1 December 2026 (verbatim in [DEVICE-CHECKS.md](<../G3 — Reference Text/DEVICE-CHECKS.md>)):

> I have also thought that when in search navigating needs to be updated.  I was thinking of maybe having a static navigation bar at the top, where the search, back and an added home button sit.  The reason I was thinking of adding these was because if you are in the school section and have kept scrolling but want to go back there is no easy way to navigate out, you need to scroll all the way back to the top.

- **Approved:** group 3's round-3 board, card `s14nav2` ("Search’s bar hides while you scroll down, comes back when you scroll up, and leaves no gap"), **Approve** at 15:50 UTC on 3 December 2026, no note, after the owner's round-2 note on `s14nav` (verbatim in [MOCKUP.md](<../G3 — Reference Text/MOCKUP.md>), "Round 2"). Board https://claude.ai/artifact/Y3Z6kbn3vKY547LwsxSB2M. The owner's word to build: "Build the Search bar unit here".
- **Built:** 3 December 2026 (Claude), on branch `claude/release-15b-b19`, stacked on B06.1 (`claude/release-15b-b06-1`).
- **Not live.**

## What changes (screen only)

| Place | Before | With B19 |
|---|---|---|
| Search, once scrolled | nothing to go back with: the box, "‹ All categories" and an entry's "‹ Back" scroll away | one bar at the top, right under the Search tab row and the full width of Search: "‹ Back", the search box, "Home" |
| Scrolling down | — | the bar slides away, and Search looks as it does today |
| Scrolling up, near the top, after any move, or with a bar control focused | — | the bar is back |
| "‹ Back" | the entry's own (to its list, at the place left) and the page's "‹ All categories" | the bar's: an entry to its list at the place left; a category to all categories; a search to Search's start. The page's own two are hidden on screen; the bar's presses them |
| "Home" | — | Search's start (all categories, the box cleared), at its top |
| The search box in an entry | hidden | shown; typing in it leaves the entry for the results |
| Search's start | the box | the box alone in the bar (nothing to go back to) |

61 px tall on a phone. **Unchanged:** what Search finds and shows, Escape in an entry, focus returning to the row after Back (BUGFIX — Search Focus on Close), the facets bar, the Library's links, paper, and saved characters.

## How it is built

- `src/sheet/209.999999999999999999994-feat-search-bar.js` holds `SB15` and the switch `SEARCH_BAR_ENABLED`; it wraps `SEARCHPAGE14.render` outermost and keeps the bar after each draw (ROLLBACK.md lists everything it does). The flush edges are measured, not fixed: the bar reaches past whatever padding the panel that scrolls Search has, so it follows any width.
- `src/css/1161-search-bar.css`, screen only: the bar (sticky, its slide, off under reduced motion) and the moved controls hidden.
- One guarded seam block, `search-bar-seam`. Nothing is saved.

## Build

| Build | SHA-256 | Bytes |
|---|---|---|
| With B19 (this branch) | `ef146790a0e7b780e011969ed293216e5b0c6c997dddfcdd62a7db4e2ac7c545` | 17,861,977 |
| B19 removed (B06.1) | `fb7fdee5048151a488d23ef7b3b22335c2553382b443fceafac0187cef3bce24` | 17,850,466 |

## Light checks (3 December 2026)

- **Own harness** `qa/search-bar-harness.js`: **16/16** (`qa/run-4.log`, the final unit), ids pinned beforehand (`qa/expected-checks.json`). Run 1: 15/16 on the unit's first version (`qa/run-1.log`): Home went to Search's start but not its top, because Search's `open()` is asynchronous and showing its tab restores the last list's place after the bar had scrolled; Home now scrolls once `open()` has finished (the unit's one change). Run 2: 16/16. The harness was then changed twice so that the build without the unit fails its checks instead of stopping (a missing bar button, and no rows to open after a Back that did nothing); run 3 is on the same unit. On the build without the unit (B06.1): **3/16** (`qa/without-unit.log`): the 13 checks about the unit fail, the three guards pass.
- **Removal:** `qa/test-removal.py` **10/10** (`qa/removal.log`). Removing B19 rebuilds B06.1's build exactly; B06.1 removed next gives B16's build exactly (`7df755ec…ee56`); B06.1 removed with B19 kept verifies.
- **Dependencies:** exit 0 (`qa/dependencies.log`). Phase 14's remover names this unit's files (`qa/surface-hits.log`), so it refuses while B19 is present; declared in both ROLLBACK files.
- **Older harnesses:** the first run of the Search-touching set read **14/25 harnesses, 695/717** (`qa/light-first.out`): ten harnesses click the entry's own Back (or "All categories") by its place, now hidden on screen, and Search's `S14-DETAIL` expects the box hidden in an entry; the facets dependency harness needed B19 among its later render wrappers. All eleven were changed, test-only (listed in ROLLBACK.md); without the unit they pass 11/11, 318/318 (`qa/light-without.out`). The next run read 23/25: **Search Focus on Close** lost focus after the bar's Back, because that fix returns focus only when it was in the entry. The unit's second change: the bar's Back first puts focus on the entry's heading, so the fix returns it to the result as before; where no result is left (the fix then fell back to "All categories"), focus goes to the bar's Back, which does that job now. Its harness's `focusInfo` counts the bar's Back as that control (test-only). Search Focus on Close: 27/27 with the unit, 27/27 without.
- **The layers it touches** (`qa/light/touched/`), on the final unit: **23/25 harnesses, 770/775 checks** (`qa/light-touched.out`). **Open, not resolved:** Search Focus on Close read 9/12 and its dependency harness 13/15 in this full run, yet 12/12 three times running and 15/15 when run on their own (the checks: focus back on the result after the bar's Back). A timing difference under load, most likely the bar sliding while a click lands; to be found and fixed before B19 is finished. Every other harness passed.
- **Removal chain registry:** B19 registered after B06.1.
