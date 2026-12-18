# Phase 18 Starting Equipment Release 18b Revision 1 Device Re-check

18 December 2026 (Claude). A mirror of the Claude Doc the owner fills in, https://claude.ai/artifact/SoaH75ZaSVJDvSmEXHSWoF
(the standard format of 15b group 4, as the round’s own Doc). The Doc is the record; this file only mirrors it.

**Result, filled in by the owner on 18 December 2026: 31 of 38 Pass, no Fail, 7 Not run (19 checks on the iPhone
and the laptop). Accept for all four units: 18.12, 18.13, 18.14 and 18.16.** The Not runs are the five rows that name
one device (12, 13 and 14 on the iPhone; 15 and 16 on the laptop) and the optional check 19 on both. No comments, in
the table or on the Doc.

Every check was worded from the screen: `qa/build/rehearse-18b-r1.cjs` imported the test character and walked each step
on the preview builds (stages 9, 10, 11 and 13, each checked against `qa/build/stages.json`), on the phone (390 px), the
laptop (1440 px) and, for 18.16, a 700 px window (18 December 2026). It found no defect. One difference too small to
see: with the armour worn, “Take off” is 89 px wide against the others’ 88, so that row’s buttons sit 1 px to the left
on the laptop. The test character is the round’s own, `qa/device/P18b Kakita Aiko (made on release 18a).json`.

Four units: 18.12, 18.13 and 18.14 as revised from the board, and a new unit, 18.16. Open each unit’s preview on the iPhone (Safari) and the laptop (Edge) and compare it with the round’s preview. Mark each row Pass, Fail or Not run per device, add comments as you go, then pick Accept, Revise or Remove for each unit. Test character: **P18b Kakita Aiko (made on release 18a).json**, the round’s own file: a Kakita Bushi with a Katana and a Wakizashi in Weapons you own and Light Armor in Armour you own. Each preview keeps its own characters, so import it in each one (Import JSON on the Characters screen).

## How to check

Each preview also holds every unit before it, so the last one shows the whole release. Rows marked (optional) can be left blank. A row that names one device: mark the other Not run.

