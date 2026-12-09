# Resistance audit: the owner's answers so far

18 November 2026. Claude. The owner first gave these on 16 November, before the full read, and sent them again on 18 November with ChatGPT's completed audit ([RESISTANCE-RULES-READ.md](RESISTANCE-RULES-READ.md), [resistance-rules.json](resistance-rules.json), [HANDOFF-CLAUDE-RESISTANCE-AUDIT-COMPLETE.md](HANDOFF-CLAUDE-RESISTANCE-AUDIT-COMPLETE.md)). They are the owner's **first impressions, not final rulings**. Nothing in the app is changed.

The audit's report and data are left exactly as ChatGPT delivered them; this file records the owner's answers beside them and what the completed read adds to each.

## 1 · Failure of Bushido (Honor) and Fear

**The owner:** the sheet should not keep the Honour bonus when Failure of Bushido (Honor) is set, "as per the RAW". With a different Failure of Bushido, Honour is still added to the resistance roll.

**What the read adds**

- The rules as written (Core p.159, confirmed by the owner) bar the Honour Rank against Intimidation and Temptation only. They do not mention Fear.
- The read found a second case: **Brash** (Core p.157). Its provocation check is a Willpower Trait Roll at TN 25 with the Honour Rank added. The sheet's Honor-tenet gate removes that Honour bonus too, which the book does not say.
- So "as per the RAW" and "do not keep the bonus" point opposite ways for Fear and Brash.
- "A different Failure of Bushido leaves Honour alone" is already how the sheet works: its gate looks only for the Honor tenet.

**The owner's ruling (18 November 2026): rules as written.** With Failure of Bushido (Honor), the Honour Rank is barred only from rolls to resist Intimidation or Temptation. It is still added against Fear and in Brash's provocation check. Any other Failure of Bushido leaves Honour alone, as now.

**What this means for the sheet (not yet built):** today the gate removes Honour from the whole Honour resistance entry, which covers Intimidation, Temptation and Fear together, and from Brash's check. The Fear part belongs to the resistance redesign, where each effect is chosen on its own: the gate then applies to Intimidation and Temptation only. Brash's part does not depend on the redesign (its check is a separate button, `209.9999998-feat-checks-conditions.js`) and could be fixed on its own. This is audit discrepancy 1.

**Status:** decided. Nothing in the app is changed yet.

## 2 · Paragon

**The owner:** Paragon's entries are not separate resistance options. They are part of the roll: when a Willpower roll is marked as resisting Intimidation or Fear, the sheet checks for Paragon and adds the +1k1, as Balance is handled. Paragon, and abilities like it, could also have a button beside them, widening what the combined design covers.

**Notes**

- The +1k1 against Intimidation and Fear is **Paragon (Courage)**. The owner wrote "Paragon of Compassion"; Compassion is a different entry.
- **Paragon (Honor)** works differently: twice the Honour Rank **instead of** the normal Honour bonus against Intimidation or Temptation. It replaces Honour; it is not added on top. The audit also found Tetsuken, which replaces the Honour bonus with twice Glory; how the two replacements interact is the audit's question 10.
- The audit marks both Paragon rows "add": once the effect is chosen, nothing more needs judging. That fits the owner's answer.

**The owner's question: is "overcoming" a Fear effect different from "resisting" one?** The books treat them as the same roll.

- Core p.90 has one roll against Fear, made when the effect is met. A failure lasts until the encounter ends or the source leaves. There is no standard later roll to break Fear.
- The Fear rule itself uses "overcome" for that same roll: high Honour helps a character overcome the test, so every character adds the Honour Rank.
- The audit reads Paragon (Courage) the same way: any resistance to Intimidation, or overcoming a Fear effect.
- The one exception found is optional: the spell **Never Alone** (Book of Fire p.57) lets the GM allow a fresh attempt after Fear has taken hold.

**On buttons beside abilities:** the agreed rule is a button only where the book names one roll. Paragon names no roll of its own, but both of its effects have one: Fear is a Willpower Trait Roll, and Intimidation is usually Etiquette (Courtesy) / Willpower. If the rule becomes "a button for each effect whose roll the book names", Paragon, Balance, the Yoritomo Technique and others would all qualify. That widens the buttons a good deal, so it belongs to the design discussion when it resumes.

**Status:** direction recorded; Paragon (Courage) named correctly; the Fear question answered from the books; the button idea carried to the design.

## 3 · Yoritomo Courtier, Rank 5

