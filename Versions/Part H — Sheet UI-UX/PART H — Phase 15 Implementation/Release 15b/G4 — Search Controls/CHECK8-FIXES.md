# Release 15b group 4: the check-8 fixes to B19, card (6 December 2026)

After the device round (all four units Accept) and the removability double-check, the owner was asked whether the two B19 faults from check 8 get fixed before qualifying. Their answer, on 6 December 2026: **"Card for the fixes"**. This is that card. Nothing is built, no application file was edited, and nothing is on `main`.

- **Board (private artifact):** https://claude.ai/artifact/7BjS748fGiX321iVdxGLT9 (slug `32166b79-86c5-4970-842c-37878a004060`), version `1796520007-17bc` (label "Round 1 card"; `db` declared, as on group 4's first board).
  - Answers save on the board, in collection `answers`: `b19top`, `b19focus`, `b19filters` and `NOTE`.
  - The page published is [mockups/CHECK8-FIXES.html](mockups/CHECK8-FIXES.html), `950a28e5…4468`. It is the board inside the skeleton the light checks open it in.
- **Pictured:**
  - "Now" is the group's build `8968c117…f384`, B08.1's commit `592b9489`, with all four units, as on the previews the owner checked.
  - Each "After" is that build with only that card's change, on a scratch copy (`qa/fix-card/make_after.py`). The project's test browser, phone 375 × 812 and laptop 1440 × 1000.

## The cards

One change per card, Now beside After, one answer each.

| # | Card (answer id) | Now → After | Recommendation |
|---|---|---|---|
| 1 | Typing in Search's bar opens the results at their top (`b19top`) | **Phone, the owner's case:** in Kakita Bushi's entry, read part way down (558 px), then "fire".<br>Now: the end of the results (620 of 620 px), on Kitsu, Moshi and Seppun Shugenja, Tengoku's Fist and the Order of Rebirth, as the owner described.<br>After: the top, "12 matches", then Agasha Shugenja.<br>**Laptop:** well down the Schools list, then "fire" typed. Now: the end (432 of 432 px). After: the top. | Approve |
| 2 | Typing in an entry keeps the box: every letter goes in (`b19focus`) | **Laptop:** in Akodo Bushi's entry (top of the list, so only the letters differ), "fire" typed one letter at a time.<br>Now: the box holds "f" (105 matches), and focus is on the page.<br>After: the box holds "fire" (12 matches), and focus stays in the box. | Approve |
| 3 | Typing in an entry keeps the list's filters (`b19filters`) | **Phone:** Weapons with Skill Kenjutsu, Katana's entry, then "blade".<br>Now: the filter is cleared, 4 matches, and the bar reads "Filters".<br>After: Kenjutsu is kept, 2 matches (Ninja-to, Parangu), and the bar reads "Filters · 1".<br>Answers: **Keep the filters** / Clear them, as now / Change it. | Keep the filters |

- **Card 3 is the code review's finding 11.** It was put to the owner on the checklist and got no answer. Card 2's fix decides it: it leaves the entry through the entry's own Back, which keeps the filters, as typing on the list already does. "Clear them, as now" keeps today's clearing (`make_after.py --clear`).
- **The trade-off is on the card.** A word outside the filter then finds nothing until the filter is cleared. "yari" with Kenjutsu gives "No matches." from an entry with the fix, the same as typing on the list today. Today, from an entry, it gives 2 matches.

## The faults and the fixes as tried

Both fixes live inside B19's own input listener, in B19's fragment `209.999999999999999999994-feat-search-bar.js` under marker `PART H PHASE 15.2.15`. No other unit's file is touched, so each unit's removability is unchanged.

### Scroll (card 1)

B19's bar keeps the box in reach at any depth. Typing never moved the page: neither Phase 14's own listener nor `SEARCHPAGE14.open` scrolls. So the results opened wherever the page was.

**Fix:** after the text changes, Search's scroller goes to its top. Where `open()` is still used, the top is set again once it has finished, because showing the Search tab restores the list's place. That covers an entry without a Back, and the scroll fix used without the focus fix.

### Focus (card 2)

The cause given on 5 December was `CL11.open`. That was wrong, and `DEVICE-CHECKS.md` now carries the correction.

A first try left the entry through its Back instead of `open()`, and focus was still lost after "f". The real cause:
1. Inside an entry, Phase 14's `render` sets `input.hidden = true`.
2. Phase 14's own input listener runs before B19's and draws the page with the entry still open.
3. That hides the focused box until B19's `sync` shows it again, and in the meantime the browser takes focus off it.

**Fix:** a capturing `input` listener on the bar, which runs before Phase 14's listener on the box. It:
- leaves the entry first, through the entry's own Back (`closeDetail`);
- puts back the typed text and caret, because the close redraws the box with the old words.

Phase 14's listener then draws the results with no entry open, so the box is never hidden. On the owner's iPhone the whole word went in, so Safari may not drop focus. Chromium (Edge) does.

