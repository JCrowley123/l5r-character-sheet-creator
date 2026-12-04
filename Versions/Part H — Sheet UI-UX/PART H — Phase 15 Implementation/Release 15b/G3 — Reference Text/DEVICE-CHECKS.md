# G3 device checks — mirror

1 December 2026 (Claude). Laid out as Release 15a's G2 checks, at the owner's request (1 December): one preview per unit, compared with the one before; a numbered table of checks with Pass or Fail per device; a decision per unit.

> Can you go back to the style of checks md that were used for the G2 checks.
>
> and when I say G2 I mean G2 from 15a

(The owner, 1 December 2026, after the first version of this checklist, which listed the steps per unit and put every answer in one table at the end.)

**The owner's checklist** is the Claude Doc [15b Group 3 Device Round Checklist](https://claude.ai/artifact/GvHwVzz5k7EQg9FsmBd2Db). It has Pass/Fail for iPhone Safari and Laptop Edge on each check, and Accept / Revise / Remove per unit. This file mirrors its results as plain text, verbatim, when they come.

**Results** (read from the doc on 1 December 2026, rev 70):
- Checks: 25 rows × 2 devices = **50/50 Pass**, filled in by the owner, optional rows included.
- Decisions, marked in the doc by the owner: B06 **Revise**; B10, B11, B11.1 and B16 **Accept**.
- The doc's Comments section was left empty; the owner's comments came in the chat (below).