**The owner:** the sheet should give the +5k0 as the rules state, but later. School Techniques, Kata, Kiho and the like should apply their modifiers the way Advantages do. That needs its own rules read and design discussion, and is its own phase after this one.

**What the read adds:** 48 of the audit's 245 rows are School Techniques, Alternate Path or Advanced School Techniques, or Kiho. None is applied by the sheet as a roll modifier today. They give the later phase a ready list to start from.

**Status:** deferred to a later phase of its own; not part of the resistance redesign.

## 4 · Penalties

**The owner:** the sheet should handle penalties to resistance rolls the same way as bonuses.

**What the read adds:** 11 rows are dice penalties to resistance rolls. Two are already applied: Seven Fortunes' Curse (Jurojin) and Cursed by the Realm (Maigo no Musha). Among the Core Rulebook's, Bad Fortune (Moto Curse) and Cursed by the Realm (Jigoku) are not. Bad Health is a different kind of penalty: it lowers the Earth Ring for resisting disease.

**Status:** direction recorded.

## The audit's other thirteen questions

ChatGPT's report holds seventeen questions; the four above are the first four. Question 5 (which optional and exceptional rules belong in the menu) was put to the owner on 18 November with Claude's recommendation: leave all eight out of the first build, since three are GM options open to every character and five depend on things the sheet does not record. The same day the owner pinned the resistance work until after Phase 15, so question 5 stays open.

**When the resistance phase starts:** questions 5, 6, 8, 9 and 10 shape the design and are best answered together (5, 6 and 8 come down to one principle: does the list show only what the sheet can see?). Questions 11 to 16 are single rulings for one ability each, to be asked only when that ability is built; some fall away if their rules are left out. Question 17 approves five small corrections. The other thirteen (scope of optional rules, recovery from Dazed and Stunned, external spells, stacking, and several single rulings) and the five other corrections it found (Shosuro Blade, Dharma, Apotheosis of Fire, Wholeness in All, Epilepsy) have not yet been put to the owner. They are to be taken one at a time, not all at once.

## Questions 5, 6, 8, 9 and 10 — put to the owner on 9 December 2026

Carried here from branch `claude/release-15a-a12` (G5 folder), where the answers above were first recorded; that
branch is left untouched. Put together, in plain words, each with Claude's recommendation first, at the start of step
1 of the order after Phase 15. Questions 5, 6 and 8 come down to one principle: the sheet lists only what it can see.

