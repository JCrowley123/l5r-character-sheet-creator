# Release 15b · G4 Search controls: mock-ups and the owner's answers

5 December 2026 (Claude), started from the session that drew group 3's boards. Mock-ups only: nothing is built, no application file was edited, and nothing is on `main`. B19's paused branch was not resumed or rebased.

- **Board (private artifact):** https://claude.ai/artifact/8vkk888HJQK2c52JFQYiwQ (slug `4031592b-5744-4eb5-881c-028a2c8c57df`), version `1796436574-b772` (label "Round 1 board"). It declares the `db` capability only; answers save on the board (collection `answers`: `b07b19`, `b07filters`, `b07top`, `b08cost`, `b08skill`, `b08item`, `b08clans`, `b08keep` and `NOTE`). The store was empty after publishing. A copy is [mockups/G4-MOCKUPS.html](mockups/G4-MOCKUPS.html); the page published is that copy inside the skeleton `qa/mockup/check-board.cjs` opens it in.
- **Live sheet pictured:** `main` `50c0e461` (group 3 live), application `598a70f005d824325bcaa6c8d276117bd3397a2c1a06f500e0aa94104fc3a727`, opened from the file in the project's test browser. B07, B19 and every "after" are drawn in that browser only.
- **Answered 5 December 2026 (02:16–02:19 UTC), no notes:** B19's bar is B07's answer; Filters in the bar approved; "↑ Top" left out; Cost into More filters, Item type, All / Clans / Families and the kept behaviour approved; Skill's names kept as they are. See [The owner's answers](#the-owners-answers). Nothing is built; building needs the owner's word.

## Where the group comes from

- **Group and order:** the 15b work order approved on 20 November 2026 (https://claude.ai/artifact/WqezEhpZ2mYS76kXD96WiP): group 4 is B07 and B08, behaviour tier (a 4× CPU screen at qualification), estimated 28 (20–42) weekly points.
- **The findings:** the audit's B07 and B08 ([AUDIT.md](<../../PART H — Phase 15 UI Consistency Audit/AUDIT.md>), about lines 348 and 360), from the owner's notes FT-17 and FT-18 (9 October) and FT-25 to FT-27 (10 October) in the roadmap's REVIEW LATER sections.
- **B19:** Search's bar at the top, from the owner's device-round note of 1 December; approved at group 3's round 3 on 3 December as card `s14nav2` ([G3 MOCKUP.md](<../G3 — Reference Text/MOCKUP.md>), rounds 2 and 3, the owner's note verbatim); built on `claude/release-15b-b19` (WIP `79a015ad`, on B06.1 revision 0) and paused on the owner's word ("Not yet"), with one Search Focus on Close timing failure open that shows only in the full run ([G3 HANDOVER.md](<../G3 — Reference Text/HANDOVER.md>)). If it is resumed, its remover's and removal test's predecessor becomes `598a70f005d824325bcaa6c8d276117bd3397a2c1a06f500e0aa94104fc3a727`.
- **The board's rules (the owner's):** one change per card, Now beside After, one answer each (B18, 25 November); real pictures of the live build at phone and laptop size; plain words; one name per job sheet-wide; keep play information in view; the 5 November concern about bars that never go away on a phone (answered for B19 by hiding while scrolling down).

## Today's build, read first

`qa/mockup/probe.cjs` → `probe.json` (read-only, phone 375 × 812 and laptop 1440 × 1000, no page errors):

| | Today (5 December) |
|---|---|
| **Search's top** | Every category opens with the heading "Search", the box, "‹ All categories" with the category's name, the filters and the count: **254 px** on a phone before the first entry (the first entry at 299 px of 812). Search scrolls inside the Characters screen's panel (767 px tall under the 45 px tab row, 16 px padding). Lists run to 4,676–5,114 px. Once scrolled, the box, "‹ All categories", the filters and the count are all off screen; the sheet's scroll-to-top button does not show in Search. |
| **The filters** | Native selects, two to a row on a phone (168 px each), "Clear filters" under them while any is on. Advantages: Type, **Cost**. Disadvantages: Type, **Value**. Ancestors: Clan, **Cost** (the only lists with a cost filter). Weapons: **Skill** (13 Skills, 48 weapons) and **Type** (Weapon 48, Arrow 5; arrows have no Skill). Clans & Families: Clan only, over **25 Clans and 68 Families** in one list. Spells has three filters (two rows on a phone). |
| **B19 (paused)** | Not in the live build. Drawn here as round 3 drew it: 61 px on a phone, flush under the tab row, sliding away while scrolling down. |

## The cards as proposed

Eight cards. Card 1 settles B07 against B19 first; B07's two extras then have a card each, so each change has its own answer.

