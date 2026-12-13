# Phase 17 Combat Tab Release 17a Revision 1 Device Check

13 December 2026 (Claude). A mirror of the Claude Doc the owner fills in,
https://claude.ai/artifact/SMvmNxMSXi2qvZcSF8g6Aj, in the standard format of 15b group 4. The Doc is the record; this
file only mirrors it. The 17a round's own checklist and results are in `DEVICE-CHECKS.md`.

Results mirrored 13 December 2026 from Doc revision 286: 20 of 21 checks Pass (rows 1-3 Not run on the device each
names, as asked); check 19 Fail on both devices. Accept 17.1, 17.3, 17.5, 17.6, 17.7, 17.10; Revise 17.8. The owner
then wrote in the chat that if preview 10 is the latest build and Feint works there, 17.8 is kept and the Feint
question is closed: see the note under 17.8.

Seven units, revised after the 17a device round: 17.1, 17.3, 17.5, 17.6, 17.7, 17.8 and 17.10. Open each unit's preview on the iPhone (Safari) and the laptop (Edge) and compare it with the one before. Mark each row Pass, Fail or Not run per device, add comments as you go, then pick Accept, Revise or Remove for each unit. Test characters, sent in the chat: *P17 Mirumoto Kenji.json* (every unit but 17.3) and *P17 Kuni Shugenja (dense).json* (17.3).

## How to check

Each preview also holds every unit before it, so the last one shows the whole group. Rows marked (optional) can be left blank. A row that names one device: mark the other Not run.

