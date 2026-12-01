# Release 15b group 3 · device round

1 December 2026 (Claude).

- **The owner's checklist** is a Claude Doc: [15b Group 3 Device Round Checklist](https://claude.ai/artifact/GvHwVzz5k7EQg9FsmBd2Db). Its Answers table has Pass / Fail / Not run on iPhone and on laptop, and Accept / Revise / Remove, for each unit, with a note.
- **This file** mirrors its checks. The owner's results are recorded here, verbatim, when they come.

| Site | What it has |
|---|---|
| https://claude-release-15b-b16.l5r-character-sheet-creator.pages.dev/ | B06, B10, B11, B11.1 and B16 on top of B18 as live (build `7df755ec…ee56`) |
| https://l5r-character-sheet-creator.pages.dev/ | Live, to compare with |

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

## B06 · The School in one line

**Set up.** Open a character with a School (or make one: Crab, Kuni, Kuni Shugenja). Clan & School page.

1. **In Manage,** the card's instruction is one line: "Choose, then Apply each. Apply fills in Traits, Honor, Skills and Outfit, and asks before it replaces anything."
2. **In Play,** there is no instruction line.
3. **Under the pickers,** one line reads "<School> — Benefit … · Honor …" (for Kuni Shugenja, "Kuni Shugenja — Benefit +1 Willpower · Honor 2.5"), with the ring i at the right end of the line.
4. **Tap the i.** The information window opens, headed with the School and the description's page, and holds Benefit, Honor, Skills, Outfit, Techniques and the description, word for word. Close it.
5. **In Manage, pick a different School** in the picker without Apply. The line follows the School picked.
6. **The Affinity and Deficiency badges** and the Ancestor section look and open as before.
7. **On the phone,** the card is shorter than on the live site, in both modes.
8. **Optional, Export to PDF:** the Clan & School part of the PDF is as before.
9. **Optional, with VoiceOver on:** the i is read "<School> information".

## B10 · Old spell names kept for Search only

**Set up.** Search.

1. **Type "Fill the Emptiness".** The first result is Fill with Emptiness; its line reads "Spell · Void · Mastery 4", with no "Formerly …".
2. **Tap it.** The line under the entry's name reads the same.
3. **Type "Enticing the Dance of Flame".** The first result is Enticing Dance of the Flame, "Spell · Fire · Mastery 2".
4. **Open the Spells category** and find Fill with Emptiness. Its line reads "Void · Mastery 4".

## B11 · Blackmail on four different people

**Set up.** Search.

1. **Type "Instigator"** and open Scorpion Instigator. Requirements read "… Stealth 4; Blackmail on 4 different people (Advantage); Dark Secret (Disadvantage)".
2. **The citation** still reads "Core Rulebook pp.249-250".
3. **Optional, in Manage:** the Advanced School picker still gives the Instigator's reason as "Blackmail on 4 different people (0 recorded)" for a character with no Blackmail.

## B11.1 · Every counted requirement in Search

**Set up.** Search.

1. **Type "Lion's Pride"** and open The Lion's Pride. Requirements end "…; Honor 6; Family: Matsu; 4 different Weapon Skills at Rank 3".
2. **Type "Weaponmaster"** and open Scorpion Weaponmaster [Bushi] (a Path). It has a Requirements row, "three Weapon Skills at Rank 2", above any note.
3. **Type "Imperial Observer"** and open Imperial Observer [Courtier]. Requirements read "Sincerity 4; Battle 4 or Lore: War 4", above "Also required".
4. **Optional:** any other of the 23 in the board's table (MOCKUP.md, "B11.1: the 23 entries") reads its old words, then the table's.

## B16 · One link for a page range

**Set up.** Search, with the Core Rulebook not in your Library.

1. **Open Scorpion Instigator.** The citation "Core Rulebook pp.249-250" is one link, with the "not in Library" mark after "250". Nothing is left after the mark.
2. **Tap it.** The question reads "Core Rulebook is not in your Library" and "Add the PDF of your copy, and this link opens it at p.249." Tap "Not now".
3. **On the phone, type "Weaponmaster"** and open Scorpion Weaponmaster [Bushi]. Its citation "Strongholds of the Empire pp.152-153" is one link ending with the mark; "-153" no longer sits on a line of its own.
4. **Optional, with the Core Rulebook on your shelf:** the Instigator's link opens the book at p.249.
5. **Optional, with VoiceOver on:** the link is read "Core Rulebook pp.249-250, not in your Library".

## Answers

| Unit | iPhone | Laptop | Accept / Revise / Remove | Owner's note, verbatim |
|---|---|---|---|---|
| B06 | | | | |
| B10 | | | | |
| B11 | | | | |
| B11.1 | | | | |
| B16 | | | | |
