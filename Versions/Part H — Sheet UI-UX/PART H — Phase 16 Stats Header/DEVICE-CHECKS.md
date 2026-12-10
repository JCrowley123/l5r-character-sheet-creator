# Phase 16 Stats Header Device Round Checklist

10 December 2026 (Claude). A mirror of the Claude Doc the owner fills in:
https://claude.ai/artifact/H8frFNmfyV5kexwXGEFa1f. The Doc is the record; this file only mirrors it.

This round covers release 16a of Phase 16, the stats header: units 16.1 to 16.8. Open each unit's preview on the iPhone
(Safari) and the laptop (Edge), and compare it with the one before. Mark each row Pass, Fail or Not run per device, and
add comments as you go. Then pick Accept, Revise or Remove for each unit. Test characters, both sent in the chat (import
each with Import JSON on the Characters screen): **P16 Kuni Shugenja (dense).json** for 16.1 to 16.7, the dense
character earlier rounds used, and **P16 Kakita Bushi (Initiative).json** for 16.8. Both are in `qa/device/`.

## How to check

Each preview also holds every unit before it, so the 16.8 preview shows the whole header. Rows marked (optional) can be
left blank. On a row that names one device, mark the other Not run. 16.1 is compared with the live site, which has no
header yet.

| Unit | Preview | Compared with | Checks |
|---|---|---|---|
| 16.1 Your stats under your name | [claude-p16-1](https://claude-p16-1.l5r-character-sheet-creator.pages.dev/) | [live site](https://l5r-character-sheet-creator.pages.dev/) | 1–8 |
| 16.2 Tap a stat to reach its card | [claude-p16-2](https://claude-p16-2.l5r-character-sheet-creator.pages.dev/) | 16.1 preview | 9–13 |
| 16.3 Quick Access goes | [claude-p16-3](https://claude-p16-3.l5r-character-sheet-creator.pages.dev/) | 16.2 preview | 14–15 |
| 16.4 In a fight | [claude-p16-4](https://claude-p16-4.l5r-character-sheet-creator.pages.dev/) | 16.3 preview | 16–18 |
| 16.5 The Combat i's at the end of their headings | [claude-p16-5](https://claude-p16-5.l5r-character-sheet-creator.pages.dev/) | 16.4 preview | 19–20 |
| 16.6 One Stance i | [claude-p16-6](https://claude-p16-6.l5r-character-sheet-creator.pages.dev/) | 16.5 preview | 21–23 |
| 16.7 Wounds leave Initiative alone | [claude-p16-7](https://claude-p16-7.l5r-character-sheet-creator.pages.dev/) | 16.6 preview | 24–25 |
| 16.8 Always-on Initiative bonuses | [claude-p16-8](https://claude-p16-8.l5r-character-sheet-creator.pages.dev/) | 16.7 preview | 26–29 |

## 16.1 · Your stats under your name

**Preview:** claude-p16-1, compared with the live site. Import P16 Kuni Shugenja (dense).json, then open any page.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 1 | Under the name are five stats: Wounds, Armor TN, Initiative, Void and Spell slots. On the iPhone they sit in two rows under the name; on the laptop they sit in the name row, after the name. | | | |
| 2 | iPhone: the name and its buttons stay on one line, and a long name ends in "…". | | | |
| 3 | The numbers match the sheet: Armor TN is Combat's Current TN, Initiative is Combat's Initiative, Void is the Void card's points, and Spell slots is used / total. | | | |
| 4 | On Combat, type 12 in Wounds taken: the header shows the wound level in red, and its small bar matches the wound bar. | | | |
| 5 | Spend a Void point on the Void card: the header's Void follows at once. | | | |
| 6 | Laptop: the top bar is no taller than on the live site. | | | |
| 7 | (optional) A new character who is not a caster shows no Spell slots stat. | | | |
| 8 | (optional) The browser's own print (Edge Ctrl+P; Safari Share → Print) leaves the header off the paper. | | | |

**Decision:**

## 16.2 · Tap a stat to reach its card

**Preview:** claude-p16-2, compared with the 16.1 preview. Same character; start from any page other than the one each
stat opens.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 9 | Tap Void: Rings & Traits opens with the Void card at the top. | | | |
| 10 | Tap Wounds: Combat opens at the Wounds part. | | | |
| 11 | Tap Armor TN, then Initiative: each opens Combat at Armor & TN, with that part opened. | | | |
| 12 | Tap Spell slots: Spell Slots opens. | | | |
| 13 | Laptop: press Tab until a stat is outlined, then Enter: it goes to the same place as a tap. | | | |

**Decision:**

## 16.3 · Quick Access goes

**Preview:** claude-p16-3, compared with the 16.2 preview. Same character.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 14 | There is no Quick Access button at the bottom left, on any page. The dice button stays at the bottom right and still opens. | | | |
| 15 | What Quick Access showed is still to hand: the i on Combat's Wounds line (wound penalty), Armor & TN's i (the Armor TN breakdown), and Luck or Kharmic Tie pips on their own rows on Adv & Disadv, where the character has them. | | | |

**Decision:**

## 16.4 · In a fight

**Preview:** claude-p16-4, compared with the 16.3 preview. Same character, on the Combat page.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 16 | Tick Combat active: a line under the stats reads "In a fight · Round 1 · Center stance" (or your stance). | | | |
| 17 | Press Next Round, then pick another stance: the line follows both. | | | |
| 18 | Untick Combat active: the line goes. | | | |

**Decision:**

## 16.5 · The Combat i's at the end of their headings

**Preview:** claude-p16-5, compared with the 16.4 preview. Same character, on the Combat page.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 19 | The i on the "Armor & TN" and "Weapons" headings sits at the right-hand end of the heading, where the other cards' i sits. | | | |
| 20 | Each of those i's still opens its window. | | | |

**Decision:**

## 16.6 · One Stance i

**Preview:** claude-p16-6, compared with the 16.5 preview. Same character, on the Combat page.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 21 | The Stance heading has one i at its right-hand end, and there is no i under the five stance tiles. | | | |
| 22 | That i opens one window listing all five stances, with yours marked "Your stance now" and in view. | | | |
| 23 | Tapping a tile still changes the stance; opening the i does not. | | | |

**Decision:**

## 16.7 · Wounds leave Initiative alone

**Preview:** claude-p16-7, compared with the 16.6 preview. Same character; on Combat, type 12 in Wounds taken first.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 24 | Roll Initiative (the 🎲 beside Initiative on Combat): the roll's preview shows no wound penalty. In the 16.6 preview it does. | | | |
| 25 | Roll a Skill while still hurt: its preview still shows the wound penalty. | | | |

**Decision:**

## 16.8 · Always-on Initiative bonuses

**Preview:** claude-p16-8, compared with the 16.7 preview. Import P16 Kakita Bushi (Initiative).json: a Kakita Bushi with
Iaijutsu 3, Polearms 3 and a Nagamaki. Open Combat.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 26 | Under Initiative, a line starts "Always on: Kakita Bushi Technique +6 (twice your Iaijutsu Rank (3), Core p.109)", and the Initiative figure includes the +6. | | | |
| 27 | Roll Initiative: the roll's preview lists the Kakita bonus. | | | |
| 28 | In Round 1 the line also shows "Polearms mastery (Rank 3) +5". Tick Combat active and press Next Round: the Polearms part goes; Kakita's stays. | | | |
| 29 | Import P16 Kuni Shugenja (dense).json again: there is no "Always on" line. | | | |

**Decision:**

Foresight, Swift weapons and Striking as Void are not in this unit; they wait for step 6 (Techniques as modifiers), as
agreed on 10 December.

## Comments

**Owner, 10 December 2026 (in the chat):** every check passed as described. Three comments, put on a board of fixes
(<https://claude.ai/artifact/2vnsrCfsDyveSuPZvyBWZD>) before anything is built: the Armor TN shield looks cramped at
two digits (16.1); long names cut with "…" look messy and cramped (16.1); the 16.8 "Always on" line looks cramped
and messy (16.8: the line squeezes the Initiative box; see the phase README, "The device round").

Anything that looks wrong, or a change you want on a Revise: write it here, in the Comments column, or comment on the
row.
