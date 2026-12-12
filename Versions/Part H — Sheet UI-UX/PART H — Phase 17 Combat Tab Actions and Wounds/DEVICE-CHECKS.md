# Phase 17 Combat Tab Release 17a Device Round Checklist

12 December 2026 (Claude). A mirror of the Claude Doc the owner fills in:
https://claude.ai/artifact/KDRyfpx3sGLRYfCH1mhgpZ. The Doc is the record; this file only mirrors it.

This round covers release 17a of Phase 17, the Combat tab: units 17.1 to 17.10. Open each unit's preview on the iPhone
(Safari) and the laptop (Edge), and compare it with the one before. Mark each row Pass, Fail or Not run per device, and
add comments as you go. Then pick Accept, Revise or Remove for each unit. Test characters, both sent in the chat (import
each with Import JSON on the Characters screen): **P17 Mirumoto Kenji.json**, the design board's Mirumoto Bushi with a
Katana, a Wakizashi, a Yumi, Light Armor, 20 Willow Leaf arrows and the Kata Striking as Fire; and **P17 Kuni Shugenja
(dense).json**, the dense character earlier rounds used (a Shugenja with three spells, Blind), with the Kiho Soul of the
Four Winds added. Both were saved with the live sheet, so they open in each preview the way your own characters will.
Both are in `qa/device/`, made by `qa/device/make-characters.cjs`.

## How to check

Each preview also holds every unit before it, so the 17.10 preview shows the whole release. Each preview is its own
address and keeps its own characters, so import the test character again in each one. Rows marked (optional) can be
left blank. On a row that names one device, mark the other Not run. 17.1 is compared with the live site. Where a unit
was built differently from the agreed design, a note under its Decision says how; Accept keeps it as built.

