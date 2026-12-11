# Phase 16 (Part H) — the stats header

Step 2 after Phase 15 (the agreed work order of 9 December 2026). Your key stats sit under your name on every page,
each one a shortcut to its card. Built on branch `claude/step2-stats-header-build-9192e6`, cut from `3beff39f`.

- **Live, 11 December 2026.** Qualified the same day (run 4: every stage and both full passes passed the first time),
  then live on the owner's word ("Yes, go live"); see [Production](#production).

- Design: `../PART H — Stats Header (Step 2)/` (kickoff, mock-ups; round 2 is the agreed look). Board:
  https://claude.ai/artifact/EL8nz7hfz2MWWR3TyFKTz1
- Device round checklist (the owner fills it in): https://claude.ai/artifact/H8frFNmfyV5kexwXGEFa1f, mirrored in
  `DEVICE-CHECKS.md`.
- Fixes board (after the device round): https://claude.ai/artifact/2vnsrCfsDyveSuPZvyBWZD. Fixes round checklist:
  https://claude.ai/artifact/11ct6bkk2neFseQkf1zdij, mirrored in `FIXES-CHECKS.md`.

## The owner's answers (10 December 2026)

| Question | Answer |
|---|---|
| Is this its own phase? | Yes: Phase 16 (Part H). |
| Where does the Rest button go? | It arrives with step 3 (Combat tab). Until then no button and no empty place for one. |
| One release or two? | Two: release 16a is the header (16.1 to 16.8); release 16b is the character picture (16.9), after it. |
| 16.8: which always-on Initiative bonuses? | "Build what it can see": the bonuses the sheet can tell apply from the character alone. Foresight, Swift weapons and Striking as Void wait for step 6. The option not chosen is kept with its pros and cons in 16.8's `ROLLBACK.md`. |

## The units

Each is removable on its own: its own fragment, marker, switch, body class, seam block, harness and `ROLLBACK.md`.