### The two fixes together

On its own, the focus fix returns to the list's place, as "‹ Back" does. From Kakita Bushi, well down the list, the results then open at their end (432 of 432 px on the laptop; `cards.json`, `c2kakita`). With card 1 they open at their top. So **card 2 needs card 1**, which card 2's last line says.

### Probe results

`qa/probe-check8.cjs` was run with keys typed one at a time, 400 ms apart, on each scratch page. The pages are from `make_after.py`, made from the group build:
- both fixes: `cdff790f…4bf2`;
- `--no-focus`: `8135bef5…552b`;
- `--no-scroll`: `744506e0…8164`;
- both, with the filters cleared: `5ce574e3…c317`.

| Page | A: from Kakita Bushi's entry | B: well down the list | C: from Search's start |
|---|---|---|---|
| Group build (Now, `qa/probe-check8.out`) | box "f", focus on the page; phone 745 px, laptop 102 px | "fire"; the end (phone 620/620, laptop 432/432) | "fire"; phone 620 px, laptop 0 |
| Scroll fix only | box "f", focus on the page; top (0) | "fire"; top | "fire"; top |
| Focus fix only | "fire", focus kept; the end (phone 620/620 on Kitsu, Moshi, Seppun Shugenja: the owner's view) | "fire"; the end | "fire"; phone 620 px |
| Both | "fire", focus kept; top | "fire"; top | "fire"; top |

**The existing checks on the page with both fixes** (`qa/fix-card/both-fixes-run.log`): the four units' own harnesses B19 16/16, B07 17/17, B08 18/18 and B08.1 21/21, and the light set **24/24 harnesses, 742/742**, the same counts as on the group build. Nothing already checked changes. None of these checks types key by key from an entry, which is why the revision adds its own.

## Reproduction (`qa/fix-card/`)

| File | What it does |
|---|---|
| `make_after.py` | A scratch copy of the group build with B19's listener changed. It asserts the source page's hash and changes exactly one block. Flags: `--no-scroll`, `--no-focus`, `--clear`. |
| `cards.cjs` → `cards.json` | The 8 pictures and every value the card quotes. Card 2 is pictured from Akodo Bushi; the Kakita Bushi measurement for the focus fix alone is `c2kakita`. |
| `build_board.py` | The board, from group 4's template (`../mockup/board-template.html`). It asserts the measured values the words quote. |
| `board-checks.json` | `../mockup/check-board.cjs` with `FOCUS=#b19filters`: 3 cards, 8 pictures, phone (touch) and laptop, light and dark. No page errors, no failed loads, no sideways scroll, every picture loaded (pass). |

Commands, from this folder, with `<scratch>` outside the repository:

```sh
python -X utf8 qa/fix-card/make_after.py <group build> <scratch>/scroll-only.html --no-focus
python -X utf8 qa/fix-card/make_after.py <group build> <scratch>/focus-only.html --no-scroll
sh qa/mockup/run.sh qa/fix-card/cards.cjs <group build> <scratch>/scroll-only.html <scratch>/focus-only.html <scratch>/cards
python -X utf8 qa/fix-card/build_board.py <scratch>/cards <scratch>/CHECK8-FIXES.html
FOCUS='#b19filters' sh qa/mockup/run.sh qa/mockup/check-board.cjs <scratch>/CHECK8-FIXES.html <scratch>/check
```

## If approved: the build

The build is a B19 revision on its own branch, off this one. It would:
- change the listener in B19's fragment as tried here, following card 3's answer;
- add checks to B19's own harness that type key by key and read the scroll position and focus, which the old `page.fill` check could not;
- add a check that from an entry the list's filters are kept, or cleared, as answered;
- re-run each unit's own harness, the light set, the removal test and the removal matrix's stage check;
- publish a preview and a short device check, then qualification on the owner's word.

## The owner's answers

Read from the board's `answers` collection on 6 December 2026, after the owner's word "I've answered". No notes.

| Card | Answer | Saved (UTC) |
|---|---|---|
| `b19top`, the results open at their top | **Approve** | 13:00:20 |
| `b19focus`, every letter goes in from an entry | **Approve** | 13:00:27 |
| `b19filters`, typing from an entry keeps the list's filters | **Keep the filters** | 13:00:35 |

All three as recommended, so the revision is built as tried on `both.html` (no `--clear`): B19 revision 1, recorded in [B19's README](<../B19 — Search's Bar at the Top/README.md>).

**Built** the same day as planned above: commit `9d7086f5`, build `099e5041…24fb` (17,887,824 bytes), preview branch `claude/release-15b-b19-check8`. B19's harness 21/21 with five new key-by-key checks, the group's own harnesses and the light set passed, and every removal check passed. The short device check is the Claude Doc [15b Group 4 B19 Revision 1 Device Check](https://claude.ai/artifact/8jcC2BtoKYNNUjJ1dpabU5).