| Unit | Preview | Compared with | Checks |
|---|---|---|---|
| 17.1 The Actions card | [claude-p17r-1](https://claude-p17r-1.l5r-character-sheet-creator.pages.dev/) | [claude-p17-1](https://claude-p17-1.l5r-character-sheet-creator.pages.dev/) | 1–6 |
| 17.3 Kata and Kiho in the list | [claude-p17r-3](https://claude-p17r-3.l5r-character-sheet-creator.pages.dev/) | [claude-p17-3](https://claude-p17-3.l5r-character-sheet-creator.pages.dev/) | 7–8 |
| 17.5 Owned and equipped | [claude-p17r-5](https://claude-p17r-5.l5r-character-sheet-creator.pages.dev/) | [claude-p17-5](https://claude-p17-5.l5r-character-sheet-creator.pages.dev/) | 9–12 |
| 17.6 Hand slots | [claude-p17r-6](https://claude-p17r-6.l5r-character-sheet-creator.pages.dev/) | [claude-p17-6](https://claude-p17-6.l5r-character-sheet-creator.pages.dev/) | 13–15 |
| 17.7 Armour with a type | [claude-p17r-7](https://claude-p17r-7.l5r-character-sheet-creator.pages.dev/) | [claude-p17-7](https://claude-p17-7.l5r-character-sheet-creator.pages.dev/) | 16–18 |
| 17.8 Raises before the roll | [claude-p17r-8](https://claude-p17r-8.l5r-character-sheet-creator.pages.dev/) | [claude-p17-8](https://claude-p17-8.l5r-character-sheet-creator.pages.dev/) | 19 |
| 17.10 Ranged in the list | [claude-p17r-10](https://claude-p17r-10.l5r-character-sheet-creator.pages.dev/) | [claude-p17-10](https://claude-p17-10.l5r-character-sheet-creator.pages.dev/) | 20–21 |

## 17.1 · The Actions card

**Preview:** [claude-p17r-1](https://claude-p17r-1.l5r-character-sheet-creator.pages.dev/), compared with [claude-p17-1](https://claude-p17-1.l5r-character-sheet-creator.pages.dev/). Import P17 Mirumoto Kenji.json, then open Combat.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 1 | iPhone: the card's top line ("In a fight", the round, Next Round and Reset) is one row; Next Round and Reset are smaller than in the 17a preview, and as tall (on the laptop: mark Not run) | Pass | Not run |  |
| 2 | iPhone: tick "In a fight" and press Next Round until "Round 10": still one row (on the laptop: mark Not run) | Pass | Not run |  |
| 3 | Laptop: the top line is as in the 17a preview (on the iPhone: mark Not run) | Not run | Pass |  |
| 4 | "Skills ›" on Use a Skill opens a "Use a Skill" window over Combat: Your Skills, each with its dice (Kenjutsu 6k3), then Untrained with its note and the Untrained Skills list | Pass | Pass |  |
| 5 | In that window, Roll on Kenjutsu: the window closes and Kenjutsu's roll window opens; Cancel: still on Combat | Pass | Pass |  |
| 6 | In that window, Athletics under Untrained: an "Athletics (Unskilled)" roll window, still on Combat | Pass | Pass |  |

**Decision:** Accept

## 17.3 · Kata and Kiho in the list

**Preview:** [claude-p17r-3](https://claude-p17r-3.l5r-character-sheet-creator.pages.dev/), compared with [claude-p17-3](https://claude-p17-3.l5r-character-sheet-creator.pages.dev/). Import P17 Kuni Shugenja (dense).json, open Combat, then tick "In a fight".

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 7 | Soul of the Four Winds' Use, then "Roll Meditation" (this character has no Meditation): a "Meditation (Unskilled)" roll window opens over Combat, rolling and keeping Void; Cancel: still on Combat | Pass | Pass |  |
| 8 | Give the Kuni Meditation at Rank 1 (Manage, then Skills), then "Roll Meditation" again: Meditation's own roll window, not Unskilled (optional) | Pass | Pass |  |

**Decision:** Accept

## 17.5 · Owned and equipped

**Preview:** [claude-p17r-5](https://claude-p17r-5.l5r-character-sheet-creator.pages.dev/), compared with [claude-p17-5](https://claude-p17-5.l5r-character-sheet-creator.pages.dev/). Import P17 Mirumoto Kenji.json, then open Equipment.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 9 | "+ Add Weapon" and pick a Tanto in the add list: it joins Weapons you own unequipped, and is not on Combat | Pass | Pass |  |
| 10 | Each row of Weapons you own has Remove; Remove on the Tanto asks first; Cancel keeps it; Remove takes it off Weapons you own and the Weapons card | Pass | Pass |  |
| 11 | On Combat, "Hands ›" on "Draw or put away a weapon" opens a Hands window over Combat: "Medium or large: a Simple action. Small: a Free action.", then In your hands (each held weapon with Put away) and Also yours | Pass | Pass |  |
| 12 | Put away the Katana: the window stays open and the Katana moves to Also yours, with Draw; Draw moves it back; close the window: the Actions card lists what you hold | Pass | Pass |  |

**Decision:** Accept

## 17.6 · Hand slots

**Preview:** [claude-p17r-6](https://claude-p17r-6.l5r-character-sheet-creator.pages.dev/), compared with [claude-p17-6](https://claude-p17-6.l5r-character-sheet-creator.pages.dev/). Import P17 Mirumoto Kenji.json, then open Combat.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 13 | "Hands ›": In your hands shows Main hand (Katana) and Off hand (Wakizashi), each with Put away; under Also yours, the Yumi's Draw is greyed: "Takes both hands: put away what you hold first" | Pass | Pass |  |
| 14 | Add a Tanto (Equipment, "+ Add Weapon"), then "Hands ›": the Tanto's Draw is greyed, "Both hands are full: put one away first"; put away the Wakizashi: the Tanto's Draw works and fills the off hand | Pass | Pass |  |
| 15 | Put away both, then Draw the Yumi: Main hand Yumi, Off hand "Both hands" | Pass | Pass |  |

**Decision:** Accept

## 17.7 · Armour with a type

**Preview:** [claude-p17r-7](https://claude-p17r-7.l5r-character-sheet-creator.pages.dev/), compared with [claude-p17-7](https://claude-p17-7.l5r-character-sheet-creator.pages.dev/). Import P17 Mirumoto Kenji.json, then open Equipment.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 16 | Add "Lacquered Plate", Heavy ("+ Add Armour"): on each row of Armour you own, Edit, Wear or Take off, and Remove sit on a line under the name; the name and its numbers use the row's full width | Pass | Pass |  |
| 17 | Remove on Light Armor (worn): it asks first, "You are wearing it: it is taken off too"; Cancel keeps it; Remove takes it away and Worn reads "No armour" | Pass | Pass |  |
| 18 | Edit's Remove asks first too; Cancel keeps the armour (optional) | Pass | Pass |  |

**Decision:** Accept

## 17.8 · Raises before the roll

**Preview:** [claude-p17r-8](https://claude-p17r-8.l5r-character-sheet-creator.pages.dev/), compared with [claude-p17-8](https://claude-p17-8.l5r-character-sheet-creator.pages.dev/). Import P17 Mirumoto Kenji.json, open Combat, then press the Katana's Attack.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 19 | Pick Feint: its chip takes the look of a picked stance (a coloured outline, a light tint, the name in bold), and its name is easy to read | Fail | Fail | Owner: "The test should have been for called shots etc." "Their pips are correct but feint seems broken." When rolling, it does not ask for the TN and there seems to be no way to progress the roll (two screenshots in the Doc: Limb 1 picked; the Feint result, 6k3, 21). |

**Decision:** Revise

Note, 13 December: the Called Shot chips show the picked look ("Their pips are correct"), which is what 17.8's revision
changed; the check wrongly named Feint, which has a tick box rather than a chip. Feint's Armor TN box and Hit or Miss
belong to unit 17.9 (Hit or miss), so preview 8 (units 17.1 to 17.8) ends at the total, as in the screenshot; preview
10 is the full build, and there Feint asks for the TN and Hit or Miss with the Katana and the Yumi (checked on the
deployed file, below in the README). Kept as built on the owner's word.

## 17.10 · Ranged in the list

**Preview:** [claude-p17r-10](https://claude-p17r-10.l5r-character-sheet-creator.pages.dev/), compared with [claude-p17-10](https://claude-p17-10.l5r-character-sheet-creator.pages.dev/). Import P17 Mirumoto Kenji.json, open Combat, then hold the Yumi ("Hands ›": put away the Katana and the Wakizashi, Draw the Yumi).

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 20 | Attack with the Yumi, answering its range and arrow questions, then Cancel the roll window: the row reads "20 left" again | Pass | Pass |  |
| 21 | Attack again and roll: the row reads "19 left" | Pass | Pass |  |

**Decision:** Accept

## Comments

Anything that looks wrong, or a change you want on a Revise: write it here, in the Comments column, or comment on the row.