| Unit | What the player sees | Own checks |
|---|---|---|
| [16.1](16.1%20—%20Your%20Stats%20Under%20Your%20Name/) Your stats under your name | Wounds, Armor TN, Initiative, Void and Spell slots under the name (phone: two rows under it; laptop: in the name row); after the fixes, a larger shield and long names that shrink to fit | 34 |
| [16.2](16.2%20—%20Tap%20a%20Stat%20to%20Reach%20Its%20Card/) Tap a stat | Each stat opens its card: Void → Rings & Traits, Wounds → Combat's Wounds, Armor TN and Initiative → Armor & TN (opened), Spell slots → Spell Slots | 16 |
| [16.3](16.3%20—%20Quick%20Access%20Goes/) Quick Access goes | The Quick Access button and panel leave; the dice stays | 10 |
| [16.4](16.4%20—%20In%20a%20Fight/) In a fight | "In a fight · Round N · {Stance} stance" under the stats while Combat active is ticked | 13 |
| [16.5](16.5%20—%20The%20Combat%20i's%20at%20the%20End%20of%20Their%20Headings/) Combat i's at the end | Armor & TN's and Weapons' i at the right end of their headings | 8 |
| [16.6](16.6%20—%20One%20Stance%20i/) One Stance i | One i on the Stance heading: one window with all five stances, yours marked | 12 |
| [16.7](16.7%20—%20Wounds%20Leave%20Initiative%20Alone/) Wounds leave Initiative alone | Wound penalties no longer come off Initiative rolls (audit row I02, question 2 option 1) | 7 |
| [16.8](16.8%20—%20Always-On%20Initiative%20Bonuses/) Always-on Initiative bonuses | Kakita, Bayushi, Tsuruchi, Hiruma Scout, Utaku, Battle 5 and Polearms 3 (Round 1) bonuses applied, each saying why (question 7 option 1); after the fixes, under the Initiative row, one per line | 16 |
| [16.10](16.10%20—%20Save%20in%20the%20Menu/) Save in the ⋯ menu | From the fixes board: Save at the top of the ⋯ menu; a first blank sheet saves itself; the seal stamps on every save | 23 |
| [16.9](16.9%20—%20The%20Character%20Picture/) The character picture | Release 16b: a picture of your character in the header, shown only once you choose one. In Manage a dashed "Add picture" frame takes its place (phone: left of the stats; laptop: before the name, in the room of the subtitle, which gives way while the picture or frame shows); tap to choose (a frame step: move, zoom, OK or Cancel), × to remove. In Play, tap it to see it larger. Saved at 600 px with the character; Export JSON carries it | 70 |

**Declared dependencies:** 16.2, 16.3 and 16.4 depend on 16.1 (each installs only while the header is installed). 16.3
hides Phase 2's (Part H) Quick Access, declared in Phase 2's `ROLLBACK.md`. 16.10 depends on Phase 12.8 (Part K)'s ⋯
menu and Phase 11 (Part K)'s autosave, declared in both phases' `ROLLBACK.md`. 16.9 depends on 16.1 (the picture goes
into the header) and softly uses Phase 12 (Part K)'s modes, Phase 11 (Part K)'s autosave and 16.10's first save, each
through a guard; declared in all four `ROLLBACK.md` files. 16.8 routes through Feature 4.5.15's
pattern (wrapping `advConfigExtendedRollModifiers`), so the registry stays at seven seats. Details in each unit's
`ROLLBACK.md`.

## Measurements (10 December 2026, phone 390 × 844, laptop 1440 × 1000, A03's dense character)

| What | Measured | Target |
|---|---|---|
| Phone top bar with the header | 142 px | 142 px (mock-up) |
| Laptop top bar with the header | 96 px (97 px before the header) | 85 px in the mock-up; the header adds no height |
| With the fight line, phone / laptop | 189 px / 127 px | 169 px / 112 px; about 20 px of the difference is the sheet's own "Round 2." status message in the toolbar, not the header |
| With the picture (16.9; after the fixes, status line cleared), phone / laptop | 142 px / 100.61 px in Play with none, Manage with the frame, and Manage and Play with a picture | The picture adds no height (16.9's `HEADER-HEIGHT-SAME` holds all four to 0.01 px) |
| With the picture, every laptop-layout width (16.9, final build) | 821, 844, 926, 1,024, 1,100, 1,180, 1,280 and 1,440 px; blank sheet, dense character, dense character with a 42-letter name | Height the same in Play and Manage, with the frame and with a picture, and every other part of the header in the same place (16.9's `SAME-HEIGHT-ALL-WIDTHS-*`, `OTHERS-STAY-PUT-*`). The first build (picture before the name's block, subtitle shown) made the header up to 54 px taller between about 820 and 1,210 px: see Release 16b below |

## Removal

`qa/build/chain.py` copies the Phase 0 tree to a scratch folder and takes the units off newest first, each with its own
`qa/remove-phase.py` (generated from Release 15b B13's by `qa/build/make_removers.py`), rebuilding after each. With
16.1 to 16.8, 16.10 and 16.9 in (release 16b), taking all ten off rebuilds **byte-identical to B19.1 as live**
(`33ac9cd3`, 17,918,876 bytes). The stages below were measured on 11 December, after the qualification correction to
16.10's test-hook block (see "Qualification" below). Earlier stages are in git history: the device round's at commit
`5580b57f`, and the accepted build `2eef9d22` at `23ba1f45`. Taking 16.9 off gives the fixes round's build plus that
correction, `32c7cf61`. Taking 16.10 off as well gives stage 8, unchanged, so the correction's lines go with 16.10's
block:

| Stage | Units in, up to | SHA-256 | Bytes |
|---|---|---|---|
| 0 | none (B19.1 as live) | `33ac9cd3b2fb` | 17,918,876 |
| 1 | 16.1 | `1e8848dc06a0` | 17,939,509 |
| 2 | 16.2 | `e9bed7a6aaa5` | 17,945,966 |
| 3 | 16.3 | `350b8caffbd7` | 17,948,688 |
| 4 | 16.4 | `ccda1de9cda6` | 17,952,860 |
| 5 | 16.5 | `5095d495bedd` | 17,954,622 |
| 6 | 16.6 | `c4c85dfaf562` | 17,960,625 |
| 7 | 16.7 | `b7cae893ab71` | 17,963,060 |
| 8 | 16.8 | `c823b2f6376c` | 17,974,836 |
| 9 | 16.10 (release 16a; the fixes round's `b8a059a8` plus the correction) | `32c7cf617b18` | 17,981,314 |
| 10 | 16.9 (the build) | `3d01ae23de51` | 18,015,070 |

`qa/feature-dependencies.py` (Phase 0) per unit, pinned for qualification (`qa/qualify/dependencies-pins.json`,
re-run 11 December on `3d01ae23`):

- 16.2 to 16.8 and 16.9 exit 0.
- 16.1 exits 1, with every hit inside 16.2's, 16.3's, 16.4's or 16.9's own blocks: the declared hard dependency.
- 16.10 exits 1, with four hits inside 16.9's block: the declared soft dependency. The units are entered in `QA — Removal Chain Registry`.

## Checks in other phases' harnesses (declared)

Quick Access going (16.3) and the one Stance i (16.6) change what six older checks pressed. Each now asks the seam
whether the unit is installed and, if so, holds the new state exactly; otherwise it runs as before. None is relaxed.
They are listed in 16.3's and 16.6's `ROLLBACK.md`: Release 15a A02, Release 15b A14, B04 and B18, and Phase 11.3's
(Part K) app bar. Release 15b B12.6 needed no change: 16.6's i carries no text, so the Stance heading still reads
"Stance".

Save moving into the ⋯ menu (16.10) changes four more, listed in 16.10's `ROLLBACK.md`: Phase 12.8's (Part K) toolbar
harness (each Save press opens ⋯ first; the row holds Characters and ⋯; the menu lists Save first), and the Save press in
BUGFIX — Dependant Inline Typing, Release 15a A08 and Release 15b B18. Harnesses that press Save from a script needed no
change. The first full-suite run with 16.10 found two more that list the menu's items, Phase 14's (Part K) Search
and Phase 11.3's (Part K) app bar: both now expect the list to start with Save while 16.10 is installed (declared in
their `ROLLBACK.md` files and 16.10's).

The character picture (16.9) changes one more, listed in 16.9's `ROLLBACK.md` and the fix's own: BUGFIX — Manage Button
Clipping's 1024 px scenario compares every part of the header between Play and Manage, and by 16.9's design the frame
shows in Manage only. Where 16.9 has put its picture in the name's block, a test-only style sets the picture aside and
puts the subtitle and the name back as they are without 16.9; everything else is held exactly as before (36 of 36 with
16.9 and without it).

## Previews for the device round

One branch per unit, each holding every unit up to its own (`qa/build/previews.py`, which checks each build against the
stage above): `claude/p16-1` … `claude/p16-8`, served at `https://claude-p16-<n>.l5r-character-sheet-creator.pages.dev/`.
Those eight are left as they were, as the device round's record. The fixes round has one preview, `claude/p16-10`
(every unit, 16.1 to 16.10): https://claude-p16-10.l5r-character-sheet-creator.pages.dev/.

## QA so far

- Light check (`qa/build/light.cjs`, 16.1 to 16.7): 32/32.
- Each unit's own harness: all pass and are pinned (counts above).
- Full suite on 16.1 to 16.7 (B19.1's flat runner): the failures were the six older harnesses above plus the notice
  leaf, which refuses any sheet but the Phase 0 build (it was given a scratch copy). After the declared conditions, the
  six pass in full on the 16.1 to 16.8 build (11, 35, 17, 12, 23 and 25 checks).
- Full suite on the 16.1 to 16.8 build (`7c8c1d1e`), B19.1's flat runner, 10 December: 7,669 of 7,856 passed in the run,
  with three leaves failing at start-up because real Python was not first on PATH (the Store alias answered: Phase 13's
  (Part K) Library, Release 5a's service-worker checks, Release 5b's notice checks). The run's log is kept as it is.
  Those three, run again with the PATH set: 187/187, 61/61 and 12/12. Together: **7,929 of 7,929**, the expected total.
- Previews: all eight deployed and checked to hold exactly their units (each page is the build plus the deploy's own
  6,777 bytes).
- Test characters for the device round, in `qa/device/`: the dense Kuni Shugenja (A03's), and the Kakita Bushi made
  through the sheet's own controls by `qa/device/make-kakita.cjs` (Iaijutsu 3, Polearms 3, a Nagamaki). Imported
  fresh on phone and laptop it shows "Always on: Kakita Bushi Technique +6 …; Polearms mastery (Rank 3) +5 …" and
  Initiative 4k3 +11; after Next Round the Polearms part goes (4k3 +6).
- Group QA, the device round and qualification follow the grouped QA process.

### The fixes (built 10 December 2026, commit `6587b7cd` and the next)

- Own harnesses, pinned: 16.1 34/34, 16.8 16/16, 16.10 23/23.
- Older harnesses changed for 16.10, each with and without it (without = the stage-8 scratch build `c823b2f6`):
  Phase 12.8 toolbar 37/37 both, Dependant Inline Typing 73/73 both, A08 21/21 both, B18 35/35 both, Search 62/62
  both, app bar 25/25 both. Also Phase 11 characters 70/70 and cfs-sync 72/72 on the build, and 16.1's harness 34/34
  on the build without 16.10.
- Full suite on build `a7184da9`, 10 December (B19.1's flat runner): **7,924 of 7,929**, four leaves failing. The log
  is kept as it is. (1) Apply School Skill Rows, `SSR-SWEEP-EVERY-SCHOOL-APPLIED` (105 of 106): the sweep's first click
  started 16.10's first-blank save, which cleared the status line as the sweep read "Applied …". Fixed in 16.10 (the
  save now holds back only its own "Saved" message); new check `SV1610-FIRST-SAVE-KEEPS-STATUS` fails on `a7184da9` and
  passes on `b8a059a8`; the sweep then 37/37, 106 of 106. (2) Search `S14-MENU-ITEMS-MANAGE`/`-PLAY` and (3) app bar
  `AB-DUPLICATES-HIDDEN`: not given the Save-first term; given it (above). (4) The splash screen's
  `S-FADES-AFTER-READY-AND-5S` (fade within 250 to 1,500 ms) missed once under the suite's load; alone on the same
  build it passed 3 runs of 3, so it is timing, not these units; the check is unchanged.
- Removal chain on build `b8a059a8`: all nine units off gives B19.1's `33ac9cd3` byte for byte.
- Full suite on build `b8a059a8`, 10 December (B19.1's flat runner, 238 leaves): **7,929 of 7,929**, every leaf
  passing, the splash check included. With the phase's own harnesses (34, 16, 10, 13, 8, 12, 7, 16 and 23 checks):
  139 more, all passing.
- Preview `claude/p16-10` re-pushed at `4c874169`: the page is build `b8a059a8` plus the deploy's own 6,777 bytes
  (17,987,555).

## The device round (10 December 2026)

The owner ran the round on the eight previews with the two test characters. **Every check passed as described** (their
words, in the chat; the Claude Doc holds whatever they entered there). Three comments, none a failed check:

1. **16.1, the Armor TN shield** reads well in single digits but looks cramped in double digits; bigger, or growing with
   the number.
2. **16.1, long names** cut short with "…" look messy and cramped; is there another way? The owner leans towards a blend
   of shrinking long names to about three-quarters size and moving Save into the ⋯ menu, aiming for a sheet that is as
   easy and natural to use as possible.
3. **16.8, the "Always on" line** looks cramped and messy. Cause found (my mistake in 16.8): `display()` puts the line
   after `#f_initiative` *inside* its flex row (`field.after(line)`), so the box is squeezed to 20 px and the roll
   (4k3 +11) cannot be seen on a phone. 16.8's harness did not check the box's width.

Also checked from the owner's screenshot: "Initiative Score: 36, 31 before bonuses, Polearms mastery +5" counts nothing
twice (the score is `total - held + now`, Phase 4.5.35's (Part I) model).

### The fixes board (round 1, published 10 December, answered the same day)

- **Board:** <https://claude.ai/artifact/2vnsrCfsDyveSuPZvyBWZD>, a private artifact with an owner-only `answers` store
  (as the step 2 boards). Source `mockups/p16-fixes-board.html`, published form `mockups/p16-fixes-board-page.html`.
- Made by `qa/mockup/fixes.cjs` (pictures and `fixes.json`, drawn in the test browser only, on build `7c8c1d1e`) and
  `qa/mockup/build_board.py` (asserts every number it quotes). Light checks `qa/mockup/board-checks.json`: phone and
  laptop, light and dark, no errors, no sideways scroll, 18 pictures, 4 answers: pass.
- Card 1, the shield: 20 × 22 px today (two digits leave 3.3 to 4.2 px); after, 26 × 29 px, 33 px wide for two digits
  (about 15 px of room). Header height unchanged (142 px phone, 96 px laptop).
- Card 2, long names on a phone (the laptop has room for about 37 letters): today 162 px, about 15 letters. A shrink to
  three-quarters about 19; B Save into ⋯ 214 px, about 19 at full size; **C both (recommended, the owner's leaning)
  about 26**, all four names tried fit, header 142 px; D two lines, 148 px for long names; E own line, 168 px always.
- Card 3, Save into the ⋯ menu (revises Phase 12.8 (Part K)): the first-use gap was measured (a name typed on the blank
  sheet with no characters saved: nothing stored after 3 s). Recommended: the blank sheet saves itself from its first
  change; the 記 seal stamps on every save, not only on a pressed Save. Six earlier harnesses press or measure Save on
  screen and would get declared changes: Phase 11's and 12.8's (Part K) `characters-harness.js` and `toolbar-harness.js`,
  B18's `button-names-harness.js`, A08's `quick-tap-undo-harness.js`, and the bugfixes' `cfs-sync-harness.js` and
  `dependant-typing-harness.js`; plus 16.1's own.
- Card 4, the 16.8 line under the row, one bonus per line, shorter words: the box goes from 20 px to 270 px (phone) and
  231 px (laptop). A new check pins the box's width while the line shows.
- **The owner's answers (10 December, read from the board's store after they said they had answered), all as
  recommended, no notes:**

  | Card | Answer |
  |---|---|
  | 1 · The Armor TN shield bigger, wider for two digits | Approve |
  | 2 · Long names on a phone | C. Both: shrink (to three-quarters at most) and move Save |
  | 3 · Save to the top of the ⋯ menu; a first blank sheet saves itself | Approve: a blank sheet saves itself |
  | 4 · The 16.8 line under the Initiative row, one bonus per line | Approve |

  Options not chosen, kept for the record (card 2): A shrink only (about 19 letters; the longest name tried still cut),
  B Save into ⋯ only (about 19 letters at full size; same), D two lines (header 148 px for long names only), E its own
  line (whole width, but every header 168 px). Card 3: opening Create New Character when there are no characters (the
  blank sheet would stay reachable from the Sheet tab, so it closes the gap less surely); keeping Save in the header.
- Built on the owner's word ("Yes, build them", 10 December 2026): commit `6587b7cd`, then the full-suite fixes (QA
  so far, above). The fixes round's checklist: https://claude.ai/artifact/11ct6bkk2neFseQkf1zdij.

## The fixes round (10 December 2026)

Checked on the iPhone (Safari) and the laptop (Edge) on preview `claude/p16-10` at `4c874169` (build `b8a059a8`), with
the checklist Doc (https://claude.ai/artifact/11ct6bkk2neFseQkf1zdij, mirrored in `FIXES-CHECKS.md`). Every check run
passed on both devices; the two optional checks (33 and 37) were not run; no comments. All four fixes accepted. The
owner: "They all passed and I am happy to accept and proceed." Release 16a (16.1 to 16.8 and 16.10) is complete as
built; next is release 16b, the character picture (16.9), then qualification. Nothing is on `main`.

## Release 16b: the character picture (16.9, 10 December 2026)

Built on the owner's word after the fixes round ("They all passed and I am happy to accept and proceed"), to the agreed
design (board round 2, card 3, with the owner's two points: ring-fenced, shown only once chosen). First build commit
`a593bcc4` (build `441dcd96`, 17,994,497 bytes); its own harness 36 of 36, the nine other units' harnesses all passing,
removal byte-identical, preview `claude/p16-9` made.

**Full suite 3, on `441dcd96` (kept, not re-run): 7,926 of 7,929, two leaves failing**, both caused by 16.9:

- Release 15a A02, `LANDSCAPE-CLEAR` (22 of 23): on a phone held sideways (844 × 390) the header was a different height in
  Play and Manage (152.2 px and 155 px), so switching modes resized the carousel's track and it re-laid itself 60 ms
  later; for that moment the page sat 18 px to the side and the check found no page on screen.
- BUGFIX — Manage Button Clipping, `MT-W1024-SAME-BOX` and `MT-W1024-NOTHING-MOVES` (34 of 36): at 1,024 px the frame,
  45 px and before the name's block, pushed the header onto a second line in Manage and moved the toggle.

A sweep of widths found the cause: the board drew only 390 px and 1,440 px, and between about 820 and 1,210 px wide (a
phone held sideways, a small laptop or tablet) the picture or frame next to the subtitle made the laptop header up to
54 px taller. The owner was shown the header at 1,180 px and 1,440 px, now and with the subtitle giving way, and chose
**Hide the subtitle** (options not chosen, with their pros and cons, are in 16.9's `ROLLBACK.md`, "Narrower laptop screens").

Built as the picture taking the subtitle's room. Hiding the subtitle outright was tried first: it freed more room than
the picture took, so the header could break onto lines differently, and the titlebar spreads a line's items to both
ends, which pulled the picture and the name apart at 844 px. Final design: the laptop picture is 42 px, inside the
name's block over its left edge; the subtitle is hidden but keeps its height and width; the name keeps exactly the room
it has without the picture (54 px left padding, -54 px right margin) and moves down to sit level with the picture's
middle; a name too long for the room beside the picture fades out at its usual end. The header is then identical in Play
and Manage at every width measured, with any name.

QA on the final build (`852e4cdf`, 17,999,897 bytes, recombine BYTE-IDENTICAL):

| Check | Result |
|---|---|
| 16.9's harness, pinned | 53 of 53 (width sweep on a blank sheet, the dense character and a 42-letter name; name level with the picture; print keeps the subtitle; a long name fades, a short one never) |
| The checks bite | two broken copies of the build: without the name's -54 px margin, 50 of 53; with the subtitle removed instead of hidden, 45 of 53 |
| The nine other units' harnesses | all pass: 16.1 34/34, 16.10 23/23, 16.2 16/16, 16.3 10/10, 16.4 13/13, 16.5 8/8, 16.6 12/12, 16.7 7/7, 16.8 16/16 |
| Release 15a A02 / BUGFIX — Manage Button Clipping | 23 of 23 / 36 of 36 (the Manage-button harness with its declared term; 36 of 36 on the build without 16.9 too). A first run on this build found the term did not undo the name's -54 px margin (35 of 36); the term now puts the name back whole |
| Removal chain (`qa/build/chain.py`) | 16.9 off gives `b8a059a8` (the fixes round's build) byte for byte; all ten off gives B19.1 as live, `33ac9cd3`, byte-identical |
| `qa/feature-dependencies.py`, 16.9 with its ids, classes, custom properties and save key | exit 0: every reference inside 16.9's own blocks |
| A save with a picture once 16.9 is gone (`qa/build/picture-removed.cjs`) | 6 of 6 on the build without 16.9 (`b8a059a8`) and 6 of 6 with it switched off (`CHARACTER_PICTURE_ENABLED = false` in the final build: `08fb23d049ed`, 17,999,898 bytes) |
| Full suite 4 (B19.1's flat runner) | **7,929 of 7,929** in 238 leaves, no leaf failing, on `852e4cdf` (10 December 2026; fingerprint `b9509055d31a`). A02 and Manage Button Clipping pass in it |

Preview: `claude/p16-9` at `e3671345`, https://claude-p16-9.l5r-character-sheet-creator.pages.dev/, serving 18,006,674
bytes (the build and the deploy's 6,777). The device checklist is the Claude Doc
https://claude.ai/artifact/Kv7vFQd5hLnvm1bm6GUX4y (checks 40 to 49), mirrored in `PICTURE-CHECKS.md`. Nothing is on
`main`.

### Revision 1: your two additions (10 December 2026)

Your picture checklist passed every check (40 to 48 on both devices; 49, optional, not run), with the decision Revise
and two additions, drawn on `PICTURE-ADDITIONS-BOARD.html` (https://claude.ai/artifact/Gahu2h6MtWspERYdSfm6ry) and
answered "Build both as recommended":

- **In Play, tap the picture to see it larger.** It opens large in the middle of the screen, over a darkened sheet,
  with the character's name under it; a tap anywhere, Esc or its × closes it. In Manage a tap still chooses another
  picture. The picture is now saved at 600 px so it stays sharp large (not chosen: 320 px, smaller saves but a little
  soft; or no larger view).
- **After choosing a photo, frame it.** The photo opens behind a square with guide lines at the thirds: drag it (or the
  arrow keys) to move it, pinch, the mouse wheel or the slider to zoom it; OK keeps that square, Cancel or Esc changes
  nothing. Only the framed square is kept; to frame it again, choose the photo again (not chosen: keeping the whole
  photo too, which could be 1 MB or more per character; or no frame step).

Both stay inside 16.9's own fragment and stylesheet. Size: a very busy photo (random noise, far busier than a real one)
saves at 265,475 characters, under the 400,000 limit; the sheet compresses a little more rather than refuse one.

QA on build `2eef9d22` (18,014,534 bytes, recombine BYTE-IDENTICAL):

| Check | Result |
|---|---|
| 16.9's harness, pinned | 70 of 70 (17 new: the frame step opens, covers and starts on the old square; Cancel and Esc change nothing; arrows, drag, slider, pinch (phone) and wheel (laptop) move and zoom it; a busy photo is still saved; Play's tap shows it larger and every way of closing works) |
| The checks bite | two broken copies: with no frame step, 56 of 70 (all 14 frame-step checks fail); with no larger view, the larger-view check fails and the harness stops |
| The nine other units' harnesses | all pass: 16.1 34/34, 16.10 23/23, 16.2 16/16, 16.3 10/10, 16.4 13/13, 16.5 8/8, 16.6 12/12, 16.7 7/7, 16.8 16/16 |
| Release 15a A02 / BUGFIX — Manage Button Clipping | 23 of 23 / 36 of 36 |
| Removal chain (`qa/build/chain.py`) | all ten off gives B19.1 as live, `33ac9cd3`, byte-identical |
| `qa/feature-dependencies.py`, 16.9 with its new classes too | exit 0: every reference inside 16.9's own blocks |
| A save with a picture once 16.9 is gone (`qa/build/picture-removed.cjs`) | 6 of 6 on the build without 16.9 (`b8a059a8`) and 6 of 6 with it switched off (`283f67185492`, 18,014,535 bytes) |
| Full suite 5 (B19.1's flat runner) | **7,929 of 7,929** in 238 leaves, no leaf failing, on `2eef9d22` (11 December 2026; fingerprint `22e4f40e2768`) |

Preview: `claude/p16-9` at `989c90c3`, https://claude-p16-9.l5r-character-sheet-creator.pages.dev/, serving
18,021,311 bytes (the build and the deploy's 6,777). Checklist rows 50 to 57 in the same Claude Doc and
`PICTURE-CHECKS.md`. Nothing is on `main`.

**Your checks, 11 December 2026:** rows 50 to 56 passed on the iPhone and the laptop (57, optional, not run).
Decision: **Accept**. Release 16b is ready for qualification. Nothing is on `main`.

## Qualification (11 December 2026)

The procedure, pins and results are in `qa/qualify/README.md`.

### Chain 1, on the accepted build `2eef9d22`: failed

- **Passed the first time:** the removal chain, the registry test, all 20 variants and the dependency check.
- **Failed:** the 4x CPU screen passed 220 of 221. Release 15a A03's `VALUES-KEPT` failed.
- **Not started:** the two full passes.
- **Kept, not re-run.**

### The cause

A test page's load through the test seam did not end 16.10's "blank first sheet" state. The seam is built before
`init()`, so it keeps the `applyData` from before 16.10 wrapped it. A03's taps then armed 16.10's first save, which
cleared AE2's given-spells note mid-check, and only at x4. People are not affected. The evidence is in
`qa/qualify/VALUES-KEPT-INVESTIGATION.md`.

### Correction 1 (your choice, 11 December: "Fix 16.10's hook")

16.10's own block in `210-test-seam-and-init.js` now wraps the seam's `applyData` to end the blank first sheet, as the
unit's real wrapper does. The new build is `3d01ae23…`, 18,015,070 bytes, recombine BYTE-IDENTICAL. Nothing a person
sees changed, so no device check is owed. 16.10's ROLLBACK.md records it. Checks before chain 2 (logs in
`qa/qualify/correction-1/`):

| Check | Result |
|---|---|
| The ten units' harnesses | all pass (34, 16, 10, 13, 8, 12, 7, 16, 23, 70) |
| A02 / Manage button (MT) | 23/23 / 36/36 |
| A03 at CPU x4 | the original harness 37/37, and the investigation copy 37/37 three times, with nothing in the save changing |
| Removal chain | all ten off byte-identical to `33ac9cd3`; 16.10 off gives stage 8 `c823b2f6` unchanged |
| On the build without 16.9 (`32c7cf61`) | picture-removed 6/6; 16.10's harness 23/23 |
| Dependencies | every unit matches its pin |
| 16.9 and 16.10 variants, rediscovered | all four match their existing pins; every baseline exact |

### Chain 2, on `3d01ae23`: failed

The first four stages passed. The 4x screen passed 220 of 221. A03 passed 37/37; the one failure was 16.9's own
`CP169-FIRST-BLANK-SAVES-PICTURE` (69/70). That check waited a fixed 2.2 seconds for the first save. At 4x the save
starts 1.25 to 2.21 seconds after a picture is chosen, on chain 1's build too: chain 1 passed it by 9 ms. Nothing a
person sees is wrong. The evidence is in `qa/qualify/PICTURE-SAVE-INVESTIGATION.md`. The records are kept and will not
be re-run.

### Correction 2 (your choice, 11 December: "Wait for the save")

Phase 16's save checks now wait for the save itself, up to 10 seconds and never less than before, then check the same
things. Only test code changed (`qa/build/harness-core.cjs`). The build stays `3d01ae23`, and no device check is owed.
The detail is in `qa/qualify/README.md`. Chain 3 runs under its own record names. Nothing is on `main`.

### Chain 3, on `3d01ae23`: failed

The first four stages passed. The 4x screen passed 220 of 221, 16.9 and A03 included. The one failure was Release 15b
B08.1's typing-speed check in the Clans & Families list: one key took 71 ms against a 50 ms limit. The computer was busy
for the first 18 minutes of the screen: those tests took up to twice as long as in chain 2. Timed afterwards on a quiet
computer, the slowest key takes about 20 ms on the live sheet and on Phase 16 alike. Nothing a person sees is wrong.
The evidence is in `qa/qualify/KEYSTROKE-INVESTIGATION.md`. The records are kept and will not be re-run.

### Chain 4 (your choice, 11 December: "Run 4 unchanged")

Nothing changes: the same build `3d01ae23` and the same checks. The whole chain runs again under its own record names,
then both full passes if it passes. Nothing is on `main`.

### Chain 4, on `3d01ae23`: passed. Phase 16 is qualified

Every stage passed the first time (11 December, 16:08 to 19:56 UTC), with no failure allowed anywhere:

- the removal chain (all ten off gives the live sheet `33ac9cd3` byte for byte), the registry test, all 20 variants
  and the dependency check;
- the 4x CPU screen, 221/221, including 16.9, A03 and B08.1's typing check;
- both full passes: 8,138/8,138 with Phase 16, and 7,856/7,856 with it removed, twice.

The detail is in `qa/qualify/README.md`. Nothing is on `main` until the owner says so; going live is a fast-forward,
and `main` has not moved since the branch took it in.

## Production

**11 December 2026 · Phase 16 live (Claude).** On the owner's word ("Yes, go live"), `main` was fast-forwarded from
`9dd9497f` to `6777ad8a` at 20:31:15 UTC (34 commits, no new merge commit, no force).

- **Files:** all seven deployed files match the qualified build (`qa/live/files-only.json`; `qa/verify-live-files.log`).
  The deploy was current at 20:34:04 UTC, about three minutes after the push; the check's first five fetches still found
  the old page (five "waiting" lines).
  - Application `3d01ae23…10fdc5`; deployed page `486ebf9b…4761b`, 18,021,847 bytes; service worker build
    `3af6bdc4966ae363`.
- **Harnesses:** 224 application harnesses passed **7,664/7,664** on the downloaded production files: B19.1's go-live
  set (212 harnesses, 7,346 checks; its lists read from B19.1's folder), the ten units' own harnesses (209 checks), and
  the two older harnesses Phase 16 changed that the set did not already run, BUGFIX — Dependant Inline Typing (73) and
  BUGFIX — Manage Button Clipping (36). The other eight changed harnesses were already in the set. The three keystroke
  checks passed.
- **Browser/offline smoke:** **22/22**, no page errors.

**Evidence:** [qa/live/live-verification.json](qa/live/live-verification.json), [qa/live/live-qa.log](qa/live/live-qa.log),
[qa/live/live-browser-smoke.json](qa/live/live-browser-smoke.json); `qa/verify-live.log`, `qa/browser-smoke.log`.

**How they ran:** `qa/verify-live.py` (B19.1's script with Phase 16 added) and the Older School Choices browser smoke.

The ledger, the roadmap and CLAUDE.md were updated when these records reached `main`, on the owner's word ("update the ledger, roadmap and CLAUDE.md and put these records on main").
