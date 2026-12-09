# Release 15b · B19.1 — Search Keeps Up with Typing

Step 1 of the order agreed after Phase 15 (9 December 2026, the ledger's "order after Phase 15"): the Search keystroke-speed fix. It is its own unit so that it can come out alone. The number puts it after B19, whose bar did most of the extra work; it is a marker only (`PART H PHASE 15.2.15.1`, tag `KP151`).

- **Asked for:** step 1's brief (9 December 2026): make Search's work per keystroke genuinely faster; never relax or loosen Phase 14.1's (Part K) check `F141-UI-KEYSTROKE-UNDER-50MS`. The check is unchanged.
- **Built:** 9 December 2026 (Claude), on branch `claude/release-15b-b19-1`, from `main` `d562107f` (B13.1 live).
- **Live, 9 December 2026.** Nothing on screen changes, so there is no device round (Phase 15's delivery rules). Qualified 9 December 2026 on the owner's OK ("Yes run B19.1's two full qualification passes"): every stage and both full passes passed first time ([qa/qualify/README.md](qa/qualify/README.md#results)). Live on the owner's word ("Yes, go live"); see [Production](#production).

## Why

Phase 14.1's check types ten keys into Search (`t`, `th`, `the`, `a`, then empty, in Spells filtered by Fire and in Techniques filtered by Rank 2) at 4× CPU slowdown, and the slowest key must take under 50 ms. In group 5's qualification it sat near that limit late in its harness ([KEYSTROKE-UNDER-LOAD-INVESTIGATION.md](<../G5 — Print and About/qa/qualify/KEYSTROKE-UNDER-LOAD-INVESTIGATION.md>), and the owner's ruling, commit `e127731a`). The owner asked for Search to do less, not for the check to give.

## What was found (the live build, `616f88cb`)

Each key typed into Search's box does its work inside the input event, and two things made that work bigger than it needs to be:

1. **Search's bar (B19) made the browser lay the page out in the middle of every key.** After every draw of Search's page it looked for its scrolling panel again (a style read on each element above the page), measured the panel (its edges, padding and colour), and set the results to their top even when they were there already. Each of those makes the browser stop and lay the page out there and then. The browser's own timeline: **2 layouts and 2 style recalculations inside every key** (8 and 8 over four keys).
2. **With a filter chosen, the list was drawn twice.** Search's page (Phase 14, Part K) drew its plain list, then the filters page (Phase 14.1, Part K) cleared it at once and drew the filtered list. Typing `t` in Spells filtered by Fire put **96 rows** into the page for the 46 shown.

## What changes

Nothing on screen. Same results, same order, same count line, same bar, same place in the list.

| Per key, in Phase 14.1's check's lists | Before (`616f88cb`) | With B19.1 |
|---|---|---|
| Rows put into the page (Spells, Fire, `t`) | 96, for 46 shown | 46 |
| Layouts inside the key | 2 | 0 |
| Style recalculations inside the key | 2 | 0 |
| Time inside the slowest of the check's ten keys, 4× CPU (median of 20 runs; two rounds) | 34.2 ms, 25.9 ms | 14.4 ms, 12.7 ms |
| Time inside all ten keys (median of 20 runs; two rounds) | 255 ms, 183 ms | 92 ms, 86 ms |

**How:**
- **The list is drawn once.** When a filter the filters page knows is chosen (and its bar is shown), Search's page leaves the list to the filters page for that draw. If the filters page then does not draw it after all, Search's page draws it as before, so a list is never left empty.
- **The bar stops interrupting the key.** The panel it found is kept while it still holds Search's page. During a draw its measuring waits for the next frame, just before the browser draws the screen, unless the bar, the page or the panel is new, or the panel has just been resized, hidden or shown (then it measures at once, as before). The results are moved to their top only when the panel's own scroll events say they are not already there; the next frame checks again.

**Honest about the gain.** Part of the saving moves work out of the key into the frame that follows, where the browser lays the page out anyway. For one letter at a time the time from key to screen falls only a little (the ten keys from key to screen: 286 ms → 266 ms in the steadier round, about 7% less); the gain is real when typing fast, because several letters then share one frame, and it is what the keystroke check measures. Drawing the list once is a plain saving every time.

## How it is built

- `src/sheet/209.9999999999999999999989-feat-search-keeps-pace.js` holds the switch `SEARCH_KEEPS_PACE_ENABLED` and `KP151` (declared with `var`: the blocks below load before it and ask for it by `typeof`).
- Six marked blocks in three earlier fragments, each handing ownership back to the fragment it sits in: one in Search's page (Phase 14), three in the filters page (Phase 14.1), two in B19's fragment. One guarded seam block. Listed in [ROLLBACK.md](ROLLBACK.md).
- Nothing is saved.

## Build

| Build | SHA-256 | Bytes |
|---|---|---|
| With B19.1 (this branch) | `33ac9cd3b2fbc80e8df1d87564e907c103faa6e14b603611bea31f803f2110ea` | 17,918,876 |
| B19.1 removed (B13.1, live) | `616f88cbb8e499f62d67b57ccb2a238993a52d7c64026e13a88a61516fc547fb` | 17,910,439 |

## Light checks (9 December 2026)

- **Own harness** `qa/keeps-pace-harness.js`, ids pinned beforehand (`qa/expected-checks.json`, 16): **16/16** (`qa/run-1.log`). Its oracles are Search's own data (`SEARCH14.query`, `FACETS141.query`), rows counted from the page itself, the browser's own timeline, and B19's board words for the bar and the results' top. Development runs before it: `qa/own/dev-1` 10/15 (two harness faults: the row counter lost its records to the observer's callback, and the bar was read at the list's top, where it is not yet stuck), `dev-2` 15/15, `dev-3` 16/16 (first run of `KP-BAR-COLOUR-FOLLOWS`, pinned before it ran).
- **On the build without the unit** (`616f88cb`): **13/16** (`qa/without-unit.log`): it fails exactly `KP-SEAM`, `KP-EACH-ROW-DRAWN-ONCE` and `KP-NO-LAYOUT-WHILE-TYPING`; every check of what Search shows passes on both.
- **Breakages** `qa/breakages.py`: **10/10** (`qa/breakages.log`, logs in `qa/breakages/`). Each breaks one piece in a copy of the build and the check meant to catch it fails: no fallback draw, list drawn twice, results not moved to the top, no next-frame top check, deferred measure never run, measuring during every key, panel looked for during every key, top set during every key, no measure-at-once after a hidden/resized panel (caught by the suite's `TB-NO-SIDEWAYS-SCROLL-320`), and the switch off (fails exactly what the build without the unit fails).
- **Light set** (the 27 suite harnesses that touch Search's page, from group 5's frozen candidate list, with Release 15a A03's page-wide layout harness): **28/28 harnesses, 819/819 checks** (`qa/light-unit-33ac9cd3.out`). The first light run, on the earlier build `907712fa`, was **27/28** (`qa/light-unit-907712fa.out`): `TB-NO-SIDEWAYS-SCROLL-320` found that, after Search's panel was hidden, the window narrowed and Search shown again, the bar was measured a frame late. Fixed (a measure outside a draw makes the next draw measure at once); that harness alone then **30/30** (`qa/light/topbar-33ac9cd3/`).
- **Removal:** `qa/test-removal.py` **11/11** (`qa/removal.log`). Removing B19.1 rebuilds `616f88cb` exactly; B13.1's remover then rebuilds B13 (`d62605f8`) exactly; B13.1's remover runs with B19.1 kept and the rebuild verifies; B19's remover refuses while B19.1 is present.
- **Dependencies:** `feature-dependencies.py` (`qa/dependencies.log`): every reference to the unit's names is inside its own blocks. With the blocks' own names as search terms, the checker reads each of the six hand-back END lines as the host fragment's, because the line hands back to it; the remover takes those lines away with their blocks (A17's precedent). Exit 1 for those six lines only.
- **Removal chain registry:** B19.1 registered after B13.1; the registry's `qa/test-chain.py`: **11/11 OK** (`qa/test-chain.log`).
- **Timings** (`qa/timings/`; `pace.js` is the diagnosis script used to find the cause, not a check): the check's own ten keys, typed as the check types them, at 4× CPU on a phone-sized page; 20 runs per build; two rounds, live and B19.1 in turn, one browser at a time on a quiet machine. Medians of the 20 runs:

  | | Live, round 1 | B19.1, round 1 | Live, round 2 | B19.1, round 2 |
  |---|---|---|---|---|
  | Inside the slowest key (what the check measures; limit 50 ms) | 34.2 ms | 14.4 ms | 25.9 ms | 12.7 ms |
  | Inside all ten keys | 254.8 ms | 91.5 ms | 183.4 ms | 85.8 ms |
  | Runs of 20 with a key at 50 ms or more | 1 | 0 | 0 | 0 |
  | Key to screen, slowest key | 52.2 ms | 34.9 ms | 36.9 ms | 34.6 ms |
  | Key to screen, all ten keys | 403.4 ms | 265.3 ms | 285.7 ms | 265.9 ms |

  The live build varied more between the two rounds than B19.1 did.

## Production

**9 December 2026 · B19.1 live (Claude).** On the owner's word ("Yes, go live"), `main` was fast-forwarded from
`d562107f` to `960bb922` at 21:08:18 UTC (3 commits, no merge commit, no force).

- **Files:** all seven deployed files match the qualified build (`qa/live/files-only.json`; `qa/verify-live-files.log`).
  The deploy was current at 21:12:27 UTC, about four minutes after the push; the check's first four fetches still found
  the old page (four "waiting" lines).
  - Application `33ac9cd3…110ea`; deployed page `32413765…e1e7`, 17,925,653 bytes; service worker build
    `3fc65a6a0816e110`.
- **Harnesses:** 212 application harnesses passed **7,346/7,346** on the downloaded production files: group 5's go-live
  set (211 harnesses, 7,330 checks; its lists read from group 5's folder) and B19.1's own harness (16/16). The 27 other
  harnesses of B19.1's light set were already among group 5's 211. The three keystroke checks passed.
- **Browser/offline smoke:** **22/22**.

**Evidence:** [qa/live/live-verification.json](qa/live/live-verification.json), [qa/live/live-qa.log](qa/live/live-qa.log),
[qa/live/live-browser-smoke.json](qa/live/live-browser-smoke.json); `qa/verify-live.log`, `qa/browser-smoke.log`.

**How they ran:** `qa/verify-live.py` (group 5's script with B19.1 added) and the Older School Choices browser smoke.

The ledger, the roadmap and CLAUDE.md were updated when these records reached `main`, on the owner's word ("Yes, records to main"), with step 1's combat audit and resistance answers.