| Unit | Preview | Compared with | Checks | iPhone Safari | Laptop Edge | Decision |
|---|---|---|---|---|---|---|
| B06 The School in one line | [claude-release-15b-b06](https://claude-release-15b-b06.l5r-character-sheet-creator.pages.dev/) | live app (B18) | 1–9 | 9 Pass | 9 Pass | Revise |
| B10 Old spell names kept for Search only | [claude-release-15b-b10](https://claude-release-15b-b10.l5r-character-sheet-creator.pages.dev/) | B06 preview | 10–13 | 4 Pass | 4 Pass | Accept |
| B11 Blackmail on four different people | [claude-release-15b-b11](https://claude-release-15b-b11.l5r-character-sheet-creator.pages.dev/) | B10 preview | 14–16 | 3 Pass | 3 Pass | Accept |
| B11.1 Every counted requirement in Search | [claude-release-15b-b11-1](https://claude-release-15b-b11-1.l5r-character-sheet-creator.pages.dev/) | B11 preview | 17–20 | 4 Pass | 4 Pass | Accept |
| B16 One link for a page range | [claude-release-15b-b16](https://claude-release-15b-b16.l5r-character-sheet-creator.pages.dev/) | B11.1 preview | 21–25 | 5 Pass | 5 Pass | Accept |

Each preview also contains every unit before it, so the last one shows the whole group. Rows marked (optional) can be left blank.

## The owner's comments (1 December 2026, verbatim)

> I have ran the checks all pass but I do have comments.
>
> I have noticed that when in management mode the clan picker is centered so it sits along the middle when compared to family and school.  I think the clan picker should be moved up so that it is in line with the other pickers.
>
> When in play the pickers are all in line
>
> I have also noticed that when looking at shugenja affinities they use the old capital I tool tip icon rather than the agreed lower case i.
>
> I have also thought that when in search navigating needs to be updated.  I was thinking of maybe having a static navigation bar at the top, where the search, back and an added home button sit.  The reason I was thinking of adding these was because if you are in the school section and have kept scrolling but want to go back there is no easy way to navigate out, you need to scroll all the way back to the top.

How they are read (Claude), nothing changed yet:

- **The Clan picker in Manage** sits lower than Family and School, which have an Apply button under them; in Play the three line up. Recorded on the board on 30 November as "Recorded, not proposed" (MOCKUP.md), for a later layout pass. The owner now asks for it, with B06 marked Revise.
- **The Affinity and Deficiency badges' i** is a character written into each badge, `ⓘ` (`050-kiho-rules.js`), drawn as `Ⓘ` because the badge's text is set in capitals; it is not A04's ring i. The owner asks for the agreed ring i. (Corrected 2 December: this line first said it was Phase 4.54's small i, from the badges' `title`. It is not; see MOCKUP.md, round 2.)
- **Search navigation:** a new idea, a navigation bar fixed at the top of Search with the search box, Back and a new Home button, so a long list or entry can be left without scrolling back up. The owner's rule "no permanent bars on a phone" (A02, 5 November) is weighed on its board.
- Each needs a mock-up board first, one change per card, before anything is built.

**The owner's word on the next step** (1 December 2026, by the next-step button under the question "Make the round-2 board for the three comments after the weekly reset?"):

> Yes, after reset

Read as: a round-2 board with three cards (the Clan picker's line-up and the badges' ring i, both B06's revision; Search's navigation bar, a new unit), made after the weekly meter resets at 01:00 UTC on 2 December. Scheduled in this session for 01:12 UTC (session-only: lost if the session closes). Nothing is built before the owner answers the board.

## The checks

### B06 · The School in one line

On the Clan & School page, open a character with a School, or make one (Crab, Kuni, Kuni Shugenja). Check in Manage and in Play.

| # | Check |
|---|---|
| 1 | In Manage, the card's instruction is one line: "Choose, then Apply each. Apply fills in Traits, Honor, Skills and Outfit, and asks before it replaces anything." |
| 2 | In Play, there is no instruction line |
| 3 | Under the pickers, one line reads "&lt;School&gt; — Benefit … · Honor …" (Kuni Shugenja: "Kuni Shugenja — Benefit +1 Willpower · Honor 2.5"), with the ring i at the right end of the line |
| 4 | Tapping the i opens the information window, headed with the School and the description's page; it holds Benefit, Honor, Skills, Outfit, Techniques and the description, word for word |
| 5 | In Manage, picking a different School without Apply: the line follows the School picked |
| 6 | The Affinity and Deficiency badges and the Ancestor section look and open as before |
| 7 | On the phone, the card is shorter than on the live app, in both modes |
| 8 | Export to PDF: the Clan & School part of the PDF is as before (optional) |
| 9 | With VoiceOver on, the i is read "&lt;School&gt; information" (optional) |

### B10 · Old spell names kept for Search only

Open Search.

| # | Check |
|---|---|
| 10 | Typing "Fill the Emptiness": the first result is Fill with Emptiness, and its line reads "Spell · Void · Mastery 4", with no "Formerly …" |
| 11 | Opening it: the line under the entry's name reads the same |
| 12 | Typing "Enticing the Dance of Flame": the first result is Enticing Dance of the Flame, "Spell · Fire · Mastery 2" |
| 13 | In the Spells category, Fill with Emptiness reads "Void · Mastery 4" |

### B11 · Blackmail on four different people

Open Search, type "Instigator" and open Scorpion Instigator.

| # | Check |
|---|---|
| 14 | Requirements read "… Stealth 4; Blackmail on 4 different people (Advantage); Dark Secret (Disadvantage)" |
| 15 | The citation still reads "Core Rulebook pp.249-250" |
| 16 | In Manage, for a character with no Blackmail, the Advanced School picker still gives the Instigator's reason as "Blackmail on 4 different people (0 recorded)" (optional) |

### B11.1 · Every counted requirement in Search

Open Search and open each entry named below.

| # | Check |
|---|---|
| 17 | The Lion's Pride: Requirements end "…; Honor 6; Family: Matsu; 4 different Weapon Skills at Rank 3" |
| 18 | Scorpion Weaponmaster [Bushi] (type "Weaponmaster"; it is a Path): a Requirements row reads "three Weapon Skills at Rank 2", above any note |
| 19 | Imperial Observer [Courtier]: Requirements read "Sincerity 4; Battle 4 or Lore: War 4", above "Also required" |
| 20 | Any other of the 23 entries in the board's table reads its old words, then the table's (optional) |

### B16 · One link for a page range

Open Search, with the Core Rulebook not in your Library.

| # | Check |
|---|---|
| 21 | Scorpion Instigator: "Core Rulebook pp.249-250" is one link, with the "not in Library" mark after "250" and nothing after the mark |
| 22 | Tapping it asks "Core Rulebook is not in your Library" and "Add the PDF of your copy, and this link opens it at p.249."; Not now closes it |
| 23 | Scorpion Weaponmaster [Bushi]: "Strongholds of the Empire pp.152-153" is one link ending with the mark; on the phone "-153" no longer sits on a line of its own |
| 24 | With the Core Rulebook on your shelf, the Instigator's link opens the book at p.249 (optional) |
| 25 | With VoiceOver on, the link is read "Core Rulebook pp.249-250, not in your Library" (optional) |

## The build stage (30 November and 1 December 2026)

Built on stacked branches from `main` `4dadac7c` (B18 live) after the owner's "Build here" and "Resume after reset". Nothing is on `main`.

| Unit | Marker | Branch | Commit | Build | Own harness (without) | Removal | Touched layers |
|---|---|---|---|---|---|---|---|
| B06 | 15.2.11 | `claude/release-15b-b06` | `b439eae2` | `96486d74…66f3` | 14/14 (5/14) | 10/10 | 19 harnesses, 1,139/1,139 |
| B10 | 15.2.12 | `claude/release-15b-b10` | `7ce1ab4a` | `bb28614b…342d` | 11/11 (5/11) | 10/10 | 11 harnesses, 424/424 |
| B11 | 15.2.13 | `claude/release-15b-b11` | `4dff9c46` | `2f7e6cb8…5565` | 10/10 (6/10) | 10/10 | 12 harnesses, 798/798 |
| B11.1 | 15.2.13.1 | `claude/release-15b-b11-1` | `072a7e66` | `7443b163…8242` | 14/14 (6/14) | 10/10 | 13 harnesses, 973/973 |
| B16 | 15.2.14 | `claude/release-15b-b16` | `3e892559` | `7df755ec…ee56` | 12/12 (5/12) | 10/10 | 14 harnesses, 547/547 |

- **All of 15a removed, group kept** (the owner's decision 3 of 20 November): `qa/remove-15a-keep-group.py` removed all 26 Release 15a units, newest first, each by its own remover; the rebuild verifies and keeps all five units (`409b8bd2…f337`, 17,652,180 bytes; `qa/remove-15a-keep-group.log`). On it the group's five harnesses pass: B06 14/14, B10 11/11, B11 10/10, B11.1 14/14, B16 12/12 (`qa/15a-removed/`).
- **Code review** (read-only, the group's diff against `4dadac7c`): `qa/code-review.md`. Seven questions checked, six low findings recorded; nothing needed a change.
- **Previews** (Cloudflare, one per branch): each page, service worker, manifest and icons match the branch's committed build byte for byte (`qa/preview-files.log`). On B16's preview, which carries all five units, the group's five harnesses and the 40 touched-layer harnesses passed on the deployed files: **45 harnesses, 1,995/1,995 checks** (`qa/preview-b16.log`, `qa/hosted-preview/claude-release-15b-b16/`).
- **B10, B11 and B11.1 depend on Search** (Phase 14), and B16 on the Library (Phase 13): those removers refuse while the units are present. Declared in both ROLLBACK files of each pair. B06 names neither.

## Round 2 device checks: B06.1 (B06's revision)

3 December 2026 (Claude). In the owner's default checklist style (1 December): each unit's preview link at the start of its section, a Comments column after Laptop Edge, Pass / Fail / Not run on each check, and an importable test character where a check needs one.

**The owner's checklist** is the Claude Doc [15b Group 3 Round 2 Device Checklist](https://claude.ai/artifact/SjJocarYsyvdXMfo7UjSP4). This section mirrors it; the owner's results are recorded here, verbatim, when they come.

**Results** (read from the doc on 3 December 2026, rev 189; the owner's message in the chat: "I have answered the device checklist"):
- Checks 1–7: **Pass** on iPhone Safari and on Laptop Edge (14/14). Check 8 (VoiceOver, optional): **Not run** on both.
- Decision, marked in the doc by the owner: B06.1 **Revise**.
- The owner's comment on check 6 (tapping a badge opens its window), verbatim:

> I wonder if tapping the affinities badge opens up the same info as the "i" tool tip I wonder what is the point in having the separate tool tip "i" icon and I wonder if it should just be removed

How it is read (Claude): a tap anywhere on a badge, ring i included, opens the same window; the ring is not a separate control, only a sign that the badge can be tapped. The owner asks whether it should go. Nothing is changed yet; a card comes first.

| Unit | Preview | Compared with | Checks |
|---|---|---|---|
| B06.1 The Clan picker in line and the badges' ring i | [claude-release-15b-b06-1](https://claude-release-15b-b06-1.l5r-character-sheet-creator.pages.dev/) | [claude-release-15b-b16](https://claude-release-15b-b16.l5r-character-sheet-creator.pages.dev/) (the build checked on round 1) | 1–8 |

**Test character:** `B06.1 Kuni Shugenja.json` (in `B06.1 — The Clan Picker in Line and the Badges' Ring i/qa/`, and sent to the owner in the chat): a Crab Kuni Shugenja with School applied, Affinity Earth and Deficiency Air. Import it on each preview with Import JSON on the Characters screen, then open it.

### B06.1 · The Clan picker in line and the badges' ring i

Preview: [claude-release-15b-b06-1](https://claude-release-15b-b06-1.l5r-character-sheet-creator.pages.dev/), compared with [claude-release-15b-b16](https://claude-release-15b-b16.l5r-character-sheet-creator.pages.dev/). Import B06.1 Kuni Shugenja and go to the Clan & School page.

| # | Check |
|---|---|
| 1 | Laptop, Manage: the Clan, Family and School labels and pickers sit level; Apply Family and Apply School stay under Family and School (on the iPhone the pickers stack: mark Not run) |
| 2 | iPhone, Manage: the three pickers sit one under the other, as before (on the laptop: mark Not run) |
| 3 | Play: the pickers look as before (in line on the laptop, stacked on the iPhone) |
| 4 | The Affinity and Deficiency badges each end in a ring with an upright lower-case i, in the badge's own colour; no circled capital I |
| 5 | The badges are no taller than on the B16 preview |
| 6 | Tapping a badge opens its window as before (the Affinity's details for Earth); OK closes it |
| 7 | After switching Manage → Play → Manage, the ring is still there on both badges |
| 8 | With VoiceOver on, a badge is read "Affinity Earth" (or "Deficiency Air") with nothing after it (optional) |

## Round 3 device checks: B06.1 revision 1 (the badges without their i)

3 December 2026 (Claude), in the owner's default style. **The owner's checklist** is the Claude Doc [15b Group 3 Round 3 Device Checklist](https://claude.ai/artifact/4S87CfNiZ91mn7fkNR9bnc).

**Results** (read from the doc on 4 December 2026, rev 13; the owner's message in the chat: "I have answered the device checklist"):
- Checks 1–3: **Pass** on iPhone Safari and on Laptop Edge (6/6).
- Check 4 (the Clan picker level, a laptop check): marked **Pass** on iPhone Safari and **Not run** on Laptop Edge. The row asked for the reverse, so the laptop line-up was not looked at again this round. It passed on the laptop in round 2 (check 1), revision 1 does not change that rule (the stylesheet's first rule is the same line), and the unit's own harness checks it (`LR-CLAN-LEVEL-MANAGE-LAPTOP`, passed in `B06.1 …/qa/run-r1.log`, 15/15).
- Check 5 (VoiceOver, optional): **Not run** on both.
- No comments in the Comments column or the Comments section.
- Decision, marked in the doc by the owner: B06.1 revision 1 **Accept**.

Preview: [claude-release-15b-b06-1-r1](https://claude-release-15b-b06-1-r1.l5r-character-sheet-creator.pages.dev/), compared with [claude-release-15b-b06-1](https://claude-release-15b-b06-1.l5r-character-sheet-creator.pages.dev/). Test character: `B06.1 Kuni Shugenja.json`.

| # | Check |
|---|---|
| 1 | The Affinity and Deficiency badges show their words only ("Affinity Earth", "Deficiency Air"), with no i, in Manage and in Play |
| 2 | Tapping a badge opens its window as before (the Affinity's details for Earth); OK closes it |
| 3 | The badges are no taller than on the B06.1 preview, and a little narrower |
| 4 | Laptop, Manage: the Clan picker still sits level with Family and School (on the iPhone: Not run) |
| 5 | With VoiceOver on, a badge is read "Affinity Earth" (or "Deficiency Air") with nothing after it (optional) |
