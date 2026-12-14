# Phase 17 Combat Tab Release 17b Revision 1 Device Check

14 December 2026

Three revised units cover the wound log (17.12), Rest (17.13) and keeping a fight (17.14). Open each unit's preview on the iPhone (Safari) and the laptop (Edge) and compare it with the one before. Mark each row Pass, Fail or Not run per device, add comments as you go, then pick Accept, Revise or Remove for each unit. Each preview has its own saved characters. Import *P17 Mirumoto Kenji.json* for 17.12 and 17.14, *P17 Kuni Shugenja (dense).json* and *P17 Mirumoto Kenji (Yume-do).json* for 17.13 and 17.14.

## How to check

Each preview also holds every unit before it, so the last one shows the whole group. Rows marked (optional) can be left blank. A row that names one device: mark the other Not run.

| Unit | Preview | Compared with | Checks |
|---|---|---|---|
| 17.12 The wound log | [claude-p17br-12](https://claude-p17br-12.l5r-character-sheet-creator.pages.dev/) | [claude-p17-12](https://claude-p17-12.l5r-character-sheet-creator.pages.dev/) | 1–9 |
| 17.13 Rest | [claude-p17br-13](https://claude-p17br-13.l5r-character-sheet-creator.pages.dev/) | [claude-p17-13](https://claude-p17-13.l5r-character-sheet-creator.pages.dev/) | 10–16 |
| 17.14 The fight kept | [claude-p17br-14](https://claude-p17br-14.l5r-character-sheet-creator.pages.dev/) | [claude-p17-14](https://claude-p17-14.l5r-character-sheet-creator.pages.dev/) | 17–24 |

## 17.12 · The wound log

**Preview:** [claude-p17br-12](https://claude-p17br-12.l5r-character-sheet-creator.pages.dev/), compared with [claude-p17-12](https://claude-p17-12.l5r-character-sheet-creator.pages.dev/). Import P17 Mirumoto Kenji.json and open Combat. This preview has no Rest button or rest entries yet.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 1 | In Combat, Wounds shows the track, "Take damage" and "Heal" with no log or "Adjust total" beneath them |  |  |  |
| 2 | Open "Take damage" and choose "Log". It says "No Wounds logged yet." |  |  |  |
| 3 | iPhone only. "Take damage", "Heal" and "Log" fit on one row (on the laptop, mark Not run) |  |  |  |
| 4 | In "Take damage", enter 12 and take the hit. Repeat with 8. Reopen Wounds, choose "Log" and check that both hits are listed |  |  |  |
| 5 | The top line reads "took 5 (8 − Reduction 3) → Nicked" above "took 9 (12 − Reduction 3) → Healthy" and only the top line has "Undo" |  |  |  |
| 6 | Press "Undo" once. The total returns to 9 and only the first hit remains |  |  |  |
| 7 | Under "Correct the total", tap "Adjust total". The − button, slider, number and + button appear with "Done" |  |  |  |
| 8 | Press + twice and "Done". One new line reads "total set to 11 (was 9) → Nicked" |  |  |  |
| 9 | Switch straight to "Heal", type 11 and heal. Reopen "Log" to see just the healing entry with "Undo" |  |  |  |

**Decision:** ☐ Accept   ☐ Revise   ☐ Remove

## 17.13 · Rest

**Preview:** [claude-p17br-13](https://claude-p17br-13.l5r-character-sheet-creator.pages.dev/), compared with [claude-p17-13](https://claude-p17-13.l5r-character-sheet-creator.pages.dev/). Import P17 Kuni Shugenja (dense).json. This preview does not keep a fight after a reload.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 10 | On Spell Slots, use both Air slots. Spend one Void Point. Check that the header shows 2/3 and open "Rest" outside a fight |  |  |  |
| 11 | Under "Spell slots" the line reads "Air 0 of 2 left → 2 of 2 · the others are already full" |  |  |  |
| 12 | Under "Void Points" the line reads "2 of 3 left → 3 of 3" |  |  |  |
| 13 | Press "Rest 8 hours". The "Rested" summary repeats both changes and the header shows full slots and Void Points |  |  |  |
| 14 | Press "Undo rest". Both Air slots are used again and 2 Void Points remain |  |  |  |
| 15 | Import P17 Mirumoto Kenji (Yume-do).json. Take 30 damage with a Void Point ticked. Open "Rest" and choose "Short · 4 hours" to see "1 of 2 left → 2 of 2 (Yume-do)" (optional) |  |  |  |
| 16 | With those 17 Wounds, choose "A night · 8 hours" and "Rest 8 hours". Close Rest and open Wounds, then "Log". "Undo" on "a night’s rest: healed 7 → Healthy" restores 17 Wounds and 1 Void Point (optional) |  |  |  |

**Decision:** ☐ Accept   ☐ Revise   ☐ Remove

## 17.14 · The fight kept

**Preview:** [claude-p17br-14](https://claude-p17br-14.l5r-character-sheet-creator.pages.dev/), compared with [claude-p17-14](https://claude-p17-14.l5r-character-sheet-creator.pages.dev/). Use "Import JSON" in Characters to add P17 Kuni Shugenja (dense).json and P17 Mirumoto Kenji.json as separate characters. Open Kenji in Play. This preview includes all four units.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 17 | On Combat tick "In a fight", press "Next Round" twice, pick "Defense" and take 20 damage with a Void Point ticked. Check for Round 3 and 7 Wounds |  |  |  |
| 18 | Open the Kuni Shugenja from Characters. "In a fight" is off, Round 1 and Attack are selected, and "Your fight was kept" is absent |  |  |  |
| 19 | Reopen Kenji. "Your fight was kept" appears with Round 3, Defense and 7 Wounds. "Log" shows his hit and the Void spend still counts this Round |  |  |  |
| 20 | Open the Shugenja again. It still shows Round 1, Attack, no fight, no kept-fight note and no wound log entries |  |  |  |
| 21 | Reopen Kenji and reload the page. Open Kenji from Characters. Round 3, Defense, the Void spend and his log return |  |  |  |
| 22 | With Kenji in his fight, use "Import JSON" in Characters to add the Yume-do file. Open it to see Round 1, Attack, no fight and no kept-fight note |  |  |  |
| 23 | Return to Kenji, then choose "Create New Character" in Characters. Choose "Exit" and "Leave" in the wizard. On Combat the new sheet starts at Round 1 in Attack with no fight or kept-fight note |  |  |  |
| 24 | Reopen the original Kenji. His Round 3 fight and 7 Wounds are still there |  |  |  |

**Decision:** ☐ Accept   ☐ Revise   ☐ Remove

## Comments

Anything that looks wrong, or a change you want on a Revise: write it here, in the Comments column, or comment on the row.
