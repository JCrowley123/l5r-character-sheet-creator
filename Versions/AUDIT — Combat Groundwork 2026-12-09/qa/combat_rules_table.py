"""Combat rules audit (step 1 after Phase 15): writes combat-rules.json and COMBAT-RULES-TABLE.md from the rows below.

Rows are our own words (Core Rulebook pages are printed pages unless another book is named). Status:
  correct  - the sheet does what the book says (or what the owner ruled);
  wrong    - the sheet does something the book does not say;
  missing  - the sheet does not do it (text or reminder only, or nothing);
  partly   - some of it is done.
Step: which step of the order after Phase 15 the row serves (2 stats header, 3 actions and wounds, 4 rounds and
conditions, 5 resistance, 6 Techniques as modifiers, later = a later phase or FT item)."""
import json, os

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)
R = []
def row(id, area, effect, who, today, status, page, step, note=''):
    R.append(dict(id=id, area=area, effect=effect, who=who, sheet_today=today, status=status, page=page, step=step, note=note))

A = 'Dice and Void'
row('D01', A, '10s explode; Unskilled rolls never explode', 'Everyone', 'The dice engine explodes 10s and leaves Unskilled rolls unexploded (BUGFIX Rank 0 Skill Rolls Explode)', 'correct', 'Core 77, 80', '-')
row('D02', A, 'Ten Dice Rule: at most 10 rolled; extras become kept dice, then +2 each', 'Everyone', 'applyTenDiceRule in 100-dice-engine.js', 'correct', 'Core 77', '-')
row('D03', A, 'A dice penalty (-Xk0) also lowers kept dice when kept would exceed rolled', 'Everyone', 'The roll pipeline caps kept at rolled', 'correct', 'Core 89', '-')
row('D04', A, 'One Void Point a Round; Void spent on School Techniques does not count', 'Everyone', 'Enforced while a combat round is active; Technique costs are tapped on the Void pips, outside the once-a-Round check; Brotherhood Kiho activation exempt', 'correct', 'Core 78', '-')
row('D05', A, 'Void: +1k1 to a Skill, Trait, Ring or Spell Casting roll, declared first; never damage or Initiative', 'Everyone', 'Void card and roll preview; not offered on damage or Initiative (desk-review ruling R7)', 'correct', 'Core 78', '-')
row('D06', A, 'Void: an Unskilled Skill counts as Rank 1', 'Everyone', 'Void card option', 'correct', 'Core 78', '-')
row('D07', A, 'Void: 10 fewer Wounds from one source, spent right after damage is announced', 'Everyone', 'Void card asks for the damage total, takes 10 off and adds the rest to Wounds', 'correct', 'Core 78', '3', 'Step 3\'s Take damage sheet should offer it in place')
row('D08', A, 'Void: +10 Armor TN for one Round, spent at the start of the Round', 'Everyone', 'Applied until the Round advances; the sheet does not hold the spend to the start of the Round', 'correct', 'Core 78', '4', 'Timing is the player\'s')
row('D09', A, 'Void: +10 Initiative Score for the rest of the skirmish, at the start of a Round', 'Everyone', 'Applied until Reset rounds', 'correct', 'Core 78', '2')
row('D10', A, 'Void: swap Initiative Scores with a willing character for the rest of the skirmish', 'Everyone', 'Not offered; the Void card lists five of the six uses (plus Kiho)', 'missing', 'Core 78', '4')
row('D11', A, 'Raises: +5 TN each, at most Void Ring Raises a roll; Free Raises do not count and may lower the TN by 5; Unskilled rolls take none', 'Everyone', 'The sheet does not record Raises at all', 'missing', 'Core 79-80', '3', 'Needed by the manoeuvre picker')
row('D12', A, 'Contested rolls: higher total wins; ties re-rolled; each Raise needs a 5-point margin', 'Everyone', 'No contested-roll flow; the player compares', 'missing', 'Core 80', 'later')

