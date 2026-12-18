# Phase 18 Starting Equipment Release 18b Device Round Checklist

18 December 2026 (Claude). A mirror of the Claude Doc the owner fills in, https://claude.ai/artifact/BpQsagBCR8GDsigwTaHcnF
(the standard format of 15b group 4). The Doc is the record; this file only mirrors it.

**Result, filled in by the owner on 18 December 2026: 44 of 48 Pass, one Fail, one Not run, two left blank (24 checks
on the iPhone and the laptop). Accept for 18.11, 18.12 and 18.15; Revise for 18.13 and 18.14.**

- Check 13 failed on the iPhone (laptop Not run): the owner's picture shows the Yumi's line breaking inside its last
  fact, "Damage 4k2 (Willow Leaf" with the closing ")" alone at the start of the next line.
- Check 14 was left blank on both devices, with "I think it passes" and "Are these screenshots what you were
  expecting", and three iPhone pictures: the Attack & Damage window (sums, then "Your weapons' own rules" for Katana,
  Wakizashi and Yumi: what the check expected), and the Weapons card's Katana row with its i and that i's window (the
  card unit 18.15 takes off the screen).
- Comments on passing checks: check 7 (Pass): make "Give it a name." more central, a bit bigger and red, so the player
  sees why the weapon did not save (a clearer error message), with a laptop picture. Check 16 (Pass): the Edit window's
  Notes box cuts the note off (it can be scrolled by selecting the text, but is hard to read); "Maybe have the note
  fill down?", with a laptop picture.
- In the chat (18 December 2026), with a laptop picture of 18.15's list: move each row's Edit, Equip and Remove up
  beside the name, to take away the unused space on their own line, and do the same for Armour you own.

Every check was worded from the screen: `qa/build/rehearse-18b.cjs` walked each step on the stage builds (stages 7 to
12, each checked against `qa/build/stages.json`) and printed what the screen shows (18 December 2026), on the phone and,
for stages 8 and 12, the laptop. It found no defect. The test character, `qa/device/P18b Kakita Aiko (made on release
18a).json`, is a Kakita Bushi made by hand on release 18a as live (`qa/build/make-device-18b.cjs`), with its Katana and
Wakizashi in Weapons you own, not equipped.

Five units, one weapons list: 18.11 to 18.15. Open each unit's preview on the iPhone (Safari) and the laptop (Edge) and compare it with the one before. Mark each row Pass, Fail or Not run per device, add comments as you go, then pick Accept, Revise or Remove for each unit. Test character, sent in the chat: **P18b Kakita Aiko (made on release 18a).json**, a Kakita Bushi made on the live app, with a Katana and a Wakizashi in Weapons you own. Each preview keeps its own characters, so import it in each one (Import JSON on the Characters screen).

## How to check

Each preview also holds every unit before it, so the last one shows the whole group. Rows marked (optional) can be left blank. A row that names one device: mark the other Not run.

