# Release 15b · G3 Reference text: mock-ups and the owner's answers

30 November 2026 (Claude). The owner said "Yes, start it" on 30 November 2026. Mock-ups only: nothing is built, no application file was edited, and nothing is on `main`.

- **Board (private artifact):** https://claude.ai/artifact/V2Kf2ryyYF54A85HoWN42j, version 1 (label "Round 1 board"). It declares the `db` capability only; answers save on the board (collection `answers`: `b06hint`, `b06school`, `b10`, `b11`, `b16`, `b06wide`, `b11wide` and `NOTE`). The store was empty after publishing. A copy is [mockups/G3-MOCKUPS.html](mockups/G3-MOCKUPS.html).
- **Live sheet pictured:** `origin/main` `4dadac7c` (B18 live), application `92dbe6531e6c386f197380a71bcfe3664c562b145970ee4edbd9bb28af713e82`, 17,822,452 bytes, opened from the file in the project's test browser. "After" is drawn in that browser only.
- **How the pictures were made:** [REPRODUCTION.md](REPRODUCTION.md).
- **Answered 30 November 2026 (15:59–16:04 UTC): all seven as recommended, no notes.** B06 (both cards), B10, B11 and B16 approved as shown; the other pages' instructions become a unit of their own after this group; B11.1 approved as its own unit. See [The owner's answers](#the-owners-answers). Nothing is built; where and when is the owner's next call.

## Where the group comes from

- **Group and order:** the owner's decisions of 20 November ([review note §6](<../../Release 15a/REVIEW-AFTER-15A.md>)): group 3 is B06, B10, B11 and B16, screen-only tier, after B18.
- **The findings:** the audit's B06, B10, B11 and B16 ([AUDIT.md](<../../../PART H — Phase 15 UI Consistency Audit/AUDIT.md>)) and the kickoff's rows ([KICKOFF-15B.md §4](<../../Release 15a/G6 — New Functions/KICKOFF-15B.md>)).
- **The board's rules (the owner's):** real pictures of the live build at phone and laptop size; Now beside After; one change per card with one answer and a recommendation (the owner's note on B18's first board, 25 November); the same job looked for sheet-wide (Phase 15 is a consistency pass); play information kept in view, one information control per card; no "Tell the GM" lines; no permanent bars on a phone; A04.2 stays parked.

## Today's build, read first

The audit's pictures are from 31 October. Today's sheet was read before anything was proposed (`qa/mockup/probe.cjs`, `qa/mockup/probe-wide.cjs`; results `probe.json`, `probe-wide.json`):