A = 'Rounds and Initiative'
row('I01', A, 'Initiative roll: Insight Rank + Reflexes, keep Reflexes, rolled once in the first Round; the Score lasts the skirmish', 'Everyone', 'Rolls (Reflexes + Insight Rank)k(Reflexes); the Initiative Score line keeps it until Reset rounds (Feature 4.5.35); a typed total counts as the dice', 'correct', 'Core 81', '2')
row('I02', A, 'Wound penalties are TN increases, so they do not change an Initiative roll (it has no TN)', 'Everyone', 'The wound penalty (owner\'s house rule: taken off the total) is applied to Initiative rolls too; the sheet\'s other TN entries (Feature 4.5.31) already leave Initiative alone', 'wrong', 'Core 81-82', '2', 'Discrepancy 1')
row('I03', A, 'Initiative ties', 'Everyone', 'Not addressed; the book gives no rule (searched Core pp.75-100)', 'missing', 'none', '4', 'Question 1')
row('I04', A, 'First Round: choose Stance just before rolling Initiative; later Rounds: change Stance at the start of your Turn', 'Everyone', 'Stance and Initiative are separate controls with no order; Stance can change at any time', 'partly', 'Core 81-82, 84', '4')
row('I05', A, 'Turns in Initiative order; a character may delay; one Turn a Round', 'Everyone', 'The sheet knows only this character', 'missing', 'Core 81-82', '4', 'Question 1')
row('I06', A, 'Reactions Stage: end-of-Round effects happen together (spells expire, recovery rolls, Quick, Leadership)', 'Everyone', 'Next round only advances the Round number and its ledger', 'partly', 'Core 82', '4')
row('I07', A, 'Ambush: surprised side takes -10 Initiative Score for the skirmish (or optional alternatives)', 'Everyone', 'Not offered', 'missing', 'Core 83', '4')
row('I08', A, 'Center Stance: +10 Initiative Score in the Round after', 'Everyone', 'Added in that Round only', 'correct', 'Core 84', '2')
row('I09', A, 'Quick: each Round you did not act first, in the Reactions Stage, + Reflexes to Initiative Score for the rest of the skirmish (builds up)', 'Quick (Advantage)', 'A Use button once a Round adds Reflexes to a running skirmish total; the player judges "did not act first" and the timing', 'correct', 'Core 152', '4', 'Step 4 could ask "Did you act first?" at Next round')
row('I10', A, 'Leadership: once a Round in the Reactions Stage, School Rank + 1k1 to one ally\'s Initiative Score until the next Reactions Stage', 'Leadership (Advantage)', '"Lead an ally" rolls 1k1 + School Rank once a Round for the ally; nothing added to this character', 'correct', 'Core 151', '4')
row('I11', A, 'Initiative roll bonuses that are always on: Kakita Bushi R1 (+2 x Iaijutsu), Bayushi Bushi R1 (+1k1), Inner Gift: Foresight (+1k0), Hiruma Scout (+Stealth unless surprised), Utaku Infantryman (+1k0), Kata Striking as Void (Void for Reflexes)', 'Those Schools, Paths, Advantages and Kata', 'Text only; not added to the Initiative roll', 'missing', 'Core 109, 126, 151, 259; IH1 147; IH2 169', '2', 'Question 7')
row('I12', A, 'Initiative Score bonuses that are always on: Tsuruchi Archer R1 (+3), Battle mastery R5 (+ Battle Rank)', 'Those Schools and Skills', 'Text only', 'missing', 'Core 122, 139', '2', 'Question 7')
row('I13', A, 'Initiative bonuses with a condition the sheet can see: Polearms mastery R3 (+5 in Round 1 with a polearm), Swift weapons (+5), Ox Bushi R1 (+1k0 mounted), Ujina (+1k0 with two knives), Yotsu (+ Stealth in Round 1)', 'Those Skills, items and Schools', 'Text only', 'missing', 'Core 142, 223, 224; Fire 178; IH1 277; SotE 240', '2-3', 'Question 7')
row('I14', A, 'Initiative choices made in play: Utaku Battle Maiden R2, Suzume Bushi, Morito Bushi R4, Badger Bushi R5, Breath of Wind Style, Song of the World, the Earth kata (Book of Earth p.194), The Great Clans p.140 kata', 'Those Schools, Kata and Kiho', 'Text only', 'missing', 'Core 132, 216, 224-225, 259, 266; Earth 194; GC 140', '6', 'Techniques as modifiers')

