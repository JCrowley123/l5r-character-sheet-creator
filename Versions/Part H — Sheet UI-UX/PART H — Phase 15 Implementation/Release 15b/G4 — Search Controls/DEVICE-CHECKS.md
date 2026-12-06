# G4 device checks — mirror

5 December 2026 (Claude). In the owner's default checklist style (1 December): one preview per unit, compared with the one before; each unit's preview link at the start of its section; a numbered table of checks (numbered across the group) with Pass / Fail / Not run per device and a Comments column after Laptop Edge; a decision per unit (Accept / Revise / Remove); Comments at the end.

**The owner's checklist** is the Claude Doc [15b Group 4 Device Round Checklist](https://claude.ai/artifact/BB1jg7ATio4933v5ktreuu). This file mirrors it; the owner's results are recorded here, verbatim, when they come.

**Test character:** none needed. Search reads the books, not a character, so every check works on a preview with no character open.

| Unit | Preview | Compared with | Checks |
|---|---|---|---|
| B19 Search's bar at the top | [claude-release-15b-b19-r1](https://claude-release-15b-b19-r1.l5r-character-sheet-creator.pages.dev/) | [the live app](https://l5r-character-sheet-creator.pages.dev/) (group 3) | 1–11 |
| B07 "Filters" in Search's bar | [claude-release-15b-b07](https://claude-release-15b-b07.l5r-character-sheet-creator.pages.dev/) | B19 preview | 12–19 |
| B08 More filters | [claude-release-15b-b08](https://claude-release-15b-b08.l5r-character-sheet-creator.pages.dev/) | B07 preview | 20–28 |
| B08.1 All, Clans or Families | [claude-release-15b-b08-1](https://claude-release-15b-b08-1.l5r-character-sheet-creator.pages.dev/) | B08 preview | 29–36 |

Each preview also contains every unit before it, so the last one shows the whole group. Rows marked (optional) can be left blank. A row that names one device: mark the other Not run.

## The owner's results (5 December 2026)

Read from the doc on 5 December (revision 377). Every check is marked **Pass** on both the iPhone (Safari) and the laptop (Edge), 36 of 36 on each, including check 10 on the laptop and check 11 on the iPhone, which the doc said to mark Not run. **Decision: Accept** for all four units: B19, B07, B08 and B08.1. Nothing was written in reply to the code review's question (finding 11).

One comment, on check 8 (verbatim):

> I have noticed that when I was in a record for example kakita bushi and I then searched fire I did leave Kakita bushi and ended on the search results as expected.
>
> However I expected to be at the top of the search results instead I was at the bottom looking at Seppun shugenja, tengoku’s fist, the order of rebirth etc

The owner's message in the session (verbatim):

> I have ran all tests and they pass
>
> I am happy to accept these changes and move on
>
> But before we do please double check that any and all of these units can cleanly and surgically removed
>
> I am not 100% certain if I like them and so may want to remove them later especially the units related to filters

How they are read (Claude). Nothing has been changed yet.

- **Check 8's comment belongs to B19, and the probe reproduces it** (`qa/probe-check8.cjs`, `qa/probe-check8.out`; group build, keys typed one at a time, 400 ms apart). When you type in the bar's box, the results open at whatever scroll position the page already had.
  - On the phone, Kakita Bushi's entry was read 500 px down. Typing gave the results 745 px down.
  - Well down the Schools list (3,245 px), typing "fire" left the results at their very bottom (620 of 620 px).
  - B19's bar keeps the box on screen at any depth, so a new search can now start from far down the page. Neither Phase 14's `open` nor its own typing moves the page; only the bar's Home goes to the top.
- **A second fault on the same path, found by the same probe and not in the comment.** From an entry, the first letter leaves the entry, and then the box loses focus. In the test browser (Chromium, the engine Edge uses) this happens at both phone and laptop size.
  - After "f", focus was on the page itself, so "ire" went nowhere: typing "fire" from an entry searched for "f".
  - **Cause, corrected 6 December** (the first reading blamed `SEARCHPAGE14.open` and `CL11.open`; leaving the entry without `open` still lost focus). Inside an entry Phase 14 hides its own box, and B19 shows it in the bar. Phase 14's own input listener runs first and draws the page with the entry still open, which hides the focused box for a moment; the browser takes focus off it before B19 shows it again. See `CHECK8-FIXES.md`.
  - On the owner's iPhone the whole word went in (their results were for "fire"), so Safari may not do this. The first reading's "would likely close the keyboard" is withdrawn.
- **Why check 8 passed and B19's harness did not catch either fault.** Check 8 passes as written, because the entry is left. B19's harness fills the box with "fire" in one go (`page.fill`), so focus loss after the first key cannot show, and the harness never reads the scroll position.
- **Next:** both are B19's to fix, so a B19 revision, with a card first (one change per card). Only on the owner's word.
- **The owner's word (6 December): "Card for the fixes".** The card is published: `CHECK8-FIXES.md`.

## The checks

### B19 · Search's bar at the top

Preview: [claude-release-15b-b19-r1](https://claude-release-15b-b19-r1.l5r-character-sheet-creator.pages.dev/), compared with [the live app](https://l5r-character-sheet-creator.pages.dev/). Open Search.

| # | Check |
|---|---|
| 1 | On Search's start, the bar at the top holds the search box alone (no Back, no Home) |
| 2 | Open Schools: the bar holds "‹ Back", the search box and "Home" on one row; the page's own "‹ All categories" is not shown |
| 3 | Scroll down the list: the bar slides away; scroll up a little: it comes back |
| 4 | Scroll well down and open an entry: the bar is there at once, without sliding, and the search box shows in the entry |
| 5 | "‹ Back" from the entry: back to the list, at the place you left |
| 6 | "‹ Back" from the list: all categories. Type a search, then "‹ Back": Search's start |
| 7 | "Home" from deep in a list or an entry: Search's start, at its top, with the box cleared |
| 8 | In an entry, typing in the search box leaves the entry for the results |
| 9 | While scrolling, nothing of the list shows above or beside the bar: it is flush with Search's top and sides |
| 10 | iPhone: "‹ Back" and "Home" never bring up the keyboard (on the laptop: Not run) |
| 11 | Laptop: Tab reaches "‹ Back", the box and "Home", and the bar stays shown while one of them has focus (on the iPhone: Not run) (optional) |

**Decision:** Accept / Revise / Remove

From the code review (finding 11), for your Comments if you have a view: typing in the box from inside an entry opens the results afresh, so a list's filters are cleared; typing on the list itself keeps them.

### B07 · "Filters" in Search's bar

Preview: [claude-release-15b-b07](https://claude-release-15b-b07.l5r-character-sheet-creator.pages.dev/), compared with [claude-release-15b-b19-r1](https://claude-release-15b-b19-r1.l5r-character-sheet-creator.pages.dev/). Open Search, then Weapons.

| # | Check |
|---|---|
| 12 | In Weapons, the bar reads "‹ Back", the search box, "Filters", "Home", on one row |
| 13 | Tapping "Filters": the list's filters (Skill, Type) open on a row under the bar's row; the list does not jump |
| 14 | Choose a Skill: the list narrows, and the button reads "Filters · 1" |
| 15 | Scroll down with the filters open: they slide away with the bar and come back with it, still open |
| 16 | Tap "Filters" again: they close and are back at the top of the list, still set |
| 17 | Open an entry from the filtered list, then "‹ Back": the filters are closed and the list is still filtered |
| 18 | No "Filters" on Search's start, in a search across categories, or in an entry |
| 19 | Laptop: with the filters open, Escape closes them (on the iPhone: Not run) |

**Decision:** Accept / Revise / Remove

### B08 · More filters

Preview: [claude-release-15b-b08](https://claude-release-15b-b08.l5r-character-sheet-creator.pages.dev/), compared with [claude-release-15b-b07](https://claude-release-15b-b07.l5r-character-sheet-creator.pages.dev/). Open Search.

| # | Check |
|---|---|
| 20 | Advantages: the filters read Type and "More filters ▾" side by side, the same height; no Cost on the first row |
| 21 | Tap "More filters": it reads "▴" and Cost appears on a row of its own underneath, with its counts; tap again: it shuts |
| 22 | Choose Type Social and Cost 3 points: 8 entries, as on the B07 preview. With the box shut, the button reads "More filters · 1" and is outlined |
| 23 | "Clear filters" clears both; the button reads "More filters" |
| 24 | Weapons: Skill and "More filters"; inside it, "Item type: any" (Arrow, Weapon). Skill's names are as before |
| 25 | Disadvantages (Value inside) and Ancestors (Cost inside) work the same way |
| 26 | Open the box, open an entry, "‹ Back": the box is still open. Go to another list and back: it starts shut |
| 27 | Through "Filters" in Search's bar, "More filters" and its box go with the filters |
| 28 | The button is drawn like the select beside it: the same font, border, corners and height |

**Decision:** Accept / Revise / Remove

### B08.1 · All, Clans or Families

Preview: [claude-release-15b-b08-1](https://claude-release-15b-b08-1.l5r-character-sheet-creator.pages.dev/), compared with [claude-release-15b-b08](https://claude-release-15b-b08.l5r-character-sheet-creator.pages.dev/). Open Search, then Clans & Families.

| # | Check |
|---|---|
| 29 | Above the Clan filter, three buttons joined in one box: "All (93)", "Clans (25)", "Families (68)"; All is filled |
| 30 | Tap "Families": only the Families (68 entries), "Families" filled, and "Clear filters" appears |
| 31 | With Families chosen, choose the Clan Crab: only the Crab Families; each Clan option's number counts its Families |
| 32 | Type in the search box (e.g. "Crab"): the three buttons' numbers follow |
| 33 | "Clear filters": back to All, with the Clan filter cleared |
| 34 | Choose Families, open a Family, "‹ Back": still Families. Go to another list and back: All |
| 35 | Every button's words show in full ("Families (68)" not cut) |
| 36 | Through "Filters" in Search's bar, the three buttons go with the filters; with Families chosen it reads "Filters · 1" |

**Decision:** Accept / Revise / Remove

## Comments

The owner's, verbatim, are in "The owner's results" above.

## The build stage (5 December 2026)

Built on one branch, stacked unit by unit on group 3 as live (`main` `50c0e461`; `main` `c9e3e90b`, group 3's check tidy-ups, merged in after B07), after the owner's "Build here". Each unit's commit is pushed as its own preview branch. Nothing is on `main`.

| Unit | Marker | Preview branch | Commit | Build | Own harness (without) | Removal |
|---|---|---|---|---|---|---|
| B19 | 15.2.15 | `claude/release-15b-b19-r1` | `92196353` | `2fc4e158…6a48` | 16/16 (3/16) | 10/10 |
| B07 | 15.2.16 | `claude/release-15b-b07` | `11c2cdec` | `0bff9de7…5427` | 17/17 (5/17) | 10/10 |
| B08 | 15.2.17 | `claude/release-15b-b08` | `6ac919f8` | `90eb6d96…78b9` | 18/18 (4/18) | 10/10 |
| B08.1 | 15.2.17.1 | `claude/release-15b-b08-1` | `592b9489` | `8968c117…f384` | 21/21 (6/21) | 10/10 |

- `claude/release-15b-b19` already exists on the remote from group 3's round, on a line this branch does not continue, so B19's preview branch is `-b19-r1`. Nothing was force-pushed.
- **On the group's build** (`8968c117…f384`): the light set (the 23 suite harnesses that touch Search's page, with Release 15a A03's page-wide layout harness) **24/24 harnesses, 742/742 checks** (`qa/light-g4.out`); the four own harnesses 16/16, 17/17, 18/18, 21/21 (`qa/own-g4.out`); the removal chain registry's test **11/11 OK** (`qa/test-chain-g4.log`).
- **Code review** (read-only, the group's diff against `c9e3e90b`): `qa/code-review.md`. Ten questions checked, three low findings recorded; nothing needed a change. Finding 11 is under B19's checks above as a question.
- **Previews** (Cloudflare, one per branch): each preview's page, service worker, manifest and icons match its branch's committed build byte for byte (`qa/preview-files.log`, `qa/preview-files-2.log`). On B08.1's preview, which carries all four units, the group's four harnesses and the light set passed on the deployed files: **28 harnesses, 814/814 checks** (`qa/preview-b08-1.log`, `qa/hosted-preview/claude-release-15b-b08-1/`). B07's and B08's previews deployed after the checker's first wait had run out (it now also waits while a new branch's address answers 404), and B08's only after its branch was deleted and pushed again on the same commit at 13:47 UTC: 45 minutes after the first push it was still 404, while the commit built cleanly here (`build.py`, page `d821a86b…`, the bytes the preview then served).
- **Dependencies:** B07 depends on B19 (declared; B19's remover refuses while B07 is present). B08 and B08.1 depend on neither, nor on each other. All four depend on Search (Phase 14) and its facets (Phase 14.1), whose removers refuse while they are present; declared in both ROLLBACK files of each pair.

## B19 revision 1: the short device check (6 December 2026)

After the owner's answers on the check-8 card (`CHECK8-FIXES.md`: Approve, Approve, Keep the filters), B19 revision 1 was built (B19's README, "Revision 1"). **The owner's checklist** is the Claude Doc [15b Group 4 B19 Revision 1 Device Check](https://claude.ai/artifact/8jcC2BtoKYNNUjJ1dpabU5), in the owner's default style; this section mirrors it. No character is needed.

| Unit | Preview | Compared with | Checks |
|---|---|---|---|
| B19 revision 1, typing in Search's bar | [claude-release-15b-b19-check](https://claude-release-15b-b19-check.l5r-character-sheet-creator.pages.dev/) (branch `claude/release-15b-b19-check8`; Cloudflare cuts the address to 28 characters) | [claude-release-15b-b08-1](https://claude-release-15b-b08-1.l5r-character-sheet-creator.pages.dev/) (the group as accepted) | 1–6 |

| # | Check |
|---|---|
| 1 | Your check-8 case. Open Schools, scroll well down, open Kakita Bushi and read part way down. Scroll up a little so the bar shows, tap the box and type "fire". All four letters go in, and the results open at their top: "12 matches", then Agasha Shugenja |
| 2 | Open Schools and scroll well down the list (no entry open), then type "fire" in the bar's box. The results open at their top |
| 3 | Open Akodo Bushi's entry, tap the box and type "fire". All four letters go in and the cursor stays in the box (before the revision, Edge kept only the "f") |
| 4 | Weapons: "Filters", choose Skill Kenjutsu, then open Katana's entry and type "blade". 2 matches (Ninja-to, Parangu), and the bar reads "Filters · 1" |
| 5 | Still with Kenjutsu chosen, open Katana again and type "yari". "No matches.", the same as typing "yari" on the filtered list. Then "Filters", "Clear filters": Yari and Nage-yari |
| 6 | Unchanged: in any entry, the bar's "‹ Back" returns to the list where you left it, and "Home" goes to Search's start at its top |

Each check has Pass / Fail / Not run for the iPhone (Safari) and the laptop (Edge), and a Comments column; a **Decision** (Accept / Revise / Remove) follows the table, and Comments end the doc.

### The owner's results

Read from the doc on 6 December (revision 18). All six checks are marked **Pass** on both the iPhone (Safari) and the laptop (Edge), 6 of 6 on each. **Decision: Accept.** Nothing was written in the Comments. In chat the owner said: "I have ran the tests / All pass and I have marked them as so".
