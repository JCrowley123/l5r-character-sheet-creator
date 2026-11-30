# Release 15b · G3 Reference text: reproduction on the live sheet

30 November 2026 (Claude).

- **Build.** Application `92dbe6531e6c386f197380a71bcfe3664c562b145970ee4edbd9bb28af713e82`, 17,822,452 bytes: `Versions/Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability/l5r-character-sheet.html` in the worktree `release-15b-g3-f04a51`, branch `claude/release-15b-g3-f04a51`, cut at `4dadac7c` (`origin/main`, B18 live; checked after `git fetch` on 30 November).
- **Browser.** Chromium from the project's QA tools (`PLAYWRIGHT_BROWSERS_PATH=C:/Users/jcrow/l5r-qa-tools/ms-playwright`, `NODE_PATH=C:/Users/jcrow/l5r-qa-tools/node_modules`, `PYTHONUTF8=1`, `NODE_OPTIONS` unset), one browser job at a time, with the suite's two preloads (the navigation budget and the splash test switch) through `qa/mockup/run.sh`. Phone 375 × 812, touch, scale 2; laptop 1440 × 1000, scale 2.
- **Test character.** The audit's dense Kuni Shugenja (A03's `a03-fixtures.json`, `dense`), renamed "G3 Kuni Shugenja", imported from a file as a player would. Search was opened on a blank sheet.
- **Status.** Scratch evidence, not qualification. Native Safari was not used. No page errors in any run (`cards.json` `errors` is empty; the probes' error lists are empty).

## Scripts and results (`qa/mockup/`)

| File | What it does |
|---|---|
| `common.cjs` | Paths (found from `build.py`), the dense character, opening the sheet, tab and mode switches |
| `probe.cjs` → `probe.json` | Read-only: the Clan & School page's blocks, text and heights in Manage and Play, both sizes; the three Search places; every Search citation with a page range |
| `probe-wide.cjs` → `probe-wide.json` | Read-only, the sheet-wide question: every `.hint` and the School paragraph on every page in both modes (phone); every Search record showing an old name; each Advanced School's and Alternate Path's gate against Search's text |
| `special.cjs` | Read-only: the Advanced Schools' `special` keys and the gapped Paths' `requires` (for the B11.1 wording) |
| `proposals.cjs` | Each "after", drawn in the page: B06's line and i (the sheet's `.adv-config-info` and `populateInfoOverlay`), B10's tag removed from the shown text, B11's and B11.1's Requirements text, B16's range moved into the link (same button and listener), and the book-on-shelf state drawn by answering `LIB13.bookFor` for any book |
| `cards.cjs` → `cards.json` | The board's 41 pictures and every value quoted on it |
| `board-template.html`, `build_board.py` | The board (B18 round 3's template, approved look), pictures as WebP (phone ≤ 640 px wide, laptop ≤ 1200 px) |
| `check-board.cjs` → `board-checks.json` | Light checks of the board file |

The PNG captures and the test character files are in the session notes folder (`g3-15b-mockup-evidence/`), not in the repository.

## What was measured

**B06 (phone unless stated):**

| | Now | After |
|---|---|---|
| Instruction, Manage | two sentences, 66 px (laptop 35 px) | "Choose, then Apply each. Apply fills in Traits, Honor, Skills and Outfit, and asks before it replaces anything." |
| Instruction, Play | the same two sentences | none |
| School paragraph | 184 px (laptop 74 px) | one line with its i, 44 px |
| Card, Manage | 878 px (laptop 514) | 845 px after card 1; 705 px after both (laptop 496, 467) |
| Card, Play | 788 px | 698 px after card 1; 558 px after both |
| The i | — | read aloud "Kuni Shugenja information"; opens the information window titled "Kuni Shugenja", subtitle "Core Rulebook p.107", with Benefit, Honor, Skills, Outfit, Techniques and the description |

Other pages' instructions shown in Play (card 6), phone: Skills 99 px and 50 px; Advantages & Disadvantages 83 px; Identity 87 px, 33 px (Advanced Schools pointer) and 70 px; Rings & Traits 33 px; Spell Slots 33 px (a play instruction); Techniques 17 px and 45 px (Kiho).

**B10:** searching "Fill the Emptiness" finds "Fill with Emptiness"; "Enticing the Dance of Flame" finds "Enticing Dance of the Flame". Meta today "Spell · Void · Mastery 4 · Formerly Fill the Emptiness" and "Spell · Fire · Mastery 2 · Formerly Enticing the Dance of Flame"; after, "Spell · Void · Mastery 4" and "Spell · Fire · Mastery 2". Old-name records across Search: these two only (the probe's third hit, Kiho "Rest, My Brother", matched the word "previously" in its text, not a tag).

**B11:** Requirements today "Awareness 5; Intelligence 5; Perception 3; Courtier 6; Etiquette 5; Sincerity 5; Stealth 4; Blackmail (Advantage); Dark Secret (Disadvantage)"; after, "… Blackmail on 4 different people (Advantage); Dark Secret (Disadvantage)". The gate on a blank character: "… the Dark Secret Disadvantage, Blackmail on 4 different people (0 recorded)". The record's citation "Core Rulebook pp.249-250".

**B16:** today the link is "Core Rulebook pp.249" (spoken "Core Rulebook pp.249, not in your Library") followed by the text "-250"; after, "Core Rulebook pp.249-250" (spoken "Core Rulebook pp.249-250, not in your Library"). The tap's question, before and after: "Core Rulebook is not in your Library. Add the PDF of your copy, and this link opens it at p.249. Not now / Add book". Scorpion Weaponmaster: "Strongholds of the Empire pp.152" + badge + "-153" (three lines on a phone) → one link and the badge. Page-range citations in Search: 46 of 1,559 records' citations and technique notes (35 Paths, 6 Advanced Schools, 3 Ancestors, 2 Techniques).

**B11.1:** the 23 entries and their wording are in [MOCKUP.md](MOCKUP.md); each entry's Search Requirements today are in `cards.json` (`wide.b11`).

## Board checks

`board-checks.json`: the board file (860,919 bytes, 7 cards, 41 pictures) at 375 × 812 (touch) and 1280 × 900, light and dark: no page errors, no failed loads, no sideways scroll (375/375, 1280/1280), 41 of 41 pictures loaded, 7 answers. After publishing, the board's `answers` collection was read once: empty.

## Book pages

One extract, for B11 (see MOCKUP.md, "Book check"): Core Rulebook printed pp.146 and 249–250, to a scratch folder deleted straight afterwards. Every other page reference is the one the sheet already records.