| Unit | Preview | Compared with | Checks |
|---|---|---|---|
| 17.1 The Actions card | [claude-p17-1](https://claude-p17-1.l5r-character-sheet-creator.pages.dev/) | [live site](https://l5r-character-sheet-creator.pages.dev/) | 1–9 |
| 17.2 Spells in the list | [claude-p17-2](https://claude-p17-2.l5r-character-sheet-creator.pages.dev/) | 17.1 preview | 10–13 |
| 17.3 Kata and Kiho in the list | [claude-p17-3](https://claude-p17-3.l5r-character-sheet-creator.pages.dev/) | 17.2 preview | 14–18 |
| 17.4 Move | [claude-p17-4](https://claude-p17-4.l5r-character-sheet-creator.pages.dev/) | 17.3 preview | 19–21 |
| 17.5 Owned and equipped | [claude-p17-5](https://claude-p17-5.l5r-character-sheet-creator.pages.dev/) | 17.4 preview | 22–27 |
| 17.6 Hand slots | [claude-p17-6](https://claude-p17-6.l5r-character-sheet-creator.pages.dev/) | 17.5 preview | 28–33 |
| 17.7 Armour with a type | [claude-p17-7](https://claude-p17-7.l5r-character-sheet-creator.pages.dev/) | 17.6 preview | 34–39 |
| 17.8 Raises before the roll | [claude-p17-8](https://claude-p17-8.l5r-character-sheet-creator.pages.dev/) | 17.7 preview | 40–45 |
| 17.9 Hit or miss | [claude-p17-9](https://claude-p17-9.l5r-character-sheet-creator.pages.dev/) | 17.8 preview | 46–52 |
| 17.10 Ranged in the list | [claude-p17-10](https://claude-p17-10.l5r-character-sheet-creator.pages.dev/) | 17.9 preview | 53–56 |

## 17.1 · The Actions card

**Preview:** claude-p17-1, compared with the live site. Import P17 Mirumoto Kenji.json, then open Combat.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 1 | A new Actions card sits second on Combat, right under Armor & TN, and is open. The Void card is no longer on the Combat page: its parts are in Actions. | | | |
| 2 | The card's top line holds In a fight (a tick box), the round, Next Round and Reset. Tick In a fight and press Next Round: the round goes to 2, and the line under the header's stats follows. | | | |
| 3 | Under it: "This turn: 1 Complex action, or 2 Simple, and any Free actions", with one i that explains the three kinds of action (Core p.85). | | | |
| 4 | Three headings follow: Complex actions (one a turn), Simple actions (two a turn) and Free actions (each once a Round). | | | |
| 5 | Under Complex actions, each weapon has a row with its hand and Skill, and Attack and Damage buttons showing its dice (Katana: 6k3 and 6k2). Use a Skill comes last. | | | |
| 6 | The Katana's Attack and Damage roll just as the Weapons card's own buttons do. Use a Skill's Skills › opens the Skills page. | | | |
| 7 | Under Simple actions: "Draw or put away a weapon", whose Hands › opens the Weapons card, and "Guard someone" with its reminder. Pick Full Attack stance: Guard says "Not in Full Attack stance". | | | |
| 8 | Under Free actions are the Void card's spend buttons and the line saying what is left, then "Draw a small weapon, or drop something". Spend a Void Point with one of the buttons: the header's Void drops by one, as it did on the Void card. | | | |
| 9 | iPhone: nothing runs past the card's right edge, and with Combat scrolled to the top, the Katana's Attack button is on the first screen. | | | |

**Decision:**

## 17.2 · Spells in the list

**Preview:** claude-p17-2, compared with the 17.1 preview. Import P17 Kuni Shugenja (dense).json, then open Combat.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 10 | Under Complex actions, after the weapon and before Use a Skill, each spell (Sense, Commune, Summon) has a row reading "Spell · any Element · Mastery 1 · uses a slot", with a Cast button. | | | |
| 11 | Cast on Sense does exactly what Sense's own Cast button on Techniques does: the same questions, and the same spell slot used. | | | |
| 12 | Import P17 Mirumoto Kenji.json: the card shows no spell rows. | | | |
| 13 | (optional) Give the Kuni more than five spells (Manage, then add them on Techniques): the card lists only the spells marked Memorised, then "All spells ›", which opens Techniques. | | | |

**Decision:**

## 17.3 · Kata and Kiho in the list

**Preview:** claude-p17-3, compared with the 17.2 preview. Import P17 Mirumoto Kenji.json, then open Combat.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 14 | Under Simple actions, Striking as Fire has a row reading "Kata · Fire 3", with an Activate button. | | | |
| 15 | Press Activate: the Kata's text opens, and the row now reads "Your active Kata · Fire 3" with its button showing Active. Press Active again: the Kata is no longer active. | | | |
| 16 | Tick In a fight, activate the Kata, then untick In a fight: the Kata is no longer active. | | | |
| 17 | Import P17 Kuni Shugenja (dense).json and tick In a fight. Under Free actions, Soul of the Four Winds has a row reading "Kiho · Air 4 · Internal". Its Use button opens the Kiho's text with two choices: Spend a Void Point (Free action) and Roll Meditation (TN 15 Complex · TN 30 Simple). | | | |
| 18 | Spend a Void Point spends one, as the old Void card's Activate a Kiho did. Roll Meditation opens the Skills page, as this character has no Meditation Skill. | | | |

**Decision:**

The Kata and the Kiho were written straight into these two test characters for this check: the sheet's own add list
would not offer them to a Rank 1 character. What a Kata or Kiho does to your rolls is step 6 (Techniques as modifiers);
here the row is a reminder.

## 17.4 · Move

**Preview:** claude-p17-4, compared with the 17.3 preview. Import P17 Mirumoto Kenji.json, then open Combat.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 19 | Under Simple actions, Move reads "Up to 20 ft (Water 2 × 10)". | | | |
| 20 | Under Free actions, Move reads "Up to 10 ft (Water 2 × 5); at most 40 ft a Round". | | | |
| 21 | Import P17 Kuni Shugenja (dense).json (Water 3, Blind): Simple Move reads "Up to 10 ft (Water 3, counted as 1 for Blind × 10)", and Free Move "Up to 5 ft …; at most 20 ft a Round". | | | |

**Decision:**

## 17.5 · Owned and equipped

**Preview:** claude-p17-5, compared with the 17.4 preview. Import P17 Mirumoto Kenji.json, then open Equipment.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 22 | Equipment opens with two new cards: Equipped (each equipped weapon by hand, with its dice and size) and Weapons you own (each with its Skill and size, a hand badge when equipped, and Unequip or Equip). The Weapons card follows them, closed, and is no longer on Combat. | | | |
| 23 | All three of Mirumoto's weapons load equipped, as the live sheet has them. | | | |
| 24 | Unequip the Wakizashi: it leaves Equipped, its button becomes Equip, and on Combat its row leaves the Actions card. Equip brings it back to both. | | | |
| 25 | Unequip the Wakizashi, then open the character again from the Characters screen: it is still unequipped. | | | |
| 26 | + Add Weapon opens the Weapons card at its add list. A weapon picked there joins Weapons you own, equipped. | | | |
| 27 | On Combat, the Hands › button on "Draw or put away a weapon" now opens the Equipment page. | | | |

**Decision:**

Built differently from the design in two ways. A character saved before this change opens with every weapon equipped,
read as it loads, so no save-format step was added. A weapon's name, Skill, dice and notes are still changed in the
Weapons card, moved here and closed, rather than in a new editor.

## 17.6 · Hand slots

**Preview:** claude-p17-6, compared with the 17.5 preview. Import P17 Mirumoto Kenji.json, then open Equipment.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 28 | Equipped shows a Main hand and an Off hand, each with Change. Mirumoto loads with the Katana in his main hand, the Wakizashi in his off hand, and the Yumi owned only, as his main hand was already taken. | | | |
| 29 | In the Weapons card, the weapons no longer have a Hand drop-down: the hand slots set it. | | | |
| 30 | Equip the Yumi: it takes both hands. Main hand shows the Yumi, Off hand shows "Both hands", and the Katana and Wakizashi become owned only. | | | |
| 31 | Off hand's Change lists the Katana, the Wakizashi and Empty hand. Pick the Wakizashi: the Yumi is put away and the main hand is empty. Equip the Katana: it goes into the free main hand. | | | |
| 32 | With both hands full, add a Tanto with + Add Weapon: it is owned only. Equip it: the sheet asks which hand to use, Main hand (puts away the Katana) or Off hand (puts away the Wakizashi). | | | |
| 33 | (optional) Add a Yari or a Tetsubo and Equip it: like the bow, it takes both hands. | | | |

**Decision:**

Built differently from the design in two ways. A new weapon goes into a free main hand, otherwise it is owned only, so
adding a weapon never starts dual-wielding by itself. "Takes both hands" covers the weapon list's two-handed weapons
(Dai Tsuchi, Ono, Tetsubo, Yari and the like) as well as bows.

## 17.7 · Armour with a type

**Preview:** claude-p17-7, compared with the 17.6 preview. Import P17 Mirumoto Kenji.json, then open Equipment.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 34 | Equipped has a Worn line, "Light Armor +5 Armor TN · Reduction 3", with Change. A new card, Armour you own, lists Light Armor (Worn) as "Light armour · +5 Armor TN · Reduction 3 · Athletics and Stealth TN +5", with Edit and Take off. | | | |
| 35 | + Add Armour opens a window with a name and a type (Light, Heavy, Other). Pick Heavy: it shows the book's +10 Armor TN and Reduction 5, which cannot be changed; Other lets you type them. Save it as "Lacquered Plate", Heavy. | | | |
| 36 | Wear Lacquered Plate: the Worn line follows, and the header's Armor TN goes up by 5. | | | |
| 37 | Still in the Heavy armour, press the Katana's Attack on Combat: the roll window lists the armour's −5 to the total (TN +5). The Katana's Damage roll does not. | | | |
| 38 | Wear the Light Armor again (Worn's Change): an Athletics roll lists the armour's −5; the Katana's Attack no longer does. | | | |
| 39 | Take off: Worn shows "No armour" and the header's Armor TN drops. Edit on a piece opens the same window, to change its name or type. | | | |

**Decision:**

Built differently from the design in two ways. Heavy armour's +5 counts on weapon attacks as well as Skill rolls, as an
attack is a Skill roll using Agility (Core p.198); never on damage. Armour is changed in a window (Edit), and the Worn
line shows only the numbers; the type and its rule are on the owned line. Mirumoto's armour, saved before this change,
becomes one worn piece of Light armour.

## 17.8 · Raises before the roll

**Preview:** claude-p17-8, compared with the 17.7 preview. Import P17 Mirumoto Kenji.json, open Combat, and press the
Katana's Attack (Main hand, if it asks which).

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 40 | The roll window has a Raises section, "0 of 2 called · your Void Ring is 2", listing Knockdown, Feint, Called Shot, Increased Damage, Disarm and Extra Attack, each with what it does and its cost. | | | |
| 41 | Disarm (3) and Extra Attack (5) are greyed: each costs more than your Void Ring allows. | | | |
| 42 | Pick Knockdown's Two legs (2): the section reads 2 of 2 called, the pool shows −10 to total, and the other moves are greyed. Four legs (4) stays greyed throughout. | | | |
| 43 | Clear Knockdown. Pick Called Shot's Limb (1) and Increased Damage's +1k0 (1): both stay picked, −10 to total. Within one move, one choice at a time: Called Shot's Hand or foot replaces Limb. | | | |
| 44 | Cancel, then press Attack again: nothing is picked; each roll starts fresh. | | | |
| 45 | A Skill roll (Use a Skill, then any Skill) has no Raises section. | | | |

**Decision:**

Built differently from the design in one way: the Raises are their own section of the roll window, so the cap and each
move's cost read together.

## 17.9 · Hit or miss

**Preview:** claude-p17-9, compared with the 17.8 preview. Import P17 Mirumoto Kenji.json, open Combat, and press the
Katana's Attack (Main hand, if it asks which).

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 46 | Call Feint (2 Raises) and roll: under the total is "N rolled, −10 for 2 Raises (Feint)". Below it, "What did the GM say?", with a box for the target's Armor TN (for Feint), Hit (Roll damage 6k2) and Miss. | | | |
| 47 | Type 15 in the Armor TN box and press Hit: the damage roll opens at once, and under its total is "N rolled, +X for Feint (beat TN 15 by Y; at most 5)". | | | |
| 48 | On either result, tap a die to keep or drop it: the total and the line under it follow. | | | |
| 49 | Attack again with Increased Damage's +2k0 (2) and press Hit: the damage roll is 8k2, with a line "Increased Damage: +2k0 for 2 Raises". The next Damage you press rolls 6k2 again. | | | |
| 50 | Attack again and press Miss: the window closes and no damage is rolled. | | | |
| 51 | A Skill roll's result has no "What did the GM say?". | | | |
| 52 | (optional) Call Feint, leave the Armor TN box empty and press Hit: the damage result says how to work out Feint's bonus. | | | |

**Decision:**

Built differently from the design in two ways. Disarm rolls (2 + N)k1, N being any Increased Damage called with it; the
book gives 2k1, with no Strength. Feint asks for the target's Armor TN, typed in before Hit, as the sheet does not know
it. Mirumoto's Void Ring of 2 cannot call Disarm (3 Raises), so it is not checked here.

## 17.10 · Ranged in the list

**Preview:** claude-p17-10, compared with the 17.9 preview. Import P17 Mirumoto Kenji.json, Equip the Yumi on
Equipment, then open Combat.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 53 | The Yumi's row reads "Bow · Willow Leaf · 20 left · range asked when you attack". | | | |
| 54 | Attack with the Yumi, answering its questions as usual: afterwards its row shows one arrow fewer. | | | |
| 55 | Pick Full Attack stance: the Yumi's row is greyed, with "Full Attack: no ranged attacks this round", and its buttons cannot be pressed. Back in Attack stance, it returns. | | | |
| 56 | (optional) On Equipment, change the number on the "Arrows — Willow Leaf" row: the Yumi's row follows. | | | |

**Decision:**

## Comments

Anything that looks wrong, or a change you want on a Revise: write it here, in the Comments column, or comment on the
row.
