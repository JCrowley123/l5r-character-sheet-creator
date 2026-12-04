# Release 15b · B06.1 — The Clan Picker in Line and the Badges' Ring i

Group 3 (reference text): B06's revision. On the device round (1 December 2026) the owner marked B06 **Revise** and wrote, among their comments (verbatim in [DEVICE-CHECKS.md](<../G3 — Reference Text/DEVICE-CHECKS.md>)):

> I have noticed that when in management mode the clan picker is centered so it sits along the middle when compared to family and school.  I think the clan picker should be moved up so that it is in line with the other pickers.

> I have also noticed that when looking at shugenja affinities they use the old capital I tool tip icon rather than the agreed lower case i.

- **Approved:** group 3's round-2 board, cards `b06clan` ("In Manage, the Clan picker lines up with Family and School") and `b06ring` ("The Affinity and Deficiency badges end in the agreed ring i"), each **Approve** on 3 December 2026 (15:27 and 15:28 UTC), no note. Records: [MOCKUP.md](<../G3 — Reference Text/MOCKUP.md>), "Round 2"; board https://claude.ai/artifact/XzDX3uES2cRtsBt71v7W36. The owner's word to build: "Yes, both".
- **Built:** 3 December 2026 (Claude), on branch `claude/release-15b-b06-1`, stacked on B16 (`claude/release-15b-b16`), so B06 and the four units after it keep their builds.
- **Not live.**

## What changes (screen only)

| Place | Before | With B06.1 |
|---|---|---|
| Clan & School, Manage, laptop | the Clan picker 41 px lower than Family and School (their row lines cells up at the bottom, and Family and School have Apply buttons under them) | the three labels and pickers level; the Apply buttons stay under Family and School |
| Clan & School, Play, and on a phone | in line (Play) or one under the other (phone) | unchanged |
| The Affinity and Deficiency badges | each ends in a written `ⓘ`, drawn as `Ⓘ` by the badge's capitals, small and faded; read aloud as part of the badge's name | each ends in the sheet's ring i (A04's look: a ring with an upright lower-case serif i) in the badge's colour, 18 px; the badge keeps its height; read "Affinity Earth", "Deficiency Air" |