| Finding | Today (30 November) |
|---|---|
| **B06** | Still there. The Clan & School card shows, in Manage and in Play: a two-sentence italic instruction (66 px on a phone), the three pickers (plain text in Play, Phase 12.1), and a School paragraph of 184 px on a phone (Benefit, Honor, Skills, Outfit, "Techniques (names only)", then the School's description and page from Phase 9.1). Since 31 October the Ancestor section (Phase 4.8, with its own i) sits under it. The paragraph previews the School staged in the picker, before Apply. The instruction's second sentence ("Technique names are listed for reference only; check your rulebook …") is out of date: Phase 6 (Part G) gave every School Technique its text (Gaze Into Shadow's is in `TECH_DESCRIPTIONS`, shown on the Techniques page and in Search). No pending-change or School-choice warning sits in this text: Apply's question (BUGFIX CFSSYNC, "Replace your School, …?" with Replace / Cancel) and the status line after Apply are elsewhere and are not touched. There is no Technique link on the page. AE3's "School technique" tags are on the Techniques page and are not affected. |
| **B10** | As the audit saw it: "Formerly Fill the Emptiness" and "Formerly Enticing the Dance of Flame" on the result row and the entry line. These two are the only Search records that show an old name (1,559 checked). The old names find the spells because the tag is in the record's searchable text. |
| **B11** | As the audit saw it: Search's Requirements say "Blackmail (Advantage)". The School picker's gate (`AS47.unmet`, as BUGFIX BK7 wraps it) says "Blackmail on 4 different people (n recorded)". |
| **B16** | As the audit saw it: Phase 13's `LIB13.citations` matches "Core Rulebook pp.249" only, so the link (or the not-in-Library mark) stops at the first page and "-250" follows the badge. It reaches **46** citations in Search, not one: 35 Alternate Paths, 6 Advanced Schools, 3 Ancestors, 2 Techniques (counted on records and technique notes). |

## The cards as proposed

Seven cards, one change each. Approve is recommended on the first five; the last two ask whether the same change should reach other places.

| # | Card (answer id) | Unit | Now → After | Recommendation |
|---|---|---|---|---|
| 1 | The page's instructions become one line, shown only in Manage (`b06hint`) | B06 | Two sentences in both modes → in Manage one line, "Choose, then Apply each. Apply fills in Traits, Honor, Skills and Outfit, and asks before it replaces anything."; in Play none. Card height on a phone: Manage 878 → 845 px, Play 788 → 698 px. | Approve |
| 2 | The School's details move behind an i at the end of its line (`b06school`) | B06 | The 184 px paragraph → one line, "Kuni Shugenja — Benefit +1 Willpower · Honor 2.5", with the sheet's ring i at the right end of the line (B18.2's place), read aloud as "Kuni Shugenja information". The i opens the sheet's information window (the one the Ancestor i and the Combat i's open) titled with the School and its page, holding Benefit, Honor, Skills, Outfit, Techniques and the description, word for word. Paragraph 184 → 44 px; with card 1, the card on a phone: Manage 878 → 705 px, Play 788 → 558 px. Offered alternative: keep Skills and Outfit showing in Manage. | Approve |
| 3 | "Formerly …" goes from Search; the old names still find the spell (`b10`) | B10 | The tag goes from result and entry; typing either old name still finds the spell. Saves and scrolls unchanged. | Approve |
| 4 | Search says the Scorpion Instigator needs Blackmail on 4 different people (`b11`) | B11 | "Blackmail (Advantage)" → "Blackmail on 4 different people (Advantage)". Citation, eligibility and the removed tick box unchanged. | Approve |
| 5 | The whole page range is one link, with the Library badge after it (`b16`) | B16 | "pp.249 [not in Library] -250" → "pp.249-250 [not in Library]"; spoken "Core Rulebook pp.249-250, not in your Library". The tap's question is the same before and after (pictured). Shown also with the book on the shelf (drawn) and on Scorpion Weaponmaster, where today "-153" falls onto a line of its own on a phone. All 46 ranges follow. | Approve |
| 6 | Other pages show their Manage instructions in Play too (`b06wide`) | B06, sheet-wide | Today only (Skills, Advantages & Disadvantages pictured; Identity and Rings & Traits measured). No change in this group. | A unit of its own after this group, with its own board |
| 7 | Search names what the picker counts for 13 more Advanced Schools and 10 Paths (`b11wide`) | B11, sheet-wide (B11.1) | The picker's own words added to Search's Requirements for 23 entries (table on the card; The Lion's Pride and Scorpion Weaponmaster pictured). | Approve, as its own unit B11.1, built after B11 |

### How the proposals respect the owner's rules

- **Play information stays in view (card 2).** In Play the page keeps the Clan, Family and School, and the Affinity and Deficiency badges (used when casting). What moves behind the i is creation reference: the starting Skills and Outfit Apply gave (shown on the Skills and Equipment pages), the Technique names (their text is on the Techniques page) and the School's description. Nothing like Masteries or Emphases is hidden.
- **One information control per card.** The School line gets one i. The Affinity and Deficiency badges keep the windows they open today, and the Ancestor section (its own heading and divider) keeps its i. The i uses the sheet's ring i (`.adv-config-info`, A04's look) and its information window (`populateInfoOverlay`), so no new look or window is added.
- **The i's place** follows B18.2 (approved 25 November): at the right end of its row.
- **No "Tell the GM" lines, no bars.** None is added. Card 1 removes "check your rulebook (or sourcebook noted)".

### B11.1: the 23 entries (card 7)

Read on 30 November from the sheet's own checks (`AS47.unmet` and `pathRequirementsUnmet`, on a blank character) against each Search record's Requirements, "Also required" and "On this sheet" (`qa/mockup/probe-wide.json`). Ten more flagged Paths and part of four flagged Schools were wording only (for example "Glory Rank 2" against Search's "Glory 2") and are left out. The words are the checks' own, put plainly where the check's text depends on the character ("(0 recorded)", "1 different Weapon Skills").

| Entry | Search adds |
|---|---|
| The Lion's Pride (Core p.248) | 4 different Weapon Skills at Rank 3 |
| Storm Riders (Core pp.248–249) | Elemental Blessing (Water) (Advantage) |
| Elemental Guard (Core p.249) | a chosen Element (Air, Earth, Fire or Water) with its Ring at 6, and casting Mastery Level 4 spells of it |
| Minor Clan Defender (Emerald Empire p.63) | a Weapon Skill at Rank 5; membership in a Minor Clan; Paragon with a chosen and confirmed Bushido tenet |
| Imperial Scion (Emerald Empire p.79) | membership in an Imperial family; Status Rank 4 |
| The Dark Paragons (Emerald Empire p.207) | any Trait at 5 |
| Berserkers (Chitatachikkan) (Enemies of the Empire p.113) | a Weapon Skill or Jiujutsu at Rank 5 |
| Disciples of Sun Tao (Secrets of the Empire p.234) | 2 different Weapon Skills at Rank 4; Battle (Mass Combat / Mass Battle) 4 |
| Children of Doji (Sword and Fan p.204) | an Artisan or Perform Skill at Rank 4 |
| Kakita Master Artisan (The Great Clans p.74) | a chosen art at Rank 8, with Great Potential in it; Kakita Artisan training, or Crane membership with Prodigy |
| Tamori Master of the Mountain (The Great Clans pp.102–103) | one Ring at 4 and two other Rings at 3 |
| Akodo Tactical Master (The Great Clans p.139) | Games: Shogi or Games: Go at Rank 4; Battle (Mass Combat / Mass Battle) 5 |
| Asako Inquisitors (The Great Clans pp.200–201) | two non-Void Rings at 3; casting Mastery Level 4 spells, or the Phoenix Sacred Weapon (Inquisitor's Strike) |
| Asahina Fetishist [Shugenja] (Core p.252) | one Craft or Artisan Skill at Rank 3 |
| Tamori Warrior Priest [Shugenja] (Core p.252) | one Weapon Skill at Rank 3 |
| Yoritomo Sculptors [Artisan] (Book of Earth p.202) | Artisan: Sculpture or Craft: Sculpture 4 |
| Asahina Fire Sculptors [Shugenja/Artisan] (Book of Fire pp.180–181) | Artisan (Sculpture) 2 |
| Tortoise Guard [Bushi] (Imperial Histories p.97) | one Weapon Skill at Rank 4 |
| Tortoise Killer [Bushi] (Secrets of the Empire p.239) | two Weapon Skills at Rank 4 |
| Kitsune Artisan (Strongholds of the Empire p.25) | one Artisan or Craft Skill at Rank 3 |
| Water Hammer Smith (Strongholds of the Empire p.108) | one Craft Skill at Rank 3 |
| Scorpion Weaponmaster [Bushi] (Strongholds of the Empire pp.152–153) | three Weapon Skills at Rank 2 |
| Imperial Observer [Courtier] (Sword and Fan p.211) | Battle 4 or Lore: War 4 |

The Paths' words are already in their data (`skillOfKind` and `skillsAny` carry a `label`; Search's `requirementText` does not read those keys). The Advanced Schools' come from their `special` keys, so a build would describe each key in Search's own words rather than call the gate, which reads the character.

## Book check (B11)

30 November 2026. Core Rulebook PDF pages 252–253 and 149 (printed pp.249–250 and 146; printed = PDF − 3, per the page map) were extracted with `pdftotext` to a scratch folder and the folder was deleted straight afterwards. Findings in our own words:

- **Core p.249**, the Scorpion Instigator's requirements: Blackmail on at least four different people; and at least one Dark Secret, disclosed to the sensei on joining. The requirements sit on p.249 of the entry's pp.249–250.
- **Core p.146**, Blackmail: bought for one person, its cost that person's Status Rank.

This agrees with ruling R17 (23 October) and BUGFIX BK7. No book text is in the repository.

## For a build, if the owner approves (not started)

- **Markers** start at `PART H PHASE 15.2.11` (B18 used 15.2.10 to 15.2.10.4). Each unit gets its own folder under `Release 15b/`, switch, harness, remover, `test-removal.py` and a removal-chain entry after B18.4. Check each new body-class tag against all of `src/`.
- **B06** reads the Clan & School markup (`10-swipe-tab-shell.html`), `renderSchoolInfo` (`080-identity-build-ui.js`, with Phase 9.1's flavour block) and Phase 12's mode. Its i borrows A04's ring look (`.adv-config-info`, `1130-one-info-pattern.css`); with all of 15a removed it falls back to Phase 4.54's small i, which still works. Its window is `populateInfoOverlay` (trunk, `180-feat-stances.js`). Readers of `#cfs_schoolInfo`'s text must be searched first (kickoff lesson: 15b changes text other layers read), including the creation wizard and its harnesses.
- **B10:** keep each old name in the record's searchable text (an alias the page does not show), not in `tags`. Two Spell Names checks read the tag: `SPN-SEARCH-NEW-NAMES` and `SPN-SEARCH-ROW-SHOWS-FORMER` need expectations that follow B10's switch, with the harness count (16 checks) unchanged; `SPN-SEARCH-FORMER-NAMES` (the alias check) stays as it is. Check the old-name searches still rank the spell first.
- **B11** wraps Search's advanced-school record (BK7's `special.blackmailDistinctPeople`); the picker, the count and eligibility are untouched.
- **B16** changes the one shared citation parser (`LIB13.citations` in `209.99999999991-feat-library.js`) or the Search linker, so all 46 ranges follow; the cited page stays the first page.
- **B11.1**, if approved, is its own unit after B11.

## Recorded, not proposed

- **On a laptop in Manage, the Clan picker sits lower than Family and School** (they share a row; Clan has no Apply button under it; in Play the three line up). Visible in card 2's laptop pictures. For a later layout pass.
- **The Skills page shows its "Add from skill list" label in Play**, though the picker is hidden. Part of card 6.

## The owner's answers

Read from the board's store (collection `answers`, 7 documents, each at version 1) on 30 November 2026 and saved as they came in [qa/answers-round1/answers/](qa/answers-round1/answers/). No `NOTE` document was left. The owner's message in the chat: "Answered the board".

| Card | Answer, verbatim | Time (UTC) | Owner's note, verbatim |
|---|---|---|---|
| `b06hint` · The page’s instructions become one line, shown only in Manage | **Approve** | 15:59 | (none) |
| `b06school` · The School’s details move behind an i at the end of its line | **Approve** | 16:00 | (none) |
| `b10` · “Formerly …” goes from Search; the old names still find the spell | **Approve** | 16:01 | (none) |
| `b11` · Search says the Scorpion Instigator needs Blackmail on 4 different people | **Approve** | 16:02 | (none) |
| `b16` · The whole page range is one link, with the Library badge after it | **Approve** | 16:03 | (none) |
| `b06wide` · Other pages show their Manage instructions in Play too | **A unit of its own, after this group** | 16:03 | (none) |
| `b11wide` · Search names what the picker counts for 13 more Advanced Schools and 10 Paths | **Approve, as its own unit (B11.1)** | 16:04 | (none) |

How it is read:

- **B06** is approved as shown on both cards: in Manage the one instruction line "Choose, then Apply each. Apply fills in Traits, Honor, Skills and Outfit, and asks before it replaces anything.", none in Play; the School's line "<School> — Benefit … · Honor …" with the ring i at its right end, opening the sheet's information window with Skills, Outfit, Techniques and the description, in both modes. The alternative (Skills and Outfit kept showing in Manage) was not chosen.
- **B10, B11 and B16** are approved as shown.
- **B11.1** joins group 3 as its own unit, built after B11, with the 23 entries' wording in the table above ("B11.1: the 23 entries").
- **The other pages' instructions** (Skills, Advantages & Disadvantages, Identity, Rings & Traits) become a unit of their own **after** group 3, with its own board. Nothing on those pages changes in group 3.
- **What the approval covers.** On the board's terms it covers what the board shows. The build (five units: B06, B10, B11, B11.1, B16, markers from `PART H PHASE 15.2.11`), the device round, qualification and go-live each still need the owner's word.

### The word to build

30 November 2026, the owner, by the next-step button under the question "Build group 3's five units here?":

> Build here

Read as: build the five approved units (B06, B10, B11, B11.1, B16) in this session, on stacked branches, through the build and preview stage (light checks, one code review, previews, the device-round checklist), and stop for the device round. Markers: B06 `PART H PHASE 15.2.11`, B10 `15.2.12`, B11 `15.2.13`, B11.1 `15.2.13.1`, B16 `15.2.14`.

## Usage

- Start of this session (about 15:20 UTC, 30 November): weekly 64%, five-hour 18% (reading taken by the starting session and confirmed at the first reading here). The weekly meter resets at 01:00 UTC on 2 December.
- After the captures (about 15:40 UTC): weekly 66%, five-hour 35%.
- At the board's publish and records (about 15:45 UTC): weekly 69%, five-hour 54%. The board took about 5 points of the group's estimated 20 (range 14–30). The build, if approved, should fit before the 2 December reset only if it starts soon; otherwise it waits for the new week.

## Round 2 (2 December 2026): the owner's device-round comments

The owner's device round (1 December, [DEVICE-CHECKS.md](DEVICE-CHECKS.md)): 50/50 Pass; B06 **Revise**; B10, B11, B11.1 and B16 **Accept**; three comments, recorded there word for word. To "Make the round-2 board for the three comments after the weekly reset?" the owner answered:

> Yes, after reset

- **Board (private artifact):** https://claude.ai/artifact/XzDX3uES2cRtsBt71v7W36, version 1 (label "Round 2 board"). It declares the `db` capability only; answers save on the board (collection `answers`: `b06clan`, `b06ring`, `s14nav` and `NOTE`). The store was empty after publishing. A copy is [mockups/G3-ROUND2-MOCKUPS.html](mockups/G3-ROUND2-MOCKUPS.html).
- **Build pictured:** the build the owner checked, B16's (`7df755ec1c389abbc337ccc2d3e19468b060741b95edfdc79a8d8033d480ee56`, 17,845,403 bytes: all of group 3 on B18 as live; the same page as the `claude-release-15b-b16` preview), opened from the file in the project's test browser. "After" is drawn in that browser only. Nothing is built.

### Today's build, read first (`qa/mockup-r2/`, scratch evidence in the session notes folder `g3-15b-r2-evidence/`)

| Comment | What the build does today |
|---|---|
| **The Clan picker** | The Clan, Family and School pickers share one row that lines its cells up at their bottom edge (`align-items: end`). Family and School each have an Apply button under them and Clan has none, so on a laptop in Manage the Clan picker sits **41 px** lower than the other two. In Play the Apply buttons are hidden and the three line up; on a phone they stack, so nothing is out of line. The only other row on the sheet whose cells start at uneven heights is on Identity (the two-line label "School Rank (auto, from Insight)"), where the bottom alignment keeps the boxes level. |
| **The badges' i** | Each badge ends in the character `ⓘ` (circled small i), written into the badge in `050-kiho-rules.js` (`<span class="badge-hint">ⓘ</span>`). The badge's text is set in capitals (`text-transform: uppercase`), which draws it as `Ⓘ` (circled capital I), at 10.6 px and 60% opacity. These two badges, on the Clan & School page in Manage and in Play, are the only places the sheet still draws a circled-letter i (every page, both modes, checked on a phone); every `.adv-config-info` is already A04's 28 px ring. **Correction:** the device-round record said this i came from Phase 4.54 (Part I) through the badges' `title`; it does not, and that line is corrected in DEVICE-CHECKS.md. |
| **Search** | Search scrolls inside the Characters screen's panel (767 px on a phone, under the 45 px app bar). The Schools list is 4,941 px long and Bayushi Courtier's entry 1,793 px; once scrolled, the search box, "‹ All categories" and the entry's "‹ Back" are off the screen, and only the dice and quick-access buttons stay. The Characters and Library panels fit one screen in the test browser (no saved characters or books). |

### The cards as proposed

| # | Card (answer id) | Unit | Now → After | Recommendation |
|---|---|---|---|---|
| 1 | In Manage, the Clan picker lines up with Family and School (`b06clan`) | B06 revision | The row lines up at the top (laptop, Manage): Clan 41 px lower → level; Play and phone unchanged. | Approve |
| 2 | The Affinity and Deficiency badges end in the agreed ring i (`b06ring`) | B06 revision | `Ⓘ` → the ring i (A04's look) in the badge's colour, 18 px so the badge stays 30 px tall; drawn, not written, so the badge is read "Affinity Earth". A tap does what it does now. | Approve |
| 3 | Search keeps Back, the search box and Home in a bar at the top (`s14nav`) | New unit | A 61 px bar that stays at the top of Search: "‹ Back" (one step up), the search box (shown in an entry too), "Home" (Search's start, the box cleared); the page's "‹ All categories" and the entry's "‹ Back" move into it; on Search's start the bar holds the box alone. On a phone 106 px of 812 stay put while Search scrolls (today 45). Offered alternative: hide the bar while scrolling down. | Approve (always in view in Search, as asked) |

The owner's rule of 5 November (no permanent bars on a phone) is set out on card 3 with the bar's size, beside the alternative.

### Reproduction

| File (`qa/mockup-r2/`) | What it does |
|---|---|
| `probe-r2.cjs` → `probe-r2.json` | Read-only: the pickers' positions and the row's alignment (Manage and Play, phone and laptop); every circled-letter i and every non-ring `.adv-config-info` on every page in both modes (phone); Search's lengths and what stays in view when scrolled |
| `proposals-r2.cjs` | Each "after", drawn in the page: the row aligned at the top; the badge's character replaced by a drawn ring; the bar built from Search's own search box with two buttons |
| `cards-r2.cjs` → `cards.json` | The board's 21 pictures and every value it quotes, with the grid and panel checks for "the same job elsewhere" |
| `build_board_r2.py` | The board, from round 1's approved template with round 2's words |
| `board-checks.json` | Light checks: 3 cards, 21 pictures, at 375 × 812 (touch) and 1280 × 900, light and dark: no page errors, no failed loads, no sideways scroll, every picture loaded |

Same environment as round 1 (REPRODUCTION.md): the project's QA Chromium through `qa/mockup/run.sh`, phone 375 × 812 (touch, scale 2), laptop 1440 × 1000 (scale 2), the dense Kuni Shugenja imported from a file. No page errors in any run.

### The owner's answers (round 2)

Read from the board's store (collection `answers`, 3 documents) on 3 December 2026 and recorded here as they came in. No `NOTE` document was left. The owner's message in the chat: "I have answered in the borad".

| Card | Answer, verbatim | Time (UTC) |
|---|---|---|
| `b06clan` · In Manage, the Clan picker lines up with Family and School | **Approve** | 15:27, 3 December |
| `b06ring` · The Affinity and Deficiency badges end in the agreed ring i | **Approve** | 15:28, 3 December |
| `s14nav` · Search keeps Back, the search box and Home in a bar at the top | **Change it** | 15:30, 3 December |

The owner's note on `s14nav`, verbatim:

> I like the idea of the bar and what to approve the bar, with it being hidden while scrolling
>
> The one thing I don't like at the moment is the idea that you can see the text behind it as it scrolls past.
>
> I think the search bat should not have that gap that you can see behind

How it is read (Claude):

- **B06's revision** is approved as shown on both cards: the three pickers line up at the top in Manage; each badge ends in the ring i, sized to the badge. Building it still needs the owner's word.
- **Search's bar** is wanted, with the second option's behaviour: hidden while scrolling down and back on scrolling up. The change asked for: no gap round the bar through which the list shows as it scrolls past. In the round-2 pictures the bar left a strip above it (under the Characters screen's tab row) and a margin at each side, where the cards behind showed through. Revised: the bar fills Search's whole width and sits directly under the tab row, with nothing showing above or beside it. A revised card is drawn before anything is built.

## Round 3 (3 December 2026): Search's bar, revised

The owner's word, by the next-step button under "Build B06's revision and draw the revised Search bar card?":

> Yes, both

- **Board (private artifact):** https://claude.ai/artifact/Y3Z6kbn3vKY547LwsxSB2M, one card (`s14nav2`), declaring `db` only; answers save in collection `answers` (`s14nav2`, `NOTE`), empty after publishing. A copy is [mockups/G3-ROUND3-MOCKUPS.html](mockups/G3-ROUND3-MOCKUPS.html). Drawn on the same build as round 2 (B16's, `7df755ec…ee56`).
- **The card:** the bar as round 2 (“‹ Back”, the search box, “Home”; the page's own “‹ All categories” and the entry's “‹ Back” move into it; the box alone on Search's start), with the owner's changes: it **slides away while scrolling down and comes back on scrolling up**, and it **reaches the panel's edges**. Search scrolls in a panel with 16 px of padding on a phone; round 2's bar stopped at that padding, leaving a strip above it (under the tab row) and a margin at each side where the list showed through. Revised, it sits right under the tab row and runs the full width. With a keyboard it also comes back whenever one of its controls has focus. On a laptop its background runs the panel's width and its controls keep the page's width. 61 px tall on a phone.
- **Answers offered:** Approve (recommended), Change it, No bar (keep Search as now).
- **Reproduction:** `qa/mockup-r2/cards-r3.cjs` → `cards-r3.json` (10 pictures, no page errors), `build_board_r3.py`, `board-checks-r3.json` (phone and laptop, light and dark: no errors, no sideways scroll, every picture loaded).

### The owner's answers (round 3)

Read from the board's store (collection `answers`, 1 document) on 3 December 2026. No `NOTE` document was left. The owner's message in the chat: "I have answered in the board".

| Card | Answer, verbatim | Time (UTC) | Owner's note |
|---|---|---|---|
| `s14nav2` · Search’s bar hides while you scroll down, comes back when you scroll up, and leaves no gap | **Approve** | 15:50, 3 December | (none) |

Read as: the Search bar is approved as the round-3 card shows it, as a new unit of its own (Search, Part K's page; not part of B06). Building it still needs the owner's word.

## Round 4 (3 December 2026): the badges without their i

From the owner's B06.1 device round (Revise; comment verbatim in DEVICE-CHECKS.md, "Round 2 device checks"). To "Draw a card for taking the i off the two badges?" the owner answered "Yes, draw it", then "start now".

- **Board (private artifact):** https://claude.ai/artifact/NvoPoWN9PUKvbNhJpa9m4o, one card (`b06noi`), declaring `db` only; answers in collection `answers` (`b06noi`, `NOTE`), empty after publishing. A copy is [mockups/G3-ROUND4-MOCKUPS.html](mockups/G3-ROUND4-MOCKUPS.html). Drawn on the B06.1 build the owner checked (`fb7fdee5…ce24`), with `B06.1 Kuni Shugenja.json` imported.
- **The card:** each badge loses its ring i and is its words alone ("Affinity Earth", "Deficiency Air"); the whole badge is still the button and opens the same window (checked). 30 px tall as now; narrower, 150 → 123 px and 143 → 116 px. Read aloud as now. The same job elsewhere: none (the two badges are the only controls on the sheet tapped as a whole with an i inside). The rest of B06.1 (the Clan picker in line) is unchanged.
- **Answers offered:** Approve (recommended), Change it, Keep the ring i.
- **Reproduction:** `qa/mockup-r2/cards-r4.cjs` → `cards-r4.json` (6 pictures, no page errors), `build_board_r4.py`, `board-checks-r4.json` (phone and laptop, light and dark: no errors, no sideways scroll, every picture loaded).

### The owner's answers (round 4)

Read from the board's store (collection `answers`, 1 document) on 3 December 2026; no `NOTE` document, and no comment threads on the board. The owner's message in the chat: "I have put a comment on the Group 3 Round 4 Board".

| Card | Answer, verbatim | Time (UTC) | Owner's note |
|---|---|---|---|
| `b06noi` · The Affinity and Deficiency badges lose their i; the whole badge still opens its window | **Approve: no i on the badges** | 16:51, 3 December | (none) |

Read as: B06.1's badge change is revised to no i at all (the ring i comes off; the badge is its words, still one button). Building it still needs the owner's word.
