# Combat groundwork: the combat rules read and audit, and the resistance answers

Claude, 9 December 2026. Step 1 of the order after Phase 15, agreed by the owner on 9 December (build ledger, part
2). Records only: no application code is changed here.

**A change to the plan, recorded:** the agreed plan had Codex reading the rules and Claude auditing them. The owner
had no Codex usage left this week, so Claude did both.

## What is here

| File | What it is |
|---|---|
| [COMBAT-RULES-READ.md](COMBAT-RULES-READ.md) | The read: how combat works, in our own words, with page references |
| [COMBAT-RULES-TABLE.md](COMBAT-RULES-TABLE.md) | The audit's rules table: effect, who has it, what the sheet does today, status, page, step |
| [combat-rules.json](combat-rules.json) | The same table as data |
| [OWNER-RESPONSES-RESISTANCE-AUDIT.md](OWNER-RESPONSES-RESISTANCE-AUDIT.md) | The resistance audit's answers, carried over from branch `claude/release-15a-a12` with questions 5, 6, 8, 9 and 10 added |
| `qa/combat_pages.py` | Prints book pages to the screen for reading; stores no book text |
| `qa/combat_rules_table.py` | Holds the table's rows; writes the JSON and the markdown table |

## What was read

- **Core Rulebook pp.75–90 in full:** dice, Void, Raises, the round, Initiative, attacks, wounds, healing, stances,
  actions, manoeuvres, duels, grappling, conditions and Fear.
- **Every book, by search:** whatever changes Initiative (about 20 sources in the Core Rulebook, about 18 in the
  supplements) and whatever puts a condition on someone (about 15 sources).
- **Core's combat Advantages and Disadvantages,** with Quick and Leadership read in full; armour on p.198.
- **Not read:** mass battles, the supplements' optional duel and grapple chapters, and the Techniques that change
  attacks or damage. Step 6 (Techniques as modifiers) reads those.

## The audit in one line

71 rules checked against the live sheet (`main` `d562107f`): **23 correct, 5 partly, 5 wrong, 38 missing.**
- The missing ones are almost all what steps 2–4 were planned to build: conditions, Raises and manoeuvres, the
  action list, armour types and Reduction, Rest.
- **The sheet already does well:** dice, the Ten Dice Rule, Void's spends, the stances' numbers, wound penalties
  with their Advantages, Quick and Leadership.

## Discrepancies (what the sheet does that the book does not say)

1. **Wound penalties lower Initiative rolls** (row I02).
   - The book's wound penalties raise TNs, and an Initiative roll has no TN, so wounds never change Initiative.
   - The sheet takes wound penalties off roll totals (your house rule), and that reaches Initiative too.
   - The sheet's other TN entries (Lost Love, Soft-Hearted, Missing Limb and the rest) already leave Initiative alone.
   - Effect: a wounded character starting a new fight gets a lower Initiative than the book gives.
2. **Center Stance's bonus is offered on attacks only** (row S05).
   - The book gives the 1k1 plus Void Ring to any one roll in the next Turn: a spell, a Skill roll, anything.
3. **Quick's and Leadership's descriptions in the catalogue are incomplete** (rows T01, T02).
   - Quick's reads as a single use, but the book lets it build up every Round you did not act first.
   - Leadership's leaves out its timing, in the Reactions Stage and lasting until the next one.
   - The buttons already work correctly; only the Library and Search text is short.
4. **A leftover "tell the GM" line** (row C13).
   - Undoing a Void spend says to tell the GM if Touch of the Void left you Dazed.
   - It goes away when step 4 tracks Dazed.

None is fixed: this step changes no app code.

## Questions for the owner

To be put one at a time, each when its step is designed; recommendations first.

1. **Turn order** (step 4).
   - **(1, recommended)** The sheet tracks only your character. At Next round it asks "Did you act first this
     Round?", so Quick can add itself. Ties and the order of others stay at the table. The book has no tie rule.
   - (2) A turn-order list with every combatant's Initiative.
2. **Wounds and Initiative** (step 2, discrepancy 1).
   - **(1, recommended)** Leave Initiative alone, as the book does and as the sheet's other TN entries already do.
   - (2) Keep taking wound penalties off Initiative.
3. **Center Stance** (step 4, discrepancy 2).
   - **(1, recommended)** Offer the bonus on any one roll in the next Turn, read as today: +1k1, with the Void Ring
     added to the total.
   - (2) Any one roll, but read as (1 + Void Ring)k1.
   - (3) Attacks only, as now.
4. **The two open Combat tab rulings** (step 3).
   - **Rest during combat:**
     - **(1, recommended)** Greyed out while a fight is on, with the reason shown. The book's rest is a night's
       sleep, and Void Points return after rest, not mid-fight.
     - (2) Allowed after a confirm.
   - **Clearing the wound log:**
     - **(1, recommended)** The log runs from the first Wound until you are back to none, and clears itself then.
       Undo always covers the latest entry.
     - (2) The log clears when a fight ends.
     - (3) Only by a Clear button.
5. **How a condition ends** (step 4).
   - **(1, recommended)** Each condition asks how long when you add it.
     - The book's own rule comes first, e.g. Dazed's Earth roll in the Reactions Stage.
     - Then "for a number of Rounds" (Touch of the Void's Dazed lasts one Round).
     - Then "until I remove it".
   - (2) Only the book's default; you remove the rest by hand.
6. **Dazed's recovery roll** (step 4; resistance question 7, which belongs here).
   - **(1, recommended)** The −3k0 does not apply to the Reactions Stage recovery roll. It is not an action taken on
     your Turn, and the roll exists to end the penalty.
   - (2) It applies.
7. **Techniques, masteries and items that change Initiative** (step 2).
   - **(1, recommended)** The stats header adds those the sheet can see and that are always on:
     - Kakita Bushi R1, Bayushi Bushi R1, Tsuruchi Archer R1;
     - Foresight; Battle mastery R5; Hiruma Scout; Utaku Infantryman;
     - Polearms mastery R3 and Swift weapons while wielded;
     - the Striking as Void kata while active.
   - Choices made in play (Utaku R2, Suzume, Morito, Badger and some Kata and Kiho) wait for step 6.
   - (2) Everything waits for step 6.
8. **Armour** (step 3).
   - **(1, recommended)** Armour becomes an equipped item with a type, so the sheet applies its Armor TN, its
     Reduction (to damage taken) and its Skill penalty (light: Athletics and Stealth; heavy: Agility and Reflexes
     Skill rolls). Typed numbers stay for unusual armour.
   - (2) Keep the two typed numbers, and use Reduction in Take damage.
9. **Move Actions** (step 3). The book calls its movement rules optional.
   - **(1, recommended)** The action list shows Free and Simple Move with their distances from your Water Ring
     (Lame, Small and Blind applied). No terrain tracking.
   - (2) Leave movement out.

## Cost

Taken with `get_usage` (weekly meter):
- 8% at the start;
- 10% after the read;
- 11% after the audit and these records.

So the read and audit cost about 3 points, against the estimate of about 40 for this part.
