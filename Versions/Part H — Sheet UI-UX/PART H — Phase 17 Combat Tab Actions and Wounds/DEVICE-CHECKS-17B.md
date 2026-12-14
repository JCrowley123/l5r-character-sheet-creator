# Phase 17 Combat Tab Release 17b Device Round Checklist

14 December 2026 (Claude). A mirror of the Claude Doc the owner fills in, https://claude.ai/artifact/4Ct8AQ54X2AgPv8FEzUiRT
(the standard format of 15b group 4). The Doc is the record; this file only mirrors it. Results as the owner
filled them in (Doc revision 534, read 14 December 2026): 31 checks Pass on both devices, check 32 Fail on both;
Accept 17.11, Revise 17.12, 17.13 and 17.14.

Four units, the Combat tab's wounds and rest: 17.11 to 17.14. Open each unit's preview on the iPhone (Safari) and the laptop (Edge) and compare it with the one before. Mark each row Pass, Fail or Not run per device, add comments as you go, then pick Accept, Revise or Remove for each unit. Test characters, sent in the chat: **P17 Mirumoto Kenji.json** for most checks, **P17 Kuni Shugenja (dense).json** for 17.13's spell slots and 17.14's older save, and **P17 Mirumoto Kenji (Yume-do).json** for 17.13's short rest. Each preview keeps its own characters, so import them in each one (Import JSON on the Characters screen).

## How to check

Each preview also holds every unit before it, so the last one shows the whole group. Rows marked (optional) can be left blank. A row that names one device: mark the other Not run.