A = 'Stances'
row('S01', A, 'Attack: no limits', 'Everyone', 'Default Stance', 'correct', 'Core 84', '-')
row('S02', A, 'Full Attack: +2k1 attacks, Armor TN -10; attacks only, Move only toward foes, no ranged, not mounted, +5 ft once', 'Everyone', 'The +2k1 and -10 are applied; the limits are text', 'partly', 'Core 84', '3', 'Action list greys out ranged attacks (already planned)')
row('S03', A, 'Defense: Armor TN + Air Ring + Defense Rank; no attacks', 'Everyone', 'Applied', 'correct', 'Core 84', '-')
row('S04', A, 'Full Defense: a Defense / Reflexes roll (Complex Action); half the total, rounded up, to Armor TN until your next Turn', 'Everyone', 'Rolled on declaring; half rounded up kept until the next Turn; wound penalties apply to the roll', 'correct', 'Core 84', '-')
row('S05', A, 'Center: no Actions; next Round +1k1 plus Void Ring on ANY one roll that Turn, and +10 Initiative', 'Everyone', 'The +1k1 + Void Ring is offered on attack rolls only', 'wrong', 'Core 84', '4', 'Discrepancy 2; Question 3')
row('S06', A, 'Stance limits from conditions: Dazed (Defense or Full Defense only), Prone (Defense or Attack only), Fatigued and mounted (no Full Attack), Down (Free Actions only)', 'Everyone', 'Not applied', 'missing', 'Core 82, 84, 89', '4')
row('S07', A, 'Skill masteries that change Stances or Armor TN: Defense R3/R5/R7, Horsemanship R3, War Fan R5/R7', 'Those Skills', 'Text only (the catalogue\'s mastery lines)', 'missing', 'Core 139-142 (catalogue)', '2-3')

A = 'Actions and manoeuvres'
row('M01', A, 'A Turn is one Complex Action or two Simple Actions, plus Free Actions (each Free Action once a Round)', 'Everyone', 'Not modelled', 'missing', 'Core 85', '3')
row('M02', A, 'Table 2.2 action costs (draw, speak, move, scrolls, Kata, Guard, stand up, attack, cast, Skill use, string a bow, mount)', 'Everyone', 'Not modelled', 'missing', 'Core 85', '3')
row('M03', A, 'Movement: Free Move Water x 5 ft, Simple Move Water x 10 ft, at most Water x 20 ft a Round; terrain lowers Water; the whole Move system is optional', 'Everyone', 'Not modelled (Lame, Small, Blind reminders only)', 'missing', 'Core 85-86', '3', 'Question 9')
row('M04', A, 'Manoeuvres and their Raises: Called Shot 1-4, Disarm 3, Extra Attack 5, Feint 2, Guard 0, Increased Damage 1+, Knockdown 2 or 4', 'Everyone', 'Not modelled; mastery lines that give Free Raises toward them are text', 'missing', 'Core 85-87', '3')
row('M05', A, 'Ranged attack at someone in melee range: -10 to the total', 'Everyone', 'Asked and applied for bows and other ranged weapons (Part C range)', 'correct', 'Core 82', '-')
row('M06', A, 'Mounted or higher ground: +1k0 attacks against lower foes', 'Everyone', 'Not modelled', 'missing', 'Core 89', '4')
row('M07', A, 'Grappling: control rolls, Hit, Throw, Break, Pass; weapon grapples', 'Everyone', 'Not modelled', 'missing', 'Core 88-89', 'later', 'FT-54')
row('M08', A, 'Iaijutsu duel: Assessment, Focus, Strike, kharmic strike', 'Everyone', 'Not modelled', 'missing', 'Core 87-88', 'later', 'FT-53')