| # | Card (answer id) | Unit | Now → After | Recommendation |
|---|---|---|---|---|
| 1 | B19's bar is B07's answer: one bar at the top of Search (`b07b19`) | B07 and B19 | Three pictures deep in the Schools list: today (nothing in reach), B07 as the audit proposed it (a region that stays: "‹ All categories" with "Schools", the box, "Filters", "↑ Top"; **105 px** on a phone, always shown, lists only), B19 as approved (**61 px**, "‹ Back", the box, "Home"; slides away while scrolling down; works in an entry too). Also shown: both while scrolling down, and both near the end of an entry. Answers: **B19's bar is B07's answer** / B07 as audited instead / Keep them apart / Something else. | B19's bar is B07's answer |
| 2 | Search's bar gets a Filters button that opens the list's filters (`b07filters`) | B07 into B19 | Deep in Weapons: B19 as approved → "Filters" between the box and "Home" in a list that has filters; tapped, the list's own filters (same counts) open under the bar; tapped again, they close. The box narrows on a phone **209 → 143 px** (the hint "Search Weapons" is cut short until you type); laptop 594 → 528 px. | Approve |
| 3 | Search's bar gets "↑ Top", back to the top of the list (`b07top`) | B07 into B19 | With Filters and "↑ Top" a phone leaves the box **80 px** (about five letters). Back and Home already leave a long list without scrolling, the bar returns on scrolling up, and card 2 puts the filters in the bar. | Leave it out |
| 4 | Cost moves into "More filters" (`b08cost`) | B08 | Advantages: Type and Cost side by side → Type and "More filters ▾" in Cost's place; tapped, Cost appears under them, unchanged. The same for Disadvantages' Value and Ancestors' Cost. The top stays the same height. | Approve |
| 5 | Weapons' Skill filter names the kind of weapon (`b08skill`) | B08 | Skill becomes the filter for the kind: four Skills add the kind, taken from the weapons each covers in the sheet: "Kenjutsu — swords", "Kyujutsu — bows", "Jiujutsu — unarmed", "Ninjutsu — thrown weapons, blowguns"; the other nine name it already (table on the card). On a phone a chosen one is cut short in the box ("Kenjutsu — sw…"); the list shows it in full. | Approve |
| 6 | Weapon or Arrow becomes "Item type", in More filters (`b08item`) | B08 | Weapons: Skill and Type side by side → Skill and "More filters ▾"; inside, "Item type: any" (Arrow 5, Weapon 48). | Approve |
| 7 | Clans & Families can show All, Clans or Families (`b08clans`) | B08 | Three buttons above the Clan filter: All (93), Clans (25), Families (68); opens on All; Families shows the 68 Families (pictured). The Clan filter still narrows it; the button numbers follow it. | Approve |
| 8 | Filters still combine, count and clear as they do today (`b08keep`) | B08 | Advantages, Social with 3 points: 8 entries before and after; "Clear filters" clears all, those inside More filters too; a filter on inside More filters shows on its button ("More filters · 1"). | Approve |

How the proposals respect the owner's rules:

- **One bar, and one that goes away.** Card 1 recommends one bar (B19's) rather than B07's region, which would be 105 px that never goes away on a phone; the extras are offered one at a time, and "↑ Top" is recommended against because it would leave the box 80 px wide.
- **One name per job.** "Filters" (the bar) opens the list's filters; "More filters" (inside them) shows the less-used ones; "Clear filters" is unchanged. Weapons' "Type" becomes "Item type" so it is not read as the kind of weapon, which Skill now names.
- **Nothing lost.** Cost, Value and Weapon/Arrow keep every option and count; combinations, counts and Clear filters are as today (card 8).

### Reproduction (`qa/mockup/`)

| File | What it does |
|---|---|
| `common.cjs`, `run.sh` | Group 3's helpers and runner (the project's QA Chromium, phone 375 × 812 touch scale 2, laptop 1440 × 1000 scale 2) |
| `probe.cjs` → `probe.json` | Read-only: each filtered category's filters, options and counts, the page's parts and heights, what stays in view once scrolled; Weapons by Type and Clans & Families by kind |
| `cards.cjs` → `cards.json` | The 39 pictures and every value the board quotes. B19's bar is drawn as group 3's `cards-r3.cjs` drew it (flush with the panel's edges); B07's region, the bar's Filters and "↑ Top", More filters, the Skill kinds, Item type and All / Clans / Families are drawn from Search's own parts |
| `build_board.py` | The board, from group 3's approved template; asserts the measured values the words quote |
| `check-board.cjs` → `board-checks.json` | Light checks: 8 cards, 39 pictures, at 375 × 812 (touch) and 1280 × 900, light and dark: no page errors, no failed loads, no sideways scroll, every picture loaded (pass) |

Commands, from this folder:

```sh
sh qa/mockup/run.sh qa/mockup/probe.cjs <scratch>/probe
sh qa/mockup/run.sh qa/mockup/cards.cjs <scratch>/cards
python -X utf8 qa/mockup/build_board.py <scratch>/cards mockups/G4-MOCKUPS.html
FOCUS='#b07b19' sh qa/mockup/run.sh qa/mockup/check-board.cjs mockups/G4-MOCKUPS.html <scratch>/check
```

## Recorded, not proposed

- The Cost and Value options say "1 points" where "1 point" is meant (Advantages, Disadvantages, Ancestors).
- The Schools list's Clan filter says "Crab Clan"; Ancestors' and Clans & Families' say "Crab" (one name per job).

## The owner's answers

Read from the board's store (collection `answers`, 8 documents) on 5 December 2026 and saved as read in [qa/answers-round1/answers.json](qa/answers-round1/answers.json). No `NOTE` document was left. The owner's message in the chat: "I've answered".

| Card | Answer, verbatim | Time (UTC) | Owner's note |
|---|---|---|---|
| `b07b19` · B19’s bar is B07’s answer: one bar at the top of Search | **B19’s bar is B07’s answer** | 02:16 | (none) |
| `b07filters` · Search’s bar gets a Filters button that opens the list’s filters | **Approve** | 02:16 | (none) |
| `b07top` · Search’s bar gets “↑ Top”, back to the top of the list | **Leave it out** | 02:17 | (none) |
| `b08cost` · Cost moves into “More filters” | **Approve** | 02:17 | (none) |
| `b08skill` · Weapons’ Skill filter names the kind of weapon | **Keep Skill’s names as they are** | 02:18 | (none) |
| `b08item` · Weapon or Arrow becomes “Item type”, in More filters | **Approve** | 02:19 | (none) |
| `b08clans` · Clans & Families can show All, Clans or Families | **Approve** | 02:19 | (none) |
| `b08keep` · Filters still combine, count and clear as they do today | **Approve** | 02:19 | (none) |

`b08skill` is at document version 2: the answer was changed once on the board; the store keeps only the last one, recorded above. Every other card is at version 1.

How it is read (Claude):

- **B07 is answered by B19.** No separate B07 region is built. B19, Search's bar as approved at group 3's round 3 ("‹ Back", the box, "Home"; slides away while scrolling down; no gap), is finished in this group, with **one addition from B07: "Filters"** between the box and "Home" in a list that has filters, opening that list's own filters under the bar and closing on a second tap. **No "↑ Top".** B07's other asks (the list's place and focus kept when an entry closes; no second navigation bar) are kept as B19 already keeps them.
- **B08, as approved:** Advantages' Cost, Disadvantages' Value and Ancestors' Cost go into a "More filters" disclosure in the cost filter's place; Weapons' Type becomes "Item type" inside More filters, so Skill is the one weapon filter in view (B08's "Skill as the primary weapon-kind filter", met by the move alone); Clans & Families gains All / Clans / Families above the Clan filter; combinations, counts and Clear filters stay as today, and a filter on inside More filters shows on its button ("More filters · 1"). **Skill's option names stay as they are** (no "— swords" etc.).
- **Open for the build, not asked on the board:** the bar's "Filters" showing the same "· 1" count (card 8's last line said it would) is read as part of card 2's approval unless the owner says otherwise.
- **What the approval covers.** On the board's terms it covers what the board shows. Resuming B19 (moving it onto group 3 as live, its remover's and removal test's predecessor becoming `598a70f005d824325bcaa6c8d276117bd3397a2c1a06f500e0aa94104fc3a727`, and settling its Search Focus on Close timing failure), the build of Filters and B08, the device round, qualification (behaviour tier: a 4× CPU screen) and go-live each still need the owner's word.

### The word to build

5 December 2026, the owner, by the next-step button under the question "Build group 4 here?":

> Build here

Read as: build in this session, on stacked branches, through the build and preview stage (light checks with the page-wide layout harnesses, removal proofs, one code review, previews, the device-round checklist), and stop for the device round: B19 resumed and moved onto group 3 as live, its Search Focus on Close timing failure settled first; B07's "Filters" as its own unit on B19; B08 as its own unit(s).

### For a build (as planned before the word)

- **B19** resumed from `claude/release-15b-b19` (WIP `79a015ad`, marker `PART H PHASE 15.2.15`), first rebased onto group 3 as live, then the open Search Focus on Close timing failure found and fixed before anything is added.
- **B07** as its own unit on top of B19: "Filters" in the bar (marker from `15.2.16`), declaring its dependency on B19.
- **B08** as its own unit(s): More filters (Cost, Value, Item type), All / Clans / Families; markers after B07's. Whether B08 is one unit or two is a build-time call, recorded in its README.
- The lesson from group 3 applies: light checks also run page-wide layout harnesses (such as Release 15a A03's `compact-skills-harness.js`), not only those a name search finds.

## Usage

- Start of this session (about 02:00 UTC, 5 December): weekly 33%, five-hour 13%. The weekly meter resets at 01:00 UTC on 9 December.
- At the board's publish and records (about 02:12 UTC): weekly 35%, five-hour 28%. The board took about 2 points of the group's estimated 28 (20–42).
- After the answers were recorded (about 02:25 UTC): weekly 37%, five-hour 42%. The mock-up stage took about 4 weekly points in all.