| Question | Put as | Claude's recommendation | The owner's answer |
|---|---|---|---|
| 5 · Optional and unusual rules (Counterspelling, Meditation for Etiquette, Void overload; Spirit Realms and Yumeji, the Nothing, returned spirits, non-humans, unique artifacts) | leave all eight out / add the three GM options as switches / add all eight | 1: leave all eight out of the first build; "Something else…" covers a GM's call | **1, leave all eight out of the first build** (9 December). Later, look at adding all eight as switches, off by default, perhaps in the planned Management page under a "GM settings" or "Campaign settings" section, or in the campaign section when it is added; the same place could hold other table rules, such as allowing more than one Cursed by the Realm, opposing Advantages and Disadvantages, and the rule on base modifiers for health |
| 6 · Recovery and dangers (Dazed, Stunned, staying awake when Fatigued, drowning) | each recovery roll with its condition on the Combat tab (step 4), drowning out / all four under resisting / none | 1: with its condition in step 4; drowning out | **1, each recovery roll with its condition on the Combat tab (step 4)** (9 December) |
| 8 · Broad bonuses (Rank 5 masteries on contests, Heart of Vengeance) | keep them with the roll, not the resisting list / list them under resisting too | 1: keep them with the roll, so nothing counts twice | **1, keep them with the roll, not in the list of things you can resist** (9 December): they show whenever that Skill is rolled or that person is faced, resisting or not, so nothing counts twice; the list holds only bonuses whose rule names the thing resisted, such as Fear or poison |
| 9 · Effects others put on you (allies' spells, curses, a commander's help) | switch on once like a condition (step 4's list) / choose each time / leave out | 1: switch on once, starting with the Core Rulebook's | **Leave all 40 out; the player types the bonus into "Something else…"** (9 December, after the count). The owner first asked how many separate effects this would add, because ten or more would be too many to scroll through for a one-time bonus; a player remembers such a bonus, as in D&D Beyond's dice tray. The count (40, Core alone 15) and the five options weighed, with their pros and cons, are below, so the choice can be revisited |
| 10 · Two abilities doing one job (Tetsuken and Paragon (Honor); Miya Herald R2 and Honour; one Shadow Brand and Shadow Rank 1) | follow each rule's wording / never two Honour bonuses / decide each case later | 1: "instead" uses the larger and says which; separate rules both add; a penalty printed twice counts once | **Decide each case when that ability is built, leaning to each rule's wording** (9 December): where a rule says "instead", the sheet uses whichever is larger and says which it used; where two separate rules each add, both add (matching the rules-as-written ruling on question 1); the same penalty printed twice counts once |

### Question 9: the count the owner asked for (9 December 2026)

Counted from Codex's audit (`resistance-rules.json` on `claude/release-15a-a12`, read, not changed): the rows whose
effect comes from someone else (a spell cast on the character, a curse, a creature or drug, an ally's ability).

| | Separate effects | Of which change a resisting roll | The rest (an immunity, or the caster's TN raised: nothing to tick) |
|---|---|---|---|
| All books in the audit | 40 (42 rows) | 27 | 13 |
| Core Rulebook alone | 15 | 9 | 6 |

The 40 are 32 spells (helpful ones such as Courage of the Seven Thunders and Cleansing the Body; curses such as Sinful
Dreams, Suck the Marrow and Curse of the Kansen), 5 creature or drug effects (Furiribi, Aka-name infection,
Takesasu poison, Buruburu, Shadowed Powder), 2 allies' abilities (Toturi Armor's rally, Yasuki Taskmaster) and Gift of the Maker.
Either way it is more than the ten the owner set as the limit.

### Question 9: the options weighed, and the owner's choice (9 December 2026)

The owner agreed that 40 is too many for a player to look through for a one-time bonus, and asked for at least three
alternatives with pros and cons and a final recommendation. Kept here so that the choice can be revisited later.
About a third of the 40 (13) would not change a roll at all (an immunity, or the caster's TN raised).

1. **Leave all 40 out; the player types the bonus into "Something else…".** *Chosen.*
   - Pros: the list of things you can resist stays short and holds only the character's own abilities; nothing to
     build or keep correct; whoever casts the spell says the bonus at the table, at the moment it is needed; it is how
     the owner already uses D&D Beyond's dice tray.
   - Cons: the player remembers that the effect is on them and types the number; the sheet neither reminds them nor
     notices when the effect ends.
2. **Only the 9 Core Rulebook effects that change a roll, in the list.**
   - Pros: under the owner's limit of ten; covers the book most tables use.
   - Cons: an arbitrary line (a player with other books gets nothing for theirs); nine entries showing every time the
     player resists, for effects that are only occasionally on them.
3. **Switch an effect on once, like a condition** (found by name on the Combat tab's conditions list, step 4; its
   bonus then shows on the matching rolls until switched off). Claude's first recommendation, before the count.
   - Pros: the list seen when resisting only ever shows effects on the character now, so nothing to scroll through;
     fits the owner's "remind, not remember" principle.
   - Cons: the biggest job (27 effects entered correctly from the books); waits on the Combat tab; the player still
     has to remember to switch it off.
4. **Suggestions while typing in "Something else…"** (typing "Courage" offers Courage of the Seven Thunders and fills
   in its bonus).
   - Pros: no list to scroll; help appears only when asked for.
   - Cons: helps only a player who already knows the effect's name; still needs all 27 entered from the books; extra
     work to build.
5. **The reminder on the caster's sheet** (the spell's card says what bonus the target gets).
   - Pros: the knowledge sits with the person casting.
   - Cons: the target still types the bonus in; no help for curses, creatures or drugs, which nobody at the table
     casts.

**Claude's final recommendation: option 1**, for these reasons: every count is over the owner's limit, even Core alone;
a third of the effects would not change a roll; the bonuses are occasional and announced at the table, so remembering
them is a small ask; it keeps the list to what the character has, the line drawn in question 8. Option 3 is the only
alternative that would earn its cost: if players find themselves typing the same effect again and again, that one
effect could be added to the Combat tab's conditions then, and nothing is lost by waiting.

**The owner's answer:** "Let's go with option 1" (9 December), and keep this note of the other options so that the
choice is easy to find if they change their mind. It is to be carried into the ledger when the ledger is next
republished.

**Status:** 5, 6, 8, 9 and 10 answered 9 December. Nothing in the app is changed. The resistance build is step 5.