A = 'Damage, armour and wounds'
row('W01', A, 'Damage: weapon DR with Strength added to rolled dice for melee; bows add their own Strength', 'Everyone', 'Part B weapons and the damage roll', 'correct', 'Core 80, 82', '-')
row('W02', A, 'Armor TN = Reflexes x 5 + 5 + armour + Stance + other bonuses', 'Everyone', 'recalcAll sums base, armour, Stance, Void, two weapons, Mirumoto and Shiba\'s gift; B04 shows the breakdown', 'correct', 'Core 82', '2')
row('W03', A, 'Armour types: light +5 Armor TN, Reduction 3, +5 TN to Athletics and Stealth; heavy +10, Reduction 5, +5 TN to Agility and Reflexes Skill rolls; riding and ashigaru armour', 'Anyone in armour', 'Armour is two typed numbers (Armor TN bonus, Reduction); no type and no Skill penalty', 'missing', 'Core 198', '3', 'Question 8')
row('W04', A, 'Reduction lowers the Wounds a hit deals', 'Anyone with Reduction', 'Reduction is typed and saved but used nowhere', 'missing', 'Core 198', '3')
row('W05', A, 'Wound Ranks: Healthy Earth x 5; the rest Earth x the campaign multiplier (x2 default, x3-x5 options)', 'Everyone', 'Applied, with the campaign multiplier setting', 'correct', 'Core 82, 84', '2')
row('W06', A, 'Wound penalties: Nicked +3, Grazed +5, Hurt +10, Injured +15, Crippled +20, Down +40 to TNs', 'Everyone', 'The same amounts taken off roll totals (the owner\'s house rule), never damage; A14 shows one net penalty', 'correct', 'Core 82', '2', 'By ruling; see I02 for Initiative')
row('W07', A, 'Strength of the Earth -3, Low Pain Threshold +5, Bad Health Earth -1 for Wound Ranks, Permanent Wound', 'Those Advantages and Disadvantages', 'Applied (Feature 4.5.29)', 'correct', 'Core 154, 160, 156, 161', '2')
row('W08', A, 'Crippled: Move one step harder; Down: whisper, Free Actions only and each needs a Void Point, no Move; Out: unconscious, any more damage kills', 'Everyone', 'Text in the wound track\'s descriptions', 'missing', 'Core 82', '3-4')
row('W09', A, 'Great Destiny and Dark Fate: once a session, killing Wounds leave one Wound instead', 'Those Advantage and Disadvantage', 'A Use button sets Wounds one short of death (Feature 4.5.32)', 'correct', 'Core 150, 158', '3', 'Take damage could offer it when a hit would kill')
row('W10', A, 'Taking damage: a hit\'s Wounds, less Reduction, less 10 for a Void Point', 'Everyone', 'Wounds are typed; only the Void card\'s box takes 10 off', 'partly', 'Core 78, 82, 198', '3')
row('W11', A, 'Falling: 1k1 Wounds per 10 ft', 'Everyone', 'Not modelled', 'missing', 'Core 83', '3', 'A Take damage source')

A = 'Healing and rest'
row('H01', A, 'A night\'s rest heals Stamina x 2 + Insight Rank Wounds', 'Everyone', 'Not modelled; Wounds are typed down by hand', 'missing', 'Core 84', '3', 'Rest; Question 4')
row('H02', A, 'Quick Healer: Stamina counts two higher for healing', 'Quick Healer (Advantage)', 'Text only', 'missing', 'Core 152', '3')
row('H03', A, 'Void Points come back each day after rest; Fasting stops that (meditation still works)', 'Everyone', 'The player taps the pips back', 'missing', 'Core 78, 89', '3')
row('H04', A, 'Healing by Skills and spells (Medicine, Water spells)', 'Those with them', 'Text only (Medicine mastery line)', 'missing', 'Core 84', 'later')