| Unit | Preview | Compared with | Checks |
|---|---|---|---|
| 18.11 The Add Weapon window | [claude-p18-11](https://claude-p18-11.l5r-character-sheet-creator.pages.dev/) | [the live app](https://l5r-character-sheet-creator.pages.dev/) | 1–5 |
| 18.12 A weapon of your own | [claude-p18-12](https://claude-p18-12.l5r-character-sheet-creator.pages.dev/) | [claude-p18-11](https://claude-p18-11.l5r-character-sheet-creator.pages.dev/) | 6–9 |
| 18.13 Each weapon’s facts on its row | [claude-p18-13](https://claude-p18-13.l5r-character-sheet-creator.pages.dev/) | [claude-p18-12](https://claude-p18-12.l5r-character-sheet-creator.pages.dev/) | 10–14 |
| 18.14 Edit on each weapon | [claude-p18-14](https://claude-p18-14.l5r-character-sheet-creator.pages.dev/) | [claude-p18-13](https://claude-p18-13.l5r-character-sheet-creator.pages.dev/) | 15–19 |
| 18.15 One weapons list | [claude-p18-15](https://claude-p18-15.l5r-character-sheet-creator.pages.dev/) | [claude-p18-14](https://claude-p18-14.l5r-character-sheet-creator.pages.dev/) | 20–24 |

## 18.11 · The Add Weapon window

**Preview:** [claude-p18-11](https://claude-p18-11.l5r-character-sheet-creator.pages.dev/), compared with [the live app](https://l5r-character-sheet-creator.pages.dev/). Import P18b Kakita Aiko (made on release 18a).json, then open Equipment.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 1 | Weapons you own, + Add Weapon: an “Add weapon” window opens (the live app opens the Weapons card’s list instead), with Search, Skill (All Skills) and every weapon, each with its Skill, size and dice (“Katana: Kenjutsu · Medium · 3k2”) | Pass | Pass |  |
| 2 | Skill: Kenjutsu shows only Katana, Ninja-to, No-dachi, Parangu, Scimitar and Wakizashi | Pass | Pass |  |
| 3 | Skill back to All Skills; Search “yari” shows Nage-yari and Yari; Search “zzz” says “No weapon in the list matches.” | Pass | Pass |  |
| 4 | Search “yumi”, choose Yumi: the window closes and Yumi is in Weapons you own with an Equip button (owned, not equipped) | Pass | Pass |  |
| 5 | The window fits the screen: nothing runs off its side | Pass | Pass |  |

**Decision:** Accept

## 18.12 · A weapon of your own

**Preview:** [claude-p18-12](https://claude-p18-12.l5r-character-sheet-creator.pages.dev/), compared with [claude-p18-11](https://claude-p18-11.l5r-character-sheet-creator.pages.dev/). Import the character, then open Equipment.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 6 | + Add Weapon: the last choice is “Something else…”, “A weapon of your own: you give its Skill, dice and size”; it is still there under “No weapon in the list matches.” | Pass | Pass |  |
| 7 | Something else… shows Name, Skill, Attack, Damage, Size (Medium chosen) and Notes, then Save; Save with no name says “Give it a name.” | Pass | Pass | Make “Give it a name.” more central, a bit bigger and red: a clearer error message (picture) |
| 8 | Name Grandfather’s Tessen, Skill Jiujutsu, Attack 4k2, Damage 2k1, Size Small, Save: it is in Weapons you own, owned, not equipped | Pass | Pass |  |
| 9 | Equip the Tessen, then Combat: its row reads “Main hand · Jiujutsu”, Attack 4k2, Damage 2k1 | Pass | Pass |  |

**Decision:** Accept

## 18.13 · Each weapon’s facts on its row

**Preview:** [claude-p18-13](https://claude-p18-13.l5r-character-sheet-creator.pages.dev/), compared with [claude-p18-12](https://claude-p18-12.l5r-character-sheet-creator.pages.dev/). Import the character, then open Equipment.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 10 | Weapons you own: no i on any weapon; under the Katana “Kenjutsu · Attack 4k3 · Damage 5k2 · Medium”, under the Wakizashi “Kenjutsu · Attack 4k3 · Damage 4k2 · Range 20 ft · Medium” (claude-p18-12 says only “Kenjutsu · Medium”) | Pass | Pass |  |
| 11 | + Add Weapon, Yumi: its line reads “Kyujutsu · Attack 4k3 · Damage 4k2 (Willow Leaf) · Range 250 ft · Large” | Pass | Pass |  |
| 12 | Equip the Katana, then Combat: its Attack (4k3) and Damage (5k2) are the same as its line | Pass | Pass |  |
| 13 | iPhone: the Yumi’s line wraps between facts, never inside one (“Damage 4k2 (Willow Leaf)” stays together) | Fail | Not run | Picture: “(Willow Leaf” then “)” alone on the next line |
| 14 | The Attack & Damage i (on the Weapons card’s heading, under Weapons you own): after the sums, “Your weapons’ own rules” lists Katana, Wakizashi and Yumi, each with its rule |  |  | “I think it passes”; “Are these screenshots what you were expecting” (three pictures) |

**Decision:** Revise

## 18.14 · Edit on each weapon

**Preview:** [claude-p18-14](https://claude-p18-14.l5r-character-sheet-creator.pages.dev/), compared with [claude-p18-13](https://claude-p18-13.l5r-character-sheet-creator.pages.dev/). Import the character, then open Equipment.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 15 | Each weapon has Edit, Equip and Remove on a line under its name, as Armour you own’s rows have | Pass | Pass |  |
| 16 | Edit on the Katana: an “Edit weapon” window with Name Katana, Skill Kenjutsu, Attack and Damage empty showing the sheet’s own in grey (4k3, 5k2), Size Medium, Notes its rule, then Save and Remove | Pass | Pass | Notes is cut off; scrolling it by selecting the text works but is hard to read. “Maybe have the note fill down?” (picture) |
| 17 | Attack 7k3, Save: its line reads “Attack 7k3”; Edit again, empty Attack, Save: back to “Attack 4k3” | Pass | Pass |  |
| 18 | Edit, Name “Grandfather’s Katana”, Save: its line still reads “Kenjutsu · Attack 4k3 · Damage 5k2 · Medium” (it stays a katana) | Pass | Pass |  |
| 19 | Edit, Remove asks “Remove Grandfather’s Katana? It leaves Weapons you own and the Weapons card.”; Cancel keeps it | Pass | Pass |  |

**Decision:** Revise

## 18.15 · One weapons list

**Preview:** [claude-p18-15](https://claude-p18-15.l5r-character-sheet-creator.pages.dev/), compared with [claude-p18-14](https://claude-p18-14.l5r-character-sheet-creator.pages.dev/). Import the character, then open Equipment. This preview holds the whole release.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 20 | Equipment shows one list of weapons, Weapons you own; no Weapons card under it | Pass | Pass |  |
| 21 | The i at the right-hand end of the Weapons you own heading opens Attack & Damage, ending “A weapon added with + Add Weapon fills its DR, Size and Skill automatically; a number typed in Edit’s Attack or Damage box is rolled exactly as typed.”, then your weapons’ own rules | Pass | Pass |  |
| 22 | Remove on the Wakizashi asks “Remove Wakizashi? It leaves Weapons you own.”; Cancel keeps it | Pass | Pass |  |
| 23 | Laptop: Print (Ctrl+P): the print preview’s weapons table lists every weapon | Pass | Pass |  |
| 24 | Equip the Katana, then Combat: its Attack opens the roll as before | Pass | Pass |  |

**Decision:** Accept

## Comments

Anything that looks wrong, or a change you want on a Revise: write it here, in the Comments column, or comment on the row.
