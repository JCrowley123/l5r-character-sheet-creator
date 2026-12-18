# L5R 4E Character Sheet — Phased Implementation Roadmap

<!-- step3-5-18a-after-p15-roadmap -->
## Step 3.5 after Phase 15 started: release 18a of Phase 18, starting equipment — 18 December 2026

**18 December 2026 · release 18a live (Claude).** On the owner's word, `main` was fast-forwarded from `55ba6bab` to
`49cfd311` at 12:03:18 UTC without force. Phase 18 (Part H), Starting Equipment, release 18a, seven removable units
(markers `PART H PHASE 18.1` to `18.7`): the outfit read; Ashigaru and Riding armour; Apply School puts the School's
outfit in Weapons you own, Armour you own, Koku and Zeni, equipping and wearing nothing; the wizard's Outfit step; a
choice left open in the character check; Sort my outfit for older characters; Ruined City Survivor follows the outfit.
Application `451c53e4…ba06ee`; on the live files 245 application harnesses passed 7,983/7,983 and the browser and
offline test 22/22.

**17–18 December 2026 · Phase 18 so far (Claude and the owner).** The design round's 19 cards were answered on
17 December (the outfit equips and wears nothing; "number this as Phase 18 in Part H"). The device round passed 70/70,
Accept for all seven. Qualification: chain 1 stopped in its first full pass on a fault in the qualification folder's
own set-up (the restored-17b pass was given the two live-site checks); on the owner's word chain 2 ran every stage
again, and every stage passed the first time.

**18 December 2026 · after release 18a (Claude).** The rest of step 3.5: the one weapons list (the round 2 board,
units 18.11 to 18.15, about 25 points, waiting for the owner's answers) and release 18b (18.8 to 18.10, about 8);
then step 4. Step 3.5 has used at most about 28 weekly points so far, against 40 (25–60).
<!-- end-step3-5-18a-after-p15-roadmap -->

<!-- step3-4-done-after-p15-roadmap -->
## Step 3.4 after Phase 15 done: the Android app's export (Phase 0.7.1) — 17 December 2026

**17 December 2026 · step 3.4 live (Claude).** On the owner's word, `main` was fast-forwarded from `cfec2496` to
`f87362e9` at 00:33:16 UTC without force. Phase 0.7.1 (Part F), Android File Export: in the Android app, Export JSON
and Save PDF open Android's Save screen, and Open PDF to print opens Android's print screen; a phone that cannot print
says so. The website is unchanged (application `bc6fff00…168ebdf`); on the live files 238 application harnesses passed
7,897/7,897 and the browser and offline test 22/22. The APK from `main` is 1.0.1016.

**16–17 December 2026 · Phase 0.7.1 (Claude and the owner).** Built in the Android wrapper only, with its own switch,
checks and `ROLLBACK.md`. BlueStacks on the owner's laptop found two faults the laptop checks missed (the page half
never put in; Android 13's own save picker), both fixed; and a phone with no print service now says so. Revision 1
passed on Android 13 and Nougat. The owner skipped the player's phone round ("let's skip the players tests for now and
assume that they pass"). Qualified in five Android stages written down before they ran, each passed the first time.

**17 December 2026 · after step 3.4 (Claude).** Step 3.5, starting equipment, its design round first, on the owner's
word; then step 4. Step 3.4 used at most about 21 weekly points against 15 (10–25).
<!-- end-step3-4-done-after-p15-roadmap -->

<!-- step3-17b-after-p15-roadmap -->
## Step 3 after Phase 15 done: release 17b of Phase 17 — 16 December 2026

**16 December 2026 · release 17b live (Claude).** On the owner's word ("Put 17b live"), `main` was fast-forwarded
from `618a1899` to `98176f0c` at 15:58:51 UTC without force. Production: all seven deployed files match the qualified
build (application `bc6fff00…168ebdf`); 238 application harnesses passed 7,897/7,897 on the downloaded production
files; the browser and offline test passed 22/22. Phase 17 is complete: fourteen units in releases 17a and 17b.

**14–16 December 2026 · release 17b (Claude, the owner and Codex).** Four removable units, markers `PART H PHASE
17.11` to `17.14`: the Wounds window (17.11), the wound log in its Log tab (17.12), Rest with a campfire button in the
header (17.13) and the fight kept when the app closes (17.14). Device round 31 of 32; the revisions (the log moved into
the Wounds window, each character keeps its own fight) built by Codex and accepted. Qualification chain 1 stopped on an
older Unlucky check's timing; corrected on the owner's word ("Yes, as recommended"); chain 2 passed every stage the
first time, with two full passes of 8,371/8,371 and 8,205/8,205.

**16 December 2026 · after step 3 (Claude).** Step 3.4, the Android app's export (below), on the owner's word; then
step 3.5, starting equipment; then step 4. Step 3 used at most about 77 weekly points against 75 (50–110).
<!-- end-step3-17b-after-p15-roadmap -->

<!-- step3-4-android-export-roadmap -->
## Step 3.4: the Android app's export — placed 15 December 2026

**15 December 2026 · the owner's answer (owner).** A player found that Export JSON and the PDF do nothing in the
Android app; both work on the laptop's Edge and Chrome and on the iPhone's Safari. The cause: Phase 0.7's (Part F)
wrapper has no way to hand a file to Android's share sheet or downloads, so the sheet's exports go nowhere; a storage
permission would not help. The owner placed the fix as step 3.4, after release 17b and before starting equipment:
"Have the Android export fix go in as step 3.4". Not chosen: step 10, the small-fixes pack (the owner's first thought),
which would leave a player's characters with no backup or PDF for months. The fix lives mostly in Phase 0.7's folder
and needs a check on an Android phone. About 15 weekly points (10–25), a rough figure. The Android app keeps building
from preview branches as well as `main`, as the owner wants.
<!-- end-step3-4-android-export-roadmap -->

<!-- step3-after-p15-roadmap -->
## Step 3 after Phase 15, the Combat tab (Phase 17): release 17a — 13 December 2026

**13 December 2026 · release 17a live (Claude).** On the owner's word ("put 17a live now"), `main` was fast-forwarded
from `d8a579c1` to `38abbab2` at 22:00:48 UTC without force. Production: all seven deployed files match the qualified
build (application `6f47ff28…ce9ce3c`); 234 application harnesses passed 7,804/7,804 on the downloaded production
files; the browser and offline test passed 22/22.

**12–13 December 2026 · release 17a built (Claude).** Phase 17 (Part H), `PART H — Phase 17 Combat Tab Actions and
Wounds`, ten removable units, markers `PART H PHASE 17.1` to `17.10`: the Actions card (17.1), with spells (17.2),
Kata and Kiho (17.3) and Move (17.4) in it; weapons owned and equipped (17.5), hand slots (17.6) and armour with a type
(17.7) on the Equipment page; Raises before the roll (17.8); hit or miss (17.9); a bow's arrows in the list (17.10).
Release 17b (17.11 to 17.14: the Wounds window, the wound log, Rest, the fight kept) is designed and agreed, and not
started.

**12 December 2026 · the owner's answers in step 3's design (owner).** The audit's question 4: Rest greyed out in a
fight, and the wound log clears itself at no Wounds and keeps at most 10 entries; question 8: armour as an item with a
type; question 9: Move with your distances. Rest is a header button with a small campfire. The options weighed are in
`Part H — Sheet UI-UX/PART H — Combat Tab Actions and Wounds (Step 3)/README.md`.

**13 December 2026 · the device rounds, the revisions and qualification (owner and Claude).** All 56 device checks
passed; five units revised on the owner's board (ten cards, all as recommended, among them the arrow given back when an
attack's roll window is cancelled, a fault older than Phase 17); the re-check kept all seven revised units. Chain 1
passed every stage the first time: 4× CPU 231/231, two full passes of 8,278/8,278 with the units and 8,065/8,065 without.

**13 December 2026 · after release 17a (Claude).** Release 17b on the owner's word; then starting equipment (below);
then step 4. Step 3 has used at most about 47 weekly points so far, against 75 (50–110) for both releases.
<!-- end-step3-after-p15-roadmap -->

<!-- starting-equipment-roadmap -->
## Starting equipment, its own phase straight after Phase 17 — 13 December 2026

**13 December 2026 · the owner's idea and answer (owner).** From 17a's device round: the creation wizard offers the
starting outfit's choices (a Kakita's "any 1 weapon"), as it does for Skills and Spells; a choice can be left open, and
the check on Identity then names it, to put right in Manage mode; outfit lines go where they belong (armour into Armour
you own, koku into money, weapons into Weapons you own); a Daisho gives a Katana and a Wakizashi. Older characters are
put right too: Apply School has always put the whole outfit into Items as plain lines, so an older character's light
armour does not reach Armour you own. On 17a's revision board (card 10) the owner placed it as its own phase straight
after Phase 17, with its own design round first (every School's outfit line read for its choices); release 17b is not
held up, and step 4 moves back by one (starting equipment is numbered 3.5 in the ledger, so the later steps keep
their numbers). The
options not chosen: before 17b (older characters put right sooner; 17b waits for a design round) and later, after the
agreed steps (nothing moves; the outfit stays plain text). About 40 points (25–60), a rough figure until its design
round. Nothing is built.
<!-- end-starting-equipment-roadmap -->

<!-- project-tidy-up-roadmap -->
## A whole-project tidy-up, the last step after Phase 15 — 13 December 2026

**13 December 2026 · added at the owner's request (owner and Claude).** The owner asked for a project tidy-up at the end,
as its own phase: an audit of the whole project to find and fix small faults missed along the way, such as an unskilled
weapon's damage window reading "(Kyujutsu 0)" where its attack reads "Unskilled" (that one is parked for step 10). It is
step 16 of the order after Phase 15, the last. Audit first: every roll and window driven on the test characters to
find the same thing worded two ways; every note left as found but not fixed gathered into one list; checks and
kill-switches that can never fail; rule wording against the books. Then the owner's rulings, one finding per card, and
the fixes in groups with their checks, removal proofs and device rounds. The audit about 40 points (25–60); the fixes
costed from what it finds. Nothing is built.
<!-- end-project-tidy-up-roadmap -->

<!-- step4-action-tracking-roadmap -->
## Action tracking, added to step 4 after Phase 15 — 13 December 2026

**13 December 2026 · the owner's idea, placed in step 4 (owner and Claude).** The sheet keeps what the character has
done this Turn, so after a Complex action only Free actions are left, and after one Simple action only a second Simple
and Free ones. Step 4 brings turn order, so the sheet knows when a Turn starts and ends. A rules read of everything that
changes what an action costs comes first. In full under "Action tracking" in the PLANNED Combat tab section, and in the
ledger's 13 December entry (with the weapon-swap question answered from Core p.85). Nothing is built.
<!-- end-step4-action-tracking-roadmap -->

<!-- step2-after-p15-roadmap -->
## Step 2 after Phase 15, the stats header (Phase 16) — 11 December 2026

**11 December 2026 · Phase 16 live (Claude).** On the owner's word ("Yes, go live"), `main` was fast-forwarded from `9dd9497f` to `6777ad8a` at 20:31 UTC without force (34 commits; the branch had taken in `main` once during the build). Production: all seven deployed files match the qualified build (application `3d01ae23…10fdc5`, page `486ebf9b…4761b`, service worker build `3af6bdc4966ae363`; the deploy was current about three minutes after the push); 224 application harnesses passed 7,664/7,664 on the downloaded production files (B19.1's go-live set, 212 harnesses and 7,346 checks; the ten units' own 209; and 109 in the two older harnesses Phase 16 changed that the set did not already run); the browser/offline smoke passed 22/22. [Phase 16's README](<Part H — Sheet UI-UX/PART H — Phase 16 Stats Header/README.md#production>).

**10–11 December 2026 · Phase 16 built (Claude).** Ten removable units, markers `PART H PHASE 16.1` to `16.10`, in two releases. Release 16a, the header: 16.1 your stats under your name (Wounds, Armor TN, Initiative, Void and Spell slots), 16.2 tap a stat to reach its card, 16.3 Quick Access goes, 16.4 the fight line ("In a fight · Round N · stance"), 16.5 the Combat i's at the end of their headings, 16.6 one Stance i, 16.7 wounds leave Initiative alone, 16.8 the always-on Initiative bonuses (Kakita, Bayushi, Tsuruchi, Hiruma Scout, Utaku, Battle 5 and Polearms 3), and 16.10 Save in the ⋯ menu, which came from the fixes board. Release 16b: 16.9, the character picture, shown only once chosen, with a frame step and a larger view in Play. The first device round passed every check, with three comments (the Armor TN shield at two digits, long names, 16.8's line) that became the fixes board; the fixes round passed on the iPhone and the laptop; the picture's round passed with two additions, built as its revision 1 and accepted.

**10 December 2026 · the owner's answers in step 2 (owner).** Phase 16 is its own phase. Rest arrives with step 3, with no button and no empty place for one until then. Two releases, 16a and 16b. The audit's question 2, option 1: leave Initiative alone, as the book does. Question 7, option 1, "Build what it can see": Foresight, Swift weapons and Striking as Void wait for step 6, and the option not chosen is kept in 16.8's `ROLLBACK.md`. The fixes board's four answers as recommended. The picture shown only once chosen, and its two additions built as recommended.

**11 December 2026 · Phase 16 qualified (Claude).** On the owner's word ("start Phase 16's qualification now"), every stage to pass the first time; a stopped stage kept, never re-run, and each next step on the owner's word. Run 1 (build `2eef9d22`) stopped at the 4× CPU screen, 220/221, on Release 15a A03's `VALUES-KEPT`: a test page loaded through the test seam kept 16.10's "blank first sheet", because the seam takes `applyData` before `init()`. Correction 1 ("Fix 16.10's hook"): 16.10's seam block wraps the seam's `applyData` too; build `3d01ae23`, nothing a person sees changed. Run 2 stopped at the 4× screen, 220/221, on 16.9's own `CP169-FIRST-BLANK-SAVES-PICTURE`, which waited a fixed 2.2 seconds for a save that starts 1.25 to 2.21 seconds after a picture is chosen at 4×. Correction 2 ("Wait for the save"): Phase 16's save checks wait for the save itself, up to 10 seconds and never less than before; tests only. Run 3 stopped at the 4× screen, 220/221, on Release 15b B08.1's typing check: one key took 71 ms against 50 while the computer was busy, and on a quiet computer the slowest key takes about 20 ms on the live sheet and on Phase 16 alike. The owner chose "Run 4 unchanged". Run 4 (16:08 to 19:56 UTC) passed every stage first time: removal byte-identical to B19.1 as live, the removal chain's own test 11 OK, all 20 variants and the dependency check on their pins, the 4× screen 221/221, and both full passes, candidate **8,138/8,138** (248 leaves) and retained **7,856/7,856** (236 leaves), the ten units removed rebuilding `33ac9cd3…110ea` exactly each time. [The qualification](<Part H — Sheet UI-UX/PART H — Phase 16 Stats Header/qa/qualify/README.md>).

**11 December 2026 · after step 2 (Claude).** Step 3, the Combat tab: actions and wounds, on the owner's word. Its audit questions (Rest during combat, the wound log, armour, Move Actions) are put to the owner when it is designed; Rest's button arrives with it. Six Initiative bonuses wait for step 6.
<!-- end-step2-after-p15-roadmap -->

<!-- ft53-duel-design-roadmap -->
## The Iaijutsu duel's design (FT-53) — 10 December 2026

**10 December 2026 · a Duel button, designed (owner and Claude).** The owner proposed a Duel button on the Combat tab. It opens a popup that takes the player through the duel's stages, offering the dice, Void and Raises at each one: for a bushi the Iaijutsu duel (Core pp.87–88: Assessment, Focus, Strike), for a shugenja the shugenja's duel. Claude agreed and added five points:
the duel type suggested from the School rather than decided; the opponent's numbers asked when a stage needs them;
Assessment's facts, its +1k1 to Focus and a Concede button; every roll through the existing roll preview; and the
duel's start and end (first blood or death, Center Stance, Dazed, the kharmic strike, a skirmish after). It stays at
step 13, after Raises (step 3), rounds (step 4) and Techniques (step 6); taryu-jiai needs the Book of Fire's sections
read first. The design is under FT-53 in the PLANNED Combat tab section. Nothing is built.

<!-- step1-after-p15-roadmap -->
## Step 1 after Phase 15, the combat groundwork — 9 December 2026

**9 December 2026 · B19.1 live (Claude).** On the owner's word ("Yes, go live"), `main` was fast-forwarded from `d562107f` to `960bb922` at 21:08 UTC without a merge commit or force (3 commits). Production: all seven deployed files match the qualified build (application `33ac9cd3…110ea`, service worker build `3fc65a6a0816e110`; the deploy was current about four minutes after the push); 212 application harnesses passed 7,346/7,346 on the downloaded production files (group 5's go-live set, 211 harnesses and 7,330 checks, plus B19.1's own 16; the rest of its light set was already among them); the browser/offline smoke passed 22/22. [B19.1's README](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B19.1 — Search Keeps Up with Typing/README.md>).

**9 December 2026 · B19.1 built and qualified (Claude).** B19.1, Search keeps up with typing, is one removable unit after B19 (marker `PART H PHASE 15.2.15.1`). Phase 14.1's (Part K) facets check `F141-UI-KEYSTROKE-UNDER-50MS`, unchanged, had sat at its 50 ms limit on the live build. Search's page drew each row twice per key, and its bar measured the layout during the key; with B19.1 each row is drawn once and no layout or style work happens during a key. At 4× CPU on a phone-sized page, the slowest key's work fell from 34.2 and 25.9 ms (two rounds, live) to 14.4 and 12.7 ms. Nothing on screen changes, so there was no device round. Qualification ran at the behaviour tier on the owner's word ("Yes run B19.1's two full qualification passes"), every stage first time: removal 11/11, the removal chain's own test 11 OK, both negative variants failing exactly their three pinned checks, dependencies exactly the six hand-back lines, and the 4× CPU screen 211/211 with the keystroke check strict. The owner's 8 December allowance for that check was carried to the runs with B19.1 removed only, and was not needed. Both full passes (18:57 to 21:04 UTC): candidate **7,929/7,929** (238 leaves) and retained **7,840/7,840** (235 leaves), the unit removed rebuilding group 5 as live `616f88cb…47fb` exactly each time.

**9 December 2026 · the combat rules read and audit (Claude).** The agreed plan had Codex read and Claude audit; the owner had no Codex usage left that week, so Claude did both. Read: the Core Rulebook pp.75–90 in full, every book by search for what changes Initiative or puts a condition on someone, and Core's combat Advantages and Disadvantages (Quick and Leadership in full). Not read: mass battles, the supplements' optional duel and grapple chapters, and the Techniques that change attacks or damage, which step 6 reads. 71 rules checked against the live sheet: 23 correct, 5 partly, 5 wrong, 38 missing. Four discrepancies and nine questions, none fixed and none yet put (part 4). [The audit](<AUDIT — Combat Groundwork 2026-12-09/README.md>).

**9 December 2026 · resistance questions 5, 6, 8, 9 and 10 answered (owner).** 5: leave the eight optional and unusual rules out of the first build; later, perhaps, switches off by default in a GM or campaign settings section. 6: each recovery roll (Dazed, Stunned, staying awake when Fatigued) with its condition on the Combat tab, step 4; drowning out. 8: broad bonuses (Rank 5 masteries on contests, Heart of Vengeance) stay with the roll, not the list of things you can resist, so nothing counts twice. 9: leave out all 40 effects others put on a character; the player types the bonus into "Something else…". 10: decide each case when that ability is built, leaning to each rule's wording ("instead" uses the larger and says which; two separate rules both add; a penalty printed twice counts once). [The answers](<AUDIT — Combat Groundwork 2026-12-09/OWNER-RESPONSES-RESISTANCE-AUDIT.md>).

Question 9's five options, with their pros and cons, are in the build ledger's 9 December entry on step 1 and in the answers file.

**9 December 2026 · after step 1 (Claude).** Step 2, the stats header, on the owner's word.
<!-- end-step1-after-p15-roadmap -->

<!-- g5-15b-roadmap -->
## Release 15b group 5 — 9 December 2026

**9 December 2026 · Release 15b group 5 live (Claude).** On the owner's word ("Go live now", then "Try again" after the first attempt stopped at the weekly limit), `main` was fast-forwarded from `7629b938` to `e7d8f06b` at 01:16 UTC without a merge commit or force (16 commits). Production: all seven deployed files match the qualified build (application `616f88cb…47fb`, service worker build `536040cc14da90f7`; the first files-only check found the service worker not yet deployed and was kept, the second matched); 211 application harnesses passed 7,330/7,330 on the downloaded production files (group 4's go-live set, plus group 5's nine harnesses and the eight of its light set not already among them, each counted once; a first full run, kept, lost Phase 13's (Part K) Library harness at 0/187 before any check, because the `python` command it starts was the Windows Store alias, not Python; every other harness passed there, and the re-run had Python on the path); the browser/offline smoke passed 22/22. [Group 5 handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/G5 — Print and About/HANDOVER.md>).

**8 December 2026 · Release 15b group 5 qualified (Claude).** Release 15b's last group is nine units on one branch, markers `PART H PHASE 15.2.18` to `15.2.26`. Seven are the browser print (B12, from the owner's notes FT-30 and FT-35): the Rings row fits the page (B12), no buttons on paper, with an unchosen picker printed as an empty line (B12.1), no roll column (B12.2), the six screen instructions stay on screen (B12.3), Advantages beside Disadvantages (B12.4), sections run on (B12.5) and no empty panels (B12.6); A03's dense character prints on 7 pages instead of 8. Two are the colophon (B13): the Background page's footer goes (B13) and the mon leaves the tab bar (B13.1). Card 9 (About) was not built, on the owner's answer. None of it changes the app's Print / Export PDF button, which makes the standard 4e sheet. At the device round on 7 December all 33 checks passed on the iPhone and the laptop and all nine units were accepted; the checklist was corrected first to say which print to use.

Qualification ran at the behaviour tier, on the owner's word. A fault in the group's own test helper, found by variant discovery, was corrected test-only before any stage. The chain **stopped** twice, each kept as it ran. First at removal, 106/107: B12.1's check counted exactly two unchosen pickers, which holds only with Release 15a present; on the owner's word ("Yes, go ahead") it now asks for at least one, the Ancestor picker among them, every one an empty line (scoped proof 3/3). The continuation passed removal 107/107, variants 18/18 and dependencies 9/9, then stopped at the 4× CPU screen, 209/210, on Phase 14.1's (Part K) facets check `F141-UI-KEYSTROKE-UNDER-50MS`. Group 4 as live fails it too (3 of 6 runs, against 4 of 6 for the candidate), and timed in milliseconds the candidate is as fast as the live build; a quiet machine did not settle it. On the owner's word ("Go with your recommendation") that one check became a known failure shared with the live build, the check unchanged, every other check still required (proof of the allowance 17/17). Both full passes then passed first time (8 December, 01:26 to 03:31 UTC), without needing the allowance: candidate **7,913/7,913** (237 leaves) and retained **7,724/7,724** (226 leaves), the group removed rebuilding group 4 as live `099e5041…24fb` exactly each time.

**9 December 2026 · after 15b group 5 (Claude).** Release 15b is complete. Nothing is started: what follows waits for the owner's word, with After Phase 15 (part 2) holding the order agreed after G6, the resistance phase first.
<!-- end-g5-15b-roadmap -->

<!-- g4-15b-roadmap -->
## Release 15b group 4 — 7 December 2026

**7 December 2026 · Release 15b group 4 live (Claude).** On the owner's word ("Go live", to the question "Shall I take group 4 live and update the ledger?"), `main` was fast-forwarded from `c9e3e90b` to `42088236` at 00:01 UTC without a merge commit or force (25 commits). Production: all seven deployed files match the qualified build (application `099e5041…24fb`, deployed page `5d623ccc31fe…`, service worker build `440dfa641c37c8a5`); 194 application harnesses passed 7,080/7,080 on the downloaded production files (group 3's go-live set, plus group 4's four harnesses and the four of its light set not already among them, each counted once); the browser/offline smoke passed 22/22. [Group 4 handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/G4 — Search Controls/HANDOVER.md>).

**6 December 2026 · Release 15b group 4 qualified (Claude).** Release 15b's Search-controls group is four behaviour units on one branch, markers `PART H PHASE 15.2.15` to `15.2.17`, with `15.2.17.1`: B19 (Search's Bar at the Top: once Search is scrolled, one bar at the top holds "‹ Back", the search box and "Home"; it slides away while you scroll down and comes back when you scroll up; approved at group 3's round 3 and paused there, then resumed here as B07's answer), B07 (Filters in Search's Bar: in a list with filters the bar gets "Filters", which opens the list's own filters under it and shows how many are on), B08 (More Filters: Advantages' and Ancestors' Cost, Disadvantages' Value and Weapons' Type, renamed "Item type", move into a "More filters" box, so Skill is the one weapon filter in view) and B08.1 (Clans or Families: Search's Clans & Families list can show All, Clans or Families; split from B08 at the build, so either can come out alone). The board (5 December, eight cards) was answered as recommended, except that Skill's names stay as they are. At the device round on 5 December every check passed on both devices (36/36) and all four units were accepted; its one comment, on check 8, became B19's revision 1 (typed results open at their top; typing from an entry keeps every letter and the list's filters), approved on its card and accepted at a short device check (6/6 on both devices, 6 December). Before qualifying, at the owner's request, every combination of the four units was removed in every order (34 orders over 11 combinations): the order never mattered.

Qualification ran at the behaviour tier, on the owner's word ("start qualification for group 4 now"). The chain (18:15 to 19:49 UTC) passed group removal 26/26, the 14 negative variants on their pins and dependencies 4/4, then **stopped** at the 4× CPU screen, 200/201: the failed leaf was not one of the group's but B18.2's harness, 10/11 on `IE-OTHERS-STAY-PHONE`, in its first run under a CPU throttle. The check compared screen positions, and at 4× CPU the carousel reports it has settled while its track is still a few pixels past the page; group 3 as live fails it the same way, and nothing a user sees changes. The chain was kept as it ran and not run again. A first correction (wait for the track to rest exactly on its page) failed its scoped proof 2/6, because the carousel can rest a pixel off a page even at normal speed; it was withdrawn and its proof kept. On the owner's word ("Yes, go ahead") the check now reads each i against its own page (test only, same ids and count, recorded in B18.2's README); its scoped proof passed 6/6, and a continuation checked that nothing else had changed. Both full passes then passed first time (21:41 to 23:42 UTC): candidate **7,797/7,797** (228 leaves) and retained **7,647/7,647** (222 leaves), the group removed rebuilding group 3 as live `598a70f0…a727` exactly each time.

**7 December 2026 · after 15b group 4 (Claude).** Next: Release 15b group 5 (B12, B13), mock-ups first, on the owner's word. It is Release 15b's last group.
<!-- end-g4-15b-roadmap -->

<!-- g3-15b-roadmap -->
## Release 15b group 3 — 4 December 2026

**4 December 2026 · Release 15b group 3 live (Claude).** On the owner's word ("Yes, go live"), `main` was fast-forwarded from `4dadac7c` to `8cfd4c95` at 16:57 UTC without a merge commit or force (34 commits). Production: all seven deployed files match the qualified build (application `598a70f0…a727`, deployed page `0b391894ddd0…`, service worker build `a960d0f7ba6a0480`); 186 application harnesses passed 6,929/6,929 on the downloaded production files (A03's 23 always run, plus each unit's own harness and the layers it touches, each counted once); the browser/offline smoke passed 22/22. [Group 3 handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/G3 — Reference Text/HANDOVER.md>).

**4 December 2026 · Release 15b group 3 qualified (Claude).** Release 15b's reference-text group is six screen-only units on stacked branches, markers `PART H PHASE 15.2.11` to `15.2.14`, with `15.2.13.1` and `15.2.11.1`: B06 (The School in One Line: the Clan & School page's instructions become one line, shown only in Manage, and the School's details move behind an i at the end of its line), B10 (Old Spell Names Kept for Search Only: "Formerly …" goes from Search, and the old names still find the spell), B11 (Blackmail on Four Different People: Search says the Scorpion Instigator needs Blackmail on 4 different people), B11.1 (Every Counted Requirement in Search: Search names what the picker counts for 13 more Advanced Schools and 10 Paths), B16 (One Link for a Page Range: a page range is one link, with the Library badge after it) and B06.1 (B06's revision: in Manage the Clan picker lines up with Family and School, and at its revision 1 the Affinity and Deficiency badges are their words alone, with no i). Round 1 of the mock-ups (seven cards, 30 November) was approved as recommended. At the device round on 1 December every check passed (50/50); B10, B11, B11.1 and B16 were accepted, and B06 was marked Revise, with notes on the Clan picker, the badges' i and Search. Round 2 (3 December) approved the Clan line-up and the badges' ring i and asked for Search's bar to change; round 3 approved the revised bar (B19), which the owner then paused ("Not yet"). At B06.1's device round (14/14) the owner asked whether the badges needed their i at all; round 4 took it off ("Approve: no i on the badges"), and revision 1 was accepted on 4 December.

The chain ran once (14:30 to 14:35 UTC) and passed: group removal 54/54 (all six removed restores the B18 group as live `92dbe653…3e82` exactly; B06, B10, B11, B11.1 and B16 each removed alone and B06.1 by its own removal test, with every kept harness run in full; B18.4 removed with the group kept; and all 26 Release 15a units removed with the group kept, on which all six harnesses passed) and dependencies 6/6. Full pass run 1 (14:35 to 15:07 UTC) **failed**: candidate 7,719/7,720, on one check of Release 15a A03's harness, `OTHER-GRIDS-UNCHANGED`, which expects every grid outside Adv & Disadv at the bottom alignment and found the Clan & School pickers row at the top, which is B06.1's approved line-up. The application was right and the check predated B06.1. Run 1 was kept as it ran and not run again; the check now expects that row at the top while B06.1 is installed (test only, same ids and count, declared in both ROLLBACK files), a scoped proof passed 5/5, and a continuation checked that nothing else had changed. Run 2 (15:14 to 16:13 UTC) passed: candidate **7,720/7,720** (224 leaves) and retained **7,571/7,571** (216 leaves), restoring the B18 group exactly. B06.1's light checks had not run A03's harness, because they choose older harnesses by the names a unit uses, and that check names none. No 4× CPU screen: B10, B11, B11.1 and B16 change words and links as they are drawn, and B06's and B06.1's MutationObserver callbacks are microtasks.

**4 December 2026 · after 15b group 3 (Claude).** Next: Release 15b group 4 (B07, B08; behaviour), mock-ups first. B19, Search's bar at the top, stays paused on the owner's word ("Not yet"); when resumed it moves onto B06.1 revision 1. For later groups: a unit that changes layout also runs, among its light checks, the older harnesses that check layout page-wide, such as A03's.
<!-- end-g3-15b-roadmap -->

<!-- b18-15b-roadmap -->
## Release 15b B18 group — 29 November 2026

**29 November 2026 · Release 15b B18 group live (Claude).** On the owner's word ("Yes, go live", to the question "Shall I put the B18 group live?"), `main` was fast-forwarded from `450362b9` to `b5729354` at 19:15 UTC without a merge commit or force (20 commits). Production: all seven deployed files match the qualified build (application `92dbe653…3e82`, deployed page `9d4e2f91b3e3…`, service worker build `0d7a6f1ae2cc9c49`); 165 application harnesses passed 6,378/6,378 on the downloaded production files (A03's 23 always run, plus each unit's own harness and the layers it touches, each counted once); the browser/offline smoke passed 22/22. [B18 group handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B18 — One Name per Button Job/HANDOVER.md>).

**29 November 2026 · Release 15b B18 group qualified (Claude).** B18, One Name per Button Job, is five screen-only units on stacked branches, markers `PART H PHASE 15.2.10` to `15.2.10.4`: B18 (one word for each button job across the sheet, with spoken names to match: "Reset session" reads "Reset", "Use it now" "Use", "Got it" "OK", Yes and No "Confirm" and "Cancel", "Re-roll" "Reroll", "Spend Luck" "Reroll with Luck", "+ Emph" "+ Add Emphasis", "+Book" "+ Add Book", "Export to PDF" "Export PDF", and the Combat tab's ⓘ and 👁 the ring i; Touch of the Void keeps "Keep control (TN 30)"), B18.1 (One Size for Reset: every Reset 28 px, in capitals, with the buttons on its row), B18.2 (The i at the End of Its Row), B18.3 (Luck Without Its i) and B18.4 (One Look for Rank Windows: Unlucky's and Elemental Imbalance's Rank in Wealthy's and Perceived Honor's look, and the Disadvantage window's empty bar gone). The owner ruled on the inventory on 24 November and asked for one change per card ("It may be easier to show me 1 button change at a time with the side by side comparison"); round 1 (19 cards approved, Touch of the Void kept) and round 2 (Reset's size and the i) were approved on 25 November. At the device round on 27 November every check passed on the iPhone and the laptop, and B18, B18.1 and B18.2 were accepted. The owner's two notes there (remove Luck's i; Unlucky's rank picker is not like the other rank pickers) became round 3, approved with no notes on 29 November, built the same day as B18.3 and B18.4, and accepted at their device check.

The chain ran twice. Attempt 1 (17:17 to 17:26 UTC) stopped at its dependencies stage: B18 was searched with its seam block's name, `button-names-seam`, which is part of B01's live block name `check-button-names-seam`, so the checker gave B01's block to B18. That was a fault in the search terms, not in the code; the term was dropped and attempt 1's records are kept. Attempt 2 (17:27 to 17:37 UTC): group removal 41/41 (all five removed restores group 2 as live `1f002be9…5819` exactly; B18, B18.1, B18.2 and B18.3 each removed alone and B09 removed with the group kept, with every kept harness run in full; and all 26 Release 15a units removed with the group kept, on which all five harnesses passed) and dependencies 5/5. One full pass followed (17:37 to 18:42 UTC): candidate **7,644/7,644** (218 leaves) and retained **7,489/7,489** (211 leaves), restoring group 2 exactly. No 4× CPU screen: every change is made inside the call that draws the control. Before the chain, a trial run of the group removal found the harnesses of B18.1, B18.2 and B18.3 reading B18's words on the build without B18 (38/41); they were fixed with the same ids and counts. Fifteen older harnesses now follow B18's or B18.1's switch, also with the same ids and counts.

**29 November 2026 · after the 15b B18 group (Claude).** Next: Release 15b group 3 (B06, B10, B11, B16), mock-ups first. Left from B18, for the owner's choice: the creation wizard's − and + keep their names, and an Emphasis's ✕ is heard without the Emphasis's name.
<!-- end-b18-15b-roadmap -->

<!-- g2-15b-roadmap -->
## Release 15b group 2 — 24 November 2026

**24 November 2026 · Release 15b group 2 live (Claude).** On the owner's word ("Go live"), `main` was fast-forwarded from `acdb6f75` to `be14d725` at 22:53 UTC without a merge commit or force. Production: all seven deployed files match the qualified build (application `1f002be9…5819`, deployed page `0f3f9b841764…`, service worker build `ac7f49e9781c15eb`); 159 application harnesses passed 6,263/6,263 on the downloaded production files (A03's 23 always run, plus each unit's own harness and the layers it touches, each counted once); the browser/offline smoke passed 22/22. [Group 2 handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/G2 — Action Labels and Wording/HANDOVER.md>).

**24 November 2026 · Release 15b group 2 qualified (Claude).** Release 15b's second group is four screen-only units on stacked branches, markers `PART H PHASE 15.2.6` to `.9`: B01 (Check Buttons Named for What They Do: seven Disadvantage check buttons named for what they do, such as Brash's "Resist insult (TN 25)" and Lost Love's "Steady yourself — Spend Void", each spoken name starting with the button's words; in round 2, Lord Moon's resist button at the check buttons' size, Touch of the Void's button outlined and named "Keep control (TN 30)", and ten failure lines without "Tell the GM"), B03 (Lead an Ally: Leadership reads "Lead an ally" and Quick reads "Use", each with its amount beside it, both outlined in round 2), B05 (You Remain in Control: Touch of the Void's and Lord Moon's Curse's success lines) and B09 (Skill Picker Traits from the Final List: Intimidation reads "(Awareness)", like the row it adds). The owner accepted B05 and B09 at the first device round and asked for a narrow round 2 for B01 and B03 ("Approve as shown"), which passed and was accepted at the second.

Every stage passed first time. The chain ran once (19:27 to 19:30 UTC): group removal 30/30 (all four removed restores group 1 as live `5ac767c6…574d` exactly; B01, B03 and B05 each removed alone and B17 removed with the group kept, with every kept harness run in full; and all 26 Release 15a units removed with the group kept, on which all four harnesses passed) and dependencies 4/4. One full pass followed (19:30 to 20:26 UTC): candidate **7,562/7,562** (213 leaves) and retained **7,432/7,432** (207 leaves), restoring group 1 exactly. No 4× CPU screen: B09's relabelling runs in a MutationObserver callback, a microtask, which a slower CPU cannot reorder.

**24 November 2026 · after 15b group 2 (Claude).** Next: the owner's rulings on B18's button inventory, then Release 15b group 3 (B06, B10, B11, B16), mock-ups first. Parked from group 2's device round: a consistency unit for badges, ticks and how an entry shows its choice (Lord Moon's tick, Great Potential's pill), and the combat notes (a full rules read and audit before the combat overhaul, with status conditions such as Dazed tracked).
<!-- end-g2-15b-roadmap -->

<!-- g1-15b-roadmap -->
## Release 15b group 1 — 23 November 2026

**23 November 2026 · Release 15b group 1 live (Claude).** On the owner's word ("Go live"), `main` was fast-forwarded from `3b499a88` to `e638e052` at 19:56 UTC without a merge commit or force. Production: all seven deployed files match the qualified build (application `5ac767c6…574d`, deployed page `0036400e1138…`, service worker build `40a5ee3f5b408a43`); 130 application harnesses passed 5,541/5,541 on the downloaded production files (A03's 23 always run, plus each unit's own harness and the layers it touches, each counted once); the browser/offline smoke passed 22/22. [Group 1 handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/G1 — Totals and Their Breakdowns/HANDOVER.md>).

**23 November 2026 · Release 15b group 1 qualified (Claude).** Release 15b's first group is four screen-only units on stacked branches: A14 (One Net Wound Penalty: with Low Pain Threshold or Strength of the Earth the Wounds line, each level's spoken name, the level's window and Quick Access show the one penalty that applies, an i opens the rank's penalty, each entry with its page and the total, and the roll preview keeps one row, "-5 to total — Nicked"), B04 (One Armor TN Breakdown: Quick Access's Armor TN has an i and Blind's line there goes; the i and the Combat card's formula i show one table that adds up), B14 (Jigoku's Total, Then Its Arithmetic: "+8 to total — Taint Rank 4 × 2 (Lost)") and B17 (One Row for Kharmic Tie: the badge "Aiko · Rank 3", the pips and Reset session, then Change and one i on the badge's line), markers `PART H PHASE 15.2.1`, `.3`, `.4` and `.5`. B02 (actual and catalogue price) was dropped at the mock-ups, and the owner's consistency note added B18 (One Name per Button Job) to 15b; B17 keeps "Reset session" until B18 rules. The owner accepted all four at the device round (22/22 checks on iPhone and laptop).

Every stage passed first time. The chain ran once (16:31 to 16:35 UTC): group removal 30/30 (all four removed restores Release 15a as live `921f3ac9…6150` exactly; A14, B04 and B14 each removed alone and A19.1 removed with the group kept, with every kept harness run in full; and, the owner's decision 3, all 26 Release 15a units removed with the group kept, on which all four harnesses passed) and dependencies 4/4. One full pass followed (16:35 to 17:31 UTC): candidate **7,505/7,505** (209 leaves) and retained **7,380/7,380** (203 leaves), restoring Release 15a exactly. Light checks found one fault, fixed before the device round: without Release 15a, B17's i grew to the sheet's 40 px phone size; it now keeps 28 px.

**23 November 2026 · after 15b group 1 (Claude).** Next: the owner's rulings on B18's button inventory (405 controls in 23 job groups, on branch `claude/jovial-rubin-993414`, not merged), then Release 15b group 2 (B01, B03, B05, B09), mock-ups first. Parked from group 1's device round: the Combat page's i's (with the Combat tab overhaul), Jigoku's dashed realm badge with a whole-sheet badge check, and a Taint phase after Phase 15 ("Lost" to follow the Taint Rank; Core p.278).
<!-- end-g1-15b-roadmap -->

<!-- review-15a-roadmap -->
## Cycle review after Release 15a — 19 November 2026

**19 November 2026 · Cycle review after Release 15a (Claude).** 15a cost about 229 Claude weekly points against 94 (58–150) planned, and 15b is re-estimated at about 120 (85–182). All of 15a (26 built units; not 28) removed in a scratch tree rebuilds Release 8c's application `139e0810…2551`, 17,525,378 bytes, byte for byte (13/13). The ledger page is republished. The owner is asked three things in one Claude Doc, [Work Order — 19 November 2026: Release 15b](https://claude.ai/artifact/WqezEhpZ2mYS76kXD96WiP): 15b's groups and order (recommended: 1 A14, B02, B04, B14 · 2 B01, B03, B05, B09 · 3 B06, B10, B11, B16 · 4 B07, B08 · 5 B12, B13); B14 and B01 kept in 15b (B14's line is not on the resisting rows); and a stage with 15a removed in each group's chain. Nothing in 15b is mocked up or built. These records are on `claude/release-15b-kickoff`, not on `main`. [Review after 15a](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/REVIEW-AFTER-15A.md>)

**19 November 2026 · after the review (Claude).** Proposed, waiting for the owner's decision in the [work order](https://claude.ai/artifact/WqezEhpZ2mYS76kXD96WiP): Release 15b in five groups, about 120 (85–182) points. 1 · totals and their breakdowns (A14, B02, B04, B14), 22 (16–32); 2 · labels and wording (B01, B03, B05, B09), 18 (13–28); 3 · reference text (B06, B10, B11, B16), 20 (14–30); 4 · Search controls (B07, B08; behaviour tier), 28 (20–42); 5 · print and About (B12, B13), 32 (22–50). B15 is kept as it is. Then Phase 15's closure, 4 (3–6), the resistance phase and Techniques as modifiers, each on the owner's word. [Review after 15a](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/REVIEW-AFTER-15A.md>)
<!-- end-review-15a-roadmap -->

<!-- g6-15a-roadmap -->
## Release 15a G6 — 19 November 2026

**19 November 2026 · G6 live; Release 15a complete (Claude).** On the owner's word ("I have now done the tests they all pass I am happy for this to move to the go live"), `main` was fast-forwarded from `1ebf26b4` to `c359fa3a` at 16:06 UTC without a merge commit or force (records `0838e5c9`). Production: all seven deployed files match the qualified build; 118 application harnesses passed 4,930/4,930 on the downloaded production files (A19's 25, A20's 18 and A19.1's 9 checks, and the layers of their light checks: the roll pipeline and preview, the declaration registry and its providers, the dice, situational and automatic entries, the Void card and Initiative, the wound bar and Play Mode Combat); browser/offline smoke 22/22. Deployed page `d3bec9e6c11bab70…`, 17,725,378 bytes; application `921f3ac9…6150`; service worker build `2d60065ab4f57fea`. [G6 handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/G6 — New Functions/HANDOVER.md>)

**19 November 2026 · G6 qualified (Claude).** Release 15a's last group is three units on stacked branches: A19 revision 1 (Undo the Last Void Spend: one line under the Combat page's Void card offers Undo after a spend and puts back exactly what that spend changed, once; Touch of the Void's own save keeps the offer), A20 (A Trait for One Skill Roll: where the book allows another Trait for a Skill, the roll preview's Trait row is a drop-down for that one roll, and the saved character is unchanged) and A19.1 (the Void card's damage row fits a phone: Apply and Cancel stacked full width at 640 px and less). The group tip is `claude/release-15a-a19-1`. Application `921f3ac9e5c61bde84068a20dd5cc4ab014367e8b1b7930438cf24b4a7686150`, 17,718,601 bytes. The owner approved the A19 and A20 mock-ups as shown. At the first device round A20 was accepted and A19 marked revise (Touch of the Void's save ended Undo); the owner chose to keep Undo through that save and to add A19.1, whose mock-up was approved as shown. At the second round every check passed on iPhone and laptop and A19 revision 1 and A19.1 were accepted ("I have now done the tests they all pass I am happy for this to move to the go live").

Every stage passed first time. Nine variant cases (three baselines, six mutations) were predicted and pushed before discovery (`30067683`), and all nine matched. The chain ran once (12:49 to 14:12 UTC): group removal 16/16 (all three removed restores G5, A08, as live `6d47849b…44b1` exactly; A19 and A20 each removed alone, and A08 removed with the group kept, with every kept harness run in full), all nine variants on their pins, dependencies 3/3, the 4× CPU screen 170/170 leaves. Two full passes, each on its first execution (14:13 to 16:04 UTC): candidate **7,453/7,453** and retained **7,328/7,328** (run 1: 29.10 and 26.10 minutes; run 2: 29.15 and 25.89 minutes). [G6 handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/G6 — New Functions/HANDOVER.md>)

**19 November 2026 · after G6 (Claude).** Release 15a is complete: G1 to G6 and the automatic-entries group are live; A12 was withdrawn into the resistance phase and A18 was closed. Next, in the order already agreed: Release 15b, then the resistance phase (the owner leans to versions 1 and 2, to resume as one merged whole-row design; Q5 of the rules read is open), then the phase that applies School Techniques, Kata and Kiho as modifiers. None is started; each starts on the owner's word. [G6 handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/G6 — New Functions/HANDOVER.md>)
<!-- end-g6-15a-roadmap -->

<!-- g5-15a-roadmap -->
## Release 15a G5 — 18 November 2026

**18 November 2026 · G5 live (Claude; recorded here on 19 November).** On the owner's instruction ("Go live"), `main` was fast-forwarded from `c5dd578b` to `22033522` without a merge commit or force (records `1ebf26b4`). Production: all seven deployed files match the qualified build; 87 application harnesses passed 3,464/3,464 on the downloaded production files (A08's 21 checks and the twelve layers of its light check among them); browser/offline smoke 22/22. Deployed page `87f82af7c0fefbe7…`, 17,692,705 bytes; application `6d47849b…44b1`; service worker build `896459a52b224a4f`. [G5 handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/G5 — Undo and the Roll Preview/HANDOVER.md>)

**18 November 2026 · G5 qualified (Claude; recorded here on 19 November).** Release 15a's G5 is A08 alone (One Undo for Quick Taps: − and + taps on the same Honour, Glory, Status or Taint card that each come within five seconds of the last count as one change; Undo takes the whole group back in one step, and History gets one entry for it). A12 (one Resisting line) was withdrawn when the owner moved the resistance redesign into a phase of its own after Phase 15 ("Yes, pin it"); its records stay on `claude/release-15a-a12`. A08 is on `claude/release-15a-a08`. Application `6d47849b1dcb5aa8ac4140b1895d1f0d713426092530e183ff87c3fc4d7c44b1`, 17,685,928 bytes. The owner approved the mock-ups ("approve as recommended", 14 November) and accepted A08 at the device round (16 November).

The qualification was not an uninterrupted first chain. Six variant cases were predicted and pushed before discovery, and all six matched. The chain ran once: group removal 9/9 (A08 removed restores the automatic-entries group as live `99b76d62…15b8` exactly), all six variants on their pins, dependencies 1/1, then the 4× CPU screen stopped at 162/163 leaves, A08's own harness 20/21 (`QT-LISTED-PLAY-AUTOSAVE-MERGED-DESKTOP`). The failed chain is kept as it ran (`c49f90b2`) and was not run again. Cause: under the screen's CPU throttle a page left idle can sleep past a timer's deadline, and the check left the page alone for 7.5 seconds. Only that check's wait changed (`8deb1df3`: the page is woken every 250 ms for the same 7.5 seconds; the assertion, ids and count are unchanged and no application file changed). A scoped proof passed 9/9 first time (`713873af`) and a guarded continuation recorded the qualification (`81c652e7`). Two full passes, each on its first execution (18:28 to 20:17 UTC on 18 November): candidate **7,401/7,401** and retained **7,307/7,307** (run 1: 28.37 and 25.68 minutes; run 2: 28.28 and 25.44 minutes). [G5 handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/G5 — Undo and the Roll Preview/HANDOVER.md>)
<!-- end-g5-15a-roadmap -->

<!-- ae-15a-roadmap -->
## Release 15a automatic entries — 13 November 2026

**14 November 2026 · Automatic entries live (Claude).** On the owner's instruction ("Go live"), `main` was fast-forwarded to `8676634b` without a merge commit or force. Production: all seven deployed files match the qualified build; 80 application harnesses passed 3,332/3,332 on the downloaded production files (the group's three units and the layers they touch, among them the wizard, the older-holdings review, the Characters list, the save format and the spell rows); browser/offline smoke 22/22. Deployed page `85c5b8b0d612d9b7…`, 17,682,088 bytes; application `99b76d62…15b8`; service worker build `1dd9768a09706ced`. [Automatic entries handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/AE — Automatic Entries/HANDOVER.md>)

**13 November 2026 · Automatic entries qualified (Claude).** Release 15a's automatic-entries group is accepted and qualified. AE1 (a Yogo Wardmaster is given Sense, Commune and Summon, as The Great Clans p.229 reads, and five Schools show their book page), AE2 revision 2 (opening a character credits its School's given spells once per School: held spells marked as the School's, a missing one added with its scroll, and a note in the character check until the player's own save) and AE3 revision 1 (no XP box and no remove button on School, Path and Advanced School Techniques or on a School's given spells; a quiet tag on the name's line, on its own line at the left when the name would not fit) are on `claude/release-15a-ae3`. Application `99b76d625c04e6aa22ba8508005975525bbece945b82ead8c443b593e58115b8`, 17,675,311 bytes. The owner approved the mock-ups after two revisions ("Approve as recommended") and accepted all three at the device round, AE2 as revision 2 after its re-checks ("I have ran the new checks and they pass I am happy to mark all as passed and to accept AE1, AE2 and AE3").

Negative variants: thirteen cases predicted and pushed before discovery; twelve matched exactly at the first discovery. One prediction was wrong: on G4 as live, AE3's harness fails 14 checks, not 16, because the sheet re-adds a renamed School Technique and two later checks read that second card. The pin was corrected and explained before the chain, and a second discovery of that one case matched. AE2's harness stops early on a build without the unit, so the checker gained one pinned form: the stop, its count and the exact failures before it. The chain passed first time: group removal 29/29 (all of the group removed restores G4 as live `fa634abb…00cb` exactly), all 13 variants on their pins, dependencies 3/3, the 4× CPU screen 161/161 leaves (G4's leaves plus those that open a character or use the wizard). Two full passes, each on its first execution (22:51 UTC on 13 November to 00:30 UTC on 14 November): candidate **7,380/7,380** and retained **7,253/7,253** (run 1: 25.92 and 23.15 minutes; run 2: 25.53 and 23.20 minutes). The code review found one defect, fixed as AE3 revision 1. [Automatic entries handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/AE — Automatic Entries/HANDOVER.md>)

**13 November 2026 · after automatic entries (Claude).** Next: the group's go-live, only on the owner's word (fast-forward `main` to the group's tip, then production verification and the browser/offline smoke). Nothing after the group is agreed yet. [Automatic entries handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/AE — Automatic Entries/HANDOVER.md>)
<!-- end-ae-15a-roadmap -->

<!-- g4-15a-roadmap -->
## Release 15a G4 — 12 November 2026

**13 November 2026 · G4 live (Claude).** On the owner's instruction ("Go live"), `main` was fast-forwarded to `e6dc3248` without a merge commit or force. Production: all seven deployed files match the qualified build; 74 application harnesses passed 3,091/3,091 on the downloaded production files (G4's four units and the layers they touch, the splash layer's harness among them); browser/offline smoke 22/22. Deployed page `de2ea7d4f0910f68…`, 17,655,049 bytes; application `fa634abb…00cb`; service worker build `dac892eac0085111`. [G4 handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/G4 — Touch, Focus and Startup/HANDOVER.md>)

**12 November 2026 · G4 qualified (Claude).** Release 15a G4, touch, focus and startup, is accepted and qualified. A09 (editable boxes at 16 px on phones and touch screens; buttons take a quick second tap as a press, not a zoom), A10 (the Advanced Schools hint and button in one row; a cross-page button moves focus to the heading of what it opened), A10.1 revision 1 (the page's gold focus ring only for the keyboard; keys typed into a text box do not count) and A17 (the splash picture fills the screen with the title and seal in view; the square picture up to 3 : 2) are on `claude/release-15a-a17`. Application `fa634abbf96a0f47b8668245c13f0d33142c931438bc1c9d8c22c624ce4e00cb`, 17,648,272 bytes. A18 (the first Manage tap on an iPhone) is closed as not reproduced: the owner's first tap is quick, and the test browser measured 45–62 ms, no slower than the second. The owner approved the mock-ups ("I am happy with the recommendations suggested"), passed the device round except check 4 (double-tap zoom on text, which the live app does not do either) and accepted all four ("Accept A09").

Negative variants: twenty cases predicted and pushed before discovery; all twenty matched exactly at the first discovery. The chain passed first time: group removal 32/32 (all of G4 removed restores G3 `6c555d29…c029` exactly), all 20 variants on their exact pins, dependencies 4/4, the 4× CPU screen 137/137 leaves. Two full passes, each on its first execution: candidate **7,326/7,326** and retained **7,169/7,169** (run 1: 25.25 and 22.26 minutes; run 2: 25.06 and 22.27 minutes). The code review found one defect, fixed as A10.1 revision 1. [G4 handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/G4 — Touch, Focus and Startup/HANDOVER.md>)

**12 November 2026 · after G4 (Claude).** Next, as agreed with the owner: (1) G4 go-live on the owner's word (fast-forward `main`, then production verification and the browser/offline smoke); (2) the automatic-entries group, mock-up first: Yogo Wardmaster's missing Sense, the School's given spells credited on import and said in the character check, and no XP box or remove button on School, Path and Advanced School Techniques. [G4 handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/G4 — Touch, Focus and Startup/HANDOVER.md>)
<!-- end-g4-15a-roadmap -->

<!-- g3-15a-roadmap -->
## Release 15a G3 — 12 November 2026

**12 November 2026 · G3 live (Claude).** On the owner's instruction ("happy with moving onto qualifying and go live"), `main` was fast-forwarded to `7d3bb4c3` without a merge commit or force. Production: all seven deployed files match the qualified build; 62 application harnesses passed 2,669/2,669 on the downloaded production files; browser/offline smoke 22/22. Deployed page `4a7dc1d02df360ce2cfc26d8c580bd19deaaef9a74d98182f0fd63055f3cf524` (17,638,734 bytes), service-worker build `2dd41ff32a1df137`. [G3 handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/G3 — Spell Rows/HANDOVER.md>).

**12 November 2026 · G3 qualified (Claude).** Release 15a G3, the three spell-row follow-ups, is accepted and qualified. 8b.1-UI-01 (the starting-spell review as option cards with live counts and one action bar), 8b.1-UI-02 (a readable spell name and one School tag) and 8b.1-UI-03 revision 2 (the remove button in its own corner on every Technique, Advantage and Disadvantage card, and a 52 px number box) are on `claude/release-15a-ui03`. Application `6c555d29b35ca5f550274163cc73f9b6b47a11f3065cfbc4d2ac9bdaab38c029`, 17,631,957 bytes. The owner approved Claude's mock-ups on 11 November, passed 34/34 device checks (UI-01 and UI-02 Accept, UI-03 Revise), then 12/12 on revision 2 (Accept).

Negative variants: predictions committed before discovery; 13 of 15 matched at once, and the two differences were a harness that switched its own unit back on (fixed in all three harnesses, same ids and counts, declared) and a masked mutation (replaced); a second discovery of the four affected cases matched exactly. The chain passed first time: group removal 21/21 (all of G3 removed restores G2 `77936023…82f0` exactly), all 15 variants on their exact pins, dependencies 3/3. One full pass, first execution: candidate **7,242/7,242** and retained **7,075/7,075** (24.05 and 21.68 minutes). Screen-only tier; no 4× CPU screen. [G3 handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/G3 — Spell Rows/HANDOVER.md>).

**12 November 2026 · after G3 (Claude).** Agreed with the owner, in this order: (1) G3 go-live; (2) a small group for automatic entries, mock-up first: a one-line fix for Yogo Wardmaster's missing Sense (a book check found 20 of 21 Shugenja Schools right), the School's given spells credited on import without a review click and said in the character check, and no XP box or remove button on School, Path and Advanced School Techniques (Kata, Kiho and chosen entries keep both); (3) the gold focus ring after a dialog closes, with G4. [G3 handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/G3 — Spell Rows/HANDOVER.md>).
<!-- end-g3-15a-roadmap -->

<!-- g2-15a-qualification-roadmap -->
## Current G2 production — 9 November 2026

Release 15a G2 is accepted, qualified and live. A05 Missing Limb picker, A06 grant actions and their state, A07 the Moon row, A11 text gaps and one left edge, and A04.1 inline picker rules are on main, fast-forwarded to the qualified commit 93b27c61 on the owner's explicit go-live instruction of 9 November. Application 7793602382c68895b25dc572b71bd05af33667a9c1b1d1bd76032efd744182f0, 17,609,230 bytes. The owner passed 36/36 device checks on 7 November and re-checked revised check 15 on iPhone Safari and Laptop Edge on 8 November. The fast-forward used no merge commit and no force. Production verification is complete.

Production checked on 9 November 2026: all seven deployed files match the qualified build byte for byte; 57 application harnesses passed 2,523/2,523 on the downloaded production files, and the fresh browser/offline smoke passed 22/22. Application checks completed at 2026-11-09T12:46:26.627998+00:00; browser/offline checks completed at 2026-11-09T12:46:38.319Z. Deployed page SHA-256 bd1b5fd615f07afef7f87da1e0448dc1173074fe483ba57cee6afffffb0ea107 (17,616,007 bytes); service-worker build f9a4bcad8d36d92a. No feature check or failed full pass was retried.

The 25 negative cases matched their predictions in the single discovery and their exact pins in final qualification. The original removal chain stopped at 46/47: A11 had insufficient eligible fixture rows with A05 removed, despite correct alignment. Its fixture was strengthened without changing assertions; A11 then passed 22/22 on all six affected inputs (132/132). The original failed chain remains intact. A guarded continuation validated this evidence and ran only the unstarted variants and dependencies (25/25 and 5/5). All five G2 units removed restore G1 byte-for-byte (17,586,964 bytes). The single full pass passed on its first execution: candidate 7,148/7,148 and retained 6,929/6,929, with fresh execution and no reused leaves. No assertions were widened and no failed chain or full pass was retried. No 4x CPU screen applies to this screen-only group.

[G2 handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/G2 — Small Layout Fixes/HANDOVER.md>).

- **A04.2 — one pattern for a configured row:** Parked until the rules read pass is done. One line: a filled choice badge at the far left, Change in Manage only, then the i explaining every choice. Below: a summary of the chosen option, written from the later rules read. Say Applied automatically or Reminder in words. Bishamon's Clan-coloured note becomes plain summary text. Mock-up first; not part of G2.
- **Identity character check — Needs a choice:** Owner idea outside G2: list every Advantage or Disadvantage still at Needs a choice, as missing free Skill choices are listed today. No such rule exists today. A small future unit can register one rule with Phase 5 (Part J), using the sheet's own configuration-complete test.
- **A11 whole-app read — later layout work:** Keep for later: the Rings note 12 px right of its label on a laptop; the Armor & TN information heading in Play and its bonus note 3 px below the field; the Wounds table's first column 8 px right of its caption.

G3 onward, FU-15a-1, the parked stats header and FT-59 remain outside this work. A04.2 is gated on completion of the rules read pass.
<!-- end-g2-15a-qualification-roadmap -->

## Historical work order — 4 November 2026 (superseded by the dated updates)

**Cycle 8 is closed on the owner's instruction.** Kickoff steps 1, 2, 3, 3a and 3b are complete: Releases 8a/8a.1/8b/8b.1/8c are live, and Phase 15's audit and Q1–Q8 decisions are complete. This does not mark Phase 15 implemented.

The ledger, R1–R27 end-of-project review and remaining work were reassessed. [The new work order](<REASSESSMENT — Cycle 8 Closure 2026-11-04/WORK-ORDER.md>) and [readable version](<REASSESSMENT — Cycle 8 Closure 2026-11-04/WORK-ORDER.html>) carry the current proposed order and per-finding estimates; the older forecasts below are history.

**Recommend A01 next, pending the owner's choice.** Optional step 4 remains available, but its original spare-allowance deadline passed at 01:00 UTC on 4 November. No next build or merge is authorized by the reassessment.

| Order | Scope | Provisional Claude planning points |
|---|---|---:|
| Optional 4 | One named FT-16 catalogue, only if selected; included in the full FT-16 allocation. | 5 (3–8) |
| 5 | Release 15a: A01 first, then A02–A12, A15–A20, then 8b.1-UI-01/02/03 separately; owner acceptance after every finding. | 94 (58–150), including A01 5 (3–8) |
| After 15a | Cycle reassessment, group-removal evidence, republish and confirm next order. | 4 (3–6) |
| 6 | Release 15b: proposed A14, B01–B14, B16, sequence confirmed before its first build. | 57 (37–93) |
| 7 | Corrections as needed after each increment, before the next. | 10 (6–18) reserve |
| 8 | Phase 15 closure and reassessment; weigh sync/Manage/career planning against FT-16. | 4 (3–6) |
| 9 | Full FT-16 descriptions, catalogue by catalogue; subtract any step 4 work. | 45 (30–60) |

These are low-confidence planning scenarios for separate deliveries: 169 (107–273) before FT-16, 214 (137–333) including it, not an approved budget or measured Codex cost. Reforecast after A01/A02; no current finish-date promise. Original audit: 34 work units plus retained A13/B15; three later device follow-ups give 37 possible work units. Q1–Q8 and individual/group/phase removal rules remain binding.

Deferred items and completed R rulings are reconciled in the work order. Honour/Glory/Status/wound review remains final validation; FT-08 and the earlier rules-audit A14 spill retain their gates. Android checks and after-project work remain separate. The local ledger is updated; external Claude-page publication is [pending with handoff](<REASSESSMENT — Cycle 8 Closure 2026-11-04/PUBLISH-HANDOFF.md>). [Conditional A01 kickoff](<REASSESSMENT — Cycle 8 Closure 2026-11-04/KICKOFF-15A-A01.md>).

**Published and reviewed, 4 November (Claude):** the [ledger page](https://claude.ai/artifact/76wpQnwpk6gm6YSwns1PDk) is republished and the [Work Order — 4 November 2026](https://claude.ai/artifact/8TNMMcEhWh2mt57J5eY2AA) is published as a Claude Doc (about 15:25 UTC), successor to the [30 October order](https://claude.ai/artifact/6gsmbucZtDssUvhSnQGFtB). The review places the 1–4 November plan (the Combat tab, ronin, tattoos; FT-53 to FT-58 in *Deferred and declined*), sync stages A and B and the career planner as step 8 candidates outside the totals: rough scale 80, 34, 30, 10, 32 and 28 points. The owner's 27 October PDF export plan is placed too: the 15 approved fixes and appendix tidy (about 15), then a core-book-style redraw prototyped on page 2 (about 30); it had been saved only in a session memory. Next build choice pending: A01 recommended. **Owner chose A01, in a fresh session (4 November); optional step 4 not taken.**

**Claude handoff prepared, 4 November:** [Full continuation kickoff](<REASSESSMENT — Cycle 8 Closure 2026-11-04/CLAUDE-SESSION-KICKOFF-AFTER-CYCLE-8-2026-11-04.md>), using the original 31 October template. Complete external publication and record the owner’s next choice before any implementation.

<!-- a01-15a-roadmap -->
**Release 15a A01 built, 4 November (Claude):** one Review reminder for each open School choice, on branch `claude/release-15a-a01` (application `cffde624…0414`), qualified with both full passes first time (6,805/6,805 and 6,701/6,701 each; removal rebuilds 8c exactly). The owner's [device checks](https://claude.ai/artifact/82ZApDN83j2vxtvXe3TqY8) passed 12/12. **Accepted by the owner and live, 4 November** (main `6cdbe2e6`; production verified 411/411 and browser/offline 24/24); A02 not started. New request FU-15a-1 (no duplicate Kiho, Kata or spells in the wizard or sheet) recorded for scheduling, outside the totals. [A01 handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/A01 — One Reminder per School Choice/HANDOVER.md>).
<!-- end-a01-15a-roadmap -->

<!-- a02-15a-roadmap -->
**Release 15a A02, revision 2 accepted and live, 5 November (Claude):** the floating controls in the bottom corners, just above the tabs, with no band. Quick Access is bottom-left, the dice bottom-right, and return-to-top above the dice. Every page has room at its end. It is on branch `claude/release-15a-a02` (application `91d45109…6dc0`, [preview](https://claude-release-15a-a02.l5r-character-sheet-creator.pages.dev/)). Revision 1's band passed every check but was revised on the owner's devices. Its qualification needed a service-worker harness fix first ([QA — PWA Harness Step Limits](<QA — PWA Harness Step Limits 2026-11-05/README.md>)). For revision 2, full passes 5 and 6 both passed first time (6,828/6,828 and 6,732/6,732), and removal rebuilds A01 exactly. The always-visible stats header is parked with the Combat tab plan below. The owner passed every [device check](https://claude.ai/artifact/JHui5U5LGSWu7Xmkiceiyn) and accepted it; on their go-live word `main` was fast-forwarded to `2097ec0f` and production verified byte for byte. A03 is next ([kickoff](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/A02 — Floating Controls Above the Tabs/KICKOFF-15A-A03.md>)). [A02 handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/A02 — Floating Controls Above the Tabs/HANDOVER.md>).
<!-- end-a02-15a-roadmap -->

<!-- a03-15a-roadmap -->
**Release 15a A03, revision 2 accepted and live, 6 November (Claude):** top-aligned Advantage/Disadvantage columns on wide screens, and compact phone Skill cards with nothing behind a control. Play shows the name, Rank and d10, a summary line beside the eye and the Masteries reached; Manage shows every field. On branch `claude/release-15a-a03` (application `e73b7c0c…de06`, [preview](https://claude-release-15a-a03.l5r-character-sheet-creator.pages.dev/)). Revision 1's Details control passed every check but was revised on the owner's devices. For revision 2, both full passes passed on their first executions (6,865/6,865 and 6,755/6,755 each) and removal rebuilds A02 exactly. The owner passed every [device check](https://claude.ai/artifact/NuGaGAL8e4tDvjMJWfdnxy), accepted it and gave the go-live word on 6 November; `main` is at `46a7929d` and production is verified byte for byte. A04 has not started. [A03 handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/A03 — Top-Aligned Columns and Compact Skill Cards/HANDOVER.md>).

**Release 15a G1, accepted, qualified and live, 7 November (Claude):** A04 one information pattern, A15 court badges in the Clan colour, A16 no bottom i in the seven pickers, and A03.1 Masteries in the Skill window (the owner's addition). They are on stacked branches, with the group tip at `claude/release-15a-a03.1` (application `2dcf6f20…6af6`). The owner passed all 36 [device checks](https://claude.ai/artifact/BFg3Gg19jUM9EJEshc2T2i) and accepted all four. One full pass passed first time (7,002/7,002 and 6,792/6,792), and the whole group removed rebuilds A03 exactly. On the owner's go-live word `main` is at `22c1d724`, and production is verified byte for byte (1,799/1,799; smoke 22/22). Added to G2 by the owner: card text alignment (into A11, after a read of the whole app) and inline rule text in every picker (a new unit). [G1 handover](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/G1 — Information Pattern/HANDOVER.md>).
<!-- end-a03-15a-roadmap -->

<!-- 15a-process-2026-11-06 -->
**Process for the rest of 15a, owner's ruling of 6 November:** the owner still reviews and decides one finding at a time, but the build and QA are now grouped. Each group follows the same steps: a mockup approved before the build; light checks for each finding; the owner's review on stacked previews, with a decision for each finding; then full QA once for the accepted group, and one go-live. Screen-only findings take one full pass with counts pinned by arithmetic; behaviour findings keep two passes and the 4× CPU screen. Groups: G1 A04/A15/A16, G2 A05/A06/A07/A11, G3 8b.1-UI-01/02/03, G4 A09/A10/A17/A18, G5 A08/A12, G6 A19/A20. [The amendment](<Part H — Sheet UI-UX/PART H — Phase 15 UI Consistency Audit/PHASE-15-DESIGN-RULES.md>) · [G1 kickoff](<Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/A03 — Top-Aligned Columns and Compact Skill Cards/KICKOFF-15A-G1.md>). The Combat tab, tattoos and sync wait: the owner chose to continue 15a within this week's allowance.
<!-- end-15a-process-2026-11-06 -->

## Earlier dated records

**3 November · Phase 15a device follow-ups.** The owner parked three presentation items from the 8b.1 preview. [Scope and acceptance checks](<Part H — Sheet UI-UX/PART H — Phase 15 UI Consistency Audit/RELEASE-8B-1-DEVICE-FEEDBACK.md>).

<!-- rank-spell-8c-roadmap -->
**Step 3b · 3 November 2026.** The 21-School reading and Release 8c picker are built on the preview branch. Future advances are tracked automatically. Earlier ranks are claimed explicitly in Manage. The 4× CPU checks, discovery and both full passes are complete. On 3 November 2026 the owner reported all six checklist items passed on iPhone Safari and laptop Edge. Release 8c went live on 4 November and passed all production checks. Step 3b is complete. [Reading](<PART K — Phase 11.2.6 Rank Advancement Spell Choices/READING.md>) · [Handover](<PART K — Phase 11.2.6 Rank Advancement Spell Choices/HANDOVER.md>).
<!-- end-rank-spell-8c-roadmap -->

<!-- older-school-choices-roadmap -->
**Step 3a follow-up, 2 November.** Step 3a’s older-character follow-up is live after iPhone and laptop Edge acceptance on 3 November. Step 3b is the separately scoped reading and level-up picker. [Handover](<BUGFIX — Older School Choices/HANDOVER.md>).
<!-- end-older-school-choices-roadmap -->

<!-- release8b-roadmap -->
**Release 8b, 2 November 2026 (Codex).** Release 8b went live on 2 November from main commit 78f7037f (application commit 9c9798ef). In Manage, the School scroll and free Skill notes open the wizard’s pickers. An older character can claim an existing choice there without adding a duplicate. Only choices made through a School picker count. Remote Control was confirmed on with the iPhone paired. Owner checks Release 8b on iPhone and Edge. Step 3b requires separate approval for the sourcebook reading on spells per Insight Rank and the Release 8c level-up picker. Discovery passed 6709/6709. Both planned full passes passed 6709/6709 candidate and 6600/6600 retained, with fresh execution, no reused leaves, and exact Release 8a.1 restoration twice. Targeted checks: 36 feature plus 279 historical checks at 4x CPU, 14 exact variant cases (12 mutations and two controls), six removal checks and clean dependencies. Local preview passed 315/315 verification, 20/20 first-open/offline and 6/6 control checks; seven hosted preview files match those bytes. One initial launcher failed before any suite check when Windows rejected the verifier’s truncating write. That failure is preserved; isolated scratch verification and eight guard cases passed before a one-use pre-suite continuation. No failed suite was rerun; this was not an uninterrupted first-time launch. Production matched all seven tested files. The downloaded files passed 315/315 checks, the live first-open and offline checks passed 20/20, and the phone-width touch controls passed 6/6. Owner iPhone and Edge results are pending. [Release 8b handover](<QA — Release 8b 2026-11-01/HANDOVER.md>).
<!-- end-release8b-roadmap -->

**2 November · Release 8b device feedback.** Owner device testing found that an older Kitsu save could receive a second free Skill and extra Water and Air spells. Four checks reproduced the issue. Defense at Rank 3 accounts for the free Skill. The owner identified Jurojin’s Balm as a later reward. The proposed Manage review would leave one starting Earth choice. Design first, then build and test both corrections together. [Older School choices design](<BUGFIX — Older School Choices/DESIGN.md>).


This document is the single source of truth for the character sheet's feature roadmap. Phases are grouped into Parts matching this project's existing versioning convention (thematic grouping, not chronological — see the project's CLAUDE.md). Every gap identified against the original feature list has been closed, with one exception that was flagged for approval rather than resolved unilaterally, and was **approved on 24 September 2026** (see the notes on Phases 7 and 11): Phases 7 and 11's file export/import/PDF engineering scope needed updating once Phases 0.6/0.7 existed, since saving and sharing files works differently across a plain browser tab, an installed web app, and a wrapped native app — see the note on each phase.

---

## Process Requirements — read this before starting any phase

These rules apply to every phase in this document, including ones added later. They are not optional and are not repeated per-phase.

1. **Full QA before a phase is "done."** A phase is not complete until its entire Validation Test Suite and Regression Matrix have been run. Partial completion is not completion.
2. **Stop and report after each phase.** When a phase's QA passes, report completion — including any recommendations for improving later phases — and **wait for explicit review and approval** before starting the next phase. Do not chain phases together automatically.
3. **Source-dependent phases wait for source material.** Some phases require specific rulebook text or files (named per-phase below) before implementation can begin. If that material hasn't been supplied yet, say so and stop — do not invent rules content to fill the gap.
4. **Never modify production code while only asked to generate tests.** Several Automated Test Harness Prompts below explicitly restrict Claude to test generation. Respect that scope even if it seems more efficient to fix something while in there.
5. **Part grouping is thematic, not sequential — follow the Recommended Build Order below instead.** Parts exist for versioning/documentation clarity (matching the project's folder convention), not to describe the order work happens in. The two are genuinely different here, not just in principle: several phases have real dependencies that cross Part boundaries out of letter order — for example Phase 3 (Part G) requires Phase 1 and Phase 2 (Part H) to exist first, and Phase 15 (Part H) requires Phase 12 (Part K). Building strictly "all of F, then all of G, then all of H…" would stall on these. The Recommended Build Order section immediately below resolves every such case and is the actual sequence to follow.
6. **Phase numbers are stable identifiers, not document position.** Phase 4.6 is still "Phase 4.6" regardless of which Part it's grouped under or where it sits in this file. Cross-references between phases use these numbers throughout and remain correct regardless of reordering.

---

## Recommended Build Order

**Phase 15 Q1–Q8 accepted, 1 November 2026:** Owner accepted Q1–Q8 as recommended on 1 November 2026. The approved Phase 15 delivery rules govern implementation: one independently removable finding at a time, owner testing/acceptance before progression, all 15a before 15b, and removal of any finding/group/phase preserves retained work and character data. A13/B15 are accepted retain-current-design decisions; A19/FT-24 and A20/FT-28 are included. Earlier grouped-delivery estimates require revision. Q1–Q8 are settled and must not be asked again without a material change. Implementation has not started; the 8b/8c work order remains in place. [accepted Q1–Q8 rulings](<Part H — Sheet UI-UX/PART H — Phase 15 UI Consistency Audit/PHASE-15-RULINGS-2026-11-01.md>).

<!-- phase15-design-rules-2026-11-01 -->
**Phase 15 delivery and removal rules — owner approved, 1 November 2026:** Owner ruling, 1 November 2026: Phase 15 is an umbrella with release groups 15a and 15b, each finding a separately owned, independently removable unit. Investigate/build/test one finding, provide the previous accepted state for comparison, and wait for the owner’s accept/revise/remove decision before progressing. Finish 15a before 15b. Removing a finding must preserve later findings; removing 15a must preserve 15b; removing Phase 15 must preserve unrelated work and character data. Prove these removal operations. This supersedes shared implementation across findings and requires revised estimates; it does not start implementation or change the 8b/8c work order. Q1–Q8 were subsequently accepted on 1 November. [Phase 15 design rules](<Part H — Sheet UI-UX/PART H — Phase 15 UI Consistency Audit/PHASE-15-DESIGN-RULES.md>). Read it before any Phase 15 implementation or removal.

<!-- phase15-audit-2026-10-31 -->
**31 October 2026 — Phase 15 audit delivered (Codex), no application build:** Audit delivered; owner reviews Q1–Q8, then approves step 3a (8b) scope in a fresh session. 8c follows its book reading, then separately approved 15a/15b. Proposed remaining work before FT-16 is 60 planning points (45–82), including the explicit FT-24/FT-28 scope; prior calendar forecasts are not recalculated from unmeasured Codex usage. No next build or merge is authorized by the audit. [Phase 15 audit](<Part H — Sheet UI-UX/PART H — Phase 15 UI Consistency Audit/AUDIT.md>). First-pass QA goal not achieved: preflight 345/345 at 4× CPU and discovery 6,673/6,673 passed. Full run 1 passed 6,673 candidate / 6,579 retained, exact restoration. Full run 2 stopped at 6,657 completed checks: Spell Names page-load timeout omitted 16 checks; retained run 2 did not start. No full retry. Scoped font-CDN isolation in that logic harness passed 16/16 and all seven exact negative cases at 4× CPU. No application source changed; final edited harness has targeted evidence, not two full qualifications. Codex cost unmeasured (missing baseline); late meters recorded in the ledger, separately from Claude.

**Historical work order — 30 October 2026 (the Cycle 7 reassessment; agreed by the owner the same day, with all four questions as recommended):** Cycle 7 is finished and every device check passed, so Phase 7 is done (its audit log, Phase 7.1, shipped in 7c). 1) Release 8a: the wizard's XP gate, a warning on the last step and at Finish instead of blocking Next (the owner's ruling, 29 October; it changes Phase 11.2's own checks while its switch is on), the checks that fail only under load fixed without loosening any (the Characters list harness's autosave wait first), and the audit log's finding 4; 9 (6–13); **done 30 October, live at `e8310bec`, about 14 points: the full suite twice, first time; the one other load-only check the 4× sweep found fixed the same way; the owner's device checks passed 30 October**; 2) fixes after 8a's device checks, 3 (2–5); **done 30 October as Release 8a.1, live at `5bfcb18e`, about 7 points: the overspend as one line on the step where it first appears and no box, the free-choice note only while a choice is open; the full suite twice, first time; the owner's re-tests (section R) passed 30 October; the owner's note, Review's top "Still to choose" box repeating the cards below, goes to Phase 15**; 3) Phase 15's audit, no build, 4 (3–5); **audit delivered by Codex on 31 October; Q1–Q8 accepted 1 November; no application build; the authoritative proposal and failed-run status are immediately above**; 4) FT-16's first catalogue if points remain before the 4 November reset, about 5 of its 45; 5) Release 15a: layout and controls (R6, FT-41, FT-42, FT-47 to FT-52, the moon row's alignment and the rest), 15 (11–20); 6) Release 15b: text, Search and print (the Scorpion Instigator's Search text included), 12 (9–16); 7) fixes after 15a and 15b, 6 (4–10); 8) the reassessment after Phase 15, where sync, the career planner and Manage as its own screen are weighed against FT-16, 4 (3–6); 9) FT-16, 45 (30–60). Every release's full suite passes first time and is never re-run to get a pass: a check that fails only under load waits for the event itself, and no check is weakened (the owner's instruction, 30 October). About 53 Claude points before FT-16 (range 38–75), most likely finished around 7 November; with FT-16 around 11 November. In full in the [Work Order — 30 October 2026](https://claude.ai/artifact/6gsmbucZtDssUvhSnQGFtB) doc and the build ledger's part 2. The 28 October work order below is history.

**Added 30 October 2026 (the owner's word): 3a) Release 8b, School choices from the character check, 10 (8–12); 3b) a reading of each School's spells per Insight Rank, then Release 8c, the level-up picker, 8 (6–11); both between the Phase 15 audit and Release 15a.** About 62 points before FT-16 (46–85), most likely around 9 November. The problem (the owner's 8a device-check notes): a reward scroll added in Equipment silently satisfies the starting-spells check, a School scroll missed at creation has no way back in, and a new Insight Rank's free scrolls are not offered. **Build the refinement:** the check stays read-only (report-only since Phase 5); a separate removable layer turns its School-scroll and free-Skill notes into buttons in Manage, opening the wizard's own pickers (spells Element by Element, each picked or skipped; a Skill added as a School Skill: no XP for Rank 1, the School tick, School bonuses); each pick is marked as the School's, so Equipment additions never count ("where you add a scroll says why"); Kiho and the other notes later; 8c's level-up picker (Choose or Later) feeds the same owed record and picker, its counts read from the books, never from memory. **The owner's original concept, kept to switch to if testing disappoints:** in Manage, every character-check warning about Skills, spells, Kiho and the like becomes a button; a missing spell opens a modal of that Element's spells (several Elements in turn, each pick or skip); a missing Skill opens that Skill list (pick or cancel), the pick joining the School Skills as above; in Play they are only warnings, and satisfied ones disappear; at a new Insight Rank a modal offers as many free scrolls as the School gives, with skip-for-later.

**30 October 2026, Release 7c.1 (Claude), step 5 of the work order:** the owner's 7c device checks passed 13 of 15 (B3 and B4 reworded for a re-run). Two removable layers for the owner's rulings: BUGFIX — Empty Quiver Cancels (C1: Cancel only) and BUGFIX — Moon Resist Label (A3: "Resist Lord Moon (TN n)"). One review (no defects); the full suite twice, first time (6,629/6,629, the two removed to 7c's build exactly, then 6,545/6,545). Merged on the owner's word to main `a31251f2`; live 78/78, smoke 16/16, walk 16/16. Parked: the moon row's alignment (Phase 15) and the wizard's XP gate warning at the end instead of blocking Next (the next work order). The owner's re-tests passed, 30 October. Next: the cycle-end reassessment and the next work order in a fresh session, then Phase 15.

**29 October 2026, Release 7c (Claude), step 4 of the work order, the last of Cycle 7:** six removable layers: R26 (BUGFIX — Moon Curse Full Moon, BUGFIX — Creation Cap of Four, BUGFIX — Empty Quiver Rolls On), R22 (BUGFIX — Starting Spells Are Scrolls), BUGFIX — After-Preview Refund (the owner's ruling) and Phase 7.1 Audit Log (Part J; the owner's answers of 29 October; Phase 7's last item). One review; the full suite passed twice (runs 2 and 3, first time; run 1 stopped on a stale per-harness count with every check passing): 6,618/6,618, the six removed to 7b.2's build exactly, then 6,478/6,478. Merged on the owner's word to main `799da9f`; live 678/678, smoke 15/15, checklist walk 16/16. Device checks waiting: https://claude.ai/artifact/M1WXgFxDc15Qj8QWvUGTVp. Next: any minor fixes as 7c.1; then the cycle-end reassessment and the next work order in a fresh session; then Phase 15.

**29 October 2026, Release 7b.2 (Claude), step 3 of the work order:** three removable layers: R23 (BUGFIX — Advantage Set Rules, Core p.148's set rules with GM overrides; a same-Fortune Blessing and Curse ruled out, the owner's Q1), R11 (BUGFIX — Station and Shapeshifter Reference Entries, Search only, Q3) and R17 (BUGFIX — Instigator Blackmail Count, four different people, Q4). R20 (FT-10) closed: nothing to build. One review; the full suite passed twice, first time (6,551/6,551, the three removed to main `bee8c0b` exactly, then 6,404/6,404). Merged on the owner's word to main `605512e`; live 427/427, smoke 13/13, checklist walk 16/16. The owner's device checks passed 15 of 15 on the iPhone and in Edge, 29 October (https://claude.ai/artifact/SYNyXRANr16hrHGwS2Hgyb); no 7b.2.1. About 9 points against 15 (12–20). Next: Release 7c (step 4) in a fresh session.

**29 October 2026, Release 7b.1.1 (Claude), step 5 of the work order:** three removable layers for the owner's 7b.1 device-check findings: D1 (BUGFIX — School List Gender Tick), B2 (BUGFIX — Gift Cancel Refunds the Spell Slot) and E1 (BUGFIX — Compact Advanced Schools Button). One review; the full suite passed twice, first time (6,477/6,477, the three removed to main `55f980d` exactly, then 6,379/6,379). Merged on the owner's word to main `b484bbc` and verified live (500/500 on the live files; browser and offline 12/12; the re-test walk 7/7). The owner's re-tests, section I of the [Device Checks](https://claude.ai/artifact/9GEnpXbSecHBucCBHJSV1z), passed on 29 October. Owner ruling, 29 October: Dark Paragon's Determination, not given back when a later question cancels the roll, goes to Release 7c as one general after-preview refund; FT-50 (the Go button's alignment), FT-51 (help text against the boxes above) and FT-52 (focus after a button that opens another page) go to Phase 15. Next: the reading session at the start of a fresh 5-hour window.

**28 October 2026, Release 7b.1 (Claude), step 1 of the work order:** eight removable layers for the rulings that need no books: R7, R10, R14, R15, R16, R21, R24 and R25. The full suite passed twice (runs 3 and 4: 6,452/6,452, the eight removed to main `b9ebcb8` exactly, then 6,292/6,292). Merged on the owner's word to main `5970447` and verified live (486/486 on the live files; browser and offline 11/11). The live checklist walk passed 16 of 17: D1, R15's Lion's Pride tick when the School is chosen from the list, goes to 7b.1.1 (owner ruling, 28 October). The owner's [Device Checks](https://claude.ai/artifact/9GEnpXbSecHBucCBHJSV1z), 28 October: 13 of 16 Pass on the iPhone and in Edge; B2 failed (a spell slot kept when an Ancestor gift cancels the roll, older than 7b.1), D1 not run, E1 passed with a note (the button too big). Next: Release 7b.1.1 (D1, B2, E1) in a fresh session, from `CLAUDE-SESSION-KICKOFF-RELEASE-7B1-1-2026-10-28.md`, then the reading session at the start of a fresh 5-hour window.

**28 October 2026, Cycle 7a device follow-up (Claude):** two removable layers from the owner's Edge and iPhone checks, built by Codex and finished by Claude: BUGFIX — Characteristic Card Editing (Rank and Points typed into the four cards in Management) and BUGFIX — Wound Settings Preview (the eight wound thresholds beside the campaign multipliers). Six review findings fixed; the full suite passed twice, first time (6,365 candidate / 6,228 retained each), with exact removal to main `e58fe09`. Merged on the owner's word to main `c0da641` and verified live the same day: 319/319 checks on the downloaded live files, browser and offline 11/11. Owner device checks 14/14 Pass on iPhone and Edge (28 October). 7b, 7c and Phase 15 retain their scope.

**ChatGPT's part in Cycle 7a (23–28 October):** Codex built 7a (R1–R4 and the original-template PDF, live 25 October), its five refinements (live 27 October) and the device follow-up's two layers, which Claude finished. It used about 271 of Codex's own points across four meter resets (7a about 139, the refinements about 80, the follow-up 19, the rest provenance, packaging and two deployments); the split is in the build ledger, part 3. Codex points are not comparable with Claude's.

**Work order — 28 October 2026 (agreed by the owner the same day, with all four recommendations; history, finished with Cycle 7 on 30 October):** 1) Release 7b.1: the rulings that need no books (R7, R10, R14, R15, R16, R21, R24, R25), live 28 October (`5970447`); 2) Reading session, no build, at the start of a 5-hour window (R23, R11, R17, R20, R22, R26); one batch of questions, done 29 October (notes in `Versions/READING — Cycle 7b.2 and 7c 2026-10-29/NOTES.md`; seven questions in [Reading Session Questions — 29 October 2026](https://claude.ai/artifact/92kuNDnHBTBRnz7ZR1jecM); R20 closed by the reading, nothing to build); 3) Release 7b.2: R23 the set rules, R11, R17, R20, ready to start (Q1–Q4 answered 29 October, each with the recommendation), drafted in `Versions/CLAUDE-SESSION-KICKOFF-RELEASE-7B2-DRAFT-2026-10-29.md`; 4) Release 7c: R26 (Lord Moon's Curse, the Ring cap, the empty quiver), R22, Phase 7's audit log and the after-preview refund: nothing a roll pays is kept when a later question cancels it (Dark Paragon's Determination first; your ruling, 29 Oct); 5) A small fix release after each device check (row F); 6) Phase 15's audit, no build; 7) Release 15a: layout and controls (R6, FT-47, FT-49, FT-41, FT-42, FT-48 and the rest); 8) Release 15b: text, Search and print; 9) FT-16, every Search entry described (row G). After each cycle (the owner's addition): a fresh session republishes the ledger page, reassesses the ledger, this roadmap, the end-of-project review and the work order, and writes the next work order; due after Cycle 7, after Phase 15 and after FT-16, about 2 points each. The older save race stays parked, fixed first if slower storage is ever added. About 97 Claude points before FT-16 (range 72–124), most likely finished around 6 November; FT-16 adds about 45. In full in the [Work Order — 28 October 2026](https://claude.ai/artifact/HiVDa7FasBFXnz3NjmCVxd) doc and the build ledger's part 2. The 23 October build order below is history.

**25 October 2026, Cycle 7a:** R1–R4 and the owner-added original-template PDF (R13/FT-31) are built locally, with two fresh full QA passes (6,175 candidate / 5,973 retained each) and exact removal. Merged to main at 3d014bb and verified live: 129/129 new checks plus 9/9 production/offline checks. Owner iPhone acceptance remains pending. The older cost/date estimates below are historical. 7b, 7c and Phase 15 retain their scope.


This is the actual sequence to build in — it satisfies every phase's stated Dependencies exactly, including the ones that cross Part boundaries. Part grouping above stays purely thematic; this list is what governs execution order. Phase 10 is omitted — it's unassigned and not yet scoped to build.

**Where this stands, 23 October 2026:** every phase in the table below is built except Phase 15 (last, by design).
Phases 6, 7 and 9 each have a part left and Phase 0.7 waits for an Android device (see the Status Overview). The work
left and the order to build it in come first; the table after them is the original phase order, kept as the record of
how the phases were sequenced.

### Build order from here — 23 October 2026 (the owner asked for the work to continue; the review's rulings recorded)

About **91 points** of work are left (range 70–118), most likely finished around **2 November** (range 30 October –
7 November); FT-16 at its full scope (row G) adds about 45. The reasoning and what every step so far has cost are in
the build ledger, parts 2 and 3. The letters are the ledger's rows of work left; the R numbers are the owner's rulings
below (*Deferred and declined*, "Desk review rulings, 23 October 2026").

| Step | When | Work | Points |
|---|---|---|---:|
| 1a | Done 23 October | **B:** the end-of-project desk review: 27 rulings | 2 |
| 1b | Done 24 October: merged and live (`7b0e7f1`) | **A:** Cycle 6 Release 6a: FT-44 and FT-45 (bugs) with FT-21, FT-23 and FT-38 (moved from Phase 15 on the owner's yes of 23 October). Five BUGFIX layers; the full suite twice, 6,046 and 5,910; live checks 63/63 | 8 |
| 2a | From 28 October | **C and D:** Cycle 7 in about three releases: 7a Honour, Glory, Status and Taint (R1–R4); 7b the rules items (R5, R7, R10, R11, R14–R16, R21, R23–R25) with a reading layer; 7c R17, R22, R26 and Phase 7's audit log | 35–56 |
| 2b | From 28 October | **E:** Phase 15, its audit first, then 15a (layout and controls, the resist line R6) and 15b (text, Search and print) | 18–32 |
| 2c | As each device check shows; the Cycle 7a device follow-up live 28 October (`c0da641`) | **F:** follow-ups from the device checks | 7–14 |
| 2d | After Phase 15 | **G:** FT-16, an own-words description for every Search entry (R12), its own cycle, catalogue by catalogue | 30–60 |
| 3 | Whenever the owner chooses | Phase 0.7's seven Android device tests | none unless one fails |
| 4 | After the project | Phase 6's SynergyEngine, the app-size optimisation, EPUB books, Phase 10, FT-31 (R13), FT-02 and FT-03 (R18), Hotei's full scope (R10), the Station rules (R11), A03's and A09's precepts (R24), Manage as a separate screen if still wanted (R8) | outside the total |

### The original phase order (all built except Phase 15)

| Order | Phase | Part | Why it sits here |
|---|---|---|---|
| 1 | 0 | F | First — no dependencies, and everything else is edited against its output |
| 2 | 0.5 | F | Needs Phase 0 |
| 3 | 0.7 | F | Needs Phase 0 |
| 4 | 0.6 | F | Needs Phase 0.5 specifically |
| 5 | 1.6 | H | No hard dependency on anything else; placed here so Phase 12 (much later) has a real Combat tab to reference |
| 6 | 1.5 | G | No dependency of its own, but must precede Phases 3, 4, 4.5, and 6 |
| 7 | 1 | H | No hard dependency |
| 8 | 2 | H | Needs Phase 1 |
| 9 | 9 | H | No dependency — placed here, could move earlier or later freely |
| 10 | 3 | G | Needs Phases 1, 2 (Part H) and 1.5 all done |
| 11 | 4 | G | Needs Phase 3 |
| 12 | 6 | G | Needs Phase 3 (RollContext); optionally benefits from Phase 5, not required |
| 13 | 5 | J | No hard dependency |
| 14 | 7 | J | Needs Phase 5 (CharacterValidator) and Phase 3 (RollContext) |
| 15 | 4.5 | I | ~~Needs Phase 7 (Part J) for config persistence round-tripping~~ — **BUILT EARLY (after Phase 8)**. The dependency is on save/load and JSON export/import, which Phase 7's own note confirms already exist; only its audit-log/migration work is outstanding, and none of that is load-bearing here. Same reasoning Phase 11's note already applies to the same dependency. Round-tripping is verified by this phase's own harness |
| 16 | 4.6 | I | Source-material gated, no phase-order dependency |
| 17 | 4.7 | I | Complete for the agreed scope, 7 October 2026; source audit and all three releases delivered. See Phase 4.7 below for evidence, exclusions and recorded costs. |
| 18 | 4.8 | I | Source-material gated |
| 19 | 8 | J | ~~Needs Phases 5, 6, 3~~ — **BUILT EARLY (after Phase 5)**. Phase 6 proved source-blocked and non-load-bearing; Phase 8 now provides the registry Phase 6 will register into. See Phase 8's own Dependencies note |
| 20 | 11 | K | Needs Phases 7, 5 |
| 21 | 12 | K | Needs Phase 11, and Phases 1.6 and 4.5, all built. Phase 4.8 was not built then: Phase 12's own Dependencies need it only "once that phase exists", so it was a soft dependency (this row said "all satisfied" until 25 September 2026). Phase 4.8 has since been built and registers its picker with Phase 12 (1 October 2026) |
| 22 | 13 | K | Needs Phase 11's navigation shell; source-material gated |
| 23 | 14 | K | Needs Phase 11. Phase 13 is needed only for a result's link into the book (Phase 14's own Dependencies); a first Search release may come before 13 (owner, 7 October 2026 — see the newest amendment) |
| 24 | 15 | H | Needs Phase 1.6 (early) and Phase 12 (position 21) — this is why it's numbered in Part H but built dead last |

---

## Status Overview

| # | Part | Phase | Status | Notes |
|---|---|---|---|---|
| 0 | F | Source Reorganization for Maintainability | **Built and verified** | Opens a new trunk (see phase note) — split for safer editing, recombined into the same single-file output |
| 0.5 | F | Hosting & Deployment Pipeline | **Built and verified** | Private GitHub repo → Cloudflare Pages; repo stays private, deployed link is open |
| 0.6 | F | Installable Web App | **Built and verified; 0.6.1 Newest Version First (FT-32) and 0.6.2 Splash Screen built 21–22 October 2026 (Cycle 5, Release 5a), merged and live 22 October (`67e76ed`); 0.6.3 Offline Notice After the Splash built 22 October (Release 5b), merged and live 22 October (`e6129cb`)** | Add to Home Screen, one shared build for iPhone (Safari) and Android (Chrome) |
| 0.7 | F | Native Android App | **Built — device validation open** | Capacitor wrap → sideloaded APK, compiled by GitHub Actions. Install/offline/update-persistence tests need an Android device and are pending; see the phase's `qa/MANUAL-TESTS.md` |
| 1.5 | G | Roll Pipeline Consolidation | **Built and verified** | 34/34 automated checks pass against the pipeline's registry, every contributor, and stacked combinations; no production code changed. See `Versions/Part G — Combat & Roll Engine/PART G — Phase 1.5 Roll Pipeline Consolidation/README.md` |
| 3 | G | Smart Roll Preview | **Built and verified** | 21/21 automated checks, dropping to 18/21 against a scratch build that commits the Void spend on toggle instead of on confirm (the one real trap in this design) and 7/21 against one with the phase's kill-switch off; Phase 1.5's pipeline baseline still reads 34/34, confirming the pipeline itself was not disturbed. See `Versions/Part G — Combat & Roll Engine/PART G — Phase 3 Smart Roll Preview/README.md`. The audit found the roadmap's "introduce a RollContext" already built — `getPreRollModifiers`/`applyPreRollModifiers` were already pure and already separated from the throw — so this phase inserts a confirmation gate and renders the pipeline's own numbers rather than computing its own. Three scope findings recorded in that README: a TN is only derivable for spells, School bonuses already live in the base pool rather than as registry modifiers, and Damage rolls correctly get no preview because they never enter the pipeline. ⚠️ Real-device testing after the initial ship found a genuine rules bug the preview's checkboxes made easy to trigger — ticking two one-roll Void options stacked both onto the same roll — fixed same-session; see `Versions/BUGFIX — Void One-Roll Effects Not Mutually Exclusive/README.md` |
| 4 | G | "Explain This Roll" | **BUILT** | 22/22 checks. The "mostly wiring" note turned out to understate it: the modifier half was built, but the base pool was two bare integers by the time the pipeline saw it, so Trait/Skill/Ring/School/Affinity — five of the seven named factors — could not be shown at all. Callers now declare their parts on the roll context and `buildRollBasePoolRows()` shapes them, never recomputing. The wiring did happen too (the trunk calls `buildRollModifierRows()`, with its old copy kept as a fallback), and the resulting soft two-way dependency with Phase 3 is declared in both `ROLLBACK.md` files |
| 6 | G | Kata/Technique Synergy Detection | **First release merged and confirmed on the owner's iPhone (13/13, 2 October 2026)** | The text of the 72 School Techniques that had none (all 20 Minor Clan and Mantis Schools), in our own words with book and page, with BUGFIX — Technique Name Clashes beneath it. See `Versions/Part G — Combat & Roll Engine/PART G — Phase 6 School Technique Text/README.md` and "Phase 6's first release built — 2 October 2026 (later)". The SynergyEngine is deferred until after the project (owner, 15 October 2026) |
| 1 | H | UI/UX Foundations | **Built, shipped broken, fixed** | 9/9 automated checks pass against the fixed build and 4/9 against the one that shipped — plus a full before/after behavioural diff against the rest of the sheet; see `Versions/Part H — Sheet UI-UX/PART H — Phase 1 UI-UX Foundations/README.md`. Audit found spell-icon and Affinity/Deficiency-badge colour-coding already existed — see that README's "The audit came first". The scroll-to-top button shipped broken (its harness could not fail — see "The bug my own harness hid") and was fixed after real-device testing. A Ring affinity/deficiency accent was built and shipped, then reverted at the project owner's request — see "Reverted: the Ring accent". Real-device testing also surfaced a pre-existing, unrelated carousel bug (Spell Slots tab doesn't appear after applying a caster School) — see "A pre-existing bug this phase's field-testing surfaced" |
| 1.6 | H | Combat Tab Streamlining | **Built and verified** | 23/23 automated checks pass, plus a full before/after behavioural diff against the rest of the sheet; see `Versions/Part H — Sheet UI-UX/PART H — Phase 1.6 Combat Tab Streamlining/README.md`. Mode placement (Play-only) is authoritatively defined in Phase 12 |
| 2 | H | Quick-Access Sidebar | **Built and verified** | 19/19 automated checks pass against the current build, dropping to 12/19 or 18/19 against two different intermediate builds each missing one class of live-update hook, plus a full before/after behavioural diff against the rest of the sheet; see `Versions/Part H — Sheet UI-UX/PART H — Phase 2 Quick-Access Sidebar/README.md`. A toggle-activated overlay panel, not a permanently pinned rail — measured screen real estate at 390px and 1440px ruled that out (see the README's "Why 'sidebar' is a toggle"). Own harness caught a live-update gap (Void pips, wound stepper/slider, the Cast-spell button, and bonus-slot pips each bypass `recalcAll()`) in two rounds — three before shipping, and the shared Bonus-slot pool's own line (added after a real-device tester noticed it was missing) after — see "The gap this phase's own harness caught" and "The Bonus line" |
| 9 | H | Polish & Immersion | **Both deliverables built.** Clan-themed skins; **9.1 School flavour text** (all 105 Schools, own words, with pages) merged and live 16 October 2026 (`8052c00`) and checked on the owner's iPhone. Left: two parked feedback items (colophon placement, floating-button clutter), with Phase 15 | **16 October 2026:** the flavour text is built as `Versions/Part H — Sheet UI-UX/PART H — Phase 9.1 School Flavour Text/` (Cycle 2), shown in Search's School detail and the School info panel; the "not built, blocked" sentence below is the earlier record. Clan-themed UI skins built and verified — 17/17 automated checks, dropping to 16/17, 15/17 and 12/17 against three scratch builds each missing one thing (a safety-colour protection, the Void-pip recolour, and the phase's own kill-switch; this row said 14/14 until 25 September 2026); see `Versions/Part H — Sheet UI-UX/PART H — Phase 9 Clan-Themed Look/README.md`. Per-Clan override of the sheet's own --shu* CSS tokens (confirmed by grep that every button/tab/heading sheet-wide already reads from them), plus the real ink-brush Clan mon art as a watermark and a tab-bar colophon — three mockup rounds with the project owner settled the exact treatment before any code was written. School-specific flavour text (this phase's other bullet) is not built, and is **blocked on source material a cloud session cannot reach** — the sourcebook PDFs are gitignored and desktop-only. Parked for a desktop session per Process Requirement #3 rather than filled in from memory; scope measured (61 major-clan + 22 minor-clan schools, none carrying any description field today) and every open decision written up in that phase's `DESKTOP-HANDOFF — School Flavour Text.md` |
| 15 | H | UI Consistency Pass | **Fully scoped (audit-first)** | First deliverable is auditing the remaining tabs the way Combat was audited; built last per the Recommended Build Order. Parked for it: FT-11 to FT-40 (Deferred and declined, below), including FT-16 fuller Search descriptions and the print page count. From 23 October 2026 also FT-41 to FT-43 (the splash filling any screen, the koku buttons, the Clan & School tab's repeated text); from 28 October FT-47 to FT-49 (Undo for quick taps, the wound multiplier's page, zoom on the iPhone, to investigate) |
| 4.5 | I | Modal-Configured Advantages/Disadvantages | **Built and verified — completion pass + 4.5.2 Disadvantages point release; 4.5.37 Supplement Advantages and Disadvantages (39) and 4.5.38 Supplement Price Choices (6) built 22 October 2026 (Cycle 5, Release 5b), merged and live 22 October (`e6129cb`); 4.5.39–4.5.42 the seven supplement pickers and Inheritance's printed heirlooms built 22 October (Release 5c), merged and live 23 October (`26bb835`); 4.5.41 and 4.5.42 changed by Release 5c.1, merged and live 23 October (`8fe8282`)** | Legacy **51/51**, Advantages **48/48**, and Disadvantages **163/163**. Adds the approved variable Disadvantages with explicit refunds, guarded modifiers, player toggles, isolated Willpower gates, schema-3 migration, integrated regression coverage, and surgical removal. The retained phase harnesses keep their totals and Phase 1.5 remains **35/35** with the release present or removed. Removing the full point release restores the canonical expanded pre-release build (`4355dec4`, 2,428,891 bytes); the original complete 4.5 remover still restores (`9dbaf6c6`, 2,322,320 bytes). Antisocial applies its penalty to the authoritative Acting, Courtier, Etiquette, Perform, Sincerity, Intimidation, and Temptation list only. See `Versions/PART I — Phase 4.5.2 Disadvantages/README.md`. **Point releases 4.5.3 to 4.5.24 followed** (configuration repairs, UX, eligibility gates, the remaining Disadvantages, and all of A01–A16, completed 23 September 2026 and confirmed on the iPhone 24 September); see the ledger. **D06 Weakness and Hotei's Curse** (D04b's second half): ruled 16 October 2026 and **built as Phase 4.5.36** (Cycle 3, 17 October; full run 5,511/5,511), **merged and live** on the owner's word (`a57cfe8`); the owner's iPhone check 10 Pass, 0 Fail (17 October). Until 16 October this read "needs boundary rulings" and "source-blocked". **Sourcebook audit, 2 October 2026:** merged; counts below are the original audit snapshot. **4.5.25 Clan and School Prices is merged and iPhone-confirmed. 4.5.26 Dice Rolling Entries plus the separate Rank 0 fix are built on `codex/phase-4-5-26-dice-entries`, verified 3,840/3,840 and merged 3 October at `72523fe`; live checks 129/129; the owner accepted the Windows pass on 3 October (iPhone layout non-blocking).** Five entries, including attack/reroll coverage. **4.5.27 Situational Roll Entries** (nine Advantages offered as per-roll ticks through the 4.5.15 registry) built and verified on 7 October 2026, merged and live; the owner's checklist passed 31 of 33. **4.5.28 Situational Entry Buttons and Gates** answers its two Fails (Wary's Spot ambush and Precise Memory's Recall buttons; Imperial Scribe and Sacrosanct gated); see the newest amendments and ledger |
| 4.6 | I | Alternate Paths — All Classes | **Complete for the owner's books: all three releases confirmed on the iPhone (19/19, 21/21 and 13/13; 1–2 October 2026)** | First release: the Core Rulebook's 18 Great Clan paths (pp. 251–255) with the engine work they need (see the 1 October amendments) and the monk Kiho rule of Core p. 246; second release: the other 9 Core paths, with several Paths in one School; third release: the other books' 175 Paths. (Until 2 October this cell still read "Next: the other 9 Core paths".) |
| 4.7 | I | Advanced Schools | **Complete — agreed scope, 7 October 2026** | 23 Advanced records (22 playable human entries; Nezumi recorded-only), 69 manual references; Hiruma Scout and Heroes of Rokugan Yotsu Bushi add ten Basic Technique references. Live focused QA 226/226 including the Paragon correction. Owner confirmed tests 1, 9a and 9b on 7 October, closing the functional follow-ups; other tests were already reported passed. Device unspecified; iPhone layout unconfirmed. Advanced-rank Path replacement unsupported; effects manual. FT-07, FT-09 and FT-10 are final-review items. |
| 4.8 | I | Ancestors | **Complete for the books supplied; confirmed on the owner's iPhone 1 October** (35 of 38 checks, then BUGFIX — Ancestor Corrections' two corrections re-tested 9/9; one point deferred) | Two releases on 30 September–1 October: all 54 Ancestors of the Core Rulebook, The Great Clans and Secrets of the Empire, with the owner's Kakita feedback applied. See `Versions/PART I — Phase 4.8 Ancestors/README.md` and its `AUDIT.md`. (This row read "Fully scoped" until 1 October) |
| 5 | J | Character Creation Linting | **Built and verified** | 25/25 automated checks, dropping to 11/25 with the kill-switch off; removal byte-identical to the pre-phase build. A `CharacterValidator` of nine rule functions and a `ValidationReport` on the Identity tab; Phase 11.2's wizard gates its steps on it. (This row read "Not started" until 25 September 2026, long after the ledger recorded the build.) See `Versions/Part J — Data Integrity & Validation/PART J — Phase 5 Character Creation Linting/README.md` |
| 7 | J | Data Integrity & Persistence | **✅ Done 30 October 2026.** First release merged 30 September 2026 on the owner's word, **confirmed on the owner's iPhone 1 October** (6/6); the audit log (Phase 7.1) live in Release 7c (29 October, `799da9f`), the owner's device checks passed 29–30 October | Built on branch `claude/phase-7-save-format`: a `VersionManager` with one registered chain of format steps; every save and export stamped with the current format; older saves carried up on Import, copy, export and load; export names keep accented letters. `SHEET_SCHEMA_VERSION` deliberately stays 2 (see the amendment at the end). **Audit log: at the end of the project** (owner, 15 October 2026: useful for debugging; until then this read "later", 30 September). See `Versions/Part J — Data Integrity & Validation/PART J — Phase 7 Save Format and Migration/README.md` |
| 8 | J | "Why Can't I Cast This?" | **Built and verified** | 32/32 automated checks, dropping to 15/32 with the phase's kill-switch off; the surgical removal rebuilds **byte-identical** to the pre-phase build and all eight other phase harnesses read identically with it present and removed. See `Versions/Part J — Data Integrity & Validation/PART J — Phase 8 Why Cant I Cast This/README.md`. The audit found the roadmap's premise understated: the unifying engine was indeed the gap, but ALL of the gating runs at *acquisition* time and none at cast time, so nothing had ever asked "can you cast this now". ⚠️ **Built before its declared Phase 6 dependency, which inverts that dependency's direction — see the phase note below.** One scope addition (`no-slots`, the only refusal the sheet enforces at cast time); "over-capped rings"-style invention avoided by delegating every Universal-Element verdict to the picker's own function |
| 11 | K | Characters List, Creation Wizard & Save Model | **✅ Complete, 25 September 2026:** list, save model and wizard (11.2 to 11.2.4) confirmed on the owner's iPhone and laptop, including Import of an unrenamed `.l5r` save after BUGFIX — Import File Picker Filter; Export to PDF split to 11.1 | Delivered in stages, approved 24 September 2026: the Characters list, save model and share-aware JSON first; the Creation Wizard as **Phase 11.2** (full screens, the owner's choice; Name to Review built) and **11.2.1** (Skills and Advantages/Disadvantages steps built) and **11.2.2** (every School free choice, Spells for a Shugenja, Kiho for a Brotherhood monk, and a reminder before leaving one open) and **11.2.3** (a Shugenja School's starting spells from its rulebook "Spells:" line; Kitsu first) and **11.2.4** (the other 20 Shugenja Schools' lines, as the owner quoted them); Export to PDF split out as **Phase 11.1**. See `Versions/PART K — Phase 11 Characters List and Save Model/README.md` |
| 11.1 | K | Export to PDF | **Complete: merged and live; owner checks passed.** FT-30's clipping fixed in Cycle 1 (`a980211`); the printed Weapons table's columns (W4) and the Skills and Equipment tables fixed on 15 October (BUGFIX — Printed Weapon Columns, BUGFIX — Printed Skills and Equipment Tables), each checked on the owner's devices. The page count (FT-30) and FT-35 stay with Phase 15. (Until 16 October this cell read "the printed Weapons table still needs column widths") | Approved iPhone browser-print path; focused PDF QA 33/33. Full candidate 5,057/5,057; all three retained-tree removal suites and exact historical restorations pass. Merged to main at `d5e418d` and verified live on 11 October 2026 at 16:23 UTC. The deployed page matches the tested PWA bytes (3,799,358 bytes; SHA-256 `312fa071b72e6bd14b5083cdf3f510e66e1e222e4394b69beefa6142f1972403`), service worker `28e6539adf579766`; all 232/232 live checks pass. Owner device results received 12 October: P1–P7 and S1–S8 all Pass (15/15), tested 11 October on iPhone 16e / iOS 26.6.2; optional W1–W2 Not run. Independent review found weapon text clipping in the saved PDF (FT-30); fixed in Cycle 1 by BUGFIX — Printed Weapon Text (clipping only; the page count stays with Phase 15). See `QA — Small Fix Cycle 2026-10-10/OWNER-RESULTS-2026-10-12.md`. See the small-fix cycle folder; Android native printing is outside this release. |
| 12 | K | Play Mode / Management Mode Split | **Part 1 done** (machinery and Background, confirmed on the iPhone and merged, 25 September 2026); **part 2 done** (Clan & School, merged 25 September 2026); **part 3 done** (Identity, merged 25 September 2026); **part 4 done** (Rings & Traits); parts 1 to 4 confirmed on the owner's iPhone and merged, 25 September 2026; **part 5 done** (Skills, confirmed on the iPhone and merged); **Techniques done** (12.6, confirmed on the iPhone and merged; 12.5 Advantages & Disadvantages also complete, owner-tested and merged 28 September 2026); **12.7 Combat done** (hidden in Management, confirmed on the owner's iPhone and merged, 30 September 2026); **12.8 toolbar done** (the old row replaced by header Characters, Save and a ⋯ menu; confirmed on the owner's iPhone and merged, 30 September 2026). **Phase 12 is complete**; one part per tab follows, at the owner's request | Rulings of 25 September are recorded in the phase section below. The audit (`Versions/PART K — Phase 12 Play and Management Modes Audit/AUDIT.md`) classifies every control on all ten tabs, recommends one capture-phase gate with a selector registry, estimates about 17–27% over three stages. Its four rulings were taken as recommended on 25 September; 12.5 is complete and merged; 12.7 is complete and merged; 12.8 (toolbar replacement) is complete and merged, so Phase 12 is complete. Two owner ideas are parked for review after completion (Deferred and declined, below): Manage as a separate screen, and Print on the Characters list's menu. The owner's "Manage as a separate screen" concept is parked for review after completion (Deferred and declined, below). Carousel fixes since, both merged and live: BUGFIX — Carousel Settles on Its Destination (Cycle 1) and BUGFIX — Carousel Keeps Its Page on Rotation (15 October 2026, checked on the owner's devices) |
| 13 | K | Library (Sourcebook Viewer) | **Complete for the approved scope, 20 October 2026. Release 1, the iPhone feasibility test, merged and live 17 October 2026 (`79890fe`) and checked on the owner's iPhone; Release 1.1, its fixes, merged and live 18 October (`ef00634`) and checked on the owner's iPhone (8/8 Pass); Release 2a, the shelf, merged and live 18 October (`6f55cd4`) and checked on the owner's iPhone (13/13 Pass; desktop D1–D2 to come); Release 2b, the reader and desktop (Chapters, Search in book, the desktop side panel), merged and live 18 October (`dba5594`) and checked on the owner's iPhone and laptop (14/15 Pass; R5 re-explained); Release 2c, chapters from the printed contents page and the match count, merged and live 19 October (`4939a78`) and checked on the owner's iPhone and laptop (7/8 Pass; C5 working by the owner's notes, its wording rewritten); Release 2d, the part tapped stays highlighted where two share a page, merged and live 20 October (`e8d41d3`) and checked on the owner's iPhone and laptop (6/6 Pass)** | The Library starts empty; the user imports books they own (PDF first), stored on the device; list and shelf-grid views; a reader; Search citations open the book at the printed page. See "Owner's rulings and Cycle 2 proposed — 15 October 2026". The mock-ups were not reached in Cycle 2; **drawn 17 October for the owner's approval:** [Library Mock-ups](https://claude.ai/artifact/24UdQFLot4pPCm7oHsRPe3); the owner's agreed changes drawn the same day in a second canvas, every Library flow on iOS, Android and desktop: [Library Mock-ups v2](https://claude.ai/artifact/BkdJwpc9xFia9tRvBBBJrU). Approved 17 October with the File missing proposal; Cycle 4 started from `Versions/CLAUDE-SESSION-KICKOFF-CYCLE-4-2026-10-17.md`. Releases 1, 1.1, 2a, 2b, 2c and 2d: `Versions/PART K — Phase 13 Library/README.md`. (Until 16 October this row read "Fully scoped"; until 17 October, "Reworked by the owner, 15 October 2026; mock-ups first", then "Mock-ups approved by the owner, 17 October 2026; Cycle 4 builds it") |
| 14 | K | Comprehensive Search | **First release merged and live 9 October 2026** (`5b3543d`); the owner's check: 12 of 14 Search rows passed, two corrections proposed (S9, S11). **Cycle 1, merged and live 15 October (`a980211`); device check 28 Pass, 1 Fail (W4, printed weapons), 2 Not run:** 14.3a Skill, Weapon and Spell references (357 entries, all cited); Search focus on close (FT-34) and keystroke speed fixed; **14.3b** (Schools, School Techniques, Clans & Families: 473 entries, all cited) merged and live 16 October 2026 (`8052c00`), checked on the owner's iPhone; **BUGFIX — Gift of the Lady per School and Imperial Histories Volumes** merged and live 16 October (`9f4f259`), checked on the laptop | The Characters screen's Search tab and the ⋯ menu; 13 catalogues; book and page where held. Facets (14.1) and every page reference the 14.3 scope listed are built. **Done 17 October:** the Library link (Phase 13's first release). **Left:** FT-16 fuller descriptions after Phase 15 (optional first catalogue only by owner choice) |
| 10 | — | Future Expansions (Equipment) | Deferred by design | Not yet assigned a Part — nothing is scoped to build |

---

## PART F — Cross-Platform Delivery

Source reorganization, hosting, and the two installable builds. No game content, no UI — this is the project's build-and-ship layer.

### PHASE 0 — Source Reorganization for Maintainability
*(New — fully scoped)*

**Why this exists:** the single HTML file is already ~14,600 lines and every phase in this document adds more to it. Splitting the source now, before further phases land, makes every phase after this one safer and faster for Claude to edit without unrelated collateral risk.

> **Structural decision — confirmed: this phase opens a new trunk, not a layer on Part E.** Reasoning: a layer may only add presentation and can never touch the script, but this phase restructures the trunk's own file organization — that's trunk-level work by definition. Even though behavior stays identical, the file's actual bytes won't stay identical to Part E's trunk once split and recombined, which breaks the invariant a layer depends on. And since a layer's splice anchors are hardcoded line numbers, any layer built against Part E would need its anchors fully recalculated against this phase's output regardless — which is functionally the same work as properly starting a new trunk. This mirrors why Part E itself became a new trunk rather than a layer on Part C: it added real logic, and layers can't do that either.
>
> Note for context, not a decision needed right now: Phases 0.5–0.7 don't cleanly fit either category. They wrap or deploy this trunk's already-finished output rather than splicing anything into it via anchors, so they sit outside the trunk/layer model entirely — possibly worth their own folder convention outside `Versions/` when that's convenient to set up.

**Features included**
- None user-facing — this phase is a development-process change only

**Engineering Scope**
- Partition the existing single file's contents by concern, without changing any logic: data libraries (SKILL_LIBRARY, ADV_LIBRARY, WEAPON_LIBRARY, SPELL_LIBRARY, SCHOOL_LIBRARY, and the rest), the roll/modifier pipeline, wounds/combat rendering, the swipe-tab shell, and the `<style>` block, each into its own source file
- Write a small, dependency-free recombine script that concatenates the source files back into the exact single-file structure the app already uses (inline `<style>`, inline `<script>`) — no bundler, no build framework, so the output stays a plain double-click-and-go HTML file exactly as it is today
- Preserve the existing `window.__L5R_TEST__` / `window.__L5R_CAROUSEL__` test-harness globals unchanged through the split
- No behavioural change of any kind — this phase is a pure reorganization

**Dependencies**
None — this is the first phase and has no prerequisite.

**Validation Test Suite**
- The recombined single-file output is functionally equivalent to the pre-split file (not necessarily identical text, but identical behaviour)
- Every existing function, data library, and DOM element is present and reachable after the split-and-recombine round-trip
- `window.__L5R_TEST__` and `window.__L5R_CAROUSEL__` still expose the same surface after recombining
- The recombined file still opens and runs correctly with no server, exactly as today

**Regression Matrix**

| Area | Risk | Tests |
|---|---|---|
| Behavioural parity | High | Full regression pass of existing functionality against the pre-split file, using whatever test coverage exists at this point |
| Build process | Medium | Recombine step is repeatable and produces a consistent, working single file on every run |
| Test harness | Low | `__L5R_TEST__`/`__L5R_CAROUSEL__` globals unaffected |

**Automated Test Harness Prompt**
Claude, read and analyse the existing codebase before any split occurs. Generate automated tests capturing current behaviour across representative flows (character load, a roll, a wound change, a tab switch) as a pre-split regression baseline. After the split and recombine, run the same tests against the recombined output and confirm parity. Do not change any application logic in this phase.

---

### PHASE 0.5 — Hosting & Deployment Pipeline
*(New — fully scoped)*

**Features included**
- None user-facing — this phase establishes the infrastructure Phase 0.6 deploys through
- The project's existing private GitHub repository connects to Cloudflare Pages, which builds and deploys the recombined single-file app to a live `https://` address
- The GitHub repository's privacy is unaffected — Cloudflare Pages deploys from a private repo without requiring it to be made public or requiring a paid GitHub plan

**Engineering Scope**
- Connect the existing private GitHub repository to a Cloudflare Pages project, authorizing read access to that repo specifically
- Configure the Pages project's build output to point at Phase 0's recombine step, so every push produces a fresh deployed single-file build
- Confirm the deployed URL serves the file correctly over HTTPS (required for Phase 0.6's offline caching to work at all)
- Document that the deployed link itself is an open, unauthenticated URL — anyone with the link can open it, the same trust model as an "anyone with the link" shared document — since the repo staying private and the deployed link being unlisted are two different things

**Dependencies**
Phase 0 (recombine step must exist to have something to deploy).

**Validation Test Suite**
- Pushing a change to the private repo's relevant branch triggers a new Cloudflare Pages deployment automatically
- The deployed URL serves a working, fully-functional copy of the app over HTTPS
- The GitHub repository's visibility setting is unchanged (still private) after connecting Cloudflare Pages
- The deployed site is reachable from a phone browser on a different network than the one used to set it up

**Regression Matrix**

| Area | Risk | Tests |
|---|---|---|
| Deployment reliability | Medium | Deploys succeed consistently on push; a failed build doesn't silently leave a stale version live |
| Repo privacy | Medium | Connecting Cloudflare Pages does not alter the repository's private visibility |
| Access | Low | Deployed URL is reachable externally, over HTTPS |

**Automated Test Harness Prompt**
Claude, once the Cloudflare Pages project is connected, verify the deployed URL serves a working copy of the app and confirm the source repository's visibility is unchanged. This phase is infrastructure configuration rather than application code, so there is limited scope for conventional unit tests — focus verification on deployment success and access confirmation.

---

### PHASE 0.6 — Installable Web App
*(New — fully scoped)*

**Features included**
- The app hosted in Phase 0.5 becomes installable on any phone via "Add to Home Screen" — its own icon, full-screen with no browser bar, works with no internet connection after the first visit
- Works identically on iPhone (via Safari) and Android (via Chrome) — this is one shared build, not an iPhone-specific one, and doubles as the option for any Android friend who'd rather not install the Phase 0.7 APK

**Engineering Scope**
- Add a web app manifest (name, icons, `display: standalone`) so the browser recognises the app as installable
- Generate app icon images at the required sizes, matching the sheet's existing parchment/serif/maroon-gold aesthetic (Phase 1.6's established palette)
- Add a service worker that caches the app's files on first visit so subsequent visits work fully offline; character data continues to use the existing local-storage mechanism unchanged
- Add the small set of Apple-specific meta tags needed for Safari's own home-screen handling, alongside the standard manifest
- None of this touches existing game logic — purely additive files and `<head>` tags alongside the build Phase 0 produces

**Dependencies**
Phase 0.5 (needs a real HTTPS URL to be installable/cacheable at all — this doesn't work from a locally-opened file).

**Validation Test Suite**
- Visiting the deployed URL in Safari on iPhone and Chrome on Android both offer an install/"Add to Home Screen" path
- After installing, the app opens full-screen with no browser address bar on both platforms
- After the first visit, disabling the network entirely and reopening the installed app still loads and functions correctly
- Character data created in the installed web app persists across closing and reopening it
- App icon displays correctly at all required sizes on both platforms' home screens

**Regression Matrix**

| Area | Risk | Tests |
|---|---|---|
| Offline behaviour | High | App is fully usable offline after first visit, on both iOS and Android |
| Data persistence | High | Character data survives app close/reopen and device restarts |
| Install experience | Medium | Manifest/icons produce a correct install prompt and home-screen icon on both platforms |
| Update delivery | Low | A new deployment is picked up the next time the installed app is opened while online |

**Automated Test Harness Prompt**
Claude, read and analyse the manifest and service worker once added. Generate automated tests (or a documented manual test procedure, where phone-specific installation behaviour can't be automated) verifying offline functionality after first visit, correct manifest/icon configuration, and that character data persistence is unaffected by the installable-app changes. Do not modify existing application logic. Provide recommended improvements afterwards.

---

### PHASE 0.7 — Native Android App
*(New — fully scoped)*

**Features included**
- A genuine installable Android app (APK) wrapping the existing app unchanged — its own icon, full-screen, fully offline, installed like any other Android app
- Distributed directly (sideloaded) rather than through the Google Play Store

**Engineering Scope**
- Wrap the recombined single-file build (Phase 0) using Capacitor, without rewriting any existing code
- Configure the app icon and splash screen to match the sheet's existing aesthetic (Phase 1.6's palette), consistent with Phase 0.6's icon choices where practical
- Produce a signed APK suitable for direct installation
- Register once via Google's free hobbyist/student "limited distribution" developer verification tier (no government ID, no fee), authorizing distribution to the specific friend-group devices, ahead of Google's phased rollout of mandatory developer verification for sideloaded apps
- Note: producing the actual compiled APK requires Android build tooling (Android SDK/build tools) that isn't available in Claude's current sandboxed environment — this step needs to run on a machine with that tooling installed, or a cloud Android build service

**Dependencies**
Phase 0 (needs the recombined single-file build to wrap).

**Validation Test Suite**
- The APK installs successfully on a real Android device via direct sideloading (not the Play Store)
- The installed app is fully usable with no internet connection
- Character data created in the app persists across closing and reopening it, and across app updates
- App icon and splash screen display correctly
- The registered developer account's device authorization covers all intended friend devices

**Regression Matrix**

| Area | Risk | Tests |
|---|---|---|
| Install success | High | APK installs cleanly via direct sideload on representative Android versions/devices |
| Offline behaviour | High | App fully usable with no network connection |
| Data persistence | High | Character data survives app close/reopen and app updates |
| Distribution | Medium | Developer-verification registration covers intended devices; app isn't blocked by Google's rollout |

**Automated Test Harness Prompt**
Claude, once the Capacitor project is configured, generate a documented manual test procedure for install success, offline functionality, and data persistence across app updates, since device installation isn't something that can be fully automated from this environment. Do not modify existing application logic — this phase wraps the existing build, it doesn't change it. Provide recommended improvements afterwards.

---

## PART G — Combat & Roll Engine

Roll pipeline auditing, the preview/breakdown UI, and synergy detection — the direct continuation of Part C's territory.

### PHASE 1.5 — Roll Pipeline Consolidation
*(New — fully scoped)*

> **Note (added after this phase was built):** the registry actually holds six entries —
> `void, wounds, stance, range, offhand, arrow` — not the `void, wounds, stance, range,
> dual-wield, emphasis` this brief names below. Emphasis re-roll is a post-render decorator,
> not a pre-roll registry entry: it mutates already-rolled dice in place rather than adjusting
> a pool before the roll happens, so it was never a candidate for this registry in the first
> place. Ammo/Arrow — absent from this brief — is the sixth registrant. See
> `Versions/Part G — Combat & Roll Engine/PART G — Phase 1.5 Roll Pipeline Consolidation/README.md`, "Finding: Emphasis
> re-roll is not a sixth registry entry", for the full explanation. The bullets below are left
> as originally written, for the record.

**Why this exists:** the code review that kicked off this roadmap found that a roll-modifier pipeline already exists (void, wounds, stance, range, dual-wield, emphasis all feed into it) even though Phases 3/4 below were originally written as if it didn't. Before Phase 3, 4, 4.5's roll-modifier hook, or 6 touch that pipeline further, it needs a documented inventory and a regression-test safety net so later phases can't silently change established combat math.

**Features included**
- A single documented registry of every existing pre-roll modifier source
- A regression-test baseline capturing current dice-pool output before any further phase touches the pipeline

**Engineering Scope**
- Enumerate every current caller of `registerPreRollModifier`/`applyPreRollModifiers` (void spend, wounds, stance, range, dual-wield, emphasis) into one documented registry
- Write regression tests capturing current dice-pool output across a representative matrix of these modifiers, individually and stacked
- No behaviour changes in this phase — audit and baseline only

**Dependencies**
None — this should run before Phases 3, 4, 4.5, and 6.

**Validation Test Suite**
- Every existing modifier source is documented in the registry with no omissions
- Regression tests cover single-modifier and multi-modifier-stacking cases for void, wounds, stance, range, dual-wield, and emphasis
- Running the regression suite against current (pre-Phase-3) code passes 100%, establishing the baseline

**Regression Matrix**

| Area | Risk | Tests |
|---|---|---|
| Documentation completeness | Medium | Registry lists every current modifier source with no omissions |
| Baseline correctness | High | Captured baseline matches manually-verified expected dice pools for known scenarios |

**Automated Test Harness Prompt**
Claude, read and analyse the existing codebase. Generate automated tests that capture the current dice-pool output across all known modifier combinations (void, wounds, stance, range, dual-wield, emphasis) as a regression baseline. Do not modify production code. Document every pre-roll modifier source found in a single registry table. Provide recommended improvements afterwards.

---

### PHASE 3 — Smart Roll Preview
*(Original — re-scope note added)*

> **Note:** code review found `makeRollContext`, `registerPreRollModifier`/`applyPreRollModifiers`, and `rollWithModifiers` already exist and are wired into weapons, spells, void spend, wounds, stance, range, and dual-wield. Treat this phase as **audit and extend the existing pipeline**, not a from-scratch build — and do it after Phase 1.5's consolidation work, not before.

**Features included**
- Dice pool preview
- TN display (skill/spell TN if applicable)
- Modifiers
- Affinity/deficiency effects
- School bonuses
- Void spending options integrated directly into preview: +1k1, +1 Trait, +1 Skill Rank (0→1)

**Engineering Scope**
- Introduce a `RollContext` object that aggregates all roll factors
- Add a `RollPreview` component that renders `RollContext`
- Move Void-spend logic from the Void card into `RollPreview`
- Add hooks for future automation (Phase 4)

**Dependencies**
- Sidebar (Void pips)
- Colour-coded indicators (affinity/deficiency)

**Validation Test Suite**
- Roll preview shows correct dice pool
- TN resolves correctly (skill TN, spell TN, blank otherwise)
- Void spending modifies the preview correctly
- School bonuses apply correctly

**Regression Matrix**

| Area | Risk | Tests |
|---|---|---|
| Roll logic | High | Ensure no incorrect dice pool calculations |
| Void logic | Medium | Ensure Void spending updates both preview and character state |
| UI | Low | Ensure preview does not break layout |

**Automated Test Harness Prompt**
Claude, read and analyse the existing codebase. Generate automated tests for RollContext, RollPreview, TN resolution, modifier stacking, and Void spending logic. Do not modify production code. Provide recommended improvements afterwards.

---

### PHASE 4 — "Explain This Roll"
*(Original — re-scope note added; BUILT, see `Part G — Combat & Roll Engine/PART G — Phase 4 Explain This Roll/`)*

> **Note:** `attachRollModifierBreakdown` already exists and does much of what this phase describes. Treat as audit/extend, same as Phase 3.
>
> **What the audit actually found (kept here because the note above was half wrong).** The
> modifier half existed. The base pool did not, and could not: `rollWithModifiers()` receives
> the pool as two integers, its composition already discarded by the caller. So five of the
> seven factors listed below — base dice, Trait, Skill, School bonuses, Affinity/deficiency —
> had no representation anywhere in the sheet. The phase's real work was making callers declare
> their own composition rather than deriving it a second time; see that folder's README for why
> re-deriving was rejected.

**Features included**
Breakdown of: Base dice, Trait contribution, Skill contribution, School bonuses, Affinity/deficiency, Void spending, Conditional modifiers

**Engineering Scope**
- Extend `RollContext` with a `RollBreakdown` array
- Add a modal or collapsible section showing each contributing factor
- Ensure breakdown is generated deterministically

**Dependencies**
Phase 3 RollContext.

**Validation Test Suite**
- Breakdown lists all factors
- Order is consistent
- Values match the roll preview

**Regression Matrix**

| Area | Risk | Tests |
|---|---|---|
| RollContext | Medium | Ensure breakdown doesn't alter roll logic |
| UI | Low | Modal/collapse behaviour |

**Automated Test Harness Prompt**
Claude, read and analyse the existing codebase. Generate automated tests verifying RollBreakdown correctness and UI behaviour. Do not modify production code. Provide recommended improvements afterwards.

---

### PHASE 6 — Kata/Technique Synergy Detection
*(Original — unmodified)*

**Features included**
- Highlight stacking techniques
- Detect kata modifying rolls
- Detect school ability interactions with spells

**Engineering Scope**
- Create a `SynergyEngine` that scans techniques, scans kata, scans school abilities, and produces synergy flags
- Integrate synergy flags into RollPreview

**Dependencies**
- RollContext
- CharacterValidator (optional)

**Validation Test Suite**
- Synergy detection triggers correctly
- No false positives
- Synergy flags appear in roll preview

**Regression Matrix**

| Area | Risk | Tests |
|---|---|---|
| Rules engine | High | Ensure synergy logic doesn't break rolls |
| UI | Medium | Ensure synergy flags don't clutter preview |

**Automated Test Harness Prompt**
Claude, read and analyse the existing codebase. Generate automated tests for SynergyEngine rule detection and RollPreview integration. Do not modify production code. Provide recommended improvements afterwards.

---

## PART H — Sheet UI/UX

Every visual and interaction-design phase for the existing sheet, including two (9 and 15) that are numbered much later but belong here thematically, per this project's own "theme, not chronology" rule. See the Recommended Build Order above — this Part's phases are not built back-to-back; Phase 15 in particular is built dead last.

### PHASE 1 — UI/UX Foundations
*(Original — unmodified; recommended to follow Phase 0)*

**Features included**
- Up-arrow scroll-to-top
- Colour-coded elements (spell lists, ring displays, affinity/deficiency indicators)

**Engineering Scope**
- Introduce a global UI state manager (if not already present)
- Add a colour-coding utility (pure function) to avoid duplication
- Add a simple `scrollToTop()` handler bound to a floating button

**Dependencies**
None functionally — safe to implement on the current file at any time. Recommended, not required, to follow Phase 0 so this work lands in the reorganized source rather than adding to the monolith first.

**Validation Test Suite**
- Collapsible cards open/close correctly
- State persists when switching tabs
- Colour coding matches ring/affinity/deficiency rules
- Scroll-to-top button appears only when needed

**Regression Matrix**

| Area | Risk | Tests |
|---|---|---|
| Rendering | Low | Ensure no card overflows or breaks layout |
| State | Medium | Ensure collapse state doesn't interfere with roll UI |
| Colour logic | Low | Verify no incorrect colour mapping |

**Automated Test Harness Prompt**
Claude, read and analyse the existing codebase. Generate automated tests that verify collapsible-card behaviour, colour-coding utilities, and scroll-to-top UI logic. Do not modify production code. After generating tests, provide recommended improvements to the roadmap and implementation.

---

### PHASE 1.6 — Combat Tab Streamlining
*(New — fully scoped, including finalized wound-track design)*

> **Cross-reference:** this tab's placement within Play/Management mode is authoritatively defined in Phase 12 — Combat is Play-mode only, with no Management-mode version. Nothing in this phase depends on that split; it's noted here only so the two phases aren't read as contradicting each other.

**Features included**
- Reference text (TN/Initiative formula, Attack/Damage formula) moves from permanent inline paragraphs into the same on-demand modal pattern the stance ⓘ icons already use
- Void-spend disabled-reason caption relocated to sit above/alongside the button list instead of below all seven buttons
- Combat sub-sections (Armor & TN, Weapons, Stance, Void) become independently collapsible, using the existing `<details>` precedent already in the codebase (Ten Dice Rule breakdown) rather than a new component
- **Wound track rebuilt as a horizontal severity-scale bar**, replacing the current 7-card stack:
  - 8 segments (Healthy → Out) colour-banded by severity tier (Healthy = success, Nicked/Grazed = warning, Hurt/Injured/Crippled/Down = danger, Out = neutral/dark), current segment shown solid, others as a pale tint of the same role
  - Always rendered expanded — no collapse toggle for this section specifically (unlike Armor/Weapons/Stance/Void above)
  - Summary line on top: level name, TN penalty, and "X of [total] wound points"
  - Second line beneath it: "N wounds to [next level]", or "already at the last level" once at Out
  - Three synced input controls, all bound to the same value and updating each other live: a slider, a manually-editable number box, and a +/− stepper. Stepper buttons disable at 0 and at the maximum
  - Visual treatment restyled to match the sheet's existing parchment/serif/maroon-gold aesthetic (styling only — see Engineering Scope for what this does and doesn't touch)

**Engineering Scope**
- Reuse the stance-info modal component (`#stanceInfoBody`/`#stanceInfoRing`) for the two formula paragraphs — no new modal system
- Relocate the "out of combat — combat-only options disabled" line to render before the button list; no change to the buttons' enable/disable logic itself
- Wrap Armor & TN, Weapons, Stance, and Void in native `<details>`/`<summary>`. Default Stance and Void open (checked constantly mid-fight); default Armor/TN math and idle weapon fields collapsed (set-once info). Wounds is not wrapped in `<details>` at all — it has no collapsed state
- Rewrite `renderWounds()` to output: the summary line, the distance-to-next-level line, the segmented bar, and the three synced controls. `computeWoundThresholds()`, `WOUND_LEVELS`, `getCurrentWoundLevelName()`, and `getWoundPenalty()` stay untouched — only the DOM this function builds changes, not the classification logic the roll pipeline depends on
- Replace the existing single `f_woundsTaken` number input with the slider + number box + stepper group; all three write to the same underlying value and re-render the summary line, next-level line, and bar together on every change
- Distance-to-next-level formula: `remaining = thresholds[currentIndex] + 1 − woundsTaken`, for all levels except the last (Out), which instead displays "already at the last level"
- Generalize `showWoundInfoModal(lvl)` (currently called per-row in the old card layout) so any tapped segment opens its own level's info, not only the current one
- Add an `aria-label` per segment (e.g. "Nicked, -3 TN") so severity isn't color-only
- Visual restyle (parchment background, serif type, maroon/gold accents, muted severity colors) is presentational only and must not change any threshold, penalty, or classification value

**Dependencies**
- Existing stance-info modal component
- Existing `<details>` precedent (Ten Dice Rule breakdown)
- `computeWoundThresholds()`, `WOUND_LEVELS`, `showWoundInfoModal()` — consumed differently, not modified

**Validation Test Suite**
- Formula text no longer renders inline; opens via the same modal pattern as stance info
- Void-spend disabled reason is visible at or before the first disabled button
- Armor & TN, Weapons, and Stance/Void sections collapse/expand independently without touching another section's data
- Bar renders exactly 8 segments in `WOUND_LEVELS` order, colored by the correct severity band
- Current segment matches the same index the old per-card rendering would have produced, for identical Earth + wounds-taken inputs
- Summary line always matches the highlighted segment (name, penalty, and X of total all agree)
- Distance-to-next-level line shows the correct count for every level except Out, and shows the correct end-state message at Out
- Dragging the slider, typing in the number box, and tapping +/− all produce identical results for the same target value, and all three controls stay in sync with each other and with the summary/bar
- Stepper buttons are disabled exactly at 0 and at the maximum wound value, never before
- Tapping any segment — not just the current one — opens that level's correct info modal
- Changing Earth ring rank re-derives the current segment correctly without altering the bar's 8-segment layout
- Wound-based TN penalty still applies correctly to rolls
- Each segment's level and penalty are announced via `aria-label`, not color alone

**Regression Matrix**

| Area | Risk | Tests |
|---|---|---|
| Wound classification | High | Bar's current segment matches old card-based classification exactly for identical inputs |
| Roll pipeline | High | Wound TN penalty still applies correctly; `getWoundPenalty()`/`getCurrentWoundLevelName()` untouched |
| Input sync | Medium | Slider/number box/stepper never disagree with each other or with the rendered summary |
| Collapsible sections | Medium | Expand/collapse of one section doesn't affect another's live data |
| Accessibility | Medium | Segment aria-labels present and correct; color isn't the sole signal |
| UI | Low | Modal reuse (formula text, per-segment info) opens/closes correctly; visual restyle doesn't affect any value |

**Automated Test Harness Prompt**
Claude, read and analyse the existing codebase. Generate automated tests for the rebuilt `renderWounds()` output (summary line, distance-to-next line, segmented bar, and the three synced input controls), its parity with the previous card-based wound classification, the relocated void-spend caption, and the new Combat-tab collapsible sections. Do not modify production code. Provide recommended improvements afterwards.

---

### PHASE 2 — Quick-Access Sidebar
*(Original — unmodified)*

> **Note (added after this phase was built):** "sidebar" here is a toggle button opening a
> small anchored panel, not a permanently pinned rail — measured directly at 390px (phone) and
> 1440px (desktop) widths before writing any layout code, a pinned rail either had no room at
> all (phone) or only as much margin as the carousel's own prev/next arrows already occupy
> (desktop), nowhere near enough for five stat rows at either size. "Does not overlap or hide
> main content" is satisfied while the panel is closed (the default state, and a plain button
> at all other times); while open it overlays content the same way every modal on this sheet
> already does, dismissed by click-outside, Escape, or the toggle again — the same convention
> a mobile "quick settings" panel uses. See
> `Versions/Part H — Sheet UI-UX/PART H — Phase 2 Quick-Access Sidebar/README.md`, "Why
> 'sidebar' is a toggle, not a pinned rail", for the full measurement writeup. The bullets below
> are left as originally written, for the record.

**Features included**
Sidebar pinned items: Void pips, Spell slots, Wounds, Armor TN, Initiative

**Engineering Scope**
- Create a sidebar component with reactive bindings to character state
- Add event listeners for changes in wounds, void, spell slots, etc.
- Ensure sidebar is non-intrusive and responsive

**Dependencies**
Phase 1 UI foundation.

**Validation Test Suite**
- Sidebar updates instantly when values change
- Sidebar does not overlap or hide main content
- Sidebar works on mobile/tablet layouts

**Regression Matrix**

| Area | Risk | Tests |
|---|---|---|
| State sync | Medium | Ensure sidebar mirrors main sheet values |
| Layout | Medium | Check for overflow on small screens |
| Performance | Low | Ensure no re-render loops |

**Automated Test Harness Prompt**
Claude, read and analyse the existing codebase. Generate automated tests validating sidebar reactivity, pinned values, and layout stability. Do not modify production code. Provide recommended improvements afterwards.

---

### PHASE 9 — Polish & Immersion
*(Original — unmodified)*

> **Note (added after the first bullet was built):** "Clan-themed UI skins" turned out not to
> need a `ThemeManager` at all — every button, active-tab highlight, and section heading
> sheet-wide already read its colour from five CSS custom properties defined once in
> `10-sheet-base.css`, confirmed by grep before writing any code. Overriding those five
> properties per applied Clan re-themes the whole sheet in one pass; no new "manager" object or
> new CSS rule was needed for the recolour itself, only for the two pieces of new mon artwork
> (a watermark and a tab-bar colophon). Two colours (the Delete button, the wound bar's worst
> severity) are deliberately pinned to the sheet's real maroon regardless of Clan, since they
> carry safety/severity meaning, not brand decoration — see
> `Versions/Part H — Sheet UI-UX/PART H — Phase 9 Clan-Themed Look/README.md`, "Two colours
> deliberately left out of the override", for the full reasoning. The bullets below are left as
> originally written, for the record. "School-specific flavour text," the second bullet, is not
> built yet.
>
> **Note (added when that second bullet was attempted):** it is blocked on source material, not
> on effort. The flavour text has to be read out of the sourcebooks, and `L5R 4th edition books/`
> is gitignored (see `.gitignore`'s own reasoning: several PDFs exceed GitHub's 100MB push limit
> and the set busts the free LFS quota) so it exists only on the desktop clone. Per Process
> Requirement #3 the bullet was parked rather than filled in from a model's own recollection of a
> licensed setting. The scope was measured first — 61 major-clan and 22 minor-clan school
> entries, plus a Brotherhood list and 12 Alternate Paths, none of which carry a description
> field today, so this is a new field plus somewhere to render it. Four decisions are still open
> (which entries are in scope, how long each entry runs, where it renders, and verbatim vs.
> paraphrased given the deployed site is public). All of it, including the build rules the work
> must follow to preserve Phase 9's removability contract, is written up in
> `Versions/Part H — Sheet UI-UX/PART H — Phase 9 Clan-Themed Look/DESKTOP-HANDOFF — School Flavour Text.md`.

**Features included**
- Clan-themed UI skins
- School-specific flavour text

**Engineering Scope**
- Add a `ThemeManager`
- Add flavour text to school definitions

**Dependencies**
None.

---

### PHASE 15 — UI Consistency Pass
*(New — fully scoped, audit-first)*

**Features included**
- A consistent visual and interaction language across every tab and section — buttons, spacing, card styles, label formatting, and information-disclosure patterns (e.g. tap-to-open info rather than permanent inline text) applied sheet-wide, not just in Combat

**Engineering Scope**
- **First deliverable: an audit.** Apply the same review the Combat tab already received (Phase 1.6) to every remaining tab — Skills, Advantages & Disadvantages, Techniques, Equipment, Background — cataloguing where each one diverges from the patterns already established (the stance-info modal, the `<details>` collapsible pattern, consistent button/label styling). Do not assume specific inconsistencies ahead of that audit
- Second deliverable: apply the confirmed reusable patterns (on-demand info modals, collapsible sections, consistent styling) to whatever the audit finds, tab by tab
- This phase should run after Phase 12 (Play/Management split), since a tab's visual pass should account for its final Play vs. Management rendering rather than being redone twice

**Dependencies**
- Phase 1.6's established patterns (modal reuse, `<details>` collapsibility) as the standard to apply elsewhere
- Phase 12, so the audit accounts for each tab's final Play/Management structure

**Validation Test Suite**
- Audit produces a documented list of inconsistencies per tab before any code changes are made
- Each fix applied matches an existing, already-established pattern rather than introducing a new one
- No tab's underlying data or roll logic changes as a result of this phase — visual only

**Regression Matrix**

| Area | Risk | Tests |
|---|---|---|
| Scope discipline | High | No functional/data logic changes slip in under a "consistency" label |
| Visual regression | Medium | Updated tabs remain fully usable and readable after restyling |
| Pattern reuse | Low | New styling matches Phase 1.6's established patterns rather than diverging further |

**Automated Test Harness Prompt**
Claude, read and analyse the existing codebase. First produce a written audit of styling/pattern inconsistencies across Skills, Advantages & Disadvantages, Techniques, Equipment, and Background relative to the patterns established in Phase 1.6. Do not modify production code in this step. Once the audit is reviewed and approved, generate automated tests confirming that applying the fixes changes no underlying data or roll logic. Provide recommended improvements afterwards.

---

## PART I — Character Progression Content

New things a character can become or choose — configured Advantages/Disadvantages, Alternate Paths, Advanced Schools, and Ancestors. All gated content additions to the character-build ruleset.

### PHASE 4.5 — Modal-Configured Advantages/Disadvantages
*(New — fully scoped; BUILT, see `PART I — Phase 4.5 Modal-Configured Advantages-Disadvantages/`)*

> **✅ BUILT, including the completion pass.** The original Ring/severity and roll effects remain,
> and the requested variable Advantages now have complete configuration, cost, persistence, and
> removal paths: Allies, Gentry, Kharmic Tie, Languages, Luck, Magic Resistance, Sacred Weapon,
> and Great Potential.
>
> **The roll half needed a ruling first.** A roll effect belongs in `PREROLL_MODIFIER_REGISTRY`,
> but Phase 1.5 baselined that registry at exactly six contributors and its own source comment
> named this phase: *"later phases (3, 4, 4.5, 6) must not change how these combine."* The project
> owner ruled that the baseline may go from six to seven, on the grounds that Phase 1.5 is an audit
> phase meant to notice pipeline changes rather than forbid them. Phase 1.5's check is now written
> conditionally on this phase being present, so it reads **35/35 both with 4.5 in the build and
> with it surgically removed** — a hard `length === 7` would have broken 4.5's own removability
> proof.
>
> **A Free Raise is not a dice bonus.** Friend of the Elements grants one, and this sheet has no
> Raise mechanic to spend it through — every other Free Raise in the codebase is likewise
> descriptive text the player applies by hand. It registers an `informational:true` modifier that
> reports the Free Raise and moves no dice, asserted by folding it through the trunk's own
> `applyPreRollModifiers()` and requiring the pool to come out unchanged. Inventing a dice
> equivalent would have been inventing rules content.
>
> **Scope is now explicit.** The completion pass adds the schema types `dualTierPick`, `rankPick`,
> `languagePick`, `skillPick`, and `clanWeaponAutoPick` (the existing `severityTier` remains the
> correct single-tier representation for Gentry). Every variable entry is visibly unconfigured
> until complete; no cost or effect is silently invented.

> **Player-companion boundaries are deliberate.** Magic Resistance is an incoming elemental-spell
> TN reminder for the player to communicate at the table; it does not alter the player's own cast
> rolls. Sacred Weapon auto-grants the Clan's base profile and prints conditional rules that need
> table context. Great Potential prints both Skill and Void raise limits in the roll preview because
> this sheet has no independent Raise-spending engine.

> **✅ Point release 4.5.2 — Disadvantages.** The supplied Disadvantages template is now covered
> by the same modal/configuration patterns: Antisocial, Blackmailed, Cast Out, Compulsion, Consumed,
> Elemental Imbalance, Enlightened Madness, Failure of Bushido, Obligation, Phobia, and Sworn Enemy.
> Refunds use the approved Crab/Spider/Ninja/Status rules; Compulsion and Cast Out remain
> informational reminders; Phobia and Nemesis are player-controlled, independently ring-fenced
> toggles; and the Willpower gates use isolated nested Luck/Void checks. Saves write schema 3 with
> explicit migration and visible unknown-config warnings. The integrated suite is **163/163** for
> this point release, the retained suites are unchanged, and full point-release removal rebuilds the
> 2,428,891-byte canonical expanded build. Antisocial is now validated against the authoritative
> Acting, Courtier, Etiquette, Perform, Sincerity, Intimidation, and Temptation list, with a boundary
> assertion proving non-Social Skills are unaffected. See `Versions/PART I — Phase 4.5.2 Disadvantages/README.md`.
>
> **Post-release owner feedback — recorded 13 September 2026, not implemented.** The next pass on
> this area should treat these as audit-first action items: use a consistent circled "i" tooltip icon
> anywhere a tooltip appears; fix modal option-card overflow on narrow screens; shorten bulky
> Disadvantage explanatory text so it feels more like Magic Resistance, with compact reminders and
> badges where possible; remove or dial back player-facing "XP refund" wording in favour of consistent
> "level/severity" phrasing; audit school-gated Advantages/Disadvantages beyond Elemental Imbalance
> (Friendly Kami is a known Shugenja-only example); reverse the Advantage/Disadvantage added-item
> visual ordering so entries build downward below the add control; add search/filter support to
> Advantage/Disadvantage pickers; workshop a larger picker/filter improvement for Techniques, Kata,
> Kiho, and Spells, including spell element filters plus text search; remove the unwanted box around
> the wound bar; add Dark Mode with an explicit toggle and possible device-theme sync; and investigate
> spell-slot accounting when manual element pips and extra spell slots are mixed, since reducing one
> element after overflow casting may release slots from another element.

**Features included**
- Shared modal configuration for the original Ring/severity entries plus Allies (Influence + Devotion), Gentry (Village through Province), Kharmic Tie (target + Rank), Languages (type + language), Luck (Rank), Magic Resistance (Rank), and Great Potential (Skill)
- Sacred Weapon's no-modal Clan auto-pick, owned equipment rows, and conditional-rule notes
- Live XP totals, guarded roll modifiers, session pip pools, badges, unconfigured warnings, and save/load/import/export round-trips

**Engineering Scope**
- Keep the schema and resolver inside Phase 4.5-owned fragments; supported types are `ringPick`, `severityTier`, `dualTierPick`, `rankPick`, `languagePick`, `skillPick`, and `clanWeaponAutoPick`
- Reuse the existing modal component already built for universal spell element picks — no new modal system
- Add an `AdvDisadvEffect` resolver: given entry + picked value, returns a cost delta and/or a roll-modifier hook
- Wire cost-modifying effects, session-resource pools, Sacred Weapon ownership tags, and the existing pre-roll registry without changing unrelated phase contracts
- Store the complete configuration object (including tier fields, target/language/skill, Rank, pips, and Sacred ownership) so it round-trips through save/load and JSON export/import
- Flag any variable entry that's been added but not yet configured — same visual treatment as an unmet requirement, never a silent default

**Dependencies**
- Existing modal-picker pattern (universal spells)
- XP tracker / manual adjustment system and the existing pre-roll/result hooks
- Phase 7 persistence (save/load, JSON export/import) for the picked config to survive a reload; the current persistence machinery is already present and the round-trip is tested

**Validation Test Suite**
- The legacy resolver, Ring discount, severity tiers, three original roll effects, modal layout, and kill-switches
- Allies dual-tier XP and Crane discount; Gentry's full approved holding ladder; Kharmic target/Rank pips and attack declaration; Languages type/language; Luck whole-roll reroll; Magic Resistance reminder; Great Potential preview limits; Sacred Weapon Clan mapping and owned equipment
- Every variable entry is visibly unconfigured and inert until complete; unrelated XP and roll totals remain unchanged
- All configs and pip pools round-trip through save/load and JSON import/export
- Removing Phase 4.5 removes only its fragments/marked hooks, leaves the registry and other harnesses unchanged, and rebuilds byte-identically to the pre-phase artifact

**Regression Matrix**

| Area | Risk | Tests |
|---|---|---|
| XP calculation | High | Allies, Gentry, Luck, Magic Resistance, Sacred Weapon and existing tier effects compute exactly; unrelated XP is unchanged |
| Roll modifiers | High | Kharmic Tie is attack/target gated; Great Potential is informational; Magic Resistance is reminder-only; existing effects remain scoped |
| Persistence | Medium | Complete config objects, pips, and Sacred ownership tags round-trip through save/load/import/export |
| UI | Medium | Shared modals, badges, pip controls, whole-roll Luck action, Sacred auto-add, and unconfigured warnings behave consistently |
| Removability | High | Marker ownership is clean; Phase 4.5 removal restores the pre-phase source and byte-identical build; other phase harnesses keep their totals |

**Automated Test Harness Prompt**
Claude, read and analyse the existing codebase. Generate automated tests for the AdvDisadvEffect resolver, XP recalculation on configured entries, and the modal-picker UI flow. Do not modify production code. Provide recommended improvements afterwards.

---

### PHASE 4.6 — Alternate Paths for All Character Types
*(New — fully scoped, source-dependent)*

**Features included**
- Extend the existing Alternate Path system beyond Monk to Bushi, Courtier, Shugenja, and other school types
- Hidden dropdown in the Techniques tab that unlocks once the relevant school-rank requirement is detected (e.g., Fire 3)
- Alternate paths listed but gated (visible-but-disabled, or hidden) until requirements are met

**Engineering Scope**
- Populate `ALTERNATE_PATH_LIBRARY` with entries for non-monk schools, using the exact same requirements shape (`{rings, traits, skills, emphases, advantages, narrative}`) already used for monk paths
- No changes needed to `pathsAvailableAt(schoolName, rank)` or `pathRequirementsUnmet()` — confirmed generic and school-name-agnostic during code review
- Confirm the picker UI lives in the Techniques tab as a dropdown, matching the hidden/gated behaviour already used elsewhere on the sheet

**Dependencies**
- Existing `ALTERNATE_PATH_LIBRARY` / `pathsAvailableAt` / `pathRequirementsUnmet` engine (unmodified)
- **Source material required:** the specific alternate paths, their prerequisites, and their mechanical effects for each non-monk school. Do not begin data entry until this is supplied.

**Validation Test Suite**
- Dropdown stays hidden for a school until that school's own alternate-path prerequisites are met
- Meeting one school's requirement doesn't spuriously reveal another school's paths
- Selecting an available alternate path applies its effects correctly without disturbing the base school's progression
- Non-monk paths behave identically to monk paths under the same requirements engine (regression check against existing monk behaviour)

**Regression Matrix**

| Area | Risk | Tests |
|---|---|---|
| Requirements engine | High | Reused checker doesn't regress existing monk Alternate Path behaviour |
| Data | Medium | New non-monk entries match the existing library schema exactly |
| UI | Low | Dropdown visibility/gating consistent across all school types |

**Automated Test Harness Prompt**
Claude, read and analyse the existing codebase. Generate automated tests for the extended ALTERNATE_PATH_LIBRARY covering non-monk schools, confirming `pathsAvailableAt` and `pathRequirementsUnmet` behave identically to the existing monk implementation. Do not modify production code. Provide recommended improvements afterwards.

---

### PHASE 4.7 — Advanced Schools (sibling to Multiple Schools)
*(Complete for the agreed scope — 7 October 2026)*

**Phase 4.7 is complete for the agreed scope as of 7 October 2026.** All three releases are merged and live: nine Core Advanced Schools, fourteen supplemental records, and the two missing Basic Schools. The separately removable Paragon correction is included. The owner confirmed the final three retests (1, 9a and 9b), after reporting the other tests passed. Full corrected QA: **4,262/4,262**; live focused QA: **226/226**.

Nezumi remains recorded-only, Advanced-rank Path replacement remains unsupported, and Technique effects remain manual; these are boundaries of the agreed delivery. iPhone visual/layout testing is unconfirmed and non-blocking by the owner’s decision. FT-01–FT-10 stay in final review, including FT-07 Blackmail at Phase 15 or beyond. No next phase is started by this closeout.

**Recorded cost and allowance usage**

| Date / provider | Work | Recorded allowance usage | Tokens | Measurement limits |
|---|---|---|---|---|
| 2–3 Oct (Codex) | Rank 0 fix and Phase 4.5.26, through merge/live verification | Weekly 0% → 22% (+22 percentage points observed) | Unavailable | Account-wide readings, not an isolated phase cost. Earlier QA endpoint was 14%; final five-hour reading 37% follows a reset. Windows owner pass; iPhone layout unconfirmed and non-blocking. |
| 3–4 Oct (Codex) | Phase 4.7 Core Advanced Schools | Weekly 24% → 64% (+40 percentage points observed) | Unavailable | Start and later resumption snapshots, not an exact completion boundary or isolated release cost. Five-hour 56% → 6% spans resets; weekly-window identity was not recorded. |
| 5 Oct (Codex) | Phase 4.7.1 supplemental Advanced Schools + 4.7.2 missing Basic Schools | Weekly 36% → 51% (+15 percentage points observed) | Unavailable | Resumption through final verification, combined account-wide readings; no split between releases. Five-hour 29% → 23% spans a reset. Do not join this interval to the earlier 64% reading. |
| 6–7 Oct (Codex) | Phase 4.7 follow-ups: merge/live checks, Paragon correction, owner retests and closeout | Exact follow-up cost unavailable | Unavailable | 6 Oct snapshot: 69% weekly / 69% five-hour. 7 Oct documentation snapshot: 12% / 78%, with a different weekly reset endpoint. Missing boundary readings prevent a cost for this work or the complete phase. |

These are Codex account-wide allowance readings, not token counts, monetary charges or usage attributed exclusively to this project. The observed movements above are arithmetic differences between snapshots; they are not independently measured release costs. Allowance windows changed between sessions, so do not add these figures into a Phase 4.7 total or compare them directly with historical Claude estimates. Exact total cost and per-release splits are unavailable. The 7 October snapshot was taken during this documentation update, before its final commit.

The matching record is in [the build ledger](BUILD-LEDGER.md#7-what-each-phase-has-cost). Historical Claude forecasts remain estimates, not the actual Codex cost.

**Features included**
- Hidden dropdown in the Techniques tab for Advanced Schools, appearing once a given school's own prerequisites are met
- Even when visible and its prerequisites are met, an Advanced School can't actually be added unless the character holds the Multiple Schools advantage — same principle as the current `+ Add School` gate

**Engineering Scope**
- Add an `ADVANCED_SCHOOL_LIBRARY`, structurally parallel to `ALTERNATE_PATH_LIBRARY` (same `requires:{rings, traits, skills, emphases, advantages, narrative}` shape) so the existing requirement-checking logic can be reused rather than rewritten
- Branch off `addSchoolToCharacter()` — add a sibling `addAdvancedSchoolToCharacter()` that runs through the same `hasMultipleSchoolsAdvantage()` check before committing
- Dropdown hidden until at least one Advanced School's prerequisites are met; once met but Multiple Schools is absent, show it disabled with the same tooltip pattern as `btnAddSchoolToggle`
- **Ruled 2 October 2026 (owner): the Multiple Schools Advantage is required**, as above, although Core p. 245 does not ask for it.
- **Verified against Core p.245, 4 October:** an Advanced School has a separate three-rank track. Earlier basic ranks and Techniques remain; basic advancement stops during Advanced training. Enrolment begins at Rank 0 and the next Insight Rank grants Advanced Rank 1. After Advanced Rank 3, further basic training needs GM permission.

**Dependencies**
- Existing Multiple Schools gate (`hasMultipleSchoolsAdvantage`, `addSchoolToCharacter`, `btnAddSchoolToggle`)
- **Source dependency fulfilled:** the supplied books were audited and the agreed Advanced School catalogue and two missing Basic Schools were delivered across the three releases. The original requirement was to wait for source material before data entry.

**Validation Test Suite**
- Dropdown stays hidden until a character meets at least one Advanced School's prerequisites
- Meeting School A's prerequisites doesn't spuriously reveal School B
- Dropdown shows the option but keeps it disabled when prerequisites are met but Multiple Schools is absent
- Adding an Advanced School without Multiple Schools is impossible via UI and underlying function alike
- Adding an Advanced School freezes the preceding basic rank, preserves earlier Techniques, and grants its three Technique references at the next three Insight Ranks. It grants no starting Skill, Trait or outfit package. Technique effects remain manual until their automation is built.

**Regression Matrix**

| Area | Risk | Tests |
|---|---|---|
| Gating | High | Multiple Schools requirement can't be bypassed (mirror existing multi-school tests) |
| Requirements engine | Medium | Reused checker doesn't regress Alternate Path behavior |
| UI | Low | Dropdown visibility/disabled states correct in Techniques tab |

**Automated Test Harness Prompt**
Claude, read and analyse the existing codebase. Generate automated tests for ADVANCED_SCHOOL_LIBRARY requirement matching, the Multiple Schools gate on addAdvancedSchoolToCharacter, and dropdown visibility/disabled states. Do not modify production code. Provide recommended improvements afterwards.

---

### PHASE 4.8 — Ancestors (Identity Tab)
*(New — fully scoped, source-dependent — you have this material)*

> **Amended 30 September 2026 by the owner's rulings; see "Phase 4.8 rulings and first release"
> at the end of this roadmap.** The Ancestor lives with the Clan and Family (Clan & School tab and
> the wizard's Family screen), not the Identity tab; the open question below is answered by the
> book (favour returns once; a second loss is final).

**Features included**
- New Ancestor section in the Identity tab: a dropdown listing appropriate ancestors
- Tooltip per ancestor explaining how it affects the character's rolls/abilities
- A "lost favour" toggle — when active, the selected ancestor greys out and any modifiers/advantages it granted are removed

**Engineering Scope**
- Add an `ANCESTOR_LIBRARY` (name, description, mechanical effect, tooltip text)
- Reuse the existing tooltip/info-modal pattern already used for stance and wound-level info — no new tooltip system
- Add a "favour lost" boolean per character; when true, grey out the selected ancestor's UI (same disabled-visual treatment as `btnAddSchoolToggle`) and strip its effect from any roll modifiers/traits it applied
- Hook ancestor effects into the same modifier system used elsewhere (`registerPreRollModifier` or equivalent) so they apply and un-apply cleanly
- **Open question to confirm before build:** if favour is restored later, should the modifier come back, or is loss meant to be permanent for the rest of the character's life? Confirm before the toggle's reversal behaviour is implemented.

**Dependencies**
- Existing tooltip/info-modal component
- Existing disabled-state visual pattern
- **Source material required:** you've confirmed you have this — provide the ancestor list and their mechanical effects/text before this phase begins

**Validation Test Suite**
- Ancestor dropdown lists all valid ancestors with correct tooltip text
- Selecting an ancestor applies its stated modifier(s) correctly
- Toggling "lost favour" greys out the ancestor and fully removes its modifier(s)
- Toggling favour back on (if permitted per the confirmed design) correctly restores the modifier
- Ancestor state round-trips through save/load and JSON export/import

**Regression Matrix**

| Area | Risk | Tests |
|---|---|---|
| Modifier application | High | Ancestor effects apply/un-apply without leaking into unrelated rolls |
| Persistence | Medium | Ancestor pick + favour-lost state round-trip correctly |
| UI | Low | Dropdown, tooltip, and greyed-out state render correctly |

**Automated Test Harness Prompt**
Claude, read and analyse the existing codebase. Generate automated tests for the Ancestor selection dropdown, its modifier application/removal, and the lost-favour toggle. Do not modify production code. Provide recommended improvements afterwards.

---

## PART J — Data Integrity & Validation

Catch mistakes, protect data, explain rejections. Reliability work, not cosmetics — distinct from Part H even though some of it surfaces through the UI.

### PHASE 5 — Character Creation Linting
*(Original — scope-growth note added)*

> **Note:** scattered building blocks already exist (`spellEligibility`, `kihoEligibility`, `pathRequirementsUnmet`, `assertPathSchoolsResolve`) — real work here is consolidation into one module, not writing rules from nothing. Also note: once Phases 4.5–4.8 exist, this validator's surface area grows to include configured Advantages/Disadvantages, cross-class Alternate Paths, Advanced Schools, and Ancestors. **Also see Phase 11** — this validator's rules become the step-gating logic for the guided character-creation wizard, so plan this phase's rule structure with that consumer in mind.

**Features included**
- Illegal trait combinations
- Missing school skills
- Incorrect XP totals
- Bushi spell violations
- Over-capped rings

**Engineering Scope**
- Create a `CharacterValidator` module with discrete rule functions
- Add a `ValidationReport` UI
- Integrate validation into: Character creation, Character editing, Import/export (Phase 7)

**Dependencies**
None, but benefits from earlier UI improvements.

**Validation Test Suite**
- Each rule triggers correctly
- ValidationReport displays all issues
- No false positives

**Regression Matrix**

| Area | Risk | Tests |
|---|---|---|
| Rules | High | Ensure rule logic matches L5R RAW |
| XP | Medium | Ensure XP totals update correctly |
| UI | Low | Ensure report is readable |

**Automated Test Harness Prompt**
Claude, read and analyse the existing codebase. Generate automated tests for CharacterValidator rules and ValidationReport UI. Do not modify production code. Provide recommended improvements afterwards.

---

### PHASE 7 — Data Integrity & Persistence
*(Original — re-scope note added)*

> **Note:** more of this exists than originally assumed. `SHEET_SCHEMA_VERSION` with forward-compatibility refusal, JSON export, and a wired-up JSON import already exist. The real gap is **migration functions** (older saves aren't actually upgraded, just version-gated) and an **audit log** (doesn't exist at all). **Also see Phase 11** — the Characters list's autosave, manual Save, Save As, and Import JSON actions are built on top of what already exists here; they don't require this phase's audit-log/migration work to be finished first.
>
> **✅ Approved 24 September 2026, and built in Phase 11:** Export JSON now uses the device's share sheet (Save to Files, AirDrop, Mail) on a touch device that can share files, and the existing download everywhere else. The Android app's WebView offers neither; adding Capacitor's Share/Filesystem plugins is left to Phase 0.7's device validation, since an APK cannot be built or tested from a cloud session. The original note follows. Once Phases 0.6 and 0.7 exist, JSON export/import may need a shell-aware save/share mechanism rather than the current browser-download assumption, since a Capacitor-wrapped Android app and an installed web app don't necessarily handle file downloads the same way a normal browser tab does. Recommendation, awaiting sign-off: add a small abstraction that picks the right underlying mechanism per shell (plain browser download vs. Capacitor's Filesystem/Share plugins), verified once Phase 0.7 exists. Also worth noting for context, not requiring a scope change: character data, library PDFs, and this phase's storage are each local to whichever shell is in use — moving a character between the plain file, the installed web app, and the Android app relies on this phase's own JSON export/import as the bridge.

**Features included**
- Full audit log
- Versioning
- Export/import (JSON snapshots)

**Engineering Scope**
- Add an `AuditLog` service with append-only entries
- Add a `VersionManager` that handles migrations
- Add JSON snapshot export/import with validation

**Dependencies**
- CharacterValidator
- RollContext (for logging roll-related changes)

**Validation Test Suite**
- Audit log entries are correct and immutable
- Version migrations work
- Import/export round-trips correctly

**Regression Matrix**

| Area | Risk | Tests |
|---|---|---|
| Persistence | High | Ensure no data corruption |
| Migration | High | Ensure old characters load correctly |
| Logging | Medium | Ensure logs don't grow uncontrollably |

**Automated Test Harness Prompt**
Claude, read and analyse the existing codebase. Generate automated tests for AuditLog, VersionManager, and JSON snapshot import/export. Do not modify production code. Provide recommended improvements afterwards.

---

### PHASE 8 — Cross-Module Synergy: "Why Can't I Cast This?"
*(Original — re-scope note added)*

> **Note:** `universalSpellElementBlockReason` and similar functions already compute several of the exact rejection reasons this phase wants — the gap is a unifying engine and UI, not the underlying logic from scratch.

**Features included**
- Rank too low
- Deficiency lockout
- Missing scroll
- Not memorised
- Wrong element
- School restriction

**Engineering Scope**
- Create a `CastingDiagnosticEngine`
- Integrate diagnostics into spell UI
- Add a "Why can't I cast this?" button

**Dependencies**
- CharacterValidator
- SynergyEngine
- RollContext (optional)

> **⚠️ BUILT — and this dependency line is now inverted in practice.** Phase 8 was built before
> Phase 6, because Phase 6 is blocked on technique rules text this repository does not carry
> (of the 338 technique names the School libraries reference, 98 have no description at all and
> the other 240 are labelled in-code as paraphrases, not exact rules text). Neither
> CharacterValidator nor SynergyEngine turned out to be load-bearing for the six reasons this
> phase's own Features/Scope/Validation sections name — SynergyEngine appears only here, in the
> Dependencies list.
>
> Phase 8 therefore ships an **open registry** (`registerCastingDiagnostic`), modelled on
> `PREROLL_MODIFIER_REGISTRY`, so **Phase 6 registers a contributor into Phase 8 rather than
> Phase 8 consuming Phase 6**. A contributor may add a reason, or *suppress* one — which is how
> "this technique lets you ignore that restriction" is expressed. **When Phase 6 is built it
> must declare a SOFT dependency on Phase 8** in its own `ROLLBACK.md`, and guard its
> registration call. Six checks in Phase 8's harness drive that seam already, so the contract is
> tested before Phase 6 exists.

**Validation Test Suite**
- Each diagnostic reason triggers correctly
- Multiple reasons stack correctly
- UI displays reasons clearly

**Regression Matrix**

| Area | Risk | Tests |
|---|---|---|
| Rules | High | Ensure diagnostic logic matches RAW |
| UI | Medium | Ensure diagnostics don't clutter spell list |

**Automated Test Harness Prompt**
Claude, read and analyse the existing codebase. Generate automated tests for CastingDiagnosticEngine and UI integration. Do not modify production code. Provide recommended improvements afterwards.

---

## PART K — App Shell: Characters, Library & Search

The D&D Beyond-style restructure — the Characters list, creation wizard, Play/Management modes, the sourcebook Library, and Search all become sibling sections of one navigation shell.

### PHASE 11 — Characters List, Creation Wizard & Save Model
*(New — fully scoped)*

> **✅ Complete, 25 September 2026.** The Characters list and save model, and the wizard as Phases 11.2 to 11.2.4, confirmed on the owner's iPhone and laptop: creating a character through the wizard, opening, Save As a copy, Export JSON and Import JSON. Picking an older `.l5r` save needed BUGFIX — Import File Picker Filter, confirmed on the iPhone the same day (`Sairyu_.l5r` picked through Choose File and imported without renaming). Export to PDF is Phase 11.1; Play mode, the toolbar's replacement and Save As from Management mode are Phase 12.

> **✅ Approved 24 September 2026, both halves:** (1) Export JSON and Import JSON stay in this phase, with Export using the share sheet on touch devices and the download elsewhere (see Phase 7's note); (2) **Export to PDF moves out of this phase into its own Phase 11.1**, so this phase stays on the Characters list, the creation wizard and the save model. This phase is also delivered in two folders: the Characters list and save model first, then the Creation Wizard as **Phase 11.2** (its own number only so each folder has its own removal marker). The original note follows. The same question flagged on Phase 7 applies here directly to Export JSON, Export to PDF, and Import JSON in the per-character and list-level menus. Export to PDF in particular likely can't rely on the browser's native print dialog once running inside Phase 0.7's Capacitor wrapper or Phase 0.6's installed web app — recommendation, awaiting sign-off, is a client-side PDF generation library paired with each shell's native share/save mechanism, rather than `window.print()`. Holding this open rather than resolving it here since it changes this phase's Engineering Scope, not just its context.

**Features included**
- A top-level navigation shell (Library, Search, Characters) that this phase's Characters section is the first to occupy — Library and Search exist as placeholder destinations in this shell until Phases 13 and 14 build them out
- A Characters section: a list of all saved characters (portrait, name, level, race/clan, class/school summary line — matching the D&D Beyond reference layout)
- A "Create New Character" button that launches a step-by-step guided creation wizard
- Tapping an existing character opens it directly into Play mode (see Phase 12)
- A per-character overflow ("hamburger") menu at the list level offering: Export to JSON, Export to PDF, Delete (Export to PDF moved to Phase 11.1; Save As is also offered here, as the Features list below already requires)
- An "Import JSON" function at the list level — separate from the per-character menu, since it creates a new character rather than acting on an existing one
- Autosave as the default persistence behaviour
- A manual "Save" button retained as an explicit backup action
- "Save As" retained specifically as a character-branching tool — forking the current character into a new saved version before committing to an uncertain change — available both from the Characters list and from within Management mode

**Engineering Scope**
- Build the top-level navigation shell using the same show/hide pattern already used for the sheet's internal tabs, applied one level higher — this is not a new mechanism, just a second layer of the existing one
- Build the Characters list view reading from the existing character-save store; render portrait/name/level/class-school summary per entry
- Wizard: a multi-step guided flow (Clan → Family → School → Rings/Traits → Skills → Advantages/Disadvantages → …) gated step-to-step by Phase 5's CharacterValidator rules — "Next" is disabled until the current step is legal, rather than validating only at the end
- Replace the existing single toolbar (Load/Save/Save As/New Blank) with: (a) navigation to the Characters list as the primary "load" action, (b) a per-character overflow menu for Export JSON/Export PDF/Delete, (c) a dedicated Import JSON action on the list screen
- Export to PDF is a new capability — needs a print-oriented rendering of the character sheet, reusing existing character data rather than a parallel data model
- Autosave: trigger a save on meaningful state changes (debounced, not on every keystroke), using the existing save mechanism
- Manual Save button: explicit trigger of the same underlying save function, positioned as a deliberate reassurance action, not the primary flow
- Save As: forks the current character's full data into a new save-slot entry with a distinct ID, available as an action both on the Characters-list per-character menu and from within Management mode

**Dependencies**
- Existing character save/load data structures (unmodified)
- Phase 7's existing JSON export/import and schema-versioning machinery (confirmed already present) — this phase builds UI around that, and does not require Phase 7's audit-log/migration work to be finished first
- Phase 5's CharacterValidator for wizard step-gating (partial dependency — the wizard can launch with whatever validation rules exist at the time, gaining more gating as Phase 5 matures)

**Validation Test Suite**
- Characters list displays every saved character with correct summary info
- "Create New Character" launches the wizard; completing it produces a character that lands in Play mode
- Wizard blocks advancing to the next step when the current step's choices are invalid, and clearly states why
- Tapping an existing character opens Play mode for that character, not Management mode
- Per-character overflow menu's Export JSON, Export PDF, and Delete each work correctly and only affect the selected character
- Import JSON on the list screen correctly adds a new character without overwriting an existing one
- Autosave triggers on meaningful changes without excessive/duplicate save operations
- Manual Save button always produces the same result as the most recent autosave would have
- Save As, from either location, creates a genuinely independent copy — editing the new copy never alters the original

**Regression Matrix**

| Area | Risk | Tests |
|---|---|---|
| Data integrity | High | Save As never mutates the source character; Import never silently overwrites an existing save |
| Wizard gating | High | Step validation matches Phase 5 rules; no way to complete an illegal character through the wizard |
| Persistence | Medium | Autosave and manual Save always agree; no data loss on rapid navigation away from a character |
| UI | Low | List rendering, overflow menu, and wizard navigation all behave correctly on mobile and desktop widths |

**Automated Test Harness Prompt**
Claude, read and analyse the existing codebase. Generate automated tests for the Characters list rendering, the creation wizard's step-gating against CharacterValidator rules, the per-character overflow menu actions (export JSON, export PDF, delete), JSON import, and the autosave/manual-save/Save-As data integrity. Do not modify production code. Provide recommended improvements afterwards.

---

### PHASE 11.1 — Export to PDF
*(Split out of Phase 11 on 24 September 2026; merged and live 11 October; owner checks received 12 October, with FT-30 print-layout follow-up open)*

**Current scope and status, updated 12 October:** the owner approved the iPhone browser-print path proposed on 10 October and asked for the completed cycle to merge to main. Export to PDF is built in the per-character menu; it opens the selected saved character, then prints. The existing Print command remains. Print polish hides unapplied pickers, spaces Identity labels, temporarily opens Combat accordions and prints complete textarea contents, restoring the screen afterward. Focused PDF QA is 33/33; the final candidate passes 5,057/5,057 and retained-tree removal cases pass 5,011/5,011, 5,024/5,024 and 5,016/5,016, with all three exact historical restorations confirmed. Merged to main at `d5e418d` and verified live on 11 October 2026 at 16:23 UTC. The deployed page matches the tested PWA bytes (3,799,358 bytes; SHA-256 `312fa071b72e6bd14b5083cdf3f510e66e1e222e4394b69beefa6142f1972403`), service worker `28e6539adf579766`; all 232/232 live checks pass. Owner device results received 12 October: P1–P7 and S1–S8 all Pass (15/15), tested 11 October on iPhone 16e / iOS 26.6.2; optional W1–W2 Not run. Independent review found weapon text clipping in the saved PDF (FT-30); fixed in Cycle 1 by BUGFIX — Printed Weapon Text (clipping only; the page count stays with Phase 15). See `QA — Small Fix Cycle 2026-10-10/OWNER-RESULTS-2026-10-12.md`. Native Android printing and a separate PDF engine remain outside this release. See `Versions/QA — Small Fix Cycle 2026-10-10/`.

**Historical scope, 24 September (the iPhone restriction below is superseded by the approval above):**

A print-oriented rendering of the character sheet, reusing existing character data rather than a parallel data model, offered as Export to PDF in the Characters list's per-character menu. Must not rely on `window.print()` inside the installed web app or the Android app: the recommendation already recorded on Phase 11 (a client-side PDF generation library paired with each shell's share/save mechanism) stands, awaiting its own build. Depends on Phase 11's per-character menu and share-aware export.

### PHASE 11.2 — Creation Wizard
*(Phase 11's second stage, numbered separately on 24 September 2026 so it has its own removal marker — scope as written under Phase 11)*

> **First stage built 24 September 2026:** full-screen steps for Name, Clan, Family, School, Rings & Traits and Review, each made through the sheet's own controls and gated by the validator. Full screens were the owner's choice over a guided mode on the sheet. Skills and Advantages/Disadvantages were added the same day as **Phase 11.2.1**, completing the wizard's steps. **Phase 11.2.2** (25 September, the owner's request) walks the player through every choice the School leaves open: every free Skill choice form, the School's Lore subject, a Spells step for a Shugenja and a Kiho step for a Brotherhood monk, with a reminder on Next and a still-to-choose list on Review. **Phase 11.2.3** (25 September) records a School's own "Spells:" line and walks the player through it, offering only spells the sheet's eligibility rule allows; only Kitsu Shugenja's line (Core p.118, quoted by the owner) was recorded then. **Phase 11.2.4** (25 September) records the other 20 from the owner's quotations, reading Isawa's, Spider Chuda's and Yogo Wardmaster's lines, which are not Element counts, by matching learned spells to their boxes; every Shugenja School in the library now has its line (Kitsune [Mantis], a copy of the Fox Clan's School, was removed at the owner's request). Whether starting spells begin memorised (no scroll, no XP) is an open design question, deferred. See `Versions/PART K — Phase 11.2 Creation Wizard/README.md`, `Versions/PART K — Phase 11.2.1 Wizard Skills and Advantages/README.md` , `Versions/PART K — Phase 11.2.2 Wizard Free Choices Spells and Kiho/README.md`, `Versions/PART K — Phase 11.2.3 Wizard Starting Spells/README.md` and `Versions/PART K — Phase 11.2.4 Wizard Starting Spells for Every School/README.md`.

The step-by-step guided creation flow (Clan → Family → School → Rings/Traits → Skills → Advantages/Disadvantages → …), gated step to step by Phase 5's CharacterValidator, launched from the Characters list's "Create New Character" button (which, until this is built, starts a blank saved character). Validation Test Suite and Regression Matrix rows for the wizard are those listed under Phase 11.

### PHASE 12 — Play Mode / Management Mode Split
*(New — fully scoped)*

> **Owner's rulings, 25 September 2026, before the audit:**
> - **Default mode.** A character opens in **Play** when it is opened from the Characters list or finished in the creation wizard. Anything else (a blank sheet, a load through the old toolbar) stays in **Management** until the toolbar is replaced. This keeps the 30 retained harness folders that drive editable controls working unchanged.
> - **The mode is not character data.** It is never written into a save, so switching modes cannot change what autosave writes.
> - **The three tabs the table below did not cover** (rows added): Clan & School is read-only in Play; Rings & Traits is read-and-roll in Play; Spell Slots is fully usable in both modes.
> - **In-play controls stay live in Play.** On Advantages & Disadvantages, "read only" means no add, remove or configure. A configured entry's Use, Reset, invoke and session toggles (Dark Paragon, Unlucky, Darling of the Court, Hotei, the resource trackers) keep working.
> - **Audit (25 September):** `Versions/PART K — Phase 12 Play and Management Modes Audit/AUDIT.md`.
> - **The audit's four rulings, all taken as recommended (owner, 25 September):** (1) *inert* means every
>   user event on a Management control is stopped in Play (typing, tapping, a script's `.click()` or
>   dispatched event), while the sheet's own code writing values (a load, autosave, a Void spend)
>   keeps working; (2) Honor, Glory and Status **points** and **Taint** stay editable in Play, their
>   **ranks** are Management-only; (3) the toggle is a small "Manage" button beside the character's
>   name in the header, reading "Done" in Management; (4) Play shows a Management-only field's value
>   as plain text, in place. **Stage 12 can be built.**
> - **Measured before building (25 September):** the sheet's state lives in its own inputs, and most edit handlers are anonymous listeners, so there is no single rank-up function to gate. The creation wizard drives the sheet by clicking its buttons, so it must run in Management. Hiding Combat in Management goes through the carousel's visibility path, which has had two bugs (one Safari-only).

**Features included**
- Every character, once opened from the Characters list, loads into one of two modes: Play or Management
- A toggle between the two modes, styled as a low-emphasis affordance rather than a dominant persistent switch — matching how the D&D Beyond reference tucks "Manage Character & Levels" into an overflow menu rather than a top-level tab
- Per-tab behaviour, authoritative for the whole sheet:

| Tab | Play mode | Management mode |
|---|---|---|
| Combat | Full functionality (as built in Phase 1.6) | Does not appear — no mode toggle affects this tab |
| Equipment | Full edit — acquire, equip, swap | Full edit — same capability |
| Skills | Read-and-roll only — view ranks, tap to roll, nothing editable | Full edit — rank-ups, XP spend |
| Advantages & Disadvantages | Read only — view effects, including configured Phase 4.5 entries | Full edit — add/remove/configure |
| Techniques | Read and use only — view current techniques and their effects | Full edit — add new techniques, Alternate Paths (Phase 4.6), Advanced Schools (Phase 4.7) |
| Background/Identity | Read only — including Ancestor info once Phase 4.8 exists | Full edit |
| Clan & School *(added 25 September 2026)* | Read only | Full edit — Apply Family, Apply School |
| Rings & Traits *(added 25 September 2026)* | Read and roll — view Rings and Traits, tap to roll | Full edit — raise with XP |
| Spell Slots *(added 25 September 2026)* | Full use — spend and restore slots | Full use — same capability |

**Engineering Scope**
- Add a mode flag to the active character-view state (`play` / `management`)
- For each dual-mode tab (Equipment, Skills, Advantages & Disadvantages, Techniques, Background), the **same underlying render function and the same underlying data** are used in both modes — Management mode reveals additional controls (rank-up buttons, add-new pickers, delete/remove actions) that Play mode hides. This is one dataset with mode-gated controls, not two separately-maintained views, specifically to avoid the two copies drifting out of sync
- Combat is rendered only when in Play mode; the mode toggle has no effect on whether Combat is reachable, and Combat has no Management-mode rendering path at all
- The mode toggle itself lives as a low-key affordance on the sheet, not a persistent top-level tab, so Play mode stays the visually dominant default
- Any control hidden in Play mode must be fully inert, not just visually hidden — a hidden rank-up function must not be triggerable via any other path while in Play mode

**Dependencies**
- Phase 11 — a character must be opened from the Characters list before its mode (Play or Management) is meaningful; this phase defines what happens once that occurs
- Phase 1.6 (Combat Tab Streamlining) — Combat's Play-mode behaviour is unchanged by this phase, just confirmed as the only mode it appears in
- Phase 4.5 (configured Advantages/Disadvantages) — their configured effects must render correctly in Play mode's read-only view
- Phase 4.8 (Ancestors) — Ancestor info and lost-favour state must render correctly in Play mode's read-only view once that phase exists

**Validation Test Suite**
- Combat renders identically regardless of mode state, and the mode toggle has no visible effect on it
- Equipment allows full acquire/equip actions in both modes
- Skills, Advantages & Disadvantages, Techniques, and Background render read-only in Play mode — no rank-up, add, or delete control is visible or triggerable
- The same four tabs expose full edit controls in Management mode
- Switching modes never alters character data — only which controls are visible/enabled
- A control hidden in Play mode cannot be triggered by any other means (e.g. a direct function call bypassing the UI) — the restriction is enforced in the underlying function, not just hidden in the DOM

**Regression Matrix**

| Area | Risk | Tests |
|---|---|---|
| Data integrity | High | Mode switching never mutates character data |
| Control gating | High | Play-mode-hidden controls are genuinely inert, not just visually hidden |
| Combat exemption | Medium | Combat is unaffected by mode state in every scenario |
| UI | Low | Mode toggle affordance renders correctly and doesn't dominate the Play-mode layout |

**Automated Test Harness Prompt**
Claude, read and analyse the existing codebase. Generate automated tests confirming Combat's mode-independence, the read-only vs. full-edit rendering of Equipment/Skills/Advantages & Disadvantages/Techniques/Background across both modes, and that Play-mode-hidden controls are genuinely inert rather than just visually hidden. Do not modify production code. Provide recommended improvements afterwards.

---

### PHASE 13 — Library (Sourcebook Viewer)
*(New — fully scoped, source-dependent)*

**Features included**
- A Library section listing sourcebooks as cards: cover image + title
- Tapping a book opens a reader with a clickable table of contents that jumps to specific sections
- Content is the user's own legally-owned PDF files — this phase builds the viewer, not the book content

**Engineering Scope**
- Client-side PDF rendering (e.g. PDF.js) — no server required
- **Sub-step, book by book, before any book is added:** for each sourcebook, check whether it has real embedded bookmarks/outline (jump-to-section works automatically from the PDF's own data) or lacks them (requires a one-time manual page-mapping, e.g. "Chapter 3 starts on page 47," entered before that book is usable). Resolve this fully for one book, confirm it works, before moving to the next book — do not batch-add multiple unresolved books at once
- Storage: sourcebook files use a separate browser storage mechanism (IndexedDB) from the existing character-save data — the two are not to share a storage layer, since PDF files are far larger than anything character saves currently handle
- Request persistent storage (`navigator.storage.persist()`) specifically to reduce Safari's eviction risk on iPhone/iPad. This is a best-effort request, not a guarantee — Safari can still decline under real storage pressure — and it doesn't affect Windows/Android the same way
- Because the content is the user's own file, an evicted book is trivially recoverable by re-adding the same file — this is not treated as a data-loss risk the way losing character data would be
- This storage is local to whichever shell is in use (plain file, Phase 0.6's installed web app, or Phase 0.7's Android app) — the same re-add pattern above is also how a sourcebook gets into a second shell, not just back into the same one after eviction

**Dependencies**
- Phase 11's navigation shell, as the destination this phase's content occupies — the viewer itself has no other phase dependency
- **Source material required:** the user's own legally-owned PDF files, added one at a time per the sub-step above

**Validation Test Suite**
- Book cards display correct title and cover image
- Tapping a book opens the reader with correct content
- Table of contents correctly jumps to the right section for books with embedded bookmarks
- Table of contents correctly jumps to the right section for books using the manual page-mapping fallback
- Library storage is confirmed separate from character-save storage — clearing/corrupting one never affects the other
- Persistent-storage request is made and its granted/denied result is handled gracefully either way
- Re-adding a previously evicted book restores full functionality with no leftover corrupted state

**Regression Matrix**

| Area | Risk | Tests |
|---|---|---|
| Storage isolation | High | Library storage failure/eviction never touches character-save data |
| TOC accuracy | High | Jump-to-section lands on the correct page for both bookmark types (embedded and manual) |
| Persistence | Medium | Persistent-storage request handled gracefully on both grant and denial |
| UI | Low | Book cards and reader render correctly across target devices |

**Automated Test Harness Prompt**
Claude, read and analyse the existing codebase. Generate automated tests for the Library's storage isolation from character data, table-of-contents jump accuracy for both bookmark types, and graceful handling of the persistent-storage request's grant/denial outcomes. Do not modify production code. Provide recommended improvements afterwards.

**Desk check of the owner's 16 PDFs (Cycle 1, 14 October 2026; no build).** Evidence for the Library's scope ruling.
Read from the files and `SOURCEBOOK INDEX — Page Map/index.json`; "text pages" counts pages with extractable text (the
rest are full-page art or blanks). **None is a scanned book**: every one is searchable. All are large (29–152 MB, about 1.45 GB
in total), which bears on the iPhone question. Printed page = PDF page minus the offset shown.

| Book | Size | Pages | Bookmarks | Text pages | Printed page |
|---|---:|---:|---|---:|---|
| Core Rulebook | 149.5 MB | 404 | 391 | 388 | PDF − 3 |
| Book of Air | 88.1 MB | 202 | 273 | 199 | PDF − 1 |
| Book of Earth | 97.5 MB | 218 | 157 | 208 | PDF − 1 |
| Book of Fire | 57.5 MB | 202 | 156 | 191 | PDF − 1 |
| Book of Water | 76.5 MB | 202 | 141 | 185 | PDF − 1 |
| Book of Void | 72.9 MB | 202 | 131 | 184 | PDF − 1 |
| Emerald Empire | 80.5 MB | 303 | 18 (few) | 270 | PDF − 1 |
| Enemies of the Empire | 131.4 MB | 290 | 85 | 274 | PDF − 1 |
| Imperial Histories 1 | 151.8 MB | 312 | 220 | 302 | PDF − 1 |
| Imperial Histories 2 | 104.3 MB | 312 | 259 (1 broken) | 300 | PDF − 1 |
| Naishou Province | 29.0 MB | 96 | none working (48 broken) | 93 | PDF − 1 |
| Secrets of the Empire | 70.5 MB | 258 | 149 | 246 | PDF − 1 |
| Strongholds of the Empire | 88.6 MB | 173 | none | 158 | PDF − 1 |
| Sword and Fan | 99.6 MB | 218 | 138 | 209 | PDF − 1 |
| The Great Clans | 95.3 MB | 306 | 17 (few) | 304 | PDF − 1 |
| Unexpected Allies 2 | 53.6 MB | 84 | 100 | 83 | same |

Twelve books have working bookmarks; Emerald Empire and The Great Clans have only a few, and Strongholds and Naishou
none that work, so a contents list for those four would have to be built from headings. The PDF readers' own page
labels disagree with the printed page in 8 books, so the reader must navigate by the offsets above.

---

### PHASE 14 — Comprehensive Search
*(New — fully scoped)*

**Features included**
- A single search entry point combining fast global recall with deep per-category filtering, staged in two steps: land on a flat, fast search; tapping a category unfolds that category's own specific facets
- Categories: Items, Weapons, Monsters, Clans, Families, Schools (including Advanced Schools and Alternate Paths), Skills, Advantages/Disadvantages, and Techniques
- Techniques is a single navigational entry point but expands into five genuinely distinct facet sets underneath it: school-rank techniques, alternate paths, kata, kiho, and spells — each keeps its own filter shape rather than sharing one generic set
- Results filter as the player types
- Tapping a result opens a detail page with that item's full information
- A result's source line deep-links directly into the Library reader at the correct page (depends on Phase 13)

**Engineering Scope**
- Build a two-stage filter UI: an initial flat/global text search (broad, shallow, category checkboxes only) that, once a category is selected, reveals that category's dedicated facet panel
- Maintain five separate facet definitions under the Techniques entry point rather than one merged schema, since school-rank techniques/alt paths/kata/kiho/spells don't share mechanical fields (e.g. a Kata has no casting time; a spell needs a Ring/Element)
- Detail pages reuse whatever info-modal/detail-rendering pattern already exists elsewhere on the sheet, rather than inventing a new one
- Source-line deep-link opens the Library reader (Phase 13) directly at the referenced page

**Dependencies**
- Phase 11's navigation shell, as the destination this phase's content occupies
- Phase 13 (Library) for the source deep-link — search itself can function before Library exists, but the deep-link specifically requires it

**Validation Test Suite**
- Flat search returns cross-category results before any category is selected
- Selecting a category reveals that category's correct, category-specific facets
- Techniques' five sub-types never share filter options that don't apply to them (e.g. a Kata never shows a casting-time filter)
- Typing narrows results live without requiring a manual "search" submit
- Tapping a result opens the correct detail page with complete information
- A result's source link opens the Library reader at the correct page, when Phase 13 is present
- Searching before Phase 13 exists still works, simply without the deep-link (graceful degradation)

**Regression Matrix**

| Area | Risk | Tests |
|---|---|---|
| Facet correctness | High | Each of the five Techniques sub-types only shows fields relevant to that sub-type |
| Search accuracy | Medium | Type-ahead results match expected content across all categories |
| Library integration | Medium | Deep-link degrades gracefully when Phase 13 isn't present, and works correctly when it is |
| UI | Low | Category picker and facet panel render correctly on mobile |

**Automated Test Harness Prompt**
Claude, read and analyse the existing codebase. Generate automated tests for the two-stage search/filter behavior, the five distinct Techniques facet sets, type-ahead result accuracy, and the Library deep-link (including its graceful degradation when Phase 13 isn't present). Do not modify production code. Provide recommended improvements afterwards.

### PHASE 14.1 — Search Facets
*(Added 9 October 2026 — Search's second release, part one; approved by the owner the same day)*

Filters on each Search category page, read from the data the catalogues already hold, and Spells grouped by Element, then
Mastery, then A to Z (FT-15). Each category shows only its own filters: Skills (Trait, Type), Advantages (Type, Cost),
Disadvantages (Type, Value), Schools (Clan; the catalogue holds no School kind), Advanced Schools (Clan, Type), Alternate
Paths (Technique Rank), School Techniques (School, Rank, holding for the same School), Kata (Ring, Mastery), Kiho (Ring,
Mastery, Type), Spells (Element, Mastery, Maho), Weapons (Skill, Type), Clans & Families (Clan), Ancestors (Clan, Cost).
Any value within a filter, every filter across; typing narrows within the filtered set; the counts follow the filters.
Logic (`FACETS141`) apart from the page (`FACETPAGE141`), which hooks into Phase 14's page by wrapping its interface.
Depends on Phase 14. Left for later: page references, the Library link (Phase 13), Items and Monsters, adding from results,
fuller descriptions (FT-16). See `Versions/PART K — Phase 14.1 Search Facets/README.md`.

---

## Unassigned — no Part yet

### PHASE 10 — Future Expansions
*(Original — unmodified, deferred by design)*

**Features included**
Equipment automation:
- Armor TN auto-calculation
- Weapon traits
- Conditional bonuses from gear

These require new subsystems and should be deferred until core automation is stable. Not yet assigned a Part letter — nothing here is scoped to build, so giving it a Part would imply more than there is. Assign one when this is actually picked up.

---

## Deferred and declined — decisions, not omissions

Recorded so nobody rediscovers these as gaps and assumes they were oversights. Each was raised,
considered, and consciously parked or ruled out.

### REVIEW LATER — owner fine-tuning feedback, 4 October 2026

**Review after project completion, alongside Phase 15. Documentation only now;
these proposals are not approved implementation work.** Matching IDs and the
owner's test report are in the build ledger.

- **FT-01 — Skill picker duplicates:** omit Skills already on the sheet from
  Add from Skill List. Review restoring removed Skills and distinguishing genuine
  specialisations such as different Lore Skills.
- **FT-02 — Future options in Management:** show future choices, prerequisites
  and missing requirements for planning, while retaining entry gates.
- **FT-03 — Career progression planner:** explore dynamic suggestions and a
  checklist the player can mark off. Scope later; not a committed deliverable.
- **FT-04 — Gender requirement by Identity OR confirmation:** a matching Identity
  gender should satisfy a gender-restricted Path/Skill/School without another tick.
  If it is absent, require the checkbox. Review ambiguous/conflicting values and
  later edits explicitly; do not silently assume eligibility.
- **FT-05 — Optional wizard details:** ask for gender and age after Name; both
  skippable and editable after creation, like Name.
- **FT-06 — Advanced School location:** the owner looked in Identity > Add School.
  Phase 4.7 followed this roadmap's explicit Techniques-tab placement, alongside
  progression and earned Technique references. Its separate rank rules do not
  mandate that UI location. Review a common entry point, relocation or signposting
  after completion. No current UI change is requested.
- **FT-07 — Scorpion Instigator / test 8:** verify the owner's interpretation
  that Blackmail requires four separate purchases plus the checkbox. Current
  code checks presence of Blackmail and confirmation of four distinct people,
  not four paid purchases or automatic target counting. Verify against the book,
  then review costs, gating and test wording together. Keep this concern open.
- **FT-08 — Spell Slots intermittently missing:** owner report from Windows
  ChatGPT preview/file explorer (not Safari) with a Moshi Shugenja and added
  spells; visibility recovered. The earlier Safari Spell Slots issue is resolved.
  The owner mentioned its former underlying cause only as a possible explanation
  for this separate ChatGPT issue; a shared cause is unconfirmed. Do not reopen
  the Safari issue on this evidence.
  Investigate after completion across caster School application, load/switching,
  modes, navigation and viewport changes inside ChatGPT's Windows preview/file
  explorer. Compare the earlier Safari fix as a diagnostic lead only.
  Screenshots `Screenshot 2026-10-04 135728.png` and
  `Screenshot 2026-10-04 135743.png` are in
  `C:/Users/jcrow/OneDrive/Pictures/Screenshots 1/`. They show the character and
  partial navigation, not a proved cause. Unresolved, not independently reproduced.

- **FT-09 — Imperial Scion within the Glory/Honor/Status review (6 October).**
  Test 2 works as described. At the end of the project, review its Status 4.0 gate,
  fractional boundary, editable Rank versus Points and Technique costs as part of
  the already-deferred review of all three attributes. No behavior change now.
- **FT-10 — Kobune Captain and Clan membership (6 October).** Test 3 works.
  Keep current eligibility and the Mantis command-appointment confirmation. At the
  end of the whole project, check the source and setting implications of a
  non-Mantis captain, and whether a Clan restriction or explicit GM exception is
  appropriate. An exceptional appointment being narratively rare does not itself
  establish a rules restriction. Do not implement a Mantis-only gate now.

**Test report:** owner says all other tests passed on 4 October; FT-07 and FT-08
remain open. Windows preview is evidenced; no iPhone pass was reported. This
report does not itself mark the release merged or deployed.

### REVIEW LATER — owner notes from the Phases 4.5.31 and 4.5.32 check, 8 October 2026

**Review at Phase 15 (the UI consistency pass) or later; cosmetic, documentation only now.** Every check
passed; these are the owner's notes on how things look and read.

- **FT-11 — Thematic names for the check buttons.** "Check (TN 25)" works but reads as plumbing. The owner's
  suggestions: Brash "Resist Insult"; Overconfident "Hubris Check", "Humility Check" or "Measure the Enemy";
  Can't Lie "Discretion Check" or "Candour Check"; Contrary "Hold Your Tongue" or "Cooperate"; Rumormonger
  "Discretion Check"; Soft-Hearted "Resolve Check" or "Guilt"; Lost Love's Spend a Void Point "Resolve
  Yourself — Spend a Void". Settle one name per entry (Can't Lie and Rumormonger share a suggestion) and keep
  the TN visible somewhere on or beside the button.
- **FT-12 — Missing Limb's limb picker looks unlike the sheet's other pickers** (on the iPhone and in Chrome on
  Windows; screenshots in the checklist). Make the pickers consistent.
- **FT-13 — Actual against catalogue price.** A row whose price another entry changes (Social Position and a
  Kharmic Tie under Blissful Betrothal, and other places) does not say "actual price, catalogue price" the way
  Feature 4.5.25's Clan-priced rows do. Unify how every changed price is shown.
- **FT-14 — One information symbol.** Kharmic Tie's badges carry a gold italic "I" (the tooltip icon); the
  sheet's other information buttons use an upright "i" in a ring. Use one symbol.

### REVIEW LATER — owner notes from the Search, 4.5.33 and 4.5.34 check, 9 October 2026

**The owner's notes on a check that passed 18 of 20.** Documentation only; the two Fails (S9, S11) and the V2 and V4
refinements are proposed corrections awaiting the owner's word, recorded in the ledger, not here.

- **FT-15 — Spells grouped by Element, then Mastery, then A to Z** in Search's Spells category. Proposed for Search's
  second release (the per-category facets), not Phase 15.
- **FT-16 — Fuller descriptions in Search's details.** The owner's example: Quick and Hida Bushi. Always in our own
  words with the page (ruling of 30 September 2026), never the book's text; a School's description is Phase 9's
  flavour text, which Search shows once it exists. Phase 15 or later, at the earliest the end of this phase.
- **FT-17 — Search navigation:** a way back to the top (the floating button), the search bar and navigation pinned at
  the top, or both. Phase 15 or later; when reviewed, the owner wants their intentions assessed and a solution proposed
  with the reasoning.
- **FT-18 — Search always visible, like D&D Beyond's bottom bar** (Library, Listings, Search, Characters,
  Campaigns). Belongs with FT-17, the "Manage as a separate screen" review and the floating-button clutter; the sheet
  already has its page tabs at the bottom. A Search button in the sheet header is proposed meanwhile.
- **FT-19 — Leadership's button works but feels clunky and not intuitive.** Phase 15.
- **FT-20 — Blind's line under Quick Access's Armor TN may be unnecessary** (the Base TN line explains it). Phase 15
  or later.

### REVIEW LATER — owner notes from the corrections and app bar check, 9 October 2026

**The owner's check passed 20 of 21; the one Fail is a design call the owner parked.** Documentation only.

- **FT-21 — The roll preview remembers its scroll.** Scroll down in one roll's preview and every later roll opens already
  scrolled there. Phase 15. (Likely fix: the preview resets its scroll when it opens.) **Built in Release 6a, 24 October
  2026: BUGFIX — Roll Preview Opens at the Top.**
- **FT-22 — "You keep your head."** Touch of the Void's success message may be too light-hearted for the setting. Phase 15
  or later, with the other wording reviews.
- **FT-23 — A typed Initiative total (I5).** Typed after a Void +10, 23 stays the score and reads "9 before bonuses"; the
  owner expected the typed number to be the dice, with the bonuses added on top (33). Phase 15; a one-line change (a typed
  total holds no bonuses), with the box's label saying "your dice total". **Built in Release 6a, 24 October 2026: BUGFIX —
  Typed Initiative Is the Dice.**
- **FT-24 — Undo a Void card spend (V2c). Ruled 9 October: the recommended design, parked until Phase 15 or later.** Tapping Spend Void: +10 Initiative before rolling
  Initiative cannot be taken back; cancelling the Willpower roll it opens cancels only that roll. Recommended: an Undo on
  the Void card for the most recent card spend (the pip back, its effect taken back, its Willpower roll dropped), until the
  next roll, Next Round or Reset; a small removable layer. Alternatives: an Undo inside the Willpower window (only helps
  with Touch of the Void); a confirmation before every card spend (a tap every time).

### REVIEW LATER — owner notes from the Phase 14.1 check and the Skill-Trait audit, 10 October 2026

**The owner's check passed 12 of 12 run (W1, Windows, not run); Phase 14.1 is complete.** Documentation only.

- **FT-25 — Search's Cost filter for Advantages and Disadvantages may be unnecessary.** Phase 15 or later.
- **FT-26 — Weapons' Type filter could name kinds** (sword, polearm, bow) rather than Weapon and Arrow; the Skill filter
  already groups them (Kenjutsu, Polearms, Kyujutsu). Phase 15 or later.
- **FT-27 — Clans & Families lists Clan and Family entries together;** a Clan/Family split is a small change. Phase 15 or
  later.
- **FT-28 — A Trait choice on any Skill roll.** The books roll some Skills with another Trait (Athletics (Throwing) /
  Agility, Core p.139; Etiquette (Courtesy) / Willpower; Iaijutsu (Focus) / Void; the rest in
  `Versions/AUDIT — Skill Traits/AUDIT.md`); the Skills table rolls only the Skill's own Trait. Ruled 10 October: parked,
  with Phase 15; the dice tray covers these meanwhile.

### REVIEW LATER — small-fix cycle results and PDF ideas, 12 October 2026

Owner checklist: **15/15 iPhone checks Pass**, optional Windows W1–W2 Not run. Tested 11 October on iPhone 16e / iOS 26.6.2. Full evidence and the distinction between owner results and independent PDF findings: `Versions/QA — Small Fix Cycle 2026-10-10/OWNER-RESULTS-2026-10-12.md`.

- **FT-29 — Refresh Skill picker Trait labels.** Intimidation still displays Willpower in Add from Library while the created row correctly uses Awareness. The picker is built before the later catalogue correction and is not refreshed. Audit affected labels without changing accepted Skill behaviour. **Phase 15 or later, explicitly deferred by the owner.** Separate from FT-28.
- **FT-30 — Current print/PDF layout follow-up.** Independently reviewed saved PDF page 6 visibly clips the weapon name and notes; several pages waste much of the paper. Review field widths, text wrapping and page breaks, plus screen-only instructions and empty panels. Safari's P4 printing prompt is a non-blocking observation (Allow continues; Ignore cancels), with cause unconfirmed. **Open print follow-up, not implemented here; no claim that all PDF output is clipping-free.** Prioritise readable, complete weapon content before cosmetic page-count reduction. This is separate from the requested future template.
- **FT-31 — Optional official character-sheet PDF.** The owner asks whether app data could populate the supplied five-page official sheet, and says it need not change now. Feasible through mapped text/marks over the image-based pages (no existing form fields), with continuation pages for overflow and data without matching boxes. **Future Part K export proposal, not approved for implementation or included in the committed estimate.** Preserve current browser-print export; settle page selection, tracker values, A4 scaling, decoration and overflow before a separately scoped build. This is more than a Phase 15 UI correction.
- **FT-34 — Search keyboard focus after closing detail.** Identified during 13 October QA: the pre-existing private `closeDetail()` hides the focused detail heading without restoring focus. A later bounded correction should focus the original result button, retain the query, filters and list scroll, and allow a second Escape to close Search. **Deferred; not implemented in Phase 14.2.** Preserve the existing assertions; the unchanged baseline and candidate Search harnesses both passed 62/62 on targeted reruns.
- **FT-35 — Printed Rings & Traits: the Earth card runs past the section's right edge.** Seen in the owner's three PDFs of 15 October: Safari prints it overflowing the box, Chrome and Edge cut it off. Measured in Chromium print at A4 (703 px): the five ring cards end about 60 px past the section's edge. Not caused by Cycle 1 or the 15 October print fixes: the live build, `main` before Cycle 1 and `65fb705` measure the same. **Owner ruling 15 October: Phase 15, with the other print layout work (FT-30).** Smaller print details seen in the same PDFs, for that review: the weapon info button (👁) prints, Edge prints the number arrows on Reduction, and Skills keeps an empty Roll column.

### REVIEW LATER — loading and update ideas, and a points stepper, 13 October 2026

Parked by the owner on 13 October, to be built around Phase 15 with the other parked items and end-of-project reviews.
Neither is approved for implementation yet.

- **FT-32 — A branded loading screen, and always fetching the newest version first.** Two separate removable layers:
  - **Built 21–22 October 2026 (Cycle 5, Release 5a); merged and live 22 October (`67e76ed`):** `PART F — Phase 0.6.1 Newest Version First` and
    `PART F — Phase 0.6.2 Splash Screen`. The newest-first check reads the server's build id (the page has no ETag).
  - **Built 22 October 2026 (Release 5b); merged and live 22 October (`e6129cb`):**
    `PART F — Phase 0.6.3 Offline Notice After the Splash`:
    Phase 0.6's one-time offline notice waits until the splash has gone.
  - **The loading screen (in the page).** On opening, the page briefly shows its bare markup: the old toolbar row,
    empty Clan, Family and School boxes, and no app bar. That lasts about half a second on the owner's iPhone, until
    the 3.1 MB main script has run (diagnosed 12 October from the owner's screen recording and a throttled Chromium
    load). A branded screen would cover it from the first paint: the cream background, the 記 seal and the app's name.
    It is removed once the script finishes, and also if the script fails, so the page is never left stuck.
  - **Newest version first (in Phase 0.6's service worker).** Opening the app now shows the saved copy first and
    updates in the background, so the first open after a release shows the previous release. Instead, fetch the network
    first with about a 2-second limit, then fall back to the saved copy (so the app still works offline). Trade-off: on
    a weak signal, opening waits up to that limit on a plain screen.

  About 3–5 Claude points together.
- **FT-33 — A points stepper for Honor, Glory, Status and Taint.** Each value gets − and + buttons that change it by one
  point, independently, plus a way to enter a custom increase or decrease. Check against the sheet's current rules
  first: which fields are points and which are ranks; what one point means for Honor, Glory and Status (they are
  tracked in tenths); the Taint field. It must also respect Play and Management modes: points and Taint are editable
  in Play, ranks only in Management (Phase 12's ruling). Review it with FT-09, the Glory, Status and Honour
  end-of-project review.

### REVIEW LATER — owner notes from the Cycle 2 iPhone check, 16 October 2026

- **FT-36 — Drop the "Formerly …" tags from the two renamed Spells.** The owner (checks N1, N2): the tags
  "Formerly Fill the Emptiness" and "Formerly Enticing the Dance of Flame" on Search's results are not needed and can
  be removed. Parked until Phase 15; decide then whether Search should still find the former names. Both live in
  BUGFIX — Spell Names Match the Books' Search fragment.

### REVIEW LATER — owner notes from the Cycle 3 iPhone check, 17 October 2026

- **FT-37 — Advantage and Disadvantage rows carry too much text.** The owner (check H1): Hotei's row adds its line,
  and the Advantages card now reads as cluttered without a tooltip; the row text should sit behind an information
  button again. Review the whole card in Phase 15.
- **FT-38 — A greyed-out Void card button's reason cannot be read on a phone.** The owner (check H4): the two-point
  button is greyed out and not selectable at 1 Void Point, as it should be, but its reason is only a hover title,
  which an iPhone cannot show. Applies to every disabled Void card button. Phase 15. **Built in Release 6a, 24 October
  2026: BUGFIX — Void Card Reasons on a Phone** (the reasons written under the buttons).
- **FT-39 — Hotei's Curse applied automatically.** The owner (check H1) now leans to automatic: with the Curse on the
  sheet, any Technique or Advantage that needs a Void Point to activate takes two by itself, with no declared button.
  That needs the sheet to know which Techniques and Advantages cost Void (Phase 6's Void-cost fields, deferred), so it
  is a larger scope; parked until later. The button built in Phase 4.5.36 stays until then.

### REVIEW LATER — owner notes from the Library mock-up review, 17 October 2026

- **FT-40 — Review the Library's "which book is this?" correction.** The owner (mock-up change 9): Add a book
  recognises the PDF and shows one line, "Recognised as …" with a small Change; Change opens a dropdown of the
  known books plus "Another book (no Search links)". The dropdown stays for now; review it in particular in
  Phase 15, for example a search-as-you-type picker if the list of known books grows.

### REVIEW LATER — which rolls `+1k1` may be spent on

**Status: current behaviour kept deliberately; revisit once all roll-producing features exist.**

RAW: *"Gain a bonus of +1k1 to a Skill, Trait, Ring, or Spell Casting roll … Damage Rolls may not
be enhanced in this manner."* The sheet currently offers `+1k1` on any roll except Damage, which
includes Initiative — and an Initiative Roll is none of the four types that sentence names.

Two defensible readings, and the project owner ruled to keep the broad one for now:

- **Broad (current).** If the four names were an exhaustive restriction, the Damage exclusion
  would be redundant — a Damage Roll is not a Skill, Trait, Ring or Spell Casting roll either. The
  drafters shutting Damage down explicitly implies they expected the bonus to be read widely.
- **Narrow.** RAW addresses Initiative separately, twice (exchange Scores; +10 to Score), and
  neither is a dice bonus — suggestive that the Initiative Roll was not in scope for `+1k1`.

The ambiguity is real and the stakes are one die, so the decision is deferred rather than guessed.
**Revisit when the roll types are all built** (Phases 6, 5 and 8 all add or gate rolls) and settle
it once against the full set, rather than piecemeal.

### REVIEW LATER — Manage as a separate screen (owner, 30 September 2026)

**Status: parked for review after the app is complete. No work now; not approved for implementation.**

Phase 12 built Management mode *in place*: pressing **Manage** turns the sheet's own fields from
static (Play) into editable (Management), tab by tab. On testing Phase 12.7 the owner said they had
pictured something different: **Manage opening a separate "window" or "screen"**, in the way the
character creation wizard does, with Play remaining the sheet itself.

This records the idea, not a design. When it is reviewed, the questions include: what that screen
contains (the same tabs' editors, or a guided flow like the wizard); how it relates to the creation
wizard, which already edits through the sheet's own controls in Management; what happens to the
per-tab Play locks built in Phase 12 (12.1–12.7), which could become unnecessary if editing lives
elsewhere; and what the old toolbar's replacement (12.8) should hand over to it. **Review once the
roadmap's phases are finished**, or earlier if the owner asks. Until then, later phases should
avoid making that redesign harder without saying so.

### REVIEW LATER — Print on the Characters list's per-character menu (owner, 30 September 2026)

**Status: parked for review after the app is complete. No work now; not approved for implementation.**

Phase 12.8 put Print in the sheet header's ⋯ menu. On testing it the owner said the per-character
menu on the **Characters list** (today Export JSON, Save As a copy, Delete) should **also offer
Print**, so a character can be printed without opening it first. Record of the idea, not a design.
It sits next to **Phase 11.1 (Export to PDF)**, which already plans an Export PDF item in that same
menu: review the two together when 11.1 is scoped, including whether printing from the list opens
the character first or prints it directly, and how that behaves in the installed app.

### REVIEW LATER — owner notes from the Cycle 5 device checks, 22–23 October 2026

Numbered on 23 October 2026, when the ledgers were reorganised; each was first recorded in the build ledger's entry
for its release.

- **FT-41 — The splash fills any screen.** Release 5a.2's checks G1 and G5: bands of paper colour at the sides on the
  iPhone 16e (Safari and the home-screen app) and in Edge on the laptop (1536 × 864), because each picture is shown
  whole (`object-fit: contain`). The owner's ruling (22 October): fix it in Phase 15 or with the parked items, for any
  phone, laptop or desktop screen. Proposal: `cover`, keeping the title in view.
- **FT-42 — Zakyo Toshi Citizen's koku buttons.** Release 5c's check I2: **Add N koku** and **Already added** work but
  are too big and too close together. Phase 15 (the owner, 23 October), with Wealthy's grant buttons, which share the
  pattern.
- **FT-43 — Repeated text on the Clan & School tab.** Release 5a's check A1 (the owner's screenshot is in the Cycle 5
  Device Checks). Phase 15.
- **FT-44 — After Apply → Cancel, the Clan and School pickers keep the new choice**, also after save and reopen.
  Release 5a's check B1. A bug; proposed for Release 6a (to investigate: calling `CFSSYNC.sync()` on Cancel). **Built in
  Release 6a, 24 October 2026: BUGFIX — Clan and School Pickers After Cancel** (`CFSSYNC.sync()` on Cancel, and on Open of
  the character already open).
- **FT-45 — Yomi does not see Phase 4.8's Ancestor.** Found on 22 October in Release 5b: Ancestors have their own
  panel, so a Yomi character with an Ancestor is not flagged, though Core p.158 covers it. A rules gap; proposed for
  Release 6a. **Built in Release 6a, 24 October 2026: BUGFIX — Yomi Sees the Ancestor.**
- **FT-46 — The World of the Daimyo, The Daimyo's Path and Child of Chikushudo.** Parked by the owner on 22 October
  (Release 5b) until Emerald Empire's Station rules (p.279) and the shapeshifter abilities (Enemies of the Empire
  p.244) exist. For the end-of-project review.
- **FT-47 — Quick − / + taps undone together.** The Cycle 7a device follow-up's check B1 (28 October): taps on one
  card's − or + within 4–5 seconds of each other should count as one change, so Undo goes back to the value before the
  first tap. Today Undo holds only the last change and then goes, so after five quick taps only the last is undone. The
  owner chose the longer window because an accidental zoom (FT-49) can cost a few seconds. Phase 15 (the owner, 28 October).
- **FT-48 — Which page holds the wound multiplier.** Check D1 (28 October): the owner asks whether Rings & Traits is
  the right page. It sits beside Earth, which the thresholds come from, because Combat is hidden in Management (Phase
  12.7); Combat names where to change it. Review with the layout in Phase 15 (the owner, 28 October).
- **FT-49 — Zoom on the iPhone, to investigate in depth.** In Safari and the home-screen app (the owner, 28 October).
  Double-tap zoom is a native way to zoom and stays; three cases need a closer look:
  1. A quick double press on buttons and steppers (− / +) zooms instead of counting as two presses. Lead: stop
     double-tap zoom on those controls only (CSS `touch-action: manipulation`), leaving it everywhere else.
  2. Typing in a text box zooms in to it, and the page stays zoomed after Enter or tapping out. Lead: iOS zooms into a
     box whose text is smaller than 16 px, so 16 px text in boxes on phones; never by disabling zoom.
  3. Double-tap sometimes will not zoom back out; only pinch does. Cause not yet known.
  Pinch zoom must keep working throughout. Phase 15 (the owner, 28 October).
- **Not numbered:** printing from the iPhone home-screen app does nothing (5a, F1). iOS home-screen apps cannot print;
  Safari prints. Nothing to build.

### PLANNED — ronin, tattoos and a new Combat tab (the owner's planning session, 1–4 November 2026)

Planned in conversation, not yet built or ordered; each is a set of removable layers under the Phase 15 delivery
rules. Mock-ups: [Combat Tab Mock-ups](https://claude.ai/artifact/3xjspD1SqtVrRz46dvoM3h) (15 phone screens).

- **Ronin (Method B, the owner's choice):** a ronin status (Clan ronin, or True ronin with Core p. 234's two
  options) that applies its creation package; Social Advantage: Ronin Family at 5 XP (Imperial Histories 1, p. 275)
  instead of a free family bonus; a Ronin Path track with one slot per Insight Rank, which makes the 39 Ronin Paths
  now marked `unreachable` reachable. Extended at the owner's request with a mid-campaign **Made ronin** event
  (every School frozen at its Rank, known Techniques kept, the Path track starting at the next Insight Rank) and an
  **Accepted back** event. Still to rule: old saves with a free ronin family bonus, a generous-GM toggle for missed
  Path slots, a clan ronin's mon and theme, XP for a Disadvantage gained in play, how coming back works.
- **Tattoos (Method B, the owner's choice):** their own list on Techniques, like Kiho, with an allowance read from
  every School the character holds (Multiple Schools included) and an Activate button. The owner's rulings: (1)
  every tattoo, always-on ones included, does nothing until activated ("exposed"), the Enlightened Madness check
  included; (2) a reading phase of all the owner's books and both tattoo wikis first, and only official tattoos (a
  wiki entry needs a book page); (3) Activate is blocked while armour is worn; (4) no house-rule switch: only a
  School or Technique grants tattoos.
- **Combat tab (Method B, reshaped after D&D Beyond's Actions tab, not a copy):** a status header that stays on
  screen (Round, Initiative, Stance, Armor TN, Reduction, Wounds with the 8-segment bar, Void, conditions); an
  action list grouped Complex / Simple / Free and built only from equipped items; owned versus equipped items, with
  main- and off-hand slots driving dual-wielding; spells, Kiho and Kata in the list as well as on their own pages;
  stance art as its own removable layer (mock-ups only for now, the owner, 4 November). Rulings: the app never
  declares a hit; the attack result's big number already has penalties and called Raises taken off, then Hit (rolls
  damage) or Miss; Ring names dropped beside stance names. Wounds: Take damage and Heal sheets with Reduction and
  Void applied, a wound log with Undo of the latest entry, Adjust total behind a link. Rest in the floating action
  strip on every page (wounds, Void, each spell slot, each once-a-day use; Yume-do's 4-hour Void-only rest), greyed
  out in combat.
- **Added to the Combat review (the owner's yes, 4 November):** (1) the fight survives the app being closed or
  reloaded (round, stance, conditions, Void, durations, wound log); (2) Next round applies what happens when the
  round turns (Reactions Stage rolls and healing, stance bonuses, durations counting down) and shows a short summary
  with Undo; (3) a manoeuvre picker before an attack roll, with Core's Raise costs and the Void Ring cap; (4)
  conditions as chips in the header, their effects entering rolls and the stance picker (Dazed, Prone and the rest,
  Core's status effects). Mock-up boards 13–15.
- **Parked here from Release 15a A02 (the owner, 5 November): key stats always on view, on every page.** Like D&D
  Beyond's character header, show at a glance what Quick Access shows today (Void, Wounds, Armor TN, Initiative;
  Spell Slots for a caster). Design it with the Combat tab's status header above, not as a separate bar. Keep it
  compact, because the phone's height is the limit. On the owner's iPhone the app nav (91 CSS px) and the name row
  (99) already cost about four times A02's old 52 px band, and the name row wraps Save, ⋯, Manage and 記 onto a
  second line. Fold the stats into that space rather than adding height. Once it exists, retire the floating Quick
  Access button: the owner is unsure it adds value. **Note for "Rest in the floating action strip" above:** A02's
  strip above the tabs was revised away on 5 November (it felt separated and cramped on the phone). A02 now floats
  Quick Access bottom-left, the dice bottom-right and return-to-top above the dice, so Rest needs a new home when the
  Combat tab is designed. Recorded on the [mock-up canvas](https://claude.ai/artifact/3xjspD1SqtVrRz46dvoM3h) as a
  sticky beside the first row.
- **Folded into the phases that hold them:** ranged attacks in the action list (arrow type, arrows left, the range
  asked on attack, Full Attack greyed for ranged) with Part C's range and ammunition; Fear and other resistance
  rolls with Phase 15's accepted A12.
- **FT-53 — Iaijutsu duels.** Assessment, Focus and Strike as their own flow; Mirumoto Rank 2 waits on it. A later
  phase: step 13 of the order after Phase 15. **Designed with the owner on 10 December 2026:**
  - A **Duel** button on the Combat tab opens a popup that takes the player through the duel's stages, offering the
    dice, Void and Raises at each one.
  - It opens with a choice of Iaijutsu duel or taryu-jiai, the default from the School; anyone may fight an iaijutsu
    duel, a shugenja included.
  - The opponent's numbers are asked when a stage needs them: Insight Rank (Assessment's TN), the Assessment and Focus
    totals (contested), Armor TN (Strike), then "Were you struck?" so the damage goes into Wounds.
  - Assessment: one fact about the opponent plus one per Raise; beating the opponent's total by 10 or more carries
    +1k1 to Focus; a Concede button (honourable, a defeat). Focus's Free Raises carry to the Strike.
  - Every roll goes through the existing roll preview (Void, wound penalties, Advantages, and Techniques from step 6);
    no dice of its own.
  - First blood or to the death, asked at the start; Center Stance throughout; no duel while Dazed; a kharmic strike
    drops the cause with no victor; to the death with both alive, "Continue as a skirmish" hands over to the rounds.
  - Needs Raises (step 3), rounds, Initiative and Dazed (step 4) and the dueling Schools' Techniques (step 6).
    Taryu-jiai needs a short read first: Core p.87's sidebar only (Spellcraft for Iaijutsu, damage from the Affinity
    Ring); the Book of Fire's taryu-jiai sections (pp.61 and 184) are unread.
- **Action tracking (the owner, 13 December 2026): step 4 of the order after Phase 15.** The sheet keeps what the
  character has done this Turn: after a Complex action only Free actions are left; after one Simple action, only a
  second Simple and Free ones; each Free action once a Round. Today (Phase 17) the Actions card only reminds ("This
  turn: 1 Complex action, or 2 Simple, and any Free actions"). A rules read first of everything that changes what an
  action costs: School Techniques that attack as a Simple Action, Kyujutsu's Rank 3 mastery (string a bow as a Simple
  Action), the Master Bowman path, thrown weapons, and the stances and conditions that limit actions (Center, Full
  Defense, Dazed, Down). About 30 points (20–45). Step 1's audit row M01.
- **FT-54 — Grappling and mounted combat** as actions in the list, with their own rules (Jiujutsu control,
  Horsemanship). Later; the layout needs no change.
- **FT-55 — Mass battles.** A different scale of rules; left out unless the owner asks.
- **FT-56 — The Combat tab on a desktop or tablet.** Header, action list and roll sheet side by side instead of the
  sheet sliding over the list. With Phase 15's layout work or after it.
- **FT-57 — An end-of-combat summary.** Wounds taken, Void spent, anything used up, and a reminder of what the GM may
  award or take away (Honor, Glory).
- **FT-58 — Combat Honor reminders.** A gentle note when an action may cost Honor (attacking an unarmed or
  surrendering opponent); the GM may prefer to handle it. Review with the owner's end-of-project look at Glory, Status and Honour.
- **FT-59 — A mon and a colour theme for every Clan. Parked by the owner, 7 November 2026, until a suitable time;** no mock-ups, no estimate and nothing built. It extends Phase 9 (Part H):
  - **Mons:** each Minor Clan gets its own mon, and so do the Spider, the Imperial families and the ronin.
  - **Colours:** about 12 themes instead of about 25:
    - the seven Great Clans, as today;
    - one theme each for the Mantis, the Spider, the Imperial families and the ronin;
    - one colour shared by every Minor Clan, each keeping its own mon;
    - the sheet's red with no Clan.
  - **Why:** a sheet shows one Clan at a time, so the mon carries identity and the colour sets the mood. Readable text needs dark shades, and about 25 of them would bunch together.
  - **Pairs to keep apart:** Spider and Scorpion, Mantis and Dragon, Imperial and Unicorn (or Lion), ronin and the Void grey.
  - **Rules for each new theme:** its deep shade must reach 4.5 : 1 on the paper. It must avoid the reserved colours: the Delete and worst-wound red, the gold of buttons, and the Ring colours.
  - **Link to G1:** Release 15a G1's A15 court badges use the Clan colour, so new themes reach them automatically.
  - **Record:** [work order addendum](<REASSESSMENT — Cycle 8 Closure 2026-11-04/WORK-ORDER.md>) and part 4 of the build ledger.

### Desk review rulings, 23 October 2026

**Live update, 27 October:** Refinements merged into main at d5c5efb and verified live on 27 October 2026. Production page, service worker, manifest and icons match the committed build. All 255 original/refinement checks passed on downloaded production files; all 10 live-browser/offline checks passed. Service-worker build: cb03e49b31a74a2a. Owner Edge/iPhone acceptance remains pending. R5 and these R1/R2/R13 refinements are now live; next is owner device acceptance, then remaining 7b/7c and Phase 15.

<!-- refinements-2026-10-27-start -->
**Follow-up update, 27 October:** Five follow-up layers implement the owner’s Edge/iPhone observations: campaign wound multipliers, compact characteristic controls, PDF field fit, an optional details appendix and named PDF save/print. The single review finding was fixed and its regression checks passed. After correcting the QA harness version expectation and test scheduling, two fresh full QA runs passed: each candidate 6,301/6,301 across 145 suites; each retained 6,102/6,102 across 138 suites. No results reused. Removing the five layers restored main 6245576 byte for byte. The initial failed run (6,283/6,301) is retained; the first-pass goal was not met. Merge and deployment approved and completed on 27 October. Native Edge/iPhone save and print dialogs still require owner device checks on this build. The published ledger has not been refreshed. R5 is brought forward from 7b: Healthy Earth ×5, subsequent ranks add Earth × one campaign multiplier (default ×2, presets ×3/×4/×5 or custom positive integer), saved per character. The latest owner ruling supersedes the decimal display below: separate integer Rank/Points, compact grouped cards and nine remainder pips; the adjustment input means a positive-integer change, defaults to 1 and resets only on success, with Undo. R13 uses the named template-PDF flow from both entry points; the optional details appendix is independently removable. Next in build order is release/device acceptance of this branch, then the remaining 7b/7c work and Phase 15.
<!-- refinements-2026-10-27-end -->

**Implementation update, 25 October:** R1, R2, R3 and R4 are merged and verified live in Cycle 7a; owner device acceptance is pending. The owner chose **Recognition by your lord**, isolated in `RP7.labels.recognize`, and **Separate row** for the nine phone pips. R13/FT-31 was brought forward on 24 October: original-template PDF is built and tested locally. The owner supplied private confirmation covering all eight templates under GPLv3 on 25 October; the separate template-permission question is closed. Dependency notice packaging is complete: the notice-only distribution received PDF 41/41, rollback 6/6 and packaging 11/11 checks, with exact equivalence to the twice-tested executable build. These updates supersede the original scheduling and undecided label below.


The end-of-project desk review ([the doc](https://claude.ai/artifact/2GRWcCjGXub1g2GbGHRrUp)) put the parked review items
above to the owner as R1–R27. The owner's rulings, with the six details C1–C6 confirmed as recommended. Book content is
recorded here in our own words with page references.

- **R1 Glory, Status and Honour (with FT-09 and FT-33).** Each Rank holds 10 points (Core: ten points make a Rank, and
  the points reset). Honour's Rank rises and falls with its points at once. Glory and Status points gather without a cap,
  and their Rank rises only on official recognition by the character's lord (Core): a Management-only button, a meeting
  with your lord (name to settle), turns each 10 points into a Rank and keeps the rest (Rank 6 with 19 points becomes
  Rank 7 with 9; Rank 6 with 21 becomes Rank 8 with 1). Every feature reads one rule. The display follows the L5RCM
  app's: a −/+ Rank stepper, the value (6.5) and nine numbered point pips. C1: losses apply at once. C2: saved
  characters' Honour is read from the Points box; Glory and Status keep the Rank box as the approved Rank and the
  tenths as points; a note shows once where the boxes disagreed.
- **R2 FT-33 and Taint.** The points stepper as recommended, and Taint as Rank and 10 points in the same display. A
  growth-check button opens an Earth Ring roll preview against Core Table 4.2's TN for the Taint level (Seeds of
  Darkness 5; Levels 1–4: 10, 15, 20, 25), with an unticked Jade Petal Tea tick (+2k2 when drunk daily). C6: Seeds
  of Darkness is Taint Rank 0 with any points.
- **R3 FT-09 Imperial Scion:** Status Rank 4 or higher.
- **R4 Honour on resistance rolls (Core p.91):** a flat bonus to the total equal to Honour Rank; points ignored.
- **R5 The wound core (Core p.82):** the book's Wound Ranks, the campaign multiplier per character (×2 by default).
- **R6 The resist ticks:** one closed Resisting? line, at Phase 15.
- **R7 Void +1k1:** not on Initiative (closes the review item "which rolls +1k1 may be spent on" above).
- **R8 Manage as a separate screen:** kept in place; look again after Phase 15.
- **R9 Print on the Characters list:** closed; Phase 11.1's Export to PDF prints.
- **R10 FT-39 Hotei:** automatic where the sheet itself spends the Void Point for an Advantage or an Ancestor's gift;
  the button stays for Techniques. The owner wants the full scope (every Technique) later.
- **R11 FT-46:** the three entries as reference entries (cost, page, a note that the Station and shapeshifter rules are
  not applied); the rules after the project.
- **R12 FT-16:** a fuller own-words description for every Search entry (about 30–60 points), as its own cycle after
  Phase 15, catalogue by catalogue.
- **R13 FT-31:** after the project. The owner may look at another L5RCM app first; check its licence before taking
  anything from it.
- **R14 FT-01:** Skills already held leave Add from Skill List (not greyed) and return when their row goes. To confirm:
  C3: subject Skills (Lore, Craft, Perform, Games) stay listed.
- **R15 FT-04, FT-05:** a matching Identity gender satisfies a gender requirement; the wizard asks gender and age after
  Name, both skippable. **R16 FT-06:** a pointer under Identity's Add School. **R17 FT-07:** read the entry, then build.
  **R18 FT-02, FT-03:** after the project.
- **R19 FT-08:** kept open; investigated only if it happens again; closed at the end of the project if it has not.
- **R20 FT-10:** kept; the book's wording checked.
- **R21:** a Remove button in the wizard for a Skill added with XP (not School Skills or free choices); the XP returns
  because the sheet counts it from the rows.
- **R22:** read Core on starting spells, then build.
- **R23 The Core p.148 set rules** (in general, not only the Blessing): no Paragon with Dark Paragon; no Consumed with
  Failure of Bushido; one entry per matched set (the Seven Fortunes' Blessings and Curses, Touched and Cursed by the
  Realm, and so on); an Advantage excludes its set's Disadvantage, the Fortunes excepted; the GM may override. C4:
  greyed in the picker with the reason, a held pair flagged and never changed, a per-character GM override.
- **R24:** Jurojin's reminder reworded (no Resist poison button) now; A03's Perfection and Will and A09's Courtesy,
  Honesty and Courage ticks after the project. A14's bonus-slot spill is **not** dropped: it stays parked, and its
  review starts by running several test scenarios with the owner, so the owner can recall the concern.
- **R25 Ancestor gifts:** a used once-a-session gift shows as used until Reset; the lost-favour badge editable in
  Management.
- **R26:** the Ring cap and the empty quiver as recommended. Lord Moon's Curse to the owner's design: a full-moon tick
  on the row adds a Void Point to the Void card, spent last and gone when unticked unspent (lost at sunrise); a Willpower
  roll button with the result message styled like Enlightened Madness's. C5: TN 15, 20 and 25 for levels 1, 2 and 3
  (the entry: 15 plus 5 for each level after the first).
- **R27:** Student of the Past (a Naga entry, Search only) and the Uncentered Void Kata case closed.

### OUT OF SCOPE — exchanging Initiative Scores (RAW Void expenditure 5)

**Status: declined. Five of the six general Void expenditures are implemented; this is the sixth.**

RAW: *"Exchange his Initiative Score with one willing target for the remainder of the current
skirmish … Only one of the two characters needs to spend a Void for this effect to take place."*

The project owner's reasoning, and the decisive point: **this is a companion app for one player,
not a VTT.** It has no concept of other characters, and the rule is fundamentally about two of
them.

A single-sheet approximation was considered and rejected on its merits, not just on scope. From
one sheet's point of view the effect is only *"my Initiative Score becomes N for this skirmish"*,
and the existing `+10 Initiative (skirmish)` already provides skirmish-duration additive
machinery. But:

1. **It drifts.** Storing a delta means a later stance change (Center) silently moves you off the
   number you swapped to; storing an absolute override means suppressing a computed field, which
   is more invasive than any other expenditure needed. RAW does not say which is right.
2. **It is two features.** "Only one of the two need spend a Void" means the *receiving* player
   needs the same adjustment with no spend — a Void entry and a manual adjustment, for one rule.
3. **It is the only expenditure involving another character at all**, which is exactly where the
   companion-app line sits.

Reconsider only if the app ever gains multi-character state for another reason.
## Phase 12.5 status amendment — 28 September 2026

Advantages & Disadvantages in Play is merged to main from `codex/phase-12-5-adv-disadv` after the
owner reported successful testing and approved the merge on 28 September 2026. It preserves
approved in-play actions while locking Management editing.
Final combined QA passes 2,789/2,789 (2,577 retained + 212 new), and ten negative variants match
their expected failures. The focused matrix and exact removal proof are in the release README.
No rules, save schema or modifier registry seat was added. Phases 12.7 and 12.8 remain separate,
unstarted work requiring their own approval.

## Next-session planning amendment — 28 September 2026 (proposal, not implementation approval)

Phase 12.5 is complete. Recommended next roadmap phase: **12.7, Combat visibility**; recommend
a **separate Dependant inline-typing bugfix first**, because the ledger records confirmed lost
name edits in the pre-12.5 provider; the arrangement field shares the same code path and also
needs coverage. Do not bundle that fix with mode work or reopen
completed Phase 12.5. The owner may choose 12.7 first if roadmap progression takes priority.

For 12.7, interpret the approved audit as **Combat accessible in Play, absent from Management;
combat mechanics and character data unchanged**. Some original Phase 12 prose/tests above call
Combat "mode-independent" while also requiring it to disappear in Management. The next assessment
must explicitly reconcile that wording with the owner's rulings and audit before writing tests;
do not turn it into permission to keep Combat visible in Management. Use the existing carousel
visibility route, including safe navigation when switching away from an active Combat page,
clones, repeated transitions and the retained Safari/Spell Slots regression checks.

Then propose **12.8 separately** (legacy toolbar replacement, Save As and mode-entry lifecycle).
After that, compare **11.1 PDF** and **7 persistence/migration** using export/device evidence and
scope decisions; a Safari Print success is not proof of installed-app/Android PDF support.
D06 Weakness and remaining Hotei work remain explicitly outstanding; source-dependent phases
4.6–4.8, 6, remaining School flavour and 13/14 still need their prerequisites. Phase 15 remains last;
Phase 10 remains unscoped. Do not silently drop parked backlog items or invent missing rules.

The owner reported **56% of Codex weekly usage used** through the work so far, before this
documentation pass. That is a cumulative reading, not a measured Phase 12.5 delta. Historical
Claude percentages and project-duration estimates are not calibrated Codex forecasts. Both
ledgers explain necessary QA and avoidable review/rework overhead; preserve the QA/removal
contract while reducing repeated work. No precise remaining-release capacity is claimed.

Use the **28 September** ChatGPT/Codex or Claude next-session kickoff. The new session must make
its **own assessment of cost and the remaining roadmap**, draw independent conclusions, and give
specific evidence/trade-offs for each departure from this order. Present a bounded scope,
validation plan, uncertainty and approval checkpoint before any new production implementation.

## Dependant typing bugfix amendment — 30 September 2026 (confirmed and merged)

The first item of the 28 September order, the **separate Dependant inline-typing bugfix**, is
complete: built as `BUGFIX — Dependant Inline Typing` on branch `codex/dependant-typing`, confirmed
on the owner's iPhone and merged to `main` on 30 September.
It is a bugfix to Phase 4.5.8, not a roadmap phase; no phase number changes. Both optional fields
are covered, Play locking is unchanged, and removal is byte-identical to the previous `main` build.
**Phase 12.7 (Combat visibility) remains the
next proposed roadmap phase** and still needs its own approval; the rest of the 28 September
order stands.

## Phase 12.7 amendment — 30 September 2026 (confirmed and merged)

**Phase 12.7, Combat in Play only**, is complete: built as `PART K — Phase 12.7 Play Mode Combat` on
branch `claude/phase-12-7-combat-visibility`, confirmed on the owner's iPhone and merged to `main`
on 30 September. The "mode-independent" wording above is read as
the audit and the 28 September amendment read it: the mode changes nothing inside Combat; it only
decides whether the tab is there (shown in Play, absent from Management). Combat leaves the
carousel through its existing conditional-page path; switching to Management while on Combat lands
on Equipment; Combat still prints in either mode. Three retained harnesses that assumed Combat is
reachable from a fresh page (which opens in Management) received documented test-only corrections.
**Phase 12.8 (toolbar replacement)** was started on the owner's instruction the same day, as its own
release. The owner's *Manage as a separate screen* idea is parked for review after completion; see
"REVIEW LATER — Manage as a separate screen" under Deferred and declined.

## Phase 12.8 amendment — 30 September 2026 (confirmed and merged; Phase 12 complete)

**Phase 12.8, the old toolbar replaced**, is built as `PART K — Phase 12.8 Play Mode Toolbar` on
branch `claude/phase-12-8-toolbar`, confirmed on the owner's iPhone and merged to `main` on 30 September. It follows Phase 11's Engineering Scope (the
Characters list as the way to open, create, import, copy, export and delete; a manual Save kept;
Save As from the list and from Management) with the owner's two choices of 30 September: **Save
plus a ⋯ menu in the header** (Save As a copy in Management only, Print, Export JSON), and **New
Blank removed**. The existing buttons are moved, not rebuilt; the rest of the old row stays in the
page, hidden. Fourteen retained harnesses that pressed the old row with real clicks received
documented test-only corrections. **Print stays a browser print** until Phase 11.1 (PDF export).
This completes the Phase 12 tab-by-tab plan once merged. The owner's parked "Manage as a separate
screen" idea is unaffected: the header's Manage/Done is where such a screen would open from.
On testing, the owner parked one more idea for after completion: **Print on the Characters list's
per-character menu** (see Deferred and declined).

## Next-session planning amendment — 30 September 2026 (proposal, not implementation approval)

Phase 12 is complete. **Revised proposed order** (owner's request, after planning to work sourcebook
phases from the laptop and continue on the iPhone through Remote Control): (1) a one-off sourcebook
index (book and page for every topic the remaining phases need; no quoting); (2) Phase 7's first
release (true save format, migration of older saves; audit log awaits a ruling); (3) Phase 4.8
Ancestors, the first sourcebook build; (4) Phases 4.6 and 4.7 (one extraction pass, two builds);
(5) Phase 6 with Hotei; (6) Phase 9 flavour text as a light session; 13/14 late; 15 last. A ruling
is needed first on quoting rules text verbatim versus mechanics and page references in our own
words, since the site is public. Use `CLAUDE-SESSION-KICKOFF-NEXT-SESSION-2026-09-30.md`: the new
session must make its own assessment of cost and the remaining roadmap and explain, point by point,
any difference from this proposal.

## Rulings and Phase 7 amendment — 30 September 2026 (later)

**Owner's rulings (all as recommended):**
1. **Sourcebook content is recorded in our own words with page references, never verbatim.** This
   applies to 4.6, 4.7, 4.8, 6, Hotei and 9's flavour text. The site is public, and Phases 13 and
   14 will open the owner's own PDF at the cited page.
2. Phase 7's Import converts older saves on the way in; stored characters are not rewritten in
   bulk.
3. The audit log is later.
4. Accented export names are fixed with Phase 7.

**The sourcebook index is built:** `Versions/SOURCEBOOK INDEX — Page Map/`, on branch
`claude/sourcebook-index-2026-09-30`. A script, not a reading session. It holds page numbers and
headings only. It gives each book's printed-page offset and answers Phase 13's per-book bookmark
question in advance: 12 books have working bookmarks; Strongholds none; Naishou's point nowhere.

**Phase 7's first release is built** and awaits the owner's iPhone check, on branch
`claude/phase-7-save-format`.
- **`SHEET_SCHEMA_VERSION` stays 2 on purpose.** It is the trunk's own format. Raising it would
  let a build without Phase 4.5.2 load format-3 saves and silently drop their configurations.
- **The format this build writes is `VersionManager.current()`.** A later format change registers
  one step there rather than adding its own wrappers.
- **Order unchanged:** Phase 4.8 (Ancestors) next; then 4.6 and 4.7, split by book with Core
  first; then 6 with Hotei, split into technique data, a Hotei declaration (needs a ruling), and
  the synergy engine last; then 9's flavour text, 13 and 14, and 15 last. 4.7 does not depend on
  4.6.

## Phase 4.8 rulings and first release — 30 September 2026

**Owner's rulings (30 September, from the phone):**
1. **Placement:** the Ancestor sits with the Clan and Family, on the sheet (a card at the foot of
   Clan, Family & School) and in the creation wizard (the Family screen), because it is part of
   the character's history and identity and a player must see that it exists. Not in the
   Advantages list; not the Identity tab.
2. **A "Lost ancestor's favour" badge** on the card removes every modifier the Ancestor applies.
3. **Favour follows the book (Core p. 241):** it may return once; a second loss is final; no other
   Ancestor may replace one whose favour was lost; no refund.
4. **Offered:** the character's own Clan; Spider Ancestors to anyone with the GM's permission
   (p. 244); other Clans' shown greyed.
5. **Fan wikis (Magical Samurai, Last Haiku)** are a supplementary cross-check only; the
   sourcebooks stay primary (recorded in the sourcebook index).

**First release built** on branch `claude/phase-4-8-ancestors` (`Versions/PART I — Phase 4.8
Ancestors/`): the Core Rulebook's eighteen Ancestors, cost charged to Experience spent, gifts
automatic or declared per roll, Hida's and Ikoma's damage, Shiba's Armor TN, measurable demands
flagged.

**Second release, the same night** (same branch): The Great Clans' sixteen Ancestors and Secrets of
the Empire's twenty (pp. 243–247, which also holds Imperial, ronin and Brotherhood Ancestors), from
the owner's photographs: 54 Ancestors in all. The owner's iPhone check of Kakita added four more
rulings, applied to every Ancestor:

6. **Gifts that change the dice after the roll are offered after it**, in the result, like Luck (a
   player cannot know beforehand whether a roll is worth re-rolling).
7. **A bonus that costs something** (a Void Point, a once-a-session use) **is offered in the roll
   preview** and paid when the player rolls; **a free, straight bonus is automatic** and shown in
   the preview.
8. **An audit of every Ancestor against 6 and 7**, with a check for missing Ancestors: `Versions/PART
   I — Phase 4.8 Ancestors/AUDIT.md`. Nothing is missing from the books supplied; the wiki check was
   blocked by the cloud session's network.
9. **The round i matches the Advantages' circled i**, the standard.

**Deferred by the owner:** the Clan & School page feeling cluttered (to Phase 15), and letting a
lost-favour Ancestor be edited in Management mode (to the end of the project). The Manage button's
clipped label, reported in the same check, is its own fix: `Versions/BUGFIX — Manage Button
Clipping/`. **Phase 4.8 is complete for the books supplied**, pending the owner's iPhone check;
other books show no Ancestor section (Enemies of the Empire p. 243 is the one page worth a look).

## Reassessment after Phase 4.8 — 1 October 2026 (proposal, not implementation approval)

Phase 4.8 is built and merged (both releases, with BUGFIX — Manage Button Clipping); its iPhone
check is owed, as are Phase 7's. The owner asked for the next build phase to be chosen whether or
not it needs the books. **Proposed next: Phase 4.6 Alternate Paths, with the Core Rulebook's 27
paths (pp. 251–257) as its first release.** Checked in the source on 1 October: the path engine
(`ALTERNATE_PATH_LIBRARY`, `pathsAvailableAt()`, `pathRequirementsUnmet()`, the Techniques tab's
picker and the Rank substitution in `unlockTechniques()`) already takes any School, as this
roadmap's Engineering Scope says, so the phase is content and tests. Then **Phase 4.7** with the
Core Rulebook's 8 Advanced Schools (pp. 245–250; photograph pp. 245–257 once for both), after
settling against Core p. 245 whether an Advanced School is a separate track and whether it needs
the Multiple Schools Advantage; then both phases book by book; then 6 with Hotei; 13 and 14; 11.1;
D06 when ruled; 9's flavour text as a light session; 15 last. The reasons and relative effort are in
the ledger's 1 October update; the risks to measure before building are in the kickoff below (chiefly
that a taken path is recorded by Rank alone, not by School, which matters with Multiple Schools). Use `CLAUDE-SESSION-KICKOFF-NEXT-SESSION-2026-10-01.md`: the new
session must make its own assessment and explain, point by point, any difference from this one.

## Assessment and a bugfix — 1 October 2026 (laptop session)

The new session tested the 1 October proposal against the source, the live build and the Core
Rulebook (read from the owner's PDF; text kept in a scratch folder only, per the 30 September
ruling). **Owner's approval, 1 October:** a bugfix first, then **Phase 4.6's first release: the
Core Rulebook's 18 Great Clan paths (pp. 251–255) and the engine work they need**; the other 9
(magistrate, Legion and Champion paths, and more than one Path per character) in a second release.

**Phase 4.6's Engineering Scope above is amended by the pages.** "No changes needed to
`pathsAvailableAt` or `pathRequirementsUnmet`" holds for 10 of the 27 Core paths only. The first
release adds: a taken Path recorded against its School (a Phase 7 format step; measured on 1
October, a Path taken in a character's first School replaced the second School's Technique at the
same Rank); `replaces` clauses naming a Clan and School type ("any Crab Bushi School"), which needs a
School type for every School; a Rank per clause (Empress Guard: Kakita 3 or Daidoji 4); and Honor, a
named Disadvantage, and "one Skill of a type at Rank 3" as requirements. Core p. 246 also allows
several Paths per character (each basic Rank replaced once; a second Path is not a School Rank):
the second release. **Open ruling before 4.6 starts:** p. 246 gives a monk's first Path exactly one
Kiho at its Rank; the sheet gives two for 9 of its 12 monk Paths.

**Phase 4.7, from Core p. 245:** an Advanced School is a separate track with its own Ranks 1–3; the
basic School stops advancing on entry; one Advanced School per character; the page does not ask for
the Multiple Schools Advantage, which this roadmap's 4.7 scope requires (**ruling before 4.7**;
recommended: follow the book). The Core Rulebook has **9** Advanced Schools, not 8 (the index
missed the Elemental Guard).

**BUGFIX — Multiple Schools Keep Earlier Techniques** (not a phase; no phase number changes): adding a
School through Multiple Schools stripped the earlier School's Techniques and a monk's free Kiho
(Core p. 151–152: nothing is forgotten). Built on branch `claude/bugfix-multiple-schools-techniques`;
awaiting the owner's iPhone check and word to merge. Phase 4.6 comes next on approval of its report.

## iPhone results and four rulings — 1 October 2026 (laptop, later)

**The owner's iPhone check** of the four owed releases, through one combined checklist doc: **47 of
52 checks passed.** Phase 7's first release (6/6) and BUGFIX — Multiple Schools Keep Earlier
Techniques (5/5) are confirmed. Phase 4.8 passed 35 of 38. BUGFIX — Manage Button Clipping does its
job (nothing in the header moves) but its first tap is slow, with a brief overlap of the labels.

**Rulings ("go with your recommendations"):**
1. **This check's corrections go in one bugfix folder:** BUGFIX — Ancestor Corrections (Void Offer,
   Info Button, Clan Picker), built on branch `claude/bugfix-ancestor-corrections`: a Void option is
   offered beside Seppun's or Komori Iongi's gift only when its own effect applies (check 4.23); the
   Ancestor's i takes the A01–A16 Advantages' style (check 4.1); the Ancestor list follows the Clan
   picker. Awaiting the owner's iPhone check and word to merge.
2. **Phase 15:** the Advantage configuration windows' gold italic i, and the slow first Manage tap.
3. **Phase 4.6's first release applies the monk Kiho rule of Core p. 246**: a monk's first Path grants
   exactly one Kiho at its Rank, later Paths none (the sheet now gives two for 9 of its 12 monk
   Paths). This settles the one ruling the 1 October amendment left open before 4.6.

**Deferred by the owner:** a once-a-session Ancestor gift already used should not be offered at all
(checks 4.18 and 4.23). Phase 4.6's first release comes next, as approved.

## Re-test passed; Phase 4.6 started — 1 October 2026 (evening)

The owner re-tested BUGFIX — Ancestor Corrections on the iPhone (the "Re-test Checklist" doc): **9 of
9 passed**, including ordinary Void offers with no Ancestor. **Phase 4.8 is complete for the books
supplied.** Still deferred by the owner: the Clan & School page's clutter (Phase 15), a lost-favour
Ancestor editable in Management (end of project), and a used once-a-session gift not offered (later).
The seven Phase 0.7 Android checks remain unrun; they are in the same doc for when an Android phone is
to hand.

**Phase 4.6's first release started on the owner's word**, as approved earlier the same day: the
Core Rulebook's 18 Great Clan paths with the engine work they need (a taken Path recorded against
its School through a Phase 7 format step; Clan-and-type `replaces` clauses; a Rank per clause; Honor,
a named Disadvantage and "one Skill of a type" as requirements) and the monk Kiho rule of Core p. 246.
Usage was 36% of the week at the start.

## Phase 4.6's first release built and merged — 1 October 2026 (night)

`Versions/PART I — Phase 4.6 Alternate Paths/`, built on branch `claude/phase-4-6-alternate-paths` and
**merged to `main` on the owner's word (`317ebca`), before the iPhone check** (the "Phase 4.6 iPhone
Checklist" doc, linked from the ledger). As amended above, the engine work was needed: one fragment
rebinds eight trunk functions (none edited). A taken Path is recorded against its School (`f_pathTaken`
is now `{"<School>": {"<Rank>": "<Path>"}}`, carried up by a Phase 7 format step: saves are format 4);
`replaces` clauses may name a Clan and a School type; each clause has its own Rank; requirements gain
Honor (the Honor block's Rank field, confirmed by the owner the same night; Glory, Status and Honour as a whole are to be reviewed at the end of the project), a named Disadvantage, and one Skill of a
kind; a monk's first Path grants one Kiho, a later one none (Core p. 246); every clause is checked at
load. 80/80 own checks, 3,524/3,524 in the full suite, byte-identical removal. Four retained harnesses
that pinned save format 3 were made conditional on the new step (test-only).

**This Engineering Scope's "Validation Test Suite" is met for these 18 Paths** (the dropdown stays
hidden until a School's Path is reachable, one School's Paths never appear for another, monk Paths
behave as before apart from the p. 246 ruling). **Next for 4.6:** the second release, the Core
Rulebook's other 9 Paths (magistrate, Legion and Champion Paths: Courtier Schools, Glory, appointments,
"any Rank" Paths) and more than one Path in one School (p. 246: each basic Rank replaced once; a later
Path is not a School Rank). Usage was 43% of the week at the merge.

**Confirmed the same night:** the owner's iPhone check of the first release passed **19 of 19** (the
seven Phase 0.7 Android checks still not run). Ruled in the checklist: Honor requirements read the
Honor block's Rank field; Glory, Status and Honour are reviewed as a whole at the end of the project.
**Proposed next, for approval:** Phase 4.6's second release.

## Phase 4.6's second release built — 1 October 2026 (night)

Approved by the owner at 45% of the week; built in the same fragment and folder as the first release
(the two are removed together), on branch `claude/phase-4-6-alternate-paths-r2`, **not merged**. The
Core Rulebook's other 9 Paths (pp. 256–257) and several Paths in one School. Engine additions: clauses
naming several School types and "any Rank" (the Champions; the player picks the Rank); Glory (the
Glory block's Rank field) and appointments (GM notes) as requirements; the Magistrates' Imperial Skill
waiver; a picker that adds and removes (the trunk's one-Path handler is dropped by swapping the control
for a copy); Core p. 246's "a later Path is not a School Rank" for Kiho Mastery, the Kiho cap, spells,
the casting breakdown and Mirumoto; the Topaz Champion keeping its Technique. 124/124 own checks,
3,568/3,568 in the full suite, 27/27 pinned variants, byte-identical removal of both releases. With all
27 Core Paths in, **Phase 4.6's Core scope is complete once confirmed**; about 109 Paths in the other
12 books remain for later releases.

**Confirmed the same night:** the owner's iPhone check of the second release passed **21 of 21**; all
27 Core Paths are in. **Proposed next, for approval:** Phase 4.7 (the Core Rulebook's 9 Advanced
Schools), after the owner's ruling on the Multiple Schools gate (recommended: follow Core p. 245, no
Advantage asked); or Phase 4.6's other books.

## Phase 4.6's third release built, and the audit — 1 October 2026 (late night)

On the owner's word at 51% of the week; built in the same fragment and folder (the three releases are
removed together), on branch `claude/phase-4-6-alternate-paths-r3`, **merged on the owner's word the same night**, before
the iPhone check. The other books'
175 Paths from 13 books: 136 can be taken; 39 ronin, Naga, peasant and geisha Paths are recorded only,
since no School in the sheet can take them. The owner's audit (`AUDIT.md`): every page of the 16 books
that says "Replaces:" or "Technique Rank:", every Path heading, Secrets of the Empire's School Index and
the 24 wiki pages of the sourcebook index; every Path in the owner's books is in, and thirteen come from
books the owner lacks (eleven from The Second City). The estimate of about 109 was low: the first
inventory missed some heading forms, and the audit found 21 Ronin Paths (Core pp. 234–235, Enemies of
the Empire pp. 200–205). Engine additions: family, Minor Clan (the Mantis left out), excepted-School and
Affinity clauses, Schools the sheet lacks recorded on the clause (Hiruma Scout, Akodo Tactical Master,
Kaiu Siege Master: candidates for Phase 4.7), Rank 6 Paths, and Skill-count, family, any-of Skill and
Advantage, Honor-ceiling and Path-held requirements. 175/175 own checks, 3,619/3,619 in the full suite,
44/44 pinned variants, byte-identical removal of all three releases. Merged (`7c01d0c`) and walked
headlessly on the live site: all 13 device checks hold. **Once confirmed, Phase 4.6 is complete for the
owner's books.** Proposed next, for approval: Phase 4.7 (the Core Rulebook's 9
Advanced Schools), after the ruling on the Multiple Schools gate.

## Reassessment after Phase 4.6 — 2 October 2026

The owner's check of Phase 4.6's third release passed **13 of 13** (the Android checks not run), so
**Phase 4.6 is complete for the owner's books**: 214 Paths, confirmed on the iPhone in three releases
(19/19, 21/21, 13/13). The owner asked for the next phase to be chosen regardless of whether it needs the
sourcebooks; the 16 PDFs are read directly in laptop sessions.

**Measured on 2 October (the evidence behind the order):**

- **Technique text.** 72 of the 338 School Technique names the libraries reference have no
  description of their own, and every one is in the **20 Minor Clan and Mantis Schools** (all five
  Techniques of most of them). 71 show the fallback text (the owner's test screenshots show it under
  the Usagi Bushi's and Yoritomo Courtier's Techniques); the 72nd, the Toku Bushi's Rank 4, shows a
  Path's text (below). **All 72 are found in the books** (Core Rulebook pp. 120–122 and 216–227, The
  Great Clans pp. 166–169, Secrets of the Empire p. 238): the sourcebook index located 65, and a search
  of the Core Rulebook's text on 2 October found the seven it missed: Voice of the Storm and Command the Winds (Core Rulebook pp. 120–121), Favor of the Sun (p. 121), The Kami's Whispers (p. 217), Guided by Fate (p. 218), Essence of Chikushudo (p. 220) and To Punish the Wicked (p. 224).
- **A defect from Phase 4.6's third release:** the Book of Air's Master of Games (a recorded-only
  ronin Path) and the Toku Bushi's Rank 4 Technique share the name "Forge Your Own Fate". The School's
  had no description, so the Path's text now shows on it. The only such collision. Phase 4.6's load
  check compares only described Techniques; it should cover every School Technique name.
- **Advanced Schools.** Secrets of the Empire's School Index lists 23 across the books (the Core
  Rulebook's 9 among them); the sheet has none. Of the index's 101 Basic Schools, two are missing: the
  Hiruma Scouts (Imperial Histories p. 147) and the Yotsu Bushi School (Imperial Histories p. 276); the
  rest are in the sheet, some under other names (the Yasuki Merchant is the sheet's Yasuki Courtier, the
  Fudoist Monk its Fudoist Order).
- **Advantages and Disadvantages.** The sheet holds 73 and 66. The owner's September prompt for a full
  sourcebook audit of missing ones ("Phase 4.5 — Full Sourcebook Audit for Missing Advantages &
  Disadvantages", an untracked Word file in `Versions/`) has not been run; Phase 4.5's audits covered
  configuring entries already in the catalogue, not entries the catalogue lacks.

**Proposed order (each needs the owner's approval):**

1. **Phase 6, first release: the missing School Technique text**, with the Toku Bushi fix folded in.
   Every player of a Minor Clan or Mantis School sees it; it is small, needs no ruling, and is the text
   Phase 6's synergy engine must have. Non-goals: the SynergyEngine itself (a later release of Phase 6),
   Void-cost fields (Hotei), automating any Technique's effect.
2. **Phase 4.7, Advanced Schools**, the Core Rulebook's 9 first (pp. 247–250), after the owner's ruling
   on the Multiple Schools gate (recommended: follow Core p. 245, which asks for no Advantage). Phase
   4.6's requirement engine (clauses, requirements, the School-keyed record and its format step) is
   reused. Then the other 14 by book, with the two missing Basic Schools.
3. **The full sourcebook audit of Advantages and Disadvantages** (Phase 4.5's unrun September
   prompt), audited as Phase 4.6's Paths were, then added by book: flat entries first, configured ones
   through Phase 4.5's machinery.
4. Then, by the owner's choice: Phase 6's SynergyEngine; 11.1 Export to PDF (no books, the largest
   engineering unknowns); 13 Library, then 14 Search; Phase 9's School flavour text as a light session;
   D06 Weakness and Hotei when ruled; 15 last.

**Alternatives considered:** Phase 4.7 first (a larger feature, but it waits on a ruling the owner can
give while 1 is built); the Advantages and Disadvantages audit first (its gap is not yet measured); 11.1
first (needs no books but carries the most engineering risk); the parked Rank 0 exploding-10s bug (the
owner parked it until the next change to dice rolling). The next-session kickoff is
`Versions/CLAUDE-SESSION-KICKOFF-NEXT-SESSION-2026-10-02.md`.

## Phase 6's first release built — 2 October 2026 (later)

The owner approved "the Technique text release with the Toku fix". Both layers are built on branch
`claude/phase-6-technique-text` and were merged to `main` on the owner's word the same day, before
the iPhone check (MANUAL-TESTS.md in Phase 6's folder). Usage: 66% → 77% of the week.

**The owner's rulings this session:**

1. Saved characters' Technique rows that still hold text the sheet wrote, now known to be wrong or
   missing, are rewritten on load; edited rows are never touched.
2. The Doji Courtier fix is included.
3. **Phase 4.7: an Advanced School requires the Multiple Schools Advantage** (the roadmap's scope,
   not Core p. 245's reading).

**Measured this session, before building:**

- **A second clash.** "The Gift of the Lady" is the Doji Courtier's Rank 5 (Core p.111) and the
  Hitomi Kikage Zumi Order's Rank 1 (Imperial Histories 1 p.215). The text list held the key twice,
  so a Rank 5 Doji Courtier read the monk's tattoo Technique.
- **The text is saved in each Technique row.** Text added later reaches only new characters unless
  saved rows are updated.
- **The sourcebook index's "not found" Techniques.** The index's seven are on Core pp.217, 218,
  220, 120, 121, 121 and 224, in the order Komori, Tonbo, Kitsune, Yoritomo Bushi, Yoritomo
  Courtier, Moshi and Chuda. The index's second hit for "The Eyes of the Emperor" (Core p.230) is the
  Miya Herald's "Eyes of the Emperor": a different name, and no clash.

**Built:**

- **BUGFIX — Technique Name Clashes:**
  - text per School for a shared name;
  - the Master of Games' Technique renamed;
  - a load check covering every School Technique and every shared name;
  - stale saved rows rewritten on load.
- **Phase 6's first release (Part G):** the 72 texts, in our own words with book and page. No text
  shares a run of 8 or more words with the book.

**QA:**

- The full suite passed **3,666/3,666**.
- The new harnesses read 26/26 and 21/21; on today's `main`, 13/26 and 9/21.
- The fix's 10 variants and Phase 6's 8 each turn their harness red exactly where pinned (discovery, then a pinned run), and each layer's two boundary builds (Phase 12's modes off, Phase 4.6 off) read fully green.
- Removing both layers restores `main`'s build byte for byte.

**Effect on the proposed order:**

- 4.7 is no longer blocked by a ruling. It still waits for the owner's approval after this release
  is merged and checked.
- The full sourcebook audit of Advantages and Disadvantages stays third.
- Phase 6's SynergyEngine can now read every School Technique's text. It remains a later choice.

## The Advantages and Disadvantages audit — 2 October 2026 (night)

The owner asked for the full sourcebook audit, building nothing (the third item of the 2 October
reassessment). Published as the doc [Advantages and Disadvantages — Sourcebook Audit](https://claude.ai/code/artifact/485b7ec0-c6cd-4c63-b9e6-3e5c4ecf74a6); the
repository copy is `Versions/PART I — Phase 4.5 Sourcebook Audit of Advantages and Disadvantages/AUDIT.md`, on branch `claude/adv-disadv-audit`.

- **The sheet holds all 131 of the Core Rulebook's entries plus 8 from supplements (139).** 44 have a
  picker; 89 only record cost and text.
- **65 entries are missing, all from supplements** (44 Advantages, 21 Disadvantages). 42 are usable by the
  sheet's characters; 23 are Naga or Nezumi only.
- **25 pickers are still needed** (9 existing, 16 missing), plus 4 options in existing pickers. **94
  entries could be automated** with existing machinery. **43 have Clan or School prices** the sheet does
  not apply.
- **Rulings asked:** Student of the Past, Trials of the Imperial City, Wanderer, and whether to add Naga,
  Nezumi or Emerald Empire Station entries; Weakness's rulings are still pending.

Nothing is built from it until the owner chooses. Its cheapest suggested slices are the shared Clan and
School price step (43 entries) and the untrained-Skill Rank 1 lift for Crab Hands, Crafty, Sage and
Sensation (Soul of Artistry's mechanism).

## Reassessment after the Advantages and Disadvantages audit — 2 October 2026 (night)

The owner's reading after the audit: **86% of the week** (+6). The owner asked for the next phase with
the biggest impact on overall progress, at the least cost. The build ledger, this roadmap and the
audit were reread.

**Measured (the evidence):**

- **The audit** (`Versions/PART I — Phase 4.5 Sourcebook Audit of Advantages and Disadvantages/AUDIT.md`):
  - 139 entries in the sheet, of which 89 record only their cost and text;
  - 65 missing (42 usable by the sheet's characters);
  - 25 pickers needed;
  - 94 entries could be automated with machinery the sheet has;
  - 43 have Clan or School prices: 39 in the sheet (38 Core and Uncentered) and 4 missing.
- **The price step is cheap in the code.**
  - Heart of Vengeance (4.5.16) already prices its row from the character's Clan, by rebinding
    `refreshAdvConfigControl`.
  - `refreshAllAdvConfigControls()`, called by `recalcAll()`, runs that for every row: added from the
    list, typed, loaded or imported.
  - The wizard's Advantages step reads the row's own `.en-cost`.
- **The parked Rank 0 exploding-10s bug** (trunk `rollSkill()` passes no `explode:false`) waits for "the
  next change to dice rolling". The untrained-Skill lift for Crab Hands, Crafty, Sage and Sensation
  (Soul of Artistry's wrapper) is that change, in the same code.
- **Allowance.**
  - About 11% of the week is left after this handoff. It resets on 7 October at about 02:00 BST.
  - A content release reusing the engine costs 5–9% with its docs. Phase 4.6 cost +7, then +5 (+1 for
    docs), then +9 (+6).
  - A01–A16's single-mechanism releases averaged about 2.5%, with lighter QA than now.

**Proposed order (each needs the owner's approval):**

1. **Phase 4.5.25, Clan and School prices.**
   - Prices 39 entries in the sheet; estimated at 5–8%; it fits this week.
   - No rules ruling needed.
   - Three defaults to confirm:
     - a cost typed by hand is kept and marked;
     - with several Schools, any School's type counts;
     - existing characters are re-priced when opened, before they are marked saved.
2. **Phase 4.5.26, untrained Skills.** The Rank 1 lift for the four entries, with the Rank 0 bug as its
   own BUGFIX layer on the owner's word. This week if the reading allows; otherwise first after the
   reset.
3. **Phase 4.7, the Core 9 Advanced Schools,** first after the 7 October reset. Then the other 14, and
   the Hiruma Scouts and Yotsu Bushi.
4. **The audit's automation, by mechanism, the most entries first.** Then the missing entries by book,
   each with its mechanism. Then the pickers.
5. **Then, as the owner chooses:**
   - Phase 6's SynergyEngine;
   - 11.1, sized by an iPhone Print test;
   - 13, then 14;
   - Phase 9's flavour text;
   - D06 and Hotei, once ruled;
   - 15 last.

**Principles behind the order:**

- Fit each release to the allowance that is left: unused allowance is lost at the reset, and a stopped
  release has to be re-read.
- Build mechanisms before the entries that use them.
- Bundle work that shares one code path.
- Ask for every ruling up front, in one batch.

**Alternatives considered:**

- 4.7 now: too large for what is left this week.
- Prices and the lift together: saves 2–3% of overhead, but over budget, and it separates the lift
  from the bug.
- The missing entries by book first: they would arrive record-only.
- Waiting for the reset: wastes the remaining allowance.

**The projection** is re-derived in the ledger's current update: about 2–4 weeks of allowance, most
likely 3. The scope of the audit's follow-ups is now the largest lever.

The next-session kickoff is `Versions/CLAUDE-SESSION-KICKOFF-NEXT-SESSION-2026-10-03.md`.

## Phase 4.5.25 built — 2 October 2026 (night, latest)

Approved by the owner with four rulings: a typed cost is kept and marked; **a Management visit is the
purchase** (prices provisional in Management, following every change in that visit, and fixed on
leaving it or finishing the wizard); every School held at that moment counts, never retroactively; a
save from before the release is priced once from its starting School and fixed.

Built on branch `claude/phase-4-5-25-clan-prices`, not merged. 40 entries priced: the audit's 38
picker-less Core entries, Friend of the Brotherhood (missed by the audit), and Uncentered (owner's
ruling: 2 for a Clan monk, a [Monk] School of a Clan; 4 for a Brotherhood monk; new purchases only).
Left out: Blackmail and Way of the Land (picker-owned; also missed by the audit). Owner's ruling:
[Artisan] is its own School type (Core p. 222). QA: own harness 45/45 (15/45 on main), 10 variants
pinned, full suite 3,711/3,711,
removal byte-identical to `033a0bf2…`. See `Versions/PART I — Phase 4.5.25 Clan and School Prices/README.md`.
Next: 4.5.26, untrained Skills, first after the 7 October reset.

## Phase 4.5.25 confirmed; projected length — 2 October 2026 (night, last)

Phase 4.5.25 was confirmed on the owner's iPhone (all checks passed) and merged. The week read 94%. The
ledger's current update re-derives the remaining work at about 160–300% of one week's allowance: most likely
about three more weeks from the 7 October reset (around the week of 28 October; range 21 October to early
November). **An estimate and a guide, not a fact**: the audit's chosen scope, the Library (13) and device
corrections are the largest uncertainties. Next: 4.5.26, untrained Skills, first after the reset.

## Reassessment after Phase 4.5.25 — 2 October 2026 (night, final; proposal, not implementation approval)

The owner asked again for the biggest impact on overall progress at the least cost. The week read 94%, so
nothing more is built before the 7 October reset.

**Proposed next: Phase 4.5.26, the dice-path entries.** It is one release of about 5–7%:

- the parked Rank 0 exploding-10s bug, as its own BUGFIX layer, on the owner's word;
- the Rank 1 lift for Crab Hands, Crafty, Sage and Sensation (Weapon, Low, Lore and Perform Skills; Soul of
  Artistry's wrapper);
- Gaijin Name: each die explodes once on a Social Skill roll (Core p. 159).

All three change the same exploding-dice code. Gaijin Name was measured this session, from the Core PDF.

**Then:** Phase 4.7's three releases (the Core 9 first); then the audit by mechanism (roll-preview ticks
first), after the owner rules on the audit's scope. That ruling is the largest free saving (10–15%).

The projection in the ledger stands: about three more weeks from the reset. It is an estimate. Kickoff:
`Versions/CLAUDE-SESSION-KICKOFF-NEXT-SESSION-2026-10-07.md`.


## Dice entries merged and deployed — 3 October 2026 (Codex)

The owner approved continuing after the independent kickoff assessment. The
separate Rank 0 explosion fix and Phase 4.5.26 implement the five printed rules
on `codex/phase-4-5-26-dice-entries`. Both untrained attack routes and existing
rerolls are included. Focused checks: 19/19 and 110/110; pinned variants and
boundaries pass. Full suite **3,840/3,840**; no retained harness changed. Both
removal orders restore main byte for byte. Structural inventory and phone/desktop
layouts verified. Merged on the owner's word at `72523fe`; live checks 129/129.
The owner reports the checklist passed on Windows, 3 October, supported by 15
screenshots reviewed without a discrepancy. The owner confirmed Windows-only
testing. The iPhone checklist remains Not run; see OWNER-TEST-REVIEW.md.
The owner accepts this Windows pass as sufficient to proceed. The remaining
iPhone visual/layout check is non-blocking; Phase 4.7's Core nine-school release
is now authorized. Do not infer an iPhone pass.
Use the dice-entry folder's combined runner. See its README and ROLLBACK.md.

Next proposed: Core's nine Advanced Schools, then the other two Phase 4.7 releases
together; then the audit by mechanism, the nine situational preview entries first
after scope rulings. No additional rules ruling was needed for this dice release.
The latest ledger re-derives the projection: prior rows total 156–300 historical
Claude points; using complete delivery cost for Advanced Schools and contingency
gives 166–320 provisionally. This is not a Codex usage forecast or a deadline.
The audit snapshot and historical amendments remain historical evidence; they do
not override the latest delivered/built/confirmed status above.


## Remaining Phase 4.7 releases — 5 October 2026

The owner authorized the remaining Phase 4.7 work. Two separate removable releases
add fourteen supplemental Advanced School records and the missing Hiruma Scout
and Yotsu Bushi Basic Schools. Both releases were merged to main on the owner's instruction on 5 October
at `d39348a` (supplemental commit `f9e3b88`), and both pull requests are merged.
Live deployment was verified on 6 October: exact committed HTML plus the PWA
head, service worker and published assets match; **156/156 supplemental and
38/38 Basic checks** pass against the downloaded live page. Evidence:
`PART I — Phase 4.7.2 Missing Basic Schools/qa/live-verification.json`.

Thirteen supplemental entries support current human characters. Nezumi Berserkers
is recorded but unavailable because the sheet has no Nezumi character model.
The full catalogue has 23 Advanced School records, 22 playable with the current
model, and 69 source-cited Technique references. Technique effects remain manual.
The two Basic Schools add ten more Technique references and normal starting
packages; no outfit is invented for Hiruma Scout. Tiger's Yotsu is labelled with
its Heroes of Rokugan setting and does not replace canonical Ronin Yotsu.

The supplemental gate checks now handle prior qualifying Shugenja training,
Void casting only with Ishiken-Do, distinct Ring/Weapon counts, configured Allies
and Great Potential, and actual Inquisitor's Strike possession. Kakita Artisan
training requires an earned rank. Five existing Hiruma Scout Path clauses now
resolve. Akodo Tactical Master's Advanced-rank replacement Path remains outside
the existing Basic-rank Path interface; this boundary and Nezumi support must
not be described as completed playable functionality.

**Verified 5 October:** full combined suite **4,230/4,230**; supplemental **156/156**, Basic **38/38**, dependency checks **189/189**, and all 16 mutation variants match their reviewed pins. Each remover has 23 passing fixtures and one Windows symlink skip. Both removal orders restore main exactly; retained suites pass with either release removed. Build, ownership and structural checks pass. See each release’s qa/final-verification.json. The full runner is the Missing Basic Schools release's
qa/current-suite-runner.js. Worked normal and fringe cases are in each new
release's MANUAL-TESTS.md. The owner's 6 October report and its exceptions
are recorded below; automated narrow-view checks are not an iPhone pass.

**Owner ruling: FT-07, Scorpion Instigator's four Blackmail purchases, is deferred
to Phase 15 or beyond.** All other FT-01–FT-08 feedback stays recorded for final
review. The intermittent Spell Slots issue was observed in ChatGPT's Windows
preview/file explorer; the earlier Safari issue is resolved, and a shared cause
is unconfirmed. No feedback feature has been silently implemented here.

Next proposed work remains the audit's nine situational roll-preview entries,
after its scope rulings. Do not move to that work merely because this catalogue
is built. The published Claude ledger has not been refreshed; preserve its saved
ticks before any future publication. Account-wide Codex usage on this resumption
was 36% weekly / 29% five-hour used; it is not a clean release cost or comparable
to the historical Claude allowance projection. After final verification the account
read 51% weekly / 23% five-hour used; the five-hour window changed during the work.

## Phase 4.7 test feedback — 6 October 2026

### Owner test feedback — 6 October 2026

The owner reports that the other Phase 4.7 tests worked as described, with these
qualifications. The device/browser for this report was not specified; do not infer
an iPhone pass or turn the aggregate report into evidence for every individual case.

- **Minor Clan Defender: confirmed eligibility defect.** An unconfigured Paragon
  qualified in the deployed release. The correction requires a chosen, valid Paragon tenet; any of
  the seven virtues is acceptable. This is a focused corrective follow-up, separate
  from the deferred reviews below. Retest blank/cancelled configuration, a valid
  Compassion choice, and save/reopen. Correction work is on
  codex/fix-minor-defender-paragon; merged and verified live on 7 October.
- **Imperial Scion / test 2: owner reports pass.** Include its fractional Status
  threshold and the distinction between Rank and Points in the existing final
  Glory/Honor/Status review (FT-09); preserve current behavior meanwhile.
- **Kobune Captain / test 3: owner reports pass.** Keep the current gate. Review
  whether a non-Mantis character's appointment is adequately represented by the
  narrative confirmation, or needs a Clan/GM-exception rule, after the entire
  project (FT-10). The owner's setting concern is a review request, not a new rule.
- **Kolat Assassin and Legion of Two Thousand: reruns passed on 7 October.** The
  owner had trouble following the earlier brief instructions on 6 October, then
  confirmed both worked after using the expanded sections 9a and 9b. The earlier
  report was a request for clearer instructions, not a reported functional failure.

### Owner functional retests confirmed — 7 October 2026

The owner explicitly reran and confirmed all three follow-ups work as expected:

- **Test 1 — Minor Clan Defender / configured Paragon: Pass (owner report).**
- **Test 9a — Kolat Assassin: Pass (owner report).**
- **Test 9b — Legion of Two Thousand: Pass (owner report).**

These three functional follow-ups are closed. With the earlier report that the
other tests passed, the delivered Phase 4.7 scope is owner-confirmed. Device and
browser were not specified; no iPhone visual/layout pass is inferred.
FT-07 Blackmail remains deferred to Phase 15 or beyond; FT-09 Honor/Glory/Status
and FT-10 Kobune Captain remain end-of-project reviews. Nezumi is recorded-only,
Advanced-rank Path replacement is unsupported, and Technique effects remain
manual. This confirmation does not expand those delivered boundaries or approve
implementation of the next audit phase.

### Paragon correction verified — 7 October 2026

Minor Clan Defender now requires a Paragon with a confirmed, valid Bushido tenet
for new entry. Any of the seven tenets qualifies; merely adding the Advantage or
cancelling its configuration does not. Existing Advanced School records, earned
ranks and saved Techniques are preserved. This is a separately removable fix in
BUGFIX — Minor Clan Defender Paragon Gate. Kobune Captain and the Honor/Glory/Status behavior remain unchanged.

Full corrected suite **4,262/4,262**; actual scratch removal restores the exact previous build and all **4,230/4,230** retained checks pass. Focused checks **32/32**, dependency checks **40/40**, retained dependency checks **189/189**, five pinned mutation variants, and ownership checks pass. Removal fixtures: 20 pass, one Windows symlink skip.

The correction was merged to main on 7 October at 9dc8d01 (PR #7). Live
deployment is verified: **226/226 focused checks** on the served page, exact
committed source plus PWA head/assets, and service-worker build 77e83cad44e77520.
See the fix's qa/live-verification.json. The owner confirmed the three functional retests on 7 October (above).
Latest full runner: this fix's qa/current-suite-runner.js; detailed evidence is in
qa/final-verification.json and qa/regression-verification.json. The prior merged
release's live verification (194/194, 6 October) remains historical evidence for
d39348a. Owner functional retests passed on 7 October; iPhone visual checks remain unconfirmed.

## Phase 4.5.27 and the revised build order — 7 October 2026 (Claude)

**The owner approved the assessment "all as recommended" on 7 October 2026.** That adopts the
revised build order below, approves Phase 4.5.27 as scoped, and takes three rulings: Imperial
Scribe's Calligraphy Free Raise shown as a no-dice "Free Raise available" line; Balance adding only
its own +1k0, with a reminder to add Honor Rank; Balance hidden while Failure of Bushido is the
Honor tenet.

**Phase 4.5.27 Situational Roll Entries (Part I)** is built, verified, merged to `main` on the owner's word at `86e6d49` and live (7 October 2026; live focused checks 271/271; the owner's checklist, run the same day on Windows with 9.1/9.2 on the iPhone: 31 Pass, 2 Fail, both answered by Phase 4.5.28 below). Nine Advantages that only recorded
their cost and text — Balance, Clear Thinker, Dangerous Beauty, Heartless, Imperial Scribe, Imperial
Spouse, Irreproachable, Precise Memory and Wary — are offered as per-roll ticks through the 4.5.15
registry, each only where the book's roll type fits, unticked every roll and never saved. Rules read
from the PDFs (Core pp.146–155, The Great Clans p.136, Imperial Histories p.67). Imperial Spouse's
+0.5 Status and Imperial Scribe's requirements (Status 2+, Calligraphy 4+) wait for the Glory,
Status and Honour review; Advantages granted by Techniques stay manual. QA: own harness 127/127 (17/63 on `b414423`); full suite 4,389/4,389; scratch removal restores `b6b8bc00…` exactly with 4,262/4,262 retained; 12 pinned variants as expected. See
`Versions/PART I — Phase 4.5.27 Situational Roll Entries/README.md`.

**Revised build order (adopted 7 October 2026).** Each step still needs its own approval; none
starts automatically.

| Order | Work | Why it sits here |
|---|---|---|
| 1 | 4.5.27 Situational Roll Entries | Done above: one data table on a registry five providers already use |
| 2 | Wound entries: Strength of the Earth, Low Pain Threshold, Permanent Wound, Bad Health | The sheet already prints a Wound penalty on every roll, and for these characters the number is wrong. Two only adjust the penalty; two move the Wound Rank thresholds. The penalty itself must change, or Dark Paragon's Determination (which cancels the raw penalty) over-corrects **Built 7 October as Phase 4.5.29 (see the newest amendment).** |
| 3 | Automatic modifiers needing no choice: Silent, Prodigy, Bad Eyesight, Disturbing Countenance (Voice and Anachronism if their scope reads cleanly) | Small, always-on. Narrowed from the earlier "automatic bonuses and TN adjustments": Lame, Missing Limb and Disbeliever are situational or need a picker, and Blind is large **Built 7 October as Phase 4.5.30, Voice and Anachronism included (see the newest amendment).** |
| 4 | Phase 14 Search, first release | Phase 14 allows search before 13 (only the book link needs 13). A new screen: it needs design rulings and an iPhone layout pass; Items and Monsters have no catalogue yet |
| 5 | The rest of the audit, after the owner's scope ruling | Damage entries (Large, Small, Hands of Stone) first **Taken before row 4 on 8 October (owner: "proceed as recommended"): 22 entries built as Phases 4.5.31 and 4.5.32 (see below). Left: the Void trio (Daredevil, Touch of the Void, Momoku), the Glory, Status and Honour group (end-of-project review) and the uncatalogued entries.** |
| 6 | Reassess 11.1, 13 and Phase 6 with evidence | The owner's quick ⋯ → Print test on the iPhone still sizes 11.1 |
| 7 | Flavour text, the audit log, D06 and Hotei once ruled, end-of-project reviews (now including the resist entries' clutter, parked 7 October); Phase 15 last | Unchanged |

**Discrepancies corrected the same day:** Phase 14's dependency on 13 (build-order row 23, the
status row and the ledgers' Ahead table) now matches Phase 14's own text; the Phase 4.5 status row
no longer calls 4.5.26's iPhone check owed (the owner accepted Windows on 3 October). The 2 October
audit's counts predate 4.5.25 and 4.5.26: about 84 entries still record only cost and text, about
45 of them buildable with existing machinery (excluding the Status-review group, Weakness and the
Initiative entries).

## Phase 4.5.28 and a parked review — 7 October 2026 (Claude)

The owner's checklist for 4.5.27 passed 31 of 33. The two Fails, and the rulings taken on them, are
**Phase 4.5.28 Situational Entry Buttons and Gates (Part I)**, built on
`claude/phase-4-5-28-situational-buttons`, merged to `main` on the owner's word at `ec7f42a` and live
(7 October 2026; live focused checks 285/285; the owner's checklist is Not run):

- **Wary:** one **Spot ambush** button on its row opens the one roll the book names (Investigation
  (Notice) / Perception against Stealth (Ambush) / Agility, Core p.155) with +1k1 applied (first
  shipped as a pre-ticked option; corrected after the owner's checklist, 7 October); Wary is a tick on
  no roll. The Notice Emphasis keeps its usual re-roll of 1s and is not required (owner, 7 October).
- **Precise Memory:** a **Recall** button opens an Intelligence Trait Roll with +1k1 applied as a
  modifier, not a tick; no longer offered on ordinary Intelligence rolls.
- **Imperial Scribe** (Status 2+, Calligraphy 4+) and **Sacrosanct** (Honor 6.0+): greyed out in the
  Advantage picker with the requirement (Feature 4.5.5's standard), and explained on the row; an
  unqualified Imperial Scribe offers no +1k0 or Free Raise. This brings Imperial Scribe's requirement
  forward from the Glory, Status and Honour review, on the owner's word. Nothing is repriced.

One script, one stylesheet and one seam block; a hard dependency on 4.5.27, and soft ones on 4.5.15
and 4.5.5. See `Versions/PART I — Phase 4.5.28 Situational Entry Buttons and Gates/README.md`.

**Parked for Phase 15 or the end of the project (the owner, 7 October): the resist entries.**
Balance, Clear Thinker, Heartless and Irreproachable are offered on every Skill, Trait, Ring and
dice-tray roll, because the sheet cannot tell which roll is a resistance. The code works; the review is
about clutter. Options to weigh then: fold them into one closed "Resisting?" line that shows what is
being resisted and the possible bonuses; limit each to the rolls the books use for resisting (needs
every entry checked against the books); or a badge on the row (such as "Resist Temptation") that opens
a dedicated roll, as Wary's button now does. Added to build-order row 7's end-of-project reviews.

**Device corrections, 7 October:** the owner's checklist (21 Pass, 1 Not run; Test 6 on the iPhone)
found the Wary tick redundant and the "Not in effect" line not following a typed Calligraphy Rank (the
Skills table's listeners call the trunk's recalc directly). Both corrected in the release's own
fragment, with Honor's and Status's boxes now watched too; full suite 4,450/4,450; merged at `8637672`
and live (282/282); **the owner's re-test passed 9 of 9 (7 October): Phase 4.5.28 is complete.**

The revised build order is otherwise unchanged: row 2 (the wound entries) is next, on approval.

## Phases 4.5.29 and 4.5.30 — 7 October 2026 (Claude)

The owner approved the reassessment as recommended: build-order rows 2 and 3, built together so both share
one device check, with Storytelling added for Voice.

- **Phase 4.5.29 Wound Entries (Part I):** Strength of the Earth (each rank's penalty 3 lower, never below
  none), Low Pain Threshold (5 higher on every penalised rank; Healthy stays at none; both stack), Bad Health
  (Earth one lower for the Wound Ranks, never below 1; disease is a row reminder) and Permanent Wound (Healthy
  always full). Built **extra-safe** at the owner's request, because the wound core may change at the end of
  the project: it does no wound arithmetic, only adjusts what the core's three wound functions return, under a
  contract written at the top of its fragment; two FUTURE CORE variants (the book's Wound Ranks; the penalty as
  a TN increase) pass its whole harness, and removing it leaves the wound core files byte-identical.
- **Phase 4.5.30 Automatic Roll Entries (Part I):** Silent, Prodigy, Voice (Song, Oratory, Storytelling), Bad
  Eyesight, Disturbing Countenance and Anachronism, always on; TN +5 is reported as −5 to the total.
- **Finding for the end-of-project review:** Core p.82 gives Healthy **Earth × 5** Wounds and the other ranks the
  campaign's Earth multiplier (×2 by default); the sheet gives Healthy Earth × 2 and each later rank Earth × 1 more.
  Recorded with the Glory, Status and Honour review items; nothing changed.

Both are merged on the owner's word at `eafb227` and live (157/157 focused checks; checklist walk 21/21); the owner's checklist is Not run. Next in the revised build order:
row 4, Phase 14 Search's first release, on approval.

## Phases 4.5.31 and 4.5.32 — 8 October 2026 (Claude)

The owner approved the next-phase assessment as recommended: the audit sweep (build-order row 5) ahead of
Phase 14 Search, as two releases sharing one device check, with two rulings: Disbeliever is an unticked tick
on the seven Social Skill rolls ("A shugenja or monk is involved"), and Void spells need Ishiken-Do.

- **Phase 4.5.31 Checks and Conditions (Part I), 13 entries:** check buttons for Brash (TN 25 adding the
  Honor Rank, not with Failure of Bushido's Honor tenet), Can't Lie, Contrary (the GM's TN), Epilepsy (avoid
  TN 15, end TN 10), Overconfident (Perception TN 20), Rumormonger (TN 5 × Glory) and Soft-Hearted; unticked
  ticks for Lame (Agility rolls), Missing Limb (the chosen limb, every roll but damage) and Disbeliever;
  switches for Lost Love (TN +5 until a Void Point is spent) and Soft-Hearted's guilt (TN +10); Blind's attack
  penalties and Armor TN (Reflexes + 5, under a contract); Ishiken-Do Shugenja only. **Void spells:** greyed in
  the spell picker and the creation wizard without Ishiken-Do; one already on a character is flagged by the
  casting report, never blocked; scrolls untouched; Universal spells were already never cast as Void here.
- **Phase 4.5.32 Damage, Sessions and XP (Part I), 9 entries:** Hands of Stone, Large and Small in the damage
  dice (Large and Small exclusive); Great Destiny and Dark Fate (Use: 1 Wound from death, once a session);
  Haunted (one GM-chosen roll at −1k1 while the ancestor is angry); Enlightened (Void 2 XP less a Rank), Obtuse
  (High Skills other than Investigation and Medicine double), Blissful Betrothal (Gentry, Kharmic Tie to the
  spouse, Social Position and Wealthy 2 less, never below 1). Every core adjustment is under a contract written
  at the top of its fragment, to 4.5.29's standard, so a later change to damage, Wounds or XP is followed.

QA: 4.5.31 own 101/101, 4.5.32 own 69/69; full suite **4,706/4,706**; each removal restores the build before it
byte-identical. Merged at `e93f5e5` and live (211/211; checklist walk 32/32).

**Owner's check, 8 October (evening): all 35 Pass** on the iPhone and on Windows (Chrome): the 32 checks and the
three iPhone looks still owed by 4.5.29 (W4.2), 4.5.30 (A9) and Phase 4.7, which are now confirmed. **Phases
4.5.31 and 4.5.32 are complete.** The owner's cosmetic notes are FT-11 to FT-14 under Deferred and declined.
Open, for the owner: Blind's Armor TN is right (Reflexes + 5) but nothing beside the number says why; a one-line
note is recommended, shipped with the next build as its own small removable correction, or parked for Phase 15.
Next, on approval: build-order row 4, Phase 14 Search's first release (design rulings first), or the Void trio.

## Reassessment after Phases 4.5.31 and 4.5.32 — 9 October 2026 (Claude; proposal, not implementation approval)

The owner asked for a reassessment aimed at the biggest impact on overall progress, in the most efficient way, at
48% of the week (the week resets 14 October). **Proposed next: build-order row 4, Phase 14 Search's first release**:
one entry point, a full-screen overlay, type-ahead across the catalogues that exist (Skills, Advantages,
Disadvantages, Schools of every kind, Alternate Paths, School Techniques, kata, kiho, spells, weapons, families and
Clans, Ancestors), category chips, and a read-only detail view with book and page. Facets, the Library link, Items,
Monsters and adding from results wait. It is the one remaining feature every player uses every session, it reuses
the catalogues and the info pop-up, and it needs no book reading.

**Then:** 11.1 if the owner's free iPhone Print test says it is small; the 42 usable supplement entries the catalogue
lacks, by mechanism, with the Void trio and the Initiative entries (Quick, Leadership) folded in, after the scope
rulings; then reassess Phase 6, Phase 9, Phase 13 (with Search's book link and facets) and the audit log; D06 and
Hotei once ruled; the end-of-project reviews; Phase 15 last. **Remaining work, estimated: about 140–260 Claude
weekly points (roughly 1.5 to 2.7 weeks).** The evidence for batching (points per entry fell from about 1.0 to
about 0.6 when two releases shared one cycle) and for starting a fresh session per cycle (this session's context
reached about 790,000 tokens and the 5-hour window ran out once) is in the ledger.

The next session starts from `Versions/CLAUDE-SESSION-KICKOFF-NEXT-SESSION-2026-10-09.md`, which asks it to do its
own assessment of cost and of the remaining roadmap, draw its own conclusions, and give its reasons wherever its
proposal differs from this one. Nothing is approved.

## Phase 14 Search, Phases 4.5.33 and 4.5.34 — 9 October 2026 (Claude)

The owner approved the 9 October assessment "as recommended", with requirements for Search: its logic isolated and
UI-agnostic behind a clean interface, the page replaceable, Search as its own page in the app's tab layout, comments
short and functional, integration points marked. Built and verified on stacked branches, then **merged on the owner's
word** (fast-forward to `5b3543d`) and live: focused checks 110/110 on the served page, checklist walk 21/21; the
owner's checklist: https://claude.ai/code/artifact/34899d86-5be2-49aa-9734-689569e3cb1f (Not run).

- **Phase 14 Search, first release (Part K):** the Characters screen's Search tab (Phase 11's navigation shell, as
  this phase's Dependencies name) and the first item of the ⋯ menu; type-ahead over the 13 catalogues (1,493
  entries); each category its own page; a read-only detail with book and page where held. Left for later releases:
  per-category facets, the remaining page references (Skills, weapons, kata, kiho, spells, Schools), the Library link
  (Phase 13), Items and Monsters (no catalogue), adding from results.
- **Phase 4.5.33 Void and Initiative Entries (Part I):** Daredevil, Touch of the Void, Momoku, Quick, Leadership, with
  the owner's readings (no stacking of Daredevil and Touch of the Void; Momoku closes the Void card; Quick stacks each
  Round not acting first; Leadership only rolls for an ally). With it, every Core Rulebook entry the sheet can act on
  without a ruling is automated (Weakness and the Glory, Status and Honour group aside).
- **Phase 4.5.34 Blind's Armor TN Note (Part I):** the owner's C11 call, as recommended.

QA: full suite 4,816/4,816; each removal restores the build before it byte for byte. **Remaining estimate (9 October):
about 120–270 Claude weekly points**, about 100 of that range set by five scope rulings (Phase 6's engine, supplement
depth, Hotei, the Library's scope, the end reviews). Next, after the device check: 11.1 if the owner's iPhone ⋯ →
Print test says it is small, with Search's second release (page references, facets); then the supplement entries
after the scope rulings.

## The owner's check and rulings; the next kickoff — 9 October 2026 (Claude)

The owner's check of Phases 14, 4.5.33 and 4.5.34: **18 Pass, 2 Fail** (S9, the Characters screen's top bar scrolling away
on the iPhone; S11, ⋯ → Search losing the open entry and Search not always visible). Notes parked as FT-15 to FT-20.
**Rulings, 9 October:** fix S9 and S11 as recommended; Touch of the Void's Willpower roll (TN 30) opens by itself after
every Void Point spent; an Initiative Score line on the Combat card that Quick changes until Reset rounds; **an app bar
(Sheet · Characters · Library · Search) built now, at the top, completely ring-fenced** so its position or look can change,
or the whole bar be removed, with no wider knock-on; spell grouping stays in Search's second release. Suggested homes: a
`BUGFIX — Characters Screen Top Bar`, device corrections in Phases 14 and 4.5.33, **Phase 4.5.35 Initiative Score** and
**Phase 11.3 App Bar** (Part K; Phase 11 owns the navigation shell). The next session starts from
`Versions/CLAUDE-SESSION-KICKOFF-CORRECTIONS-AND-APP-BAR-2026-10-09.md`, which carries this approval.

## Corrections and the App Bar — 9 October 2026 (Claude; built, awaiting the owner's word to merge)

Two phase numbers added, stable from now on: **Phase 11.3 App Bar (Part K)** — one app-level bar on every screen (Sheet ·
Characters · Library · Search), at the top, ring-fenced so its position (one setting) or look can change, or the bar be
removed, with no wider knock-on; Phase 11 owns the navigation shell. **Phase 4.5.35 Initiative Score (Part I)** — the
Initiative Score kept and shown (Combat card, Quick Access, Quick's row): the last roll or a typed total, with Quick's,
Void's and Center's bonuses as they stand now, until Reset rounds. Also built: Phase 14's and Phase 4.5.33's device
corrections (S11; Search's side of S9; V2, Touch of the Void's roll opening by itself) and `BUGFIX — Characters Screen Top
Bar` (S9). Full suite 4,912/4,912; each removal restores the build before it byte for byte. FT-15 to FT-20 stay parked;
spell grouping stays in Search's second release.

## Reassessment at 80% of the week — 9 October 2026 (Claude; proposal, not implementation approval)

The corrections and the app bar cost about 13 points; the week is at 80% and resets on 14 October. What is left, estimated:

| Work left | Points | Needs first |
|---|---:|---|
| Search's second release: facets (spells by Element, then Mastery, then A to Z; Schools by Clan and kind; Techniques by School and Rank; Advantages by type and cost; weapons by Skill) | 5–8 | Nothing |
| Search's remaining page references (Skills, weapons, kata, kiho, spells, most Schools) | 4–10 | The books (the sourcebook index helps) |
| 11.1 Export to PDF | 3–15 | Your free iPhone ⋯ → Print test |
| The supplement entries the audit found missing (about 42), by mechanism, with their pickers | 15–30 | Your scope rulings |
| D06 Weakness and Hotei | 5–15 | Your rulings |
| Phase 6's SynergyEngine | 15–30 | A scope ruling |
| Phase 9's School flavour text (also FT-16, fuller Search details) | 8–15 | The books |
| Phase 13 Library | 20–40 | A scope ruling; the least certain row |
| Phase 7's audit log | 5–10 | Your ruling: later |
| Parked backlog (FT-11 to FT-24) and device corrections | 10–20 | Phase 15, mostly |
| End-of-project reviews (Glory, Status and Honour; the wound core; resist clutter; +1k1 roll types; Manage as a screen; Print on the list) | 5–15 | Review first |
| 15, the UI consistency pass (last) | 15–25 | Audit first |
| **Total** | **about 110–230** | 1.1 to 2.3 weeks of allowance |

**Proposed next: Phase 14 Search's second release, part one, the facets** (spells grouped by Element, then Mastery, then A to
Z, FT-15; filters where the catalogues already hold the data), about 5–8 points; with **11.1 Export to PDF** in the same cycle
if the owner's free iPhone Print test passes (about 3). The page references and flavour text wait for book reading at the
start of a week; the supplement entries, the SynergyEngine and the Library wait for rulings and a fuller week.

**Approved by the owner, 9 October** ("I approve"): Phase 14.1 Search Facets (Part K; the number is added from now on),
with 11.1 if the Print test passes. The next session starts from `Versions/CLAUDE-SESSION-KICKOFF-SEARCH-FACETS-2026-10-09.md`, which carries the approval.

## Phase 14.1 Search Facets; the Print test — 9 October 2026 (Claude)

**Phase 14.1 Search Facets (Part K)** built from `CLAUDE-SESSION-KICKOFF-SEARCH-FACETS-2026-10-09.md` (the owner's approval
of 9 October), on branch `claude/phase-14-1-search-facets`, not merged. Its section is above, after Phase 14. The filters are
dropdowns rather than chips (measured at 390px: Kiho's 15 chips would take about 250px; the dropdowns take 96px), each option
with its live count. Spells group while browsing; typed text keeps Search's ranking.
Full suite 4,970/4,970; removing it restores `main`'s build (`c951c9a3…`) byte for byte, with 4,912/4,912 retained.
**Merged on the owner's word** (9 October, 23:43 UTC) **and live** (145/145 on the served page; the checklist walked live
14/14). Owner checklist: https://claude.ai/code/artifact/63217cd0-b0b3-417a-95e4-864acb6e4743.

**The owner's Print test failed (9 October)**, so **Phase 11.1 Export to PDF waits for next week**, and the line of 24
September ("must not rely on `window.print()` inside the installed web app") stands. On the iPhone, ⋯ → Print → Share →
Save to Files gave a 7-page A4 PDF holding every section's text, but almost all of it prints faded to near-invisible on
the cream card (only the Rings row reads), and some glyphs map wrongly ("0TH EDITION" for 4th; "fi" lost). Next week's
choice: first see whether the print stylesheet causes the fading (a small fix would make the browser path usable), or
build the client-side PDF library (up to 15 points).

## The Skill-Trait audit; BUGFIX — Skill Traits approved — 10 October 2026 (Claude)

At the owner's request, the sheet's 44 Skills were checked against all 16 books (`Versions/AUDIT — Skill Traits/AUDIT.md`;
the doc https://claude.ai/code/artifact/04fd60a2-c230-4827-8942-4ef186f8061d). 40 match. Intimidation is Awareness (Core Rulebook p.144), not Willpower; Perform and Games give each
sub-skill its own Trait (Core pp.137, 136); Craft varies (p.143). **Approved 10 October**, with the owner's three rulings
(old Traits corrected when a character opens, other Traits left; Craft keeps Awareness with a note; FT-28 parked): a
small removable correction, **BUGFIX — Skill Traits** (not a roadmap phase; its own BUGFIX folder), about 3–5 points. The
next session starts from `Versions/CLAUDE-SESSION-KICKOFF-SKILL-TRAITS-2026-10-10.md`, after the weekly reset.

## Why the printed PDF fades: diagnosed — 10 October 2026 (Claude)

Diagnosis only, from `CLAUDE-SESSION-KICKOFF-PRINT-DIAGNOSIS-2026-10-10.md`; nothing built, nothing in `src/` changed.

**The cause is one print rule.** The print block of the circular Rings layout (Part D Feature 2, now
`src/css/40-rings-circular.css`) sets `body.car-active .car-page .rings > .ring-card{ position: static !important; }` to
put the five cards back in a row. Each ring card paints two layers with `position:absolute; inset:0`
(`10-sheet-base.css`): `::before`, the element-symbol watermark, and `::after`, a parchment wash
`rgba(247,241,226,.74)`. Both rely on the card being their containing block. Once the card is static (and `.rings`
too), no positioned ancestor is left, so all five washes cover the whole sheet. Only the ring cards' own content
(`.ring-card > *`, `z-index:2`) sits above them, which is why the Rings row was the one thing that read.

**Evidence.**
- **The owner's PDF** (iOS 26.6.2, Quartz; 7 pages, A4). After all the text, every page fills one rounded rectangle
  the size of the whole sheet (793 × 7,309 CSS px, 10px corners) in #F7F1E2 at fill alpha 0.7412, five times over.
  0.2588⁵ leaves about 0.1% of the ink showing: the text measures RGB 246,240,225 on a ground of 247,241,226. The
  text itself is drawn in black, and the print styles underneath (white sections, #999 borders) were working.
- **The same PDF with only that alpha set to 0** (a scratch copy): all 7 pages read, with every section in place.
- **Headless Chromium** (print media, A4, backgrounds on, as iOS prints them), on the build of `main` at `16a67d0`
  (3,785,747 bytes, the size served on 9 October) with `Sairyu_.l5r` imported. All five ring cards compute
  `position: static`. Chromium anchors the washes to the first page, so page 1 of 5 fades; Safari stretched them
  over every page. The live site could not be loaded from the cloud container (the network policy refuses
  `l5r-character-sheet-creator.pages.dev`), so the build Cloudflare runs (`python3 build.py`) was rendered instead.
- **A scratch fix**: `position: relative !important; inset: auto !important;` on that print rule. `inset:auto` is
  needed because from 600px up the circular layout gives each card `top:50%; left:50%`, which `static` ignored and
  `relative` would apply; the first try without it moved the cards over the Skills table. With it, Chromium prints
  5 of 5 pages legibly, and the Rings row stays in place with each element icon inside its own card, as on screen.
  The fix was not committed.

**Ruled out by measurement:** ink colours, `opacity` on cards, the clan-mon watermark, dark-mode or Clan theme
colours (the PDF draws the text in black), and `print-color-adjust`, which the sheet does not use.

**The glyphs are right on paper.** At 200 dpi, "4TH EDITION", "Benefit" and "Outfit" print correctly. iOS embeds the
EB Garamond and Shippori Mincho subsets in MacRoman encoding with no Unicode map, so only text copied or searched
out of the PDF comes out as "0TH" or "Bene!t". This is cosmetic and is not fixed from the page (turning ligatures off
in print might keep "fi" searchable).

**What it means for 11.1.** The browser's print path works on the iPhone in the installed app: it opened the print
sheet and produced the PDF, and with the wash gone that PDF holds every section legibly on A4. So 11.1 can use it on
the iPhone, **about 3 points**:
- the fix as its own removable BUGFIX folder (about 1 point), with a check that each ring card contains its own
  layers under print media, proven red on `main`;
- Export to PDF in the per-character menu, calling print with that character open;
- the print polish seen on the way, not yet investigated. The Clan & School pickers print "Crab / Hida / Hida Bushi"
  on a Crane character whose Identity says Crane / Kakita (in both renders); they probably want hiding on paper.
  On the iPhone one Identity label runs into the field above it.

The client-side PDF library (up to 15 points) is needed only if the Android app must print: its WebView is not
expected to answer `window.print()` without native code (not tested). On this evidence, the line of 24 September
("must not rely on `window.print()` inside the installed web app") can be relaxed for the iPhone. That is the owner's
call.

**The owner's ruling, later on 10 October: no element symbols on paper.** The owner saw them in the PDF with the wash
removed. There the five escaped symbols, each blown up to the sheet's full width and stacked at its midpoint, show as
an olive patch behind the Advantages on pages 3–4. The owner found a partly seen image odd and messy. **The fix
therefore becomes one print rule hiding both layers**: `.ring-card::before, .ring-card::after{ display: none
!important; }`. The cards stay `position: static` as now, and with nothing to escape, the fade ends too. This replaces
the `position: relative; inset: auto` scratch fix above. The fix's check becomes: under print media both layers
compute `display: none`, and a printed PDF holds no images; it must be proven red on `main`. Proven in scratch copies:
- **The owner's PDF**, with the wash and the symbols removed (its only images; nothing else changed): all 7 pages
  read, with no patch.
- **Chromium**, with the rule added to the scratch build: both layers compute `display: none`, all 5 pages read, and
  the PDF holds no images.

The Rings row prints as plain cards. Size unchanged: about 1 point.

## Build order reassessed for ChatGPT — 10 October 2026 (Claude; proposal, not implementation approval)

The owner is moving the building to ChatGPT/Codex and asked for the most progress for the least allowance. **The
projection** (ledger, 10 October) puts about 150 Claude weekly points of work left (range 120–250): around 28 October at
Claude's rate, or most likely mid-November with Codex. **Proposed order:**

1. **One cycle, three small removable layers:**
   - the print fix (the owner's ruling: hide both ring-card layers in print);
   - **Phase 11.1 Export to PDF** on the browser's print path (needs approval);
   - **BUGFIX — Skill Traits** (approved).

   They share one full suite, one merge, one live check and one checklist.
2. **The book-reading cycle**, on the desktop where the PDFs are: Search's remaining page references, Phase 9's School
   flavour text, and FT-16.
3. **The supplement entries by mechanism**, after the scope ruling, with D06 Weakness and Hotei if ruled.
4. **Phase 6's SynergyEngine**, as scoped.
5. **Phase 13 Library**, as scoped. A small scope (open the owner's own PDF at a book and page from Search) would save
   the most.
6. **The rest:** the audit log (if still wanted), the parked backlog, device corrections and the end-of-project reviews.
7. **Phase 15 last.**

**The rulings that set about 100 points of the range**, to be asked in one batch:
- 11.1 on the print path, and the 24 September line relaxed for the iPhone;
- the supplement scope;
- D06 and Hotei;
- Phase 6's engine scope;
- the Library's scope;
- whether the audit log is still wanted.

The next session starts from `Versions/GPT-SESSION-KICKOFF-NEXT-SESSION-2026-10-10.md`. It asks ChatGPT to take its own
usage readings, make its own assessment, re-derive the completion date in its own allowance's terms after its first
release, and give its reasons wherever it differs from this proposal.

## Bounded reference batch status — 14 October 2026

**Phase 14.2 Kata and Kiho References is merged and deployed, with candidate and removal QA verified; live functional verification is partial because of FT-34 and the facets performance failure.** The batch covers exactly the current **17 Kata and 73 Kiho**: 90 book-verified printed entry-start citations from the Core Rulebook and five elemental books, visible in Search list/detail views and searchable by book/page. Skills, weapons, spells, other uncited categories, fuller descriptions and the Library reader link remain later batches. Catalogue names, descriptions, mechanics and saved characters are unchanged.

**Deployment verified; live functional verification partial:** release `be0a7416e35eb5211112d19fa5d0c4abbf56fd7f` is on `main`. The live PWA page and service worker (`5b871fbb3eb22d2d`) match the release byte for byte; the page is **3,805,932 bytes**, SHA-256 `ae0992a372884890673954f5f3bb3ecabf2370441d6869e6e2a5c9458d8b1e9e`. Live Search failed twice at **51/53 reported checks**, on `S14-ESCAPE-CLOSES` and the following toolbar timeout, leaving nine of the normal 62 checks unreached. This is the existing **FT-34** focus follow-up; no complete live-suite pass is claimed. See [first live attempt](<PART K — Phase 14.2 Kata and Kiho References/qa/live-attempt-1.md>) and [second live attempt](<PART K — Phase 14.2 Kata and Kiho References/qa/live-attempt-2.log>). Independent live references **30/30** and dependencies **20/20** passed; facets passed **43/44**, with `F141-UI-KEYSTROKE-UNDER-50MS` failing (cause unconfirmed). See [reference results](<PART K — Phase 14.2 Kata and Kiho References/qa/live-followup-references.log>), [dependency results](<PART K — Phase 14.2 Kata and Kiho References/qa/live-followup-dependencies.log>) and [facet results](<PART K — Phase 14.2 Kata and Kiho References/qa/live-followup-facets.log>). The historical PWA from `8b75d3c` also failed Search **51/53** with the same two failures, confirming that the keyboard-focus issue predates this release; see [baseline Search log](<PART K — Phase 14.2 Kata and Kiho References/qa/live-baseline-search.log>). The [live verification report](<PART K — Phase 14.2 Kata and Kiho References/qa/live-follow-up-verification.json>), checked **14 October 2026 at 07:43:19 UTC**, records `full_live_suite_passed=false`. The new reference checks total **50/50**; live verification remains partial, with no further retries planned. The six owner iPhone checks remain **Not run**.

**Final QA passed on 14 October at 01:24:11 UTC:** candidate **5,107/5,107**, using 90 cached actual passing leaf outputs with the same build/test fingerprint and four fresh unchanged reruns; exact removal followed by retained regression **5,057/5,057**, all 92 harnesses fresh in 32 minutes. Candidate unchanged: **3,800,283 bytes**, SHA-256 `7b68f34d746d8674cdd33e6815197f9c1ea8e6e131ab42c2e523a4f477d4929a`; restored predecessor: **3,793,709 bytes**, SHA-256 `da9c83cb5bff0275ea1d3199f5e3e6ee97ca017cac66246c123bf8e4783c1e91`. Focused references **30/30**, dependencies **20/20**, all **6 negative variants** as pinned and registry **11/11** remain unchanged. Owner desktop checks are **R1–R6: 6/6 Pass**, tested on **Windows Edge on 14 October 2026**, with R6 also explicitly confirmed in chat. The exact tested build/browser version was not recorded. iPhone/Safari checks remain **Not run**; FT-34 and the automated filter timing failure remain open. See the release's [`qa/final/summary.json`](<PART K — Phase 14.2 Kata and Kiho References/qa/final/summary.json>), [candidate log](<PART K — Phase 14.2 Kata and Kiho References/qa/final/01-full.log>), [retained log](<PART K — Phase 14.2 Kata and Kiho References/qa/final/04-without-references.log>), `README.md` and `MANUAL-TESTS.md`.

The flat VM driver runs the actual leaf harnesses sequentially with original assertions and exact expected counts (candidate: 94 leaves through 78 wrappers; retained: 92 through 77). Its 12 synthetic checks passed. Only default navigation gets a 60-second allowance; action timeouts, explicit navigation options and performance thresholds are unchanged. Removal fixtures recorded 27 passes and three platform skips out of 30 tests; build drift passed and structural inventory invariants are unchanged. This test orchestration work does not expand the feature scope.

Shared-account snapshots: 12 October 11:39 weekly **32%**, five-hour **67%**; 15:04 **52% / 93%**; 13 October 00:08 **53% / 2%**, in a new five-hour window. The observed **21 weekly percentage-point change** is not isolated batch cost. At **08:36 UTC on 13 October**, the account read **weekly 0%, five-hour 2%**, with a different weekly reset value (`1792485376`); the prior 21-point difference cannot extend across that reset. No completion forecast or historical estimate is revised. At QA completion, the 14 October 01:25 UTC shared-account snapshot was weekly **43%**, five-hour **71%**, with weekly reset `1792485376`, the same weekly window as the 13 October 08:36 reading of 0%. That observed 43-point movement is account-wide, not an isolated task cost or a revised forecast; the earlier 21-point movement belongs to a separate window.

The deferred items remain unchanged: **FT-29** Skill picker labels at Phase 15 or later, **FT-30** PDF weapon-text clipping/pagination still open, and **FT-31** the official-template PDF idea for future consideration. No template implementation or broader reference batch is started by this record. **FT-34** records only the deferred keyboard-focus follow-up above. **Preserved QA history:** the 12 October chained attempt stopped after 96 checks, with 79 nested Node controllers using about 3 GB; an earlier flat attempt failed at 3,847/3,942 across 16 groups, including 14 short navigation timeouts. Unchanged 13 October targeted reruns passed Named Advantages 136/136 and Search 62/62 on both baseline/candidate, facets 44/44 and PDF 33/33. The [first navigation-budget full run](<PART K — Phase 14.2 Kata and Kiho References/qa/final/navigation-budget-first-full.log>) completed **5,102/5,107**, with two Manage geometry failures, one Search performance failure, one facets performance failure and one PDF mirror-cleanup failure across four groups. All four groups passed unchanged on resume; individual causes were not all established. The final pass above supersedes those preserved failed attempts.

## Reassessment and Cycle 1 — 14 October 2026 (Claude; Cycle 1 approved)

**Approved by the owner on 14 October:** one cycle of three removable layers. FT-34 (Search focus) and FT-30 (printed
weapon text, clipping only; page count stays with Phase 15) leave the backlog. **Phase 14.3 Remaining Book References**
covers Skills, Weapons, Spells, Schools, School Techniques, and Clans & Families: about 830 entries. A desk check of the
16 PDFs, with no build, gathers the facts for the Phase 13 scope ruling.

**The owner's citation rule:** the printed entry-start page; Core Rulebook first. Where a later book changed an entry,
name the version the sheet uses ("the version this sheet uses") and point to the other printing. Entries whose sheet
version predates a later change are listed for the owner as possible updates.

**Order after Cycle 1 (proposal):**
1. Phase 13's first release: one book, opened at a cited page; it doubles as the iPhone feasibility test.
2. Phase 9 School flavour text.
3. The supplement entries, with D06 and Hotei.
4. Phase 6's engine.
5. The rest of the Library.
6. Phase 7's audit log if still wanted, the backlog and the end reviews.
7. Phase 15 last.

The scope rulings come as one batch at the end of Cycle 1. Specification: `Versions/CLAUDE-SESSION-KICKOFF-CYCLE-1-2026-10-14.md`.

## Cycle 1 finished — 14 October 2026 (Claude; waiting for the owner's word to merge)

- **Seven removable layers** on `claude/cycle-1-2026-10-14`: BUGFIX — Search Focus on Close (FT-34), BUGFIX — Printed
  Weapon Text (FT-30, clipping only), PART K — Phase 14.3a Skill, Weapon and Spell References, BUGFIX — Search Keystroke
  Speed, BUGFIX — Print Copies Cleanup, BUGFIX — Screen Focus from the App Bar, BUGFIX — Carousel Settles on Its
  Destination. Full run 5,249/5,249; removing all seven rebuilds `main` exactly; the retained suite 5,107/5,107.
- **Phase 14.3 is split.** 14.3a (Skills, Weapons, Spells: 357 entries, all cited) is built; **14.3b** (Schools, School
  Techniques, Clans & Families) is next cycle.
- **Backlog (the owner's decision, 14 October):** page numbers matching digit searches is accepted. Refinement for later:
  a bare number matches page numbers only when typed like "p 173".
- **The Library desk check is done** (no build): its facts are in Phase 13's section; the scope ruling is in the rulings
  batch.
- **Test environment:** since the 14 October Windows updates, the harnesses run on the installed Google Chrome
  (`QA — Cycle 1 2026-10-14/README.md`, "Test environment").

## Cycle 1 merged and checked on the owner's devices — 15 October 2026

- **Merged** at `a980211`; the live page and service worker match the tested build; Search 62/62 live.
- **Owner's device check** ([Cycle 1 Device Checklist](https://claude.ai/code/artifact/314e0b13-5e21-4064-a28c-4dded760a7d2)): 28 Pass, 1 Fail, 2 Not run. W4 failed: on the
  iPhone PDF the long weapon name breaks mid-word in a narrow column. C2 (rotate mid-slide) and P1 (optional desktop
  print copies) not run.
- **Backlog, rotation jump (iPhone Safari, likely pre-existing):** rotating landscape to portrait on Techniques, Combat,
  Equipment or Background jumps to Clan & School. A follow-up session is building a removable carousel fix.
- **Backlog, printed Weapons table:** column widths, word-boundary wrapping and the print-time scroll container (W4; W2's
  screenshot shows Skill and Size cut off). A follow-up session is building a removable fix; FT-30's page count stays
  with Phase 15.
- **Backlog, Spell names (owner, later):** "Enticing the Dance of Flame" to "Enticing Dance of the Flame" (Core p.182);
  "Fill the Emptiness" to "Fill with Emptiness" (Core p.196), matching the books.

## Owner's rulings and Cycle 2 proposed — 15 October 2026

**Phase 13 Library, reworked by the owner** (the earlier "16 bundled books" idea is dropped: about 1.45 GB):
- The Library starts **empty**, with a **"+ Book"** button (top left) that opens the import window. The user imports
  books they own. **PDF first**; EPUB later, only for files carrying the printed page list; MOBI not planned. Books are
  stored on the device, never in the app file, so the app does not grow.
- **List view:** one row per book: cover, title, and ⋯ on the far right. **Grid view** (a toggle): the cover opens the
  book, ⋯ in its top-left corner. Rows fill downwards as books are added.
- **⋯ menu** (Claude's proposal, the owner to confirm): Which book is this? (links depend on it), Check page numbers
  (printed page against PDF page; wrong in 8 of the 16 books), Rename, Change cover, Replace file, Storage used, Delete.
- **Look:** a restrained bookshelf: covers on thin lacquer shelf lines with a soft shadow; no 3D books (Claude's
  recommendation; mock-ups first, for the owner's choice).
- **Reader:** scroll the pages, jump to a printed page number, tap a chapter heading (bookmarks), search the book.
- **Search links:** a citation such as "Core Rulebook p.139" asks "Open Core Rulebook at p.139?" and opens the book at that
  printed page. **Book not in the Library** (Claude's recommendation, the owner to confirm): the citation shows as plain
  text with a "not in Library" mark; tapping it explains and offers "Add book", then jumps to the page once imported.
- **App-size optimisation:** reserved until the project is complete.

**The other rulings:**
- **Phase 9 School flavour text:** all 105 Schools; one or two sentences in Claude's own words, with the page; shown in
  Search's School detail and the School info panel.
- **FT-16 fuller descriptions:** deferred to Phase 15.
- **Supplements** (Stations, Naga Ancestry, Trials of the Imperial City, Wanderer, Imperial City Stigma's cost):
  Rokugani-usable entries selectable; Naga- and Nezumi-only entries as reference only.
- **D06 Weakness and Hotei:** automate after a book reading. Claude reads both and proposes rules first: how far
  Weakness's lowered Trait reaches (rolls only; the Ring and what comes from it; or Insight too), and Hotei's
  Void-spend declaration. The owner rules; then the build.
- **Phase 6's engine:** deferred until after the project (a possible stretch goal).
- **Phase 7's audit log:** deferred to the end; useful for debugging.

**Order:** Cycle 2 (`Versions/CLAUDE-SESSION-KICKOFF-CYCLE-2-2026-10-15.md`, approved 15 October): 14.3b references, all Schools' flavour text, the
two Spell names, the D06/Hotei reading, Library mock-ups. Then the Library's releases and D06/Hotei's build; the
supplement entries; the backlog and the end reviews; Phase 7's audit log; Phase 15 last; after the project, Phase 6's
engine and the optimisation.

## Cycle 2 finished — 15 October 2026 (Claude; waiting for the owner's word to merge)

- **Three removable layers** on `claude/cycle-2-2026-10-15`: PART K — Phase 14.3b School, Technique, Clan and Family
  References (473 entries, all cited), PART H — Phase 9.1 School Flavour Text (all 105 Schools, own words, with pages)
  and BUGFIX — Spell Names Match the Books. Full run 2: 5,430/5,430, all 113 leaves fresh; removing all three rebuilds `main` exactly; retained
  5,294/5,294. Run 1 failed four leaves on battery in standby (the ledger's entry of 15 October).
- **Test environment:** run the full suite on mains power with the screen kept awake.
- **D06 Weakness and Hotei, read; rules proposed for the owner's ruling (no build yet):**
- **D06 Weakness (Core p.162, Disadvantage, 6 points).** The book lowers one chosen Trait by one rank for every roll and
  for every mechanical effect worked out from that Trait. **Proposed:** the lowered value counts for every roll that uses
  the Trait and for everything computed from it, including its Ring when it becomes the lower of the pair, and what
  follows from that Ring (Wounds from Earth; the TN to be hit and initiative from Reflexes). It never changes Insight or
  Insight Rank (advancement totals, not effects in play), the purchased Trait, or any XP cost; Void Points never change
  (Void has no Traits). It may be taken more than once, one Trait each (Book of Void p.164's sample character has two).
  Alternatives: rolls only (narrower than the book, which names mechanical effects too) or Insight as well (the most
  literal reading). Open point: a Trait of 1 would fall to 0; proposed floor 1. Unexpected Allies 2 pp.15, 17 only show
  characters with it.
- **Hotei's Curse (Core p.162, Seven Fortunes' Curse, 6 points).** A Technique or Advantage that needs a Void Point to
  activate needs two. It does not touch Void spent on a roll, nor Kiho, Kata or spells, which it does not name.
  **Proposed:** while the Curse is on the sheet, the Void card's spend control offers "For a Technique or Advantage" at
  two points: checked before spending, both taken in one step and undone together. The ordinary one-point spend and the
  roll preview's Void tick are unchanged. The sheet cannot know which Techniques cost Void (Phase 6's Void-cost fields
  are deferred), so the player declares. **Hotei's Blessing** (Core p.154) is already automated: anything that would
  take your Void must first win a Contested Void Roll, or you add +10 where a contest is already called for. The other
  pointer pages (Core p.352, Emerald Empire p.179, Naishou Province pp.23 and 88, Secrets of the Empire p.170) are lore
  or sample characters, with no rules.

## Cycle 2 merged; the owner's rulings — 16 October 2026

- **Merged and live** on the owner's word: `8052c00`. The deployed page and service worker match the build byte for
  byte; live checks Search 62/62, 14.3b 40/40, 9.1 19/19, Spell Names 16/16. The owner's iPhone check: 15 Pass, 1 Not run
  (N3, no older save to hand), 0 Fail; the "Formerly …" tags parked as FT-36.
- **D06 Weakness and Hotei's Curse:** approved as proposed in "Cycle 2 finished — 15 October 2026", including the
  floor of 1. Built next, as a removable layer.
- **The Gift of the Lady:** Search shows two Technique records, the Doji Courtier's Rank 5 (Core Rulebook p.111) and
  The Hitomi Kikage Zumi Order [Monk]'s Rank 1 (Imperial Histories 1 p.215). Today one merged record cites p.111.
- **Pages checked by the owner:** Hiruma Scout, Imperial Histories 1 p.147, and Yotsu Bushi, Imperial Histories 1
  p.276: their catalogue citations ("Imperial Histories p.147", "pp.276–277") gain the volume, and Yotsu takes its
  entry's first page. Utaku Mounted Infantry, Imperial Histories 2 p.168, confirmed: the sheet already cites it (the
  Secrets of the Empire index is wrong).
- **Next:** the two corrections above as one small removable fix; then D06/Hotei's build; the Library's releases (after
  the mock-ups are approved); the supplement entries; the rest of the order unchanged.
- **Merged and live** on the owner's word: the two corrections as BUGFIX — Gift of the Lady per School and Imperial
  Histories Volumes (`9f4f259`); full suite 5,466/5,466; live Search 62/62, 14.3b 40/40, the fix 20/20. The owner's
  manual checks G1–G5 all passed on the laptop.

## Records brought up to date; Cycle 3 proposed — 16 October 2026 (Claude)

- **Costs, 14–16 October** (ledger, "Cycles 1 and 2 and their fixes"): Cycle 1 about 26 points all in (estimate 9–15);
  the three follow-up fixes of 15 October about 24 together; Cycle 2 about 21 all in (estimate 20–34); the Gift of the
  Lady fix about 5 (estimate 3–5). The week read 83% at 05:00 UTC on 16 October; it resets on 21 October at 01:00 UTC.
- **Status rows updated:** 4.5 (D06 and Hotei ruled), 6 (the engine after the project), 7 (the audit log at the end),
  9 (both deliverables built), 11.1 (complete), 12 (the carousel fixes), 13 (reworked; mock-ups first), 14 (only the
  Library link left), 15 (FT-11 to FT-36 parked for it). The ledger now counts 18 phases fully done, 1 awaiting a
  device, 4 part done and 2 ahead.
- **Cycle 3, approved by the owner on 16 October:** `Versions/CLAUDE-SESSION-KICKOFF-CYCLE-3-2026-10-16.md`. PART I —
  Phase 4.5.36 Weakness and the Curse of Hotei, one removable layer built to the rules approved on 16 October; the
  Library mock-ups only if under the stop line. Sized to the week left.
- **Order after Cycle 3 (unchanged):** the Library's releases from approved mock-ups; the supplement entries; the
  backlog and the end reviews; Phase 7's audit log; Phase 15 last; after the project, Phase 6's engine and the
  app-size optimisation.

## Cycle 3 built — 17 October 2026 (Claude; waiting for the owner's word to merge)

- **PART I — Phase 4.5.36 Weakness and the Curse of Hotei**, one removable layer on `claude/cycle-3-2026-10-16`, to
  the rulings of 16 October. Focused 45/45; 11 pinned variants; code review 7 findings fixed; full run 2 5,511/5,511,
  removal rebuilding `main` exactly, retained 5,466/5,466. Details: the layer's README.
- **For the owner's ruling:** built to "everything worked out from it" though the wording does not name them:
  prerequisites (Kata, Kiho, Paths, Advanced Schools) and spell slots follow the lowered value. Hotei's Blessing and
  Curse can both be held on the sheet. Touch of the Void owes two checks after a two-point spend.
- **Merged and live** on the owner's word, 17 October: `a57cfe8`; live Search 62/62, 4.5.11 74/74, 4.5.36 45/45; the
  owner's iPhone checklist sent (W1–W6, H1–H4).
- **The owner's iPhone check, 17 October:** W1–W6 and H1–H4 all Pass. Three notes parked: FT-37 rows too cluttered
  without a tooltip, FT-38 a disabled Void button's reason unreadable on a phone (both Phase 15), FT-39 Hotei's Curse
  applied automatically (needs Void-cost data; later).
- **The Library mock-ups**, 17 October, on the owner's word: nine phone screens in one artifact, [Library Mock-ups](https://claude.ai/artifact/24UdQFLot4pPCm7oHsRPe3): the empty
  Library, list, shelf grid, ⋯ menu, PDF import, reader, chapters and search, the Search link prompt and the
  not-in-Library message. Design only; for the owner's approval before the Library is built.
- **Library Mock-ups v2**, 17 October, on the owner's word: the owner's agreed changes (1–4 and 6–12) drawn in a
  new canvas, [Library Mock-ups v2](https://claude.ai/artifact/BkdJwpc9xFia9tRvBBBJrU), the first kept for comparison. Every Library
  flow end to end on iOS, Android and desktop: add a book (recognition, page numbers, cover), change cover, the ⋯
  menu, list and grid, the reader with three-level chapters, Search links, and File missing (a proposal, not yet
  agreed). FT-40 parked: review the book-correction dropdown in Phase 15. Design only.
- **Next (unchanged):** the owner's word on the mock-ups; the
  Library's releases; the supplement entries; the rest of the order unchanged.

## Owner's rulings and Cycle 4 started — 17 October 2026

- **Library Mock-ups v2 approved** (the owner, 17 October): [Library Mock-ups v2](https://claude.ai/artifact/BkdJwpc9xFia9tRvBBBJrU) as
  summarised in its hand-over note, including the choices drawn without an earlier ruling: List is the default view;
  desktop says "Click + Book"; on desktop, panels open as centred windows, the ⋯ menu beside its button, and Chapters
  and Search in book in a side panel.
- **File missing agreed** (flow 7, until now a proposal): books and chosen covers are copied into the app's own storage
  at import, so moving or deleting the originals never breaks anything; a copy lost to cleared browser storage leaves
  the book on the shelf marked "File missing" with "Add the file again", keeping its name, cover, recognised book and
  page fix.
- **Cycle 4 started on the owner's word: Phase 13, the Library**, in a fresh session from
  `Versions/CLAUDE-SESSION-KICKOFF-CYCLE-4-2026-10-17.md`. Its first turn proposes the releases, an estimate and a cap;
  recommended first release: one book opened at a cited page, the iPhone feasibility test (large PDFs kept in Safari's
  storage, pages rendered on the phone, page numbers matched).
- **Estimate (a guide, not a fact):** Phase 13 20–40 points, the least certain row; its first release about 10–20.
  **Measured 17 October: one 5-hour window holds about 14–15 weekly points** (the 5-hour meter moved 48% while the week
  moved 7), so the Library takes at least two 5-hour windows whenever it starts; the owner chose to start at once.
- **Costs, 17 October:** the owner's review of the first mock-ups about 3 (11% → 14%, another session); Library Mock-ups
  v2 with its records about 3 (14% → 17%); the owner's questions on starting Cycle 4 about 4 (17% → 21%, a long session
  re-read in full); these records, the Cycle 4 kickoff and the ledger page's republish under 1 (21% → 21% at 13:24 UTC,
  before the commit).
- **Next:** Cycle 4, the Library's releases; then the supplement entries; the backlog and the end reviews; Phase 7's
  audit log; Phase 15 last; after the project, Phase 6's engine and the optimisation.

## Cycle 4 Release 1 built — 17 October 2026

- **PART K — Phase 13 Library, Release 1** (the iPhone feasibility test), on `claude/cycle-4-2026-10-17`: Add a book
  for one PDF (recognition from the first pages and page count, page numbers, cover), stored in the device's own
  IndexedDB database apart from character saves; a minimal shelf; the reader with the printed-page jump; Search
  citations of shelved books open at the printed page. PDF.js 6.4.299 inline; +2,242,743 bytes.
- **Verified:** 59 + 7 new checks, 8 pinned variants, removal exact, registry 11/11; full run 2 5,577/5,577, retained
  5,511/5,511. Run 1 failed three older harnesses that read the Library tab and Search's render; corrected in their own
  patterns (the layer's README, "Retained test changes").
- **Open for the owner:** "Skip for now" and the shorter Delete text (Release 2 brings Fix page numbers and "not in
  Library"); "Imperial Histories p.N" citations name no volume and stay unlinked.
- **Merged and live on the owner's word** (`79890fe`, 18:27 UTC): deployed bytes exact; live Search 62/62, the layer
  59/59, page off 7/7; the checklist walked on the live site 8/8. Checklist: [Cycle 4 Device Checks](https://claude.ai/code/artifact/2b505d1b-9f05-45c8-82f2-c9c80b3f7d86).
- **Cost:** about 9 points (week 22% → 31%) against 14–20. **Next:** the owner's iPhone checks and storage
  measurements; then Release 2 (with the rest of review finding 12: overlapping shelf refreshes).
- **The owner's iPhone checks (17 October): 12 Pass;** 13 books, 1.2 GB, fit in Safari; permanent storage refused.
  JPEG 2000 pictures do not draw in Safari: the vendored `openjpeg.wasm` uses relaxed SIMD, which Safari lacks, and
  PDF.js's JavaScript fallback was not carried. **Release 1.1 proposed** (about 6–9 points): the fallback, pages
  drawn at the screen's pixel ratio and redrawn after a zoom, a readable Check now page.

## Cycle 4 Release 1.1 built — 18 October 2026

- **PART K — Phase 13 Library, Release 1.1** on the owner's word (stop line 9, cap 11): PDF.js's JavaScript JPEG 2000
  decoder carried (+445,781 bytes) and used where the wasm cannot compile (Safari); pages drawn at the screen's pixel
  ratio up to 3 and redrawn after a pinch zoom within canvas limits; Check now full width with the side margins
  enlarged and Previous/Next; the rest of review finding 12. Build 6,632,468 bytes.
- **Verified:** 75/75 (main 60/75), 17 pinned variants, removal exact, registry 11/11. Full run 1 5,590/5,593: the App
  Bar harness's print-then-resize can leave Chrome's emulated phone zoomed (pre-existing; its print check now runs
  last). Full run 2: 5,593/5,593; this layer removed rebuilt the pre-Library build exactly; retained 5,511/5,511.
- **Merged and live on the owner's word** (`ef00634`, 23:59 UTC 17 October): deployed bytes exact; live Search 62/62,
  the layer 75/75, page off 7/7; the live walk 8/8. Checklist: the Release 1.1 section of [Cycle 4 Device
  Checks](https://claude.ai/code/artifact/2b505d1b-9f05-45c8-82f2-c9c80b3f7d86).
- **Cost:** about 7 points (week 34% → 41%). **The owner's iPhone checks (18 October): 8/8 Pass** (M1–M8).
  **Next:** Release 2.

## Cycle 4 Release 2a built — 18 October 2026

- **PART K — Phase 13 Library, Release 2a, the shelf,** on the owner's word (11–15 points, stop line 15, cap 17;
  Release 2 split in two, 2b in a fresh session): list and grid, the full ⋯ menu (Rename, Change cover, Fix page
  numbers, Delete), Change cover (a page or a cropped picture), "not in Library" citations with Add book, File
  missing, and "Imperial Histories p.N" linked to volume 1 for the ten pages the owner's PDFs confirm. Build
  6,676,096 bytes.
- **Verified:** 122/122 (main 77/122), 37 pinned variants, removal exact, registry 11/11, 20 older harnesses. Review:
  7 findings fixed. Full run 1 5,639/5,640: Printed Weapon Columns' screen check read the table mid-layout
  (pre-existing; it now waits for a still layout). Full run 2: 5,640/5,640; removal rebuilt the pre-Library build
  exactly; retained 5,511/5,511.
- **Merged and live on the owner's word** (`6f55cd4`, 09:31 UTC 18 October): deployed bytes exact; live Search 62/62,
  the layer 122/122, page off 7/7; Release 1's live walk 8/8. Checklist: the Release 2a section of [Cycle 4 Device
  Checks](https://claude.ai/code/artifact/2b505d1b-9f05-45c8-82f2-c9c80b3f7d86).
- **Cost:** about 12 points (the build 9, the merge 1, reading the results 2). **The owner's iPhone checks (18
  October): 13/13 Pass** (N1–N13); D1–D2 (desktop) not run yet, carried into Release 2b. **Next:** Release 2b.

## Cycle 4 Release 2b built — 18 October 2026

- **PART K — Phase 13 Library, Release 2b, the reader and desktop,** on the owner's word of the split (10–14 points,
  stop line 14, cap 16): Chapters from the PDF's own bookmarks (three levels, the spot being read highlighted and
  followed; a lone title bookmark skipped; no bookmarks, or none that lead anywhere, said plainly), Search in book
  (printed pages, the part, the line and the page with the word marked), and the desktop reader (the page jump at the
  top, a side panel that stays open, pages fitted to the window's height). Build 6,706,954 bytes.
- **Verified:** 157/157 (main 124/157), 62 pinned variants, removal exact, registry 11/11. Review: 8 findings, 7 fixed
  and 1 in part (the iPhone keyboard over the results: the owner's check R8). Full runs 1 and 2: 5,675/5,675 each;
  removal rebuilt the pre-Library build exactly; retained 5,511/5,511. Release 2a's harness now pauses between quick
  adds (two books in one millisecond took a random order); no check changed.
- **Merged and live on the owner's word** (`dba5594`, 17:06 UTC 18 October): deployed bytes exact; live Search 62/62,
  the layer 157/157, page off 7/7; Release 1's live walk 8/8. Checklist: the Release 2b section of [Cycle 4 Device
  Checks](https://claude.ai/code/artifact/2b505d1b-9f05-45c8-82f2-c9c80b3f7d86).
- **Cost:** about 13 points (the build 10, the merge 2, the results 1). **The owner's checks (18 October): 14/15
  Pass** (R1–R4, R6–R11, W1–W4) and 2a's D1 Pass; R5 and D2 not run, their steps rewritten. The owner's notes
  propose chapters from the printed contents page where the bookmarks are flat (Core) or missing (Strongholds).
  **Next:** the owner's word on a Release 2c.

## Cycle 4 Release 2c built — 18 October 2026; merged and live — 19 October 2026

- **PART K — Phase 13 Library, Release 2c,** on the owner's word (9–13 points, stop line 13, cap 15): where a PDF's
  bookmarks are one flat level, missing or lead nowhere, Chapters come from the contents page printed at the front,
  read at run time from its text positions (three levels; nothing of the book kept), when the book's page numbers are
  matched; Search in book ends "M matches on N pages". On the owner's PDFs the Core Rulebook, Strongholds, The Great
  Clans, Emerald Empire and Naishou get three levels; the other eleven keep their bookmarks. Build 6,717,550 bytes.
- **Verified:** 175/175 (main 163/175), 87 pinned variants (25 new), removal exact, registry 11/11. Review: 11
  findings (2 medium), 9 fixed and 2 in part. Full runs 1 and 2: 5,693/5,693 each; removal rebuilt the pre-Library
  build exactly; retained 5,511/5,511.
- **Merged and live on the owner's word** (`4939a78`, 02:22 UTC 19 October): deployed bytes exact; live Search 62/62,
  the layer 175/175, page off 7/7; Release 1's live walk 8/8. Checklist: the Release 2c section of [Cycle 4 Device
  Checks](https://claude.ai/code/artifact/2b505d1b-9f05-45c8-82f2-c9c80b3f7d86).
- **Cost:** about 12 points (the build 8, the merge 3, the results 1). **The owner's checks (19 October): 7/8 Pass**
  (C1–C4, C6–C8); C5 not run, its wording unclear, working by the owner's notes. The owner's note on C8: where two
  parts start on one page (Strongholds, p.34), tapping the first highlights the second. **Next:** the owner's word
  on that fix.

## Cycle 4 Release 2d built — 19 October 2026; merged, live and checked — 20 October 2026

- **PART K — Phase 13 Library, Release 2d,** on the owner's word (about 3–5 points): a title tapped in Chapters stays
  highlighted while the page its jump brought into view is in view, where another part starts on the same page or a
  chapter shares its first section's page; another page in view forgets it. Search in book's part names unchanged.
  Build 6,718,713 bytes.
- **Verified:** 187/187 (main 180/187), 93 pinned variants (6 new), removal exact, registry 11/11. Review: 4 low, 3 fixed
  and 1 in part. Full runs 1 and 2:
  5,705/5,705 each; removal exact; retained 5,511/5,511.
- **Merged and live on the owner's word** (`e8d41d3`, 23:55 UTC 19 October; live 00:01): deployed bytes exact; live
  Search 62/62, the layer 187/187, page off 7/7; Release 1's live walk 8/8. Checklist: the Release 2d section of
  [Cycle 4 Device Checks](https://claude.ai/code/artifact/2b505d1b-9f05-45c8-82f2-c9c80b3f7d86).
- **Cost:** about 10 points against 3–5 (the build 8, the merge 1, the results 1; the week 82% → 92%). **The
  owner's checks (20 October): 6/6 Pass** (T1–T5 on the iPhone, T6 in a desktop browser). **Next:** the owner's
  choice of what follows.

## The Library done; what is left; the order — 20 October 2026 (Claude; proposal, not implementation approval)

- **Done:** Phase 13 complete for its approved scope (Releases 1–2d, about 66 points against 20–40; the mock-ups about
  12 more); Phase 14 done with it (the Library link). Phases: 20 fully done, 3 part done (6, 7, 9), 1 awaiting a device
  (0.7), 1 ahead (15).
- **Left, an estimate:** the supplement entries 20–40; the backlog FT-11 to FT-40 with device corrections 15–30; the
  end-of-project reviews 5–15; Phase 7's audit log 5–10; Phase 15 15–30. **About 90 points (60–125), most likely
  finished around 31 October (27 October – 7 November).** After the project: Phase 6's engine, the app-size
  optimisation, EPUB, Phase 10.
- **Proposed order:** the Cycle 5 kickoff before 21 October 01:00 UTC; Cycle 5, the supplement entries with FT-32
  (always load the newest version); a desk review of the end-of-project items alongside, for one batch of rulings;
  Cycle 6, the backlog's bugs and small fixes with the rulings; Phase 7's audit log; Phase 15 last. Details: the
  ledger's entry of 20 October.
- **Cycle 5 scoped by the owner (20 October):** `Versions/CLAUDE-SESSION-KICKOFF-CYCLE-5-2026-10-20.md`: BUGFIX — the Clan & School tab shows the defaults
  after loading; FT-32 newest version first; a splash screen for the initial load; the supplement entries.

## Cycle 5 Release 5a merged and live — 22 October 2026 (Claude)

- **Built on `claude/cycle-5-2026-10-21`:** BUGFIX — Clan and School Pickers Follow the Character (with the owner's ruling
  5, Apply asks before replacing), Phase 0.6.1 Newest Version First (FT-32; ruling 6, 8 s), Phase 0.6.2 Splash Screen
  (replaceable design), and BUGFIX — Printed Emphases Without the Web Fonts (found by the full suite). Full suite twice,
  first time: 5,850/5,850 and the retained 5,705/5,705.
- **Cost:** about 29 points against 10–16 (cap 20); see the ledger's entry of 22 October.
- **Merged and live** on the owner's word (`67e76ed`): deployed page and worker byte for byte, 128/128 new checks on the
  deployed files. **Next:** the owner's Cycle 5 Device Checks; then Release 5b, the supplement
  entries (rulings 1–4 to ask), in a fresh session.
- **Release 5a.2, merged and live** on the owner's word for this case (`4f8e772`, 22 October): the owner's splash
  artwork by screen shape, at least 5 s, tap to continue once ready, and a test switch for the suite. Full suite twice,
  first time: 5,856/5,856 and the retained 5,705/5,705; 134/134 new checks on the deployed files. Device checks 5/5
  Pass (2 optional not run). **Parked** (Phase 15 or the parked items): the splash to fill any screen (no side bands).
  **Next: Release 5b**, the supplement entries, plus holding Phase 0.6's one-time offline notice until the splash has
  gone (the owner's yes, 22 October).

## Cycle 5 Release 5b merged and live — 22 October 2026 (Claude)

- **Built on `claude/cycle-5-2026-10-21`:** Phase 4.5.37 Supplement Advantages and Disadvantages (26 and 13; the 23
  Naga- and Nezumi-only entries in Search only), Phase 4.5.38 Supplement Price Choices (six) and Phase 0.6.3 Offline
  Notice After the Splash. The first full run failed one old check (Yomi's ancestral entries); after the owner's
  ruling, full suite twice: 5,912/5,912 and the retained 5,795/5,795.
- **The owner's Yomi ruling (22 October, Core p.158):** Yomi also flags the four Inheritance heirlooms and Naga
  Ancestry; not Reincarnated.
- **Parked by the owner (22 October):** The World of the Daimyo, The Daimyo's Path and Child of Chikushudo, until the
  Station and shapeshifter rules exist.
- **5c, pickers:** Reincarnated, Watanu-Trained, Water Hammer Citizen, Zakyo Toshi Citizen, Stolen Identity, Ruined
  City Survivor, Imperial City Stigma / Trials of the Imperial City.
- **Backlog, Yomi and Ancestors (found 22 October):** Yomi does not see Phase 4.8's Ancestor (its own panel), so a
  Yomi character with an Ancestor is not flagged, though Core p.158 covers it.
- **Cost:** about 18 points against 24–32 (cap 38); see the ledger's entry of 22 October (5b).
- **Merged and live** on the owner's word (`e6129cb`): deployed page and worker byte for byte, 56/56 new checks on the
  deployed files. Device checks H1–H7 Pass (22 October). **Next:** 5c, the pickers.

## Cycle 5 Release 5c merged and live — 22–23 October 2026 (Claude)

- **Built on `claude/cycle-5-2026-10-21`:** Phases 4.5.39 Supplement Skill Pickers, 4.5.40 Supplement Identity and
  Outfit, 4.5.41 A Changing Sworn Enemy and 4.5.42 Inheritance and the Printed Heirlooms: the seven pickers 5b left,
  and an Inheritance named like a printed heirloom pointing to it. Full suite twice: 5,973/5,973 and the retained
  5,839/5,839 (the first attempt's retained half failed on a runner of mine, fixed).
- **The owner's rulings (22 October), all as recommended:** free Ranks added and taken back; koku and Outfit changed
  only on a tap and recorded; Reincarnated 5 with an Ancestor or a Henshin School; Stigma and Trials valued when bought,
  no Kharmic Nemesis; Inheritance points to the printed heirloom; Watanu-Trained takes any Craft.
- **Cost:** about 7 points against 19–25 (stop 26, cap 30); see the ledger's entry of 22 October (5c).
- **Merged and live** on the owner's word (`26bb835`): deployed page and worker byte for byte, 61/61 new checks on the
  deployed files. Device checks: section I (I1–I8) of the Cycle 5 Device Checks.

## Cycle 5 Release 5c.1 merged and live — 23 October 2026 (Claude)

- **Built on `claude/cycle-5-5c1-2026-10-23`,** on the owner's rulings of 23 October (5c device-check notes): 4.5.41's
  button reads New enemy and asks the name and Insight difference each time; 4.5.42 folds the four printed heirlooms
  into Inheritance (out of the Advantages list; Confirm makes the row that entry; Water Hammer Armor asks its armor;
  Search keeps all four). Full suite twice, first time: 5,983/5,983 and the retained 5,884/5,884.
- **Cost:** about 6 points against 5–7 (stop 8, cap 10); see the ledger's entry of 23 October (5c.1).
- **Merged and live** on the owner's word (`8fe8282`): deployed page and worker byte for byte, 26/26 new and changed
  checks on the deployed files. Device checks: section J (J1–J6) of the Cycle 5 Device Checks.

## The ledgers reorganised; what is left, reassessed; the build order — 23 October 2026 (Claude; proposal, not implementation approval)

- **The ledgers:** `BUILD-LEDGER.md`, `BUILD-LEDGER.html` and the published Rokugan Build Ledger are reorganised at
  the owner's request: the summary first (where things stand; what is left, the estimate and the build order; what
  each step cost; the parked items), then the detailed record, with every dated entry kept.
- **Done:** 20 of 25 phases; 3 part done (6, 7, 9); 1 awaiting a device (0.7); 1 ahead (15). Cycle 5 (21–23 October,
  five releases, about 68 points) is merged, live and checked on the owner's devices.
- **Left, an estimate:** A, two bugs and three roll-screen fixes (10–16); B, the end-of-project desk review (3–5); C,
  building its rulings (8–30); D, Phase 7's audit log (5–10); E, Phase 15 (22–40); F, follow-ups from device checks
  (7–14). **About 80 points (55–115), most likely finished around 1 November (29 October – 6 November).** After the
  project: Phase 6's engine, the app-size optimisation, EPUB, Phase 10.
- **Proposed order:** at the head of the Recommended Build Order above.
- **Backlog:** FT-41 to FT-46 added (Deferred and declined: "REVIEW LATER — owner notes from the Cycle 5 device
  checks, 22–23 October 2026"); Phase 15's Status Overview row names FT-41 to FT-43.