A = 'Conditions'
row('C01', A, 'Dazed: -3k0 to all actions; Defense or Full Defense only; no duel; Earth Ring TN 20 in the Reactions Stage to end it, the TN 5 lower after each failure', 'Anyone', 'Not tracked', 'missing', 'Core 89', '4', 'Question 6')
row('C02', A, 'Stunned: no actions; Armor TN 5 + armour; Earth Ring TN 20 in the Reactions Stage to end it, otherwise it ends with the next Round', 'Anyone', 'Not tracked', 'missing', 'Core 89', '4')
row('C03', A, 'Prone: -10 Armor TN against melee; no Move; Defense or Attack only; no large-weapon attacks; -2k0 with medium and small; standing is a Simple Action', 'Anyone', 'Not tracked', 'missing', 'Core 89', '4')
row('C04', A, 'Blinded: -3k3 ranged, -1k1 melee; base Armor TN Reflexes + 5; Water -2 for movement; Simple Move needs Athletics / Agility TN 20', 'Anyone (and the Blind Disadvantage)', 'The Blind Disadvantage is applied always (Feature 4.5.31); a temporary Blinded is not tracked', 'partly', 'Core 89, 156', '4')
row('C05', A, 'Fatigued: +5 TN to Skill, physical Trait and Spell Casting rolls, +5 more a day; no Full Attack; after Stamina days, Willpower TN 20 every two hours to stay awake', 'Anyone', 'Not tracked', 'missing', 'Core 89', '4')
row('C06', A, 'Fasting: no Void back from rest; after two days +5 TN (more each day); after Stamina days 2k1 Wounds a day', 'Anyone', 'Not tracked', 'missing', 'Core 89', '4')
row('C07', A, 'Grappled: Armor TN 5 + armour', 'Anyone', 'Not tracked', 'missing', 'Core 89', '4')
row('C08', A, 'Entangled: no actions but a Strength roll to break free; foes may grapple without an attack roll', 'Anyone', 'Not tracked', 'missing', 'Core 89', '4')
row('C09', A, 'Mounted / Higher', 'Anyone', 'Not tracked', 'missing', 'Core 89', '4', 'Also M06')
row('C10', A, 'Fear: a failed resistance gives -Rank k0 to all rolls until the encounter ends or the source goes; failing by 15+ means flee or cower', 'Everyone', 'The Honour resistance entries exist; the penalty after failing is not tracked', 'missing', 'Core 90', '4-5')
row('C11', A, 'Conditions from a named source end their own way: Touch of the Void (Dazed one Round), Bayushi Stun (Earth against the damage dealt), Kenshinzen (until the attacker\'s next Turn), Bayushi Fatigue (Earth TN 25)', 'Anyone hit by them', 'Touch of the Void\'s check is rolled; its Dazed result is not tracked', 'missing', 'Core 126-127, 162, 247', '4', 'Question 5')
row('C12', A, 'Abilities that ignore or remove conditions: Hida Bushi R5, Mantis Brawler R3, an Advanced School\'s once-a-Round removal, Saboteur (no Initiative penalties from surprise, Dazed, Fatigued)', 'Those Schools', 'Text only', 'missing', 'Core 107; IH1 179; school text', '4-6')
row('C13', A, 'Wording: Undo of a Void spend says to tell the GM if Touch of the Void left you Dazed', 'Touch of the Void', 'A leftover "tell the GM" line (209.999999999999999999-feat-void-spend-undo.js), against the owner\'s rule', 'wrong', '-', '4', 'Discrepancy 4; goes when Dazed is tracked')

A = 'Catalogue text'
row('T01', A, 'Quick\'s description should say it can be used every Round you did not act first, adding up', 'Quick', 'The catalogue says "add your Reflexes ... for the rest of the skirmish", which reads as once', 'wrong', 'Core 152', '4', 'Discrepancy 3; the row\'s button already works correctly')
row('T02', A, 'Leadership\'s description should give the timing: in the Reactions Stage, lasting until the next Reactions Stage, one use per ally a Round', 'Leadership', 'The catalogue omits the timing and the one-per-ally limit', 'wrong', 'Core 151', '4', 'Discrepancy 3')

counts = {}
for r in R:
    counts[r['status']] = counts.get(r['status'], 0) + 1
data = {
    'schema_version': 1,
    'title': 'Combat rules read and audit',
    'date': '2026-12-09',
    'baseline_commit': 'd562107f',
    'read_and_audit_by': 'Claude (both: the owner had no Codex usage left this week)',
    'status_counts': counts,
    'rows': R,
}
open(os.path.join(OUT, 'combat-rules.json'), 'w', encoding='utf-8', newline='\n').write(json.dumps(data, indent=1, ensure_ascii=False) + '\n')

md = ['# Combat rules table', '',
      'Claude, 9 December 2026. Generated by `qa/combat_rules_table.py` from the same rows as `combat-rules.json`; edit the',
      'script, not this file. Pages are Core Rulebook printed pages unless a book is named (Fire, Earth, GC = The Great',
      'Clans, IH1/IH2 = Imperial Histories, SotE = Secrets of the Empire). Step: 2 = stats header, 3 = actions and wounds,',
      '4 = rounds and conditions, 5 = resistance, 6 = Techniques as modifiers.', '',
      'Totals: ' + ', '.join('%s %d' % (k, counts[k]) for k in ('correct', 'partly', 'wrong', 'missing') if k in counts) + ', of %d rows.' % len(R), '']
area = None
for r in R:
    if r['area'] != area:
        area = r['area']
        md += ['', '## ' + area, '', '| ID | Effect | Who has it | What the sheet does today | Status | Page | Step |', '|---|---|---|---|---|---|---|']
    eff = r['effect'] + (' *(' + r['note'] + ')*' if r['note'] else '')
    md.append('| %s | %s | %s | %s | **%s** | %s | %s |' % (r['id'], eff, r['who'], r['sheet_today'], r['status'], r['page'], r['step']))
open(os.path.join(OUT, 'COMBAT-RULES-TABLE.md'), 'w', encoding='utf-8', newline='\n').write('\n'.join(md) + '\n')
print(len(R), counts)