| Unit | Preview | Compared with | Checks |
|---|---|---|---|
| 17.11 The Wounds window | [claude-p17-11](https://claude-p17-11.l5r-character-sheet-creator.pages.dev/) | [the live app](https://l5r-character-sheet-creator.pages.dev/) | 1–10 |
| 17.12 The wound log | [claude-p17-12](https://claude-p17-12.l5r-character-sheet-creator.pages.dev/) | [claude-p17-11](https://claude-p17-11.l5r-character-sheet-creator.pages.dev/) | 11–17 |
| 17.13 Rest | [claude-p17-13](https://claude-p17-13.l5r-character-sheet-creator.pages.dev/) | [claude-p17-12](https://claude-p17-12.l5r-character-sheet-creator.pages.dev/) | 18–26 |
| 17.14 The fight kept | [claude-p17-14](https://claude-p17-14.l5r-character-sheet-creator.pages.dev/) | [claude-p17-13](https://claude-p17-13.l5r-character-sheet-creator.pages.dev/) | 27–32 |

## 17.11 · The Wounds window

**Preview:** [claude-p17-11](https://claude-p17-11.l5r-character-sheet-creator.pages.dev/), compared with [the live app](https://l5r-character-sheet-creator.pages.dev/). Import P17 Mirumoto Kenji.json, then open Combat; this preview has no wound log yet (17.12) and no Rest (17.13).

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 1 | In the Wounds section, under the track, two new buttons: Take damage and Heal | Pass | Pass |  |
| 2 | Take damage opens the Wounds window; type 20: "− Reduction 3 = 17 Wounds", and the track shows Healthy now and Grazed after this | Pass | Pass |  |
| 3 | Tick "Spend a Void Point: 10 fewer": the sum ends "− Void 10 = 7 Wounds" and the button reads "Take 7 Wounds"; untick it | Pass | Pass |  |
| 4 | Type 60: the track stops at Out and the window says "This hit takes you past 38 Wounds: it would kill you" | Pass | Pass |  |
| 5 | Close with ✕: nothing changes (0 Wounds, 2 Void Points) | Pass | Pass |  |
| 6 | Take damage, type 20, press "Take 17 Wounds": the Wounds section and the header read Grazed, 17 of 38 | Pass | Pass |  |
| 7 | "Reduce damage by 10" under the Actions card's Free actions opens the same window with the Void Point ticked; close it with ✕ | Pass | Pass |  |
| 8 | Tick "In a fight", take 15 with the Void Point, then open Take damage again: the Void Point is greyed, "You have already spent a Void Point this Round" | Pass | Pass |  |
| 9 | Heal: type 5, press "Heal 5 Wounds": 5 fewer Wounds; under it "A night's rest: Heals 7 (2 × Stamina 3 + Insight Rank 1)", with no Rest link on this preview (17.13 adds it) | Pass | Pass |  |
| 10 | From the Skills page, tap Wounds in the header: the Wounds window opens over Skills; the page does not turn to Combat | Pass | Pass |  |

**Decision:** Accept

Built differently: Wounds in the header opens the window where you are, not on Combat; a hit past the track's end stops the Wounds at 38 and says it would kill you.

## 17.12 · The wound log

**Preview:** [claude-p17-12](https://claude-p17-12.l5r-character-sheet-creator.pages.dev/), compared with [claude-p17-11](https://claude-p17-11.l5r-character-sheet-creator.pages.dev/). Import P17 Mirumoto Kenji.json, then open Combat; this preview has no Rest yet (17.13).

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 11 | Under Take damage and Heal: "Wound log" with "No Wounds logged yet."; the −, slider and + are gone, behind "Adjust total" | Pass | Pass |  |
| 12 | Take 20: a line "took 17 (20 − Reduction 3) → Grazed" with Undo | Pass | Pass |  |
| 13 | Tick "In a fight", take 15 with the Void Point: the new line is first, "Round 1 · took 2 (15 − Reduction 3 − Void 10) → Hurt"; only it has Undo, and the log says "Only the latest entry can be undone" | Pass | Pass |  |
| 14 | Undo: back to 17 Wounds, Grazed, and the Void Point is back (2 Void Points) | Pass | Pass |  |
| 15 | Adjust total: the −, slider and + appear and the link reads Done; press + twice, then Done: one line "total set to 19 (was 17)" | Pass | Pass |  |
| 16 | Heal all your Wounds (Heal tab, type the total): the log keeps only that last line, with its Undo; the next Wound starts a new log | Pass | Pass |  |
| 17 | Take damage eleven times (any amount): the log keeps the newest 10 lines (optional) | Pass | Pass |  |

**Decision:** Revise

Built differently: back at no Wounds the log keeps the line that brought you there, with its Undo; Adjust total is one line, written on Done.

## 17.13 · Rest

**Preview:** [claude-p17-13](https://claude-p17-13.l5r-character-sheet-creator.pages.dev/), compared with [claude-p17-12](https://claude-p17-12.l5r-character-sheet-creator.pages.dev/). Import P17 Mirumoto Kenji.json, then open Combat.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 18 | A Rest button with a small campfire, drawn like Manage: iPhone last among the header's stats, after Void; laptop just after the stats | Pass | Pass |  |
| 19 | Take 30 with the Void Point ticked (17 Wounds, 1 Void Point), then Rest: the window has the campfire in its title and lists "Heals 7 (2 × Stamina 3 + Insight Rank 1): 17 → 10, Grazed → Healthy", "Void Points 1 → 2 of 2" and what is not reset | Pass | Pass |  |
| 20 | Cancel: nothing changes | Pass | Pass |  |
| 21 | Rest again, press "Rest 8 hours": "Rested: healed 7 Wounds · Void Points 2 of 2." with Undo rest and Close; the log gains "a night's rest: healed 7 → Healthy" | Pass | Pass |  |
| 22 | Undo rest: back to 17 Wounds and 1 Void Point | Pass | Pass |  |
| 23 | Tick "In a fight": Rest is greyed; tap it: "Rest waits until the fight ends: untick In a fight first."; untick it and Rest works again | Pass | Pass |  |
| 24 | Heal tab: the night's rest line now ends "and brings back Void Points and spell slots: Rest ›", which opens the Rest window | Pass | Pass |  |
| 25 | Import P17 Kuni Shugenja (dense).json and use two spell slots (Spell Slots page), then Rest: "Spell slots" lists them; "Rest 8 hours" fills them | Pass | Pass | I would mention that the wording around the spell slots looks a bit confusing: it suggests that the spells have gone up, which I take to mean the available spells have increased by 2, but it is not clear (with a screenshot of the Kuni's Rest window: "Spell slots: Air 0 → 2 · the rest are full") |
| 26 | Import P17 Mirumoto Kenji (Yume-do).json and take damage with the Void Point ticked: the Rest window has two tabs, "A night · 8 hours" and "Short · 4 hours"; Short brings back Void Points only | Pass | Pass |  |

**Decision:** Revise

Built differently: Rest also brings back the Bonus slots and counts Quick Healer; a rest is a log line whose Undo puts everything back; the Short tab shows only with Yume-do.

## 17.14 · The fight kept

**Preview:** [claude-p17-14](https://claude-p17-14.l5r-character-sheet-creator.pages.dev/), compared with [claude-p17-13](https://claude-p17-13.l5r-character-sheet-creator.pages.dev/). Import P17 Mirumoto Kenji.json, then open Combat.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 27 | Tick "In a fight", press Next Round twice, pick Defense, take 20 with the Void Point ticked; close the app (or reload the page) and open the character from the Characters screen: Round 3, Defense, 7 Wounds and the log are back | Pass | Pass |  |
| 28 | At the top of Combat: "Your fight was kept" with "Round 3, Defense stance, the Void you spent this Round and the wound log" and a ✕ | Pass | Pass |  |
| 29 | Take damage: the Void Point is still greyed, "You have already spent a Void Point this Round" | Pass | Pass |  |
| 30 | ✕ hides the note; close the app and open the character again: the note and the fight are back | Pass | Pass |  |
| 31 | Untick "In a fight": the note goes; close and open again: no fight and no note (Round 1); the wound log stays | Pass | Pass |  |
| 32 | Import P17 Kuni Shugenja (dense).json, saved before this preview: it opens as before, Round 1, with no note (optional) | Fail | Fail | When I opened the shugenja it says fight round 3. This may be because to close the kenji character for the previous tests I just went to characters, opened the shugenja character and then reopened kenji. Please make sure that if the characters are opened that they do not pull across the fight data including rounds from other characters: they should be separated |

**Decision:** Revise

Built differently: no save-format step, so older saves load as before; called Raises come back but nothing shows them until the duel; while In a fight the save changes as the fight goes on.

## Comments

Anything that looks wrong, or a change you want on a Revise: write it here, in the Comments column, or comment on the row.

## Revision board answers (14 December 2026)

Not part of the Doc: the owner's answers on the 17b revision board,
https://claude.ai/artifact/2zPeaFqzqeyGX9sJUT1DeC (the README's "Revision board (release 17b), round 1" has the cards,
the options weighed and the full record).

| Card | Unit | Answer |
|---|---|---|
| 1 | 17.12 | A Log tab in the Wounds window (recommended) |
| 2 | 17.12 | Move Adjust total into the Log tab (recommended) |
| 3 | 17.13 | Approve: "Air 0 of 2 left → 2 of 2 · the others are already full" (recommended) |
| 4 | 17.13 | Approve: "2 of 3 left → 3 of 3" on the Void Points line (recommended) |
| 5 | 17.14 | Fix it in 17.14 (recommended; asked again, as no answer had saved): each character shows only its own kept fight, or none |