| Unit | Preview | Compared with | Checks |
|---|---|---|---|
| 18.12 A weapon of your own (revised) | [claude-p18br-12](https://claude-p18br-12.l5r-character-sheet-creator.pages.dev/) | [claude-p18-12](https://claude-p18-12.l5r-character-sheet-creator.pages.dev/) | 1–4 |
| 18.13 Each weapon’s facts on its row (revised) | [claude-p18br-13](https://claude-p18br-13.l5r-character-sheet-creator.pages.dev/) | [claude-p18-13](https://claude-p18-13.l5r-character-sheet-creator.pages.dev/) | 5–7 |
| 18.14 Edit on each weapon (revised) | [claude-p18br-14](https://claude-p18br-14.l5r-character-sheet-creator.pages.dev/) | [claude-p18-14](https://claude-p18-14.l5r-character-sheet-creator.pages.dev/) | 8–11 |
| 18.16 Buttons beside the name (new) | [claude-p18br-16](https://claude-p18br-16.l5r-character-sheet-creator.pages.dev/) | [claude-p18-15](https://claude-p18-15.l5r-character-sheet-creator.pages.dev/) | 12–19 |

## 18.12 · A weapon of your own

**Preview:** [claude-p18br-12](https://claude-p18br-12.l5r-character-sheet-creator.pages.dev/), compared with [claude-p18-12](https://claude-p18-12.l5r-character-sheet-creator.pages.dev/). Import the character, then open Equipment.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 1 | + Add Weapon, Something else…, Save with no name: “Give it a name.” appears centred just above Save, bigger and in dark red (claude-p18-12 shows it small and grey, at the left) | Pass | Pass |  |
| 2 | Notes starts one line tall; type a note of two sentences or more: the box grows to show all of it, with nothing cut off | Pass | Pass |  |
| 3 | In Notes, press Return: no new line is added; the note stays one paragraph | Pass | Pass |  |
| 4 | Name Grandfather’s Tessen, Skill Jiujutsu, Attack 4k2, Damage 2k1, Size Small, Save: it is in Weapons you own, owned, not equipped | Pass | Pass |  |

**Decision:** Accept

## 18.13 · Each weapon’s facts on its row

**Preview:** [claude-p18br-13](https://claude-p18br-13.l5r-character-sheet-creator.pages.dev/), compared with [claude-p18-13](https://claude-p18-13.l5r-character-sheet-creator.pages.dev/). Import the character, open Equipment, then + Add Weapon, Yumi.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 5 | Under the Katana “Kenjutsu · Attack 4k3 · Damage 5k2 · Medium”, under the Wakizashi “Kenjutsu · Attack 4k3 · Damage 4k2 · Range 20 ft · Medium”, under the Yumi “Kyujutsu · Attack 4k3 · Damage 4k2 (Willow Leaf) · Range 250 ft · Large” | Pass | Pass |  |
| 6 | Each line wraps only between facts (the Yumi’s may also break just before “(Willow Leaf)”): no line starts with “·” or “)”. claude-p18-13 put the Yumi’s “)” alone on the next line | Pass | Pass |  |
| 7 | The Attack & Damage i (on the Weapons card’s heading, under Weapons you own): after the sums, “Your weapons’ own rules” lists Katana, Wakizashi and Yumi, each with its rule (left blank in the round; the pictures you sent with it show exactly this) | Pass | Pass |  |

**Decision:** Accept

## 18.14 · Edit on each weapon

**Preview:** [claude-p18br-14](https://claude-p18br-14.l5r-character-sheet-creator.pages.dev/), compared with [claude-p18-14](https://claude-p18-14.l5r-character-sheet-creator.pages.dev/). Import the character, then open Equipment.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 8 | Edit on the Katana: Notes shows its whole rule (“Spend 1 Void Point … extra-Void abilities).”) over several lines, nothing cut off (claude-p18-14 shows one line); the window fits the screen, with Save and Remove in reach | Pass | Pass |  |
| 9 | In Notes, press Return: no new line is added | Pass | Pass |  |
| 10 | Clear Notes and type “Short”: the box shrinks to one line. Close with ✕ without saving, then Edit again: the whole rule is back | Pass | Pass |  |
| 11 | Notes “My grandfather’s blade.”, Save, then Edit again: Notes reads “My grandfather’s blade.” | Pass | Pass |  |

**Decision:** Accept

## 18.16 · Buttons beside the name

**Preview:** [claude-p18br-16](https://claude-p18br-16.l5r-character-sheet-creator.pages.dev/), compared with [claude-p18-15](https://claude-p18-15.l5r-character-sheet-creator.pages.dev/). Import the character, open Equipment, then + Add Weapon, Yumi. This preview holds the whole release.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 12 | Laptop: in Weapons you own, each weapon’s Edit, Equip and Remove sit beside its name, on the same line as its facts; each row is about half as tall as on claude-p18-15 | Not run | Pass |  |
| 13 | Laptop: the buttons line up in columns down the list (every Edit under Edit, every Remove under Remove), all one width | Not run | Pass |  |
| 14 | Laptop: in Armour you own, Light Armor’s Edit, Wear and Remove sit beside its name, in the same columns as the weapons’ buttons | Not run | Pass |  |
| 15 | iPhone: Edit, Equip and Remove stay on a line under each name, in both lists, as on claude-p18-15 | Pass | Not run |  |
| 16 | iPhone: Light Armor’s line “Light armour · +5 Armor TN · Reduction 3 · Athletics and Stealth TN +5” wraps only between facts | Pass | Not run |  |
| 17 | Equip the Katana and Wear the armour: Unequip and Take off take Equip’s and Wear’s places and the armour shows Worn; on the laptop each row stays on one line | Pass | Pass |  |
| 18 | Remove on the Wakizashi asks “Remove Wakizashi? It leaves Weapons you own.”; Cancel keeps it | Pass | Pass |  |
| 19 | Laptop: narrow the Edge window to under about 768 px wide: the buttons go back under each name (optional) | Not run | Not run |  |

**Decision:** Accept

## Comments

Anything that looks wrong, or a change you want on a Revise: write it here, in the Comments column, or comment on the row.
