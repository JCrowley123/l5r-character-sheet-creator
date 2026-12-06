# Release 15b · B19 — Search's Bar at the Top

Group 3 (reference text): a new unit from the owner's device-round comment of 1 December 2026 (verbatim in [DEVICE-CHECKS.md](<../G3 — Reference Text/DEVICE-CHECKS.md>)):

> I have also thought that when in search navigating needs to be updated.  I was thinking of maybe having a static navigation bar at the top, where the search, back and an added home button sit.  The reason I was thinking of adding these was because if you are in the school section and have kept scrolling but want to go back there is no easy way to navigate out, you need to scroll all the way back to the top.

- **Approved:** group 3's round-3 board, card `s14nav2` ("Search’s bar hides while you scroll down, comes back when you scroll up, and leaves no gap"), **Approve** at 15:50 UTC on 3 December 2026, no note, after the owner's round-2 note on `s14nav` (verbatim in [MOCKUP.md](<../G3 — Reference Text/MOCKUP.md>), "Round 2"). Board https://claude.ai/artifact/Y3Z6kbn3vKY547LwsxSB2M. The owner's word to build: "Build the Search bar unit here".
- **Built:** 3 December 2026 (Claude), on branch `claude/release-15b-b19`, stacked on B06.1 (`claude/release-15b-b06-1`). Paused on the owner's word ("Not yet") with one timing failure open.
- **Resumed:** 5 December 2026 (Claude), in Release 15b group 4 ([G4 — Search Controls/MOCKUP.md](<../G4 — Search Controls/MOCKUP.md>)): the owner answered group 4's board "B19’s bar is B07’s answer" and gave the word "Build here". Moved onto group 3 as live (`main` `50c0e461`, application `598a70f0…a727`) on branch `claude/affectionate-chebyshev-7353d2`, and the timing failure fixed (below).
- **Device round:** 5 December 2026, all 36 checks Pass on both devices, **Accept** ([G4 DEVICE-CHECKS.md](<../G4 — Search Controls/DEVICE-CHECKS.md>)); one comment, on check 8.
- **Revision 1:** 6 December 2026 (Claude), from that comment, on the owner's check-8 card ([CHECK8-FIXES.md](<../G4 — Search Controls/CHECK8-FIXES.md>)): all three answers as recommended. Below, "Revision 1". Short device check 6 December: all six checks Pass on both devices, **Accept**.
- **Not live.**

## What changes (screen only)

| Place | Before | With B19 |
|---|---|---|
| Search, once scrolled | nothing to go back with: the box, "‹ All categories" and an entry's "‹ Back" scroll away | one bar at the top, right under the Search tab row and the full width of Search: "‹ Back", the search box, "Home" |
| Scrolling down | — | the bar slides away, and Search looks as it does today |
| Scrolling up, near the top, after any move, or with a bar control focused | — | the bar is back; after a move it is simply there, without the slide |
| "‹ Back" | the entry's own (to its list, at the place left) and the page's "‹ All categories" | the bar's: an entry to its list at the place left; a category to all categories; a search to Search's start. The page's own two are hidden on screen; the bar's presses them |
| "Home" | — | Search's start (all categories, the box cleared), at its top |
| The search box in an entry | hidden | shown; typing in it leaves the entry for the results, every letter going in and the list's filters kept (revision 1) |
| Typing in the box | — | the results open at their top, wherever Search was scrolled (revision 1) |
| Search's start | the box | the box alone in the bar (nothing to go back to) |

61 px tall on a phone. **Unchanged:** what Search finds and shows, Escape in an entry, focus returning to the row after Back (BUGFIX — Search Focus on Close), the facets bar, the Library's links, paper, and saved characters.

## How it is built

- `src/sheet/209.999999999999999999994-feat-search-bar.js` holds `SB15` and the switch `SEARCH_BAR_ENABLED`; it wraps `SEARCHPAGE14.render` outermost and keeps the bar after each draw (ROLLBACK.md lists everything it does). The flush edges are measured, not fixed: the bar reaches past whatever padding the panel that scrolls Search has, so it follows any width.
- `src/css/1161-search-bar.css`, screen only: the bar (sticky, its slide, off under reduced motion and after a page change) and the moved controls hidden.
- One guarded seam block, `search-bar-seam`. Nothing is saved.

## Build

| Build | SHA-256 | Bytes |
|---|---|---|
| Revision 1, the group with all four units (6 December, commit `9d7086f5`) | `099e504170b56f6c1d93fd021069e7188d846213a9fe8fb121cee127ce1424fb` | 17,887,824 |
| Revision 1 alone, on group 3 as live (B07, B08 and B08.1 removed) | `be13efbfcb1f546418bd0a233c9d75a1bb67aa937828c96c7e3e106ff1cada11` | 17,863,592 |
| With B19, on group 3 as live (5 December) | `2fc4e158dcc5abd82165240a63ebc2297563663bb63202b84ee2ff06bd7d6a48` | 17,861,809 |
| B19 removed (group 3 as live, B06.1 revision 1) | `598a70f005d824325bcaa6c8d276117bd3397a2c1a06f500e0aa94104fc3a727` | 17,849,809 |