**Unchanged:** a tap on a badge (the sheet's notice window with the Affinity's or Deficiency's details), the badges' words and colours, paper and the PDF export (the rules are for the screen only), and saved characters.

## How it is built

- `src/css/1160-clan-line-badge-ring.css`, screen only: `#cfsSection > .grid` lines up at the top (overriding, for that row alone, the carousel's `align-items: end` for every grid); each marked badge character is hidden (font-size 0) and the ring drawn round an `::after` with `text-transform: none`, so the badge's capitals do not turn it into an I. A −2 px block margin lets the ring reach into the badge's padding, so the badge is no taller whatever font draws it.
- `src/sheet/209.999999999999999999993-feat-clan-line-badge-ring.js` holds `LR15` and the switch `CLAN_LINE_BADGE_RING_ENABLED`. It marks each badge's character (`.lr15-ring`, `aria-hidden="true"`), again each time 050's `renderAppliedSchoolAffinity()` redraws the badges (a `MutationObserver` on `#cfs_appliedAffinity`, child list only). Marks the page `body.lr15-on`.
- One guarded seam block, `clan-line-badge-ring-seam`. Nothing is saved.

## Build

| Build | SHA-256 | Bytes |
|---|---|---|
| With B06.1 (this branch) | `fb7fdee5048151a488d23ef7b3b22335c2553382b443fceafac0187cef3bce24` | 17,850,466 |
| B06.1 removed (B16) | `7df755ec1c389abbc337ccc2d3e19468b060741b95edfdc79a8d8033d480ee56` | 17,845,403 |

## Light checks (3 December 2026)

- **Own harness** `qa/line-ring-harness.js`: **15/15** (`qa/run-2.log`), ids pinned beforehand (`qa/expected-checks.json`). Run 1: 13/15 (`qa/run-1.log`) on the unit's first version. The badges measured 28 px against the board's 30 px: the board was measured with the web fonts and the harness blocks them, and with the fallback font the 18 px ring made the badge 3 px taller than today. The ring was given a −2 px block margin (the unit's one change), and the check now compares each badge with its own height today on the same page. The window check looked for a "Got it" button, which B18 renamed "OK"; it now finds the sheet's notice window itself. On the build without the unit (B16): **9/15** (`qa/without-unit.log`): the six checks about the unit fail, the nine guards pass.
- **Removal:** `qa/test-removal.py` **10/10** (`qa/removal.log`). Removing B06.1 rebuilds B16's build exactly; B16 removed next gives B11.1's build exactly (`7443b163…8242`); B16 removed with B06.1 kept verifies.
- **Dependencies:** exit 0 (`qa/dependencies.log`). No older remover names this unit's files (`qa/surface-hits.log`).
- **The layers it touches** (`qa/light/touched/`, group 3's runner over B18's frozen list, every leaf with the suite's two preloads): **22/22 harnesses, 1,193/1,193 checks**: B06's 19 (B18 35/35, B18.2 11/11, A04 35/35, the creation wizard 43/43, Phase 12 25/25, Phase 12.1 14/14, Ancestors 349/349, Clan and School Prices 45/45, Advanced Schools 196/196, Supplemental Advanced Schools 156/156, Missing Basic Schools 38/38, Export to PDF 33/33, School Flavour 19/19 and 23/23, the two Clan & School picker fixes 72/72 and 16/16, the three Older School Choices harnesses 5/5, 4/4 and 20/20) and three more that draw on the badges' look: Phase 1 UI Foundations 9/9, Phase 9 Clan-Themed Look 17/17, Phase 4.5.4 Configuration UX 28/28. B06's own harness on this build: 14/14 (`qa/b06-harness-on-b06-1.log`). None needed changing.
- **Test character for the device round:** `qa/B06.1 Kuni Shugenja.json`, the audit's dense Kuni Shugenja (A03's fixture), importable with Import JSON. The harness imports the same character.
- **Removal chain registry:** B06.1 registered after B16.
- **Preview** (`claude-release-15b-b06-1`): page, service worker, manifest and icons match the branch's build byte for byte; on the deployed files the group's six harnesses and the touched layers passed, **2,010/2,010** (`G3 — Reference Text/qa/preview-b06-1.log`).

## Revision 1 (3 December 2026): the badges without their i

On the B06.1 device round the owner marked **Revise** and wrote (verbatim in DEVICE-CHECKS.md, "Round 2 device checks"):

> I wonder if tapping the affinities badge opens up the same info as the "i" tool tip I wonder what is the point in having the separate tool tip "i" icon and I wonder if it should just be removed

Round-4 board, card `b06noi`, **Approve: no i on the badges** (16:51 UTC, 3 December 2026; records in MOCKUP.md, "Round 4"). The owner's word to build: "Yes, after reset".

- **The change:** the stylesheet hides each badge's marked character (`display: none`) instead of drawing the ring; the ring's rules and the badge's centring are gone. The script is unchanged in what it does (it marks the character and takes it out of the spoken name); its comments now say "hidden". The Clan picker's line-up is unchanged.
- **On screen:** each badge is its words alone ("Affinity Earth", "Deficiency Air"), still one button that opens its window; 30 px tall with the web fonts, 27 px narrower than with the ring.
- **Build:** `598a70f005d824325bcaa6c8d276117bd3397a2c1a06f500e0aa94104fc3a727`, 17,849,809 bytes, on branch `claude/release-15b-b06-1-r1` (from `claude/release-15b-b06-1`, with the round-2 device answers and the round-4 records carried over). It replaces revision 0's `fb7fdee5…ce24`. B16's build, below it, is unchanged.
- **Own harness:** 15/15 (`qa/run-r1.log`); 9/15 without the unit (`qa/without-unit-r1.log`). `LR-RING-DRAWN-PHONE`, `LR-RING-PLAY-PHONE` and `LR-RING-AFTER-REDRAW-PHONE` now check that no i shows on either badge (character hidden, nothing drawn, out of the spoken name); the ids are kept.
- **Removal:** 10/10 (`qa/removal-r1.log`), the predecessor B16 unchanged.
- **The layers it touches:** 22/22 harnesses, 1,193/1,193 checks (`qa/light/touched-r1/`, `qa/light-touched-r1.out`), the same set as revision 0. None needed changing.
- **Preview** (`claude-release-15b-b06-1-r1`): all seven files match the branch; on the deployed files **2,010/2,010** (`G3 — Reference Text/qa/preview-b06-1-r1.log`).
- **Device checklist:** https://claude.ai/artifact/4S87CfNiZ91mn7fkNR9bnc (owner's default style), mirrored in DEVICE-CHECKS.md, "Round 3 device checks".
- **Device round (answered 4 December 2026):** checks 1–3 Pass on iPhone Safari and Laptop Edge; check 4 (the Clan line-up) Pass on the iPhone, Not run on the laptop; check 5 (VoiceOver, optional) Not run; no comments. The owner's decision: **Accept**. Not qualified or live: that waits for the owner's word.
- **Found by group 3's full pass** (4 December 2026, run 1): Release 15a A03's harness checks that every grid outside Adv & Disadv keeps the carousel's bottom alignment, and this unit starts the Clan & School pickers row at the top. That check (`OTHER-GRIDS-UNCHANGED`) now follows this unit (`body.lr15-on`), same ids and count (37); declared in both ROLLBACK files. The light checks had not run A03's harness: it reads every grid without naming any, so a name search does not find it.
- **B19** (paused, `claude/release-15b-b19`) was built on revision 0; when resumed it moves onto this revision, and its remover's and removal test's predecessor hash becomes `598a70f0…a727`.