On 3 December, on B06.1 revision 0: with B19 `ef146790…c545` (17,861,977), removed `fb7fdee5…ce24` (17,850,466).

## Light checks (3 December 2026, on B06.1 revision 0)

- **Own harness** `qa/search-bar-harness.js`: **16/16** (`qa/run-4.log`, the final unit), ids pinned beforehand (`qa/expected-checks.json`). Run 1: 15/16 on the unit's first version (`qa/run-1.log`): Home went to Search's start but not its top, because Search's `open()` is asynchronous and showing its tab restores the last list's place after the bar had scrolled; Home now scrolls once `open()` has finished (the unit's one change). Run 2: 16/16. The harness was then changed twice so that the build without the unit fails its checks instead of stopping (a missing bar button, and no rows to open after a Back that did nothing); run 3 is on the same unit. On the build without the unit (B06.1): **3/16** (`qa/without-unit.log`): the 13 checks about the unit fail, the three guards pass.
- **Removal:** `qa/test-removal.py` **10/10** (`qa/removal.log`). Removing B19 rebuilds B06.1's build exactly; B06.1 removed next gives B16's build exactly (`7df755ec…ee56`); B06.1 removed with B19 kept verifies.
- **Dependencies:** exit 0 (`qa/dependencies.log`). Phase 14's remover names this unit's files (`qa/surface-hits.log`), so it refuses while B19 is present; declared in both ROLLBACK files.
- **Older harnesses:** the first run of the Search-touching set read **14/25 harnesses, 695/717** (`qa/light-first.out`): ten harnesses click the entry's own Back (or "All categories") by its place, now hidden on screen, and Search's `S14-DETAIL` expects the box hidden in an entry; the facets dependency harness needed B19 among its later render wrappers. All eleven were changed, test-only (listed in ROLLBACK.md); without the unit they pass 11/11, 318/318 (`qa/light-without.out`). The next run read 23/25: **Search Focus on Close** lost focus after the bar's Back, because that fix returns focus only when it was in the entry. The unit's second change: the bar's Back first puts focus on the entry's heading, so the fix returns it to the result as before; where no result is left (the fix then fell back to "All categories"), focus goes to the bar's Back, which does that job now. Its harness's `focusInfo` counts the bar's Back as that control (test-only). Search Focus on Close: 27/27 with the unit, 27/27 without.
- **The layers it touches** (`qa/light/touched/`), on the final unit: **23/25 harnesses, 770/775 checks** (`qa/light-touched.out`). **Open, not resolved:** Search Focus on Close read 9/12 and its dependency harness 13/15 in this full run, yet 12/12 three times running and 15/15 when run on their own (the checks: focus back on the result after the bar's Back). A timing difference under load, most likely the bar sliding while a click lands; to be found and fixed before B19 is finished. Every other harness passed.
- **Removal chain registry:** B19 registered after B06.1.

## Resumed on group 3 as live (5 December 2026)

- **The timing failure, found and fixed.** After any page change the bar's `sync()` brought it back with its 0.18 s slide, so under load a click on the bar's Back could land while the bar was still moving and miss it; Search Focus on Close then found focus in the wrong place. The fix (the unit's third change): after a page change the bar is shown at once, without the slide (`.sb15-instant`, removed again after one layout, so scrolling still slides). Both files of the unit changed, nothing else.
- **Own harness:** **16/16** (`qa/run-5.log`). The build without the unit read 3/16 on 3 December (B06.1 revision 0) and is not re-run: the harness is unchanged and the removal below rebuilds group 3 as live exactly.
- **Removal:** `qa/test-removal.py` **10/10** (`qa/removal.log`), with its predecessor now group 3 as live: removing B19 rebuilds `598a70f0…a727` (17,849,809) exactly; B06.1 removed next gives B16's build exactly (`7df755ec…ee56`); B06.1 removed with B19 kept verifies.
- **Dependencies:** exit 0 (`qa/dependencies.log`, `sb15-instant` added to the names).
- **The Search-touching harnesses**, read from group 3's frozen candidate list by `G4 — Search Controls/qa/touched.py` (23 harnesses that name Search's page, its filters, its box or the Characters screen's panel), with Release 15a A03's page-wide `compact-skills-harness.js` (group 3's lesson): **24/24 harnesses, 742/742 checks** (`qa/light-on-live.out`), Search Focus on Close 12/12 and its dependency harness 15/15 in the same run. Earlier, on their own, 12/12 and 15/15.

## Revision 1 (6 December 2026, the owner's check-8 card)

The device round passed every check on both devices, and all four units were accepted. Check 8 carried one comment: after typing "fire" in Kakita Bushi's entry, the results opened at their end, not their top. A probe found a second fault: typing from an entry, the browser took focus off the box after the first letter (Chromium; the owner's iPhone kept the word). The owner answered the card ([CHECK8-FIXES.md](<../G4 — Search Controls/CHECK8-FIXES.md>)): **Approve**, **Approve** and **Keep the filters**. Built on the same branch (`claude/affectionate-chebyshev-7353d2`, commit `9d7086f5`); preview branch `claude/release-15b-b19-check8`.

- **Typing opens the results at their top.** After each change of the box's text, Search's scroller goes to its top. Where `open()` is still used (an entry with no Back), the top is set again after it finishes, because showing the Search tab restores the list's place.
- **From an entry, every letter goes in.** A capturing `input` listener on the bar runs before Phase 14's listener on the box. It leaves the entry through the entry's own Back and puts the typed text and caret back, so Phase 14 draws the results with no entry open and the box is never hidden.
- **The list's filters are kept**, because the entry's own Back keeps them, as typing on the list does. A word outside the filter then finds "No matches." until the filter is cleared, as on the list.
- Only the fragment changed: its input listener and its header comment. The stylesheet, the seam block and the unit's names are unchanged, and so is ROLLBACK's list of blocks (its description of the listener is updated).

| Check (revision 1) | Result |
|---|---|
| Own harness, 21 checks: 16, and 5 `SB-TYPE-*` pinned before their first run that type one key at a time. Phone: from Kakita Bushi's entry, read part way down, every letter goes in with focus kept, and the results open at their top; from Katana's entry with Skill Kenjutsu, "blade" gives the same results as on the filtered list, Kenjutsu still chosen. Laptop: well down the Schools list, the results open at their top; from Akodo Bushi's entry every letter goes in | **21/21** on the first run (`qa/rev1-run-1.log`) |
| The same harness on the group build before the revision (`8968c117…f384`) | 16/21: exactly the five new checks fail (`qa/rev1-on-before.log`) |
| Deliberate breakages of the revision build (`qa/rev1-breakages.py`, `qa/rev1-breakages.txt`) | without the capturing listener 17/21 (both every-letter checks, the phone's top, the filters); without the top 19/21 (both top checks); with the filters cleared 20/21 (the filters check) (`qa/rev1-breakage-*.log`) |
| The group's other own harnesses on the revision build | B07 17/17, B08 18/18, B08.1 21/21 (`G4 — Search Controls/qa/own-rev1.out`) |
| The light set: the 23 Search-touching harnesses and Release 15a A03's page-wide harness | **24/24 harnesses, 742/742 checks**, as before the revision (`G4 — Search Controls/qa/light-rev1.out`) |
| `qa/test-removal.py` | **10/10** (`qa/rev1-removal.log`): later units off first, then B19, gives group 3 as live exactly |
| The later units' `test-removal.py`, their predecessors re-pinned to the stages as revised (B07: this unit's revision alone; B08: B07 on it; B08.1: B08 on it) | 10/10 each (each unit's `qa/rev1-removal.log`) |
| `feature-dependencies.py` | exit 1, as expected: every reference outside this unit's blocks is B07's (marker 15.2.16), the declared dependency (`qa/rev1-dependencies.log`) |
| The group's removal matrix, a stage that keeps B19 compared with B19's files as at HEAD, rebuilt | **PASSED**: 34 orders over 11 combinations, identical in every order; the three stages that keep B19 match exactly as revised; every combination without B19 gives the same page as on 5 December; the only refusal is B19 while B07 is present (`G4 — Search Controls/qa/removal-matrix-rev1.out`) |
| The removal chain registry's `test-chain.py` | 11/11 OK (`G4 — Search Controls/qa/test-chain-rev1.log`) |
| Preview, branch `claude/release-15b-b19-check8`, at [claude-release-15b-b19-check](https://claude-release-15b-b19-check.l5r-character-sheet-creator.pages.dev/) (Cloudflare cuts the address to 28 characters) | The page, service worker, manifest and icons match the committed build (page `5d623ccc…8a82`, 17,894,601 bytes); on the deployed page the four units' harnesses and the light set, **28 harnesses, 819/819** (`G4 — Search Controls/qa/preview-b19-check8.log`) |
| The owner's short device check, the Claude Doc [15b Group 4 B19 Revision 1 Device Check](https://claude.ai/artifact/8jcC2BtoKYNNUjJ1dpabU5) (mirrored in [G4 DEVICE-CHECKS.md](<../G4 — Search Controls/DEVICE-CHECKS.md>)) | 6 December, doc revision 18: all six checks **Pass** on the iPhone (Safari) and the laptop (Edge); **Decision: Accept**; no comments |

**Not re-run:** `combo-checks.py` (own harnesses and the light set on the combinations never built as a stage). The four of them that keep B19 differ from those checked on 5 December only by this unit's fragment (1,783 bytes); the three without it are byte for byte the same.

**Not covered by the harness:** Safari on a real iPhone (the harness types on Chromium; the owner's iPhone already kept the word before the revision), and keyboards that compose text (such as Japanese input). The short device check covers the real devices, and passed on both.
