# Combat rules read

Claude, 9 December 2026. Step 1 of the order after Phase 15 (part 2 of the build ledger).

**Who did it.** The agreed plan had Codex reading and Claude auditing. The owner had no Codex usage left this week, so
Claude did both, the read here and the audit in `COMBAT-RULES-TABLE.md` and `combat-rules.json`.

**How.** Every rule below is in our own words with its printed page; no book text is stored in the project (the
owner's ruling of 30 September 2026). Pages were printed to the screen with `qa/combat_pages.py`, which extracts to a
temporary folder it deletes, and reads the owner's PDFs read-only.

**Coverage.**
- Core Rulebook pp.75–90, read in full: dice, Void, Raises, roll types, the combat round, Initiative, attacks,
  wounds, ambush, falling and drowning, healing, stances, actions, movement, manoeuvres, the iaijutsu duel,
  grappling, conditions and Fear. This covers the resistance read's five recall misses (drowning, Knockdown, Dazed and
  Stunned recovery, fatigue sleep) without redoing that read.
- Core Rulebook pp.95–300 and every player-facing supplement, searched for Initiative and for the condition names;
  each hit read in context. Creature stat lines were skipped.
- Core pp.146–162 (Advantages and Disadvantages) read by search for the entries that change combat; pp.151–152
  (Leadership, Quick, Paragon) read in full; p.198 (armour) read by search.
- Not read: the mass battle rules (FT-55), the supplements' optional dueling and grappling chapters beyond their
  contents entries (FT-53, FT-54), and every School Technique that changes attacks or damage (step 6 reads those).

## R1 · Core pp.75–81: dice, Void, Raises

- **Exploding dice:** a 10 is rolled again and added, repeatedly (p.77). Unskilled rolls never explode (p.80).
- **Ten Dice Rule:** never more than 10 rolled dice; two extra rolled dice become one extra kept die; beyond 10k10
  each extra die of either kind is +2 (p.77).
- **Ring or Trait reduced:** lowers every roll and anything derived from it; Earth reduced to 0 reduces Wounds to 0
  and kills (p.78).
- **Void Points** (p.78): as many as the Void Ring, refreshed each day after a chance to rest. Normally **one Void
  Point per Round** for one of:
  - +1k1 to a Skill, Trait, Ring or Spell Casting roll, declared before the roll; never on a damage roll;
  - a Skill counts as Rank 1 instead of 0 (no Unskilled penalties);
  - 10 fewer Wounds from one source of damage, spent right after the damage is announced;
  - +10 Armor TN for one Round, spent at the start of the Round;
  - swap Initiative Scores with a willing character for the rest of the skirmish, at the start of the Round (only
    one of the two need spend);
  - +10 Initiative Score for the rest of the skirmish, at the start of the Round.
  - Void spent to activate a School Technique does not count against the once-per-Round limit.
  - Initiative is not a Skill, Trait, Ring or Spell Casting roll, so the +1k1 does not apply to it (desk-review
    ruling R7 agrees).
- **Raises** (p.79): each raises the TN by 5; **at most as many Raises per roll as the Void Ring**. Free Raises do
  not count toward that cap and may instead lower the TN by 5 each. A roll that misses the raised TN fails, even if
  it beat the original TN. Unskilled rolls take no Raises, called or Free (p.80).
- **Roll types** (pp.79–80): Skill (Skill + Trait rolled, Trait kept); Trait; Ring; Spell Casting (School Rank +
  Ring rolled, Ring kept); damage (weapon DR, Strength added to the rolled dice of melee weapons; bows add their own
  Strength rating); unarmed damage 0k1 plus Strength rolled; contested (higher total wins; ties re-rolled when a tie
  cannot stand; Raises on a contest need a 5-point margin each).
- **Failed rolls** (p.81): a second attempt at +10 TN, but never for attacks: a failed attack simply misses.

## R2 · Core pp.81–84: the round, Initiative, attacks, wounds, healing

- **Skirmish and Round** (p.81): a Round is a few seconds, never over ten. Each character has one Turn per Round, on
  their Initiative.
- **Stage 1, Initiative** (p.81): in a character's **first Round only**, roll Insight Rank + Reflexes, keep Reflexes
  ("Insight Rank / Reflexes"). The Initiative Score lasts the whole skirmish; abilities and circumstances may change
  it later. In the first Round the Stance is chosen **just before** the Initiative roll.
- **Stage 2, Turns** (pp.81–82): highest Initiative first. A character may **delay** and let the next act, then take
  the Turn later or delay again; delaying does not change next Round's Initiative; a Turn cannot be saved for the
  next Round; if everyone delays, the lowest must act and the Round ends. **After the first Round, Stance is changed
  (or kept) at the start of the character's Turn, before any Action.**
- **Stage 3, Reactions** (p.82): after every Turn, end-of-Round effects happen together, such as spells expiring.
  Effects that work here are labelled Reaction by their Technique, spell or Advantage.
- **Attack** (p.82): usually a Weapon Skill roll against the target's **Armor TN = Reflexes × 5 + 5 + bonuses**
  (Stance, armour). Meeting or beating it hits; then damage is rolled. A **ranged attack at someone in melee range
  takes −10** to its total. Wound penalties apply to attacks.
- **Damage** (p.82): weapon DR with Strength added to the first number for melee (katana 3k2, Strength 3 → 6k2); the
  total is Wounds dealt.
- **Wound Ranks** (p.82): filled in order; each holds Earth × multiplier Wounds (Healthy always Earth × 5). A
  character is in the state of the Rank being filled. Penalties add to the TN of all rolls:
  Healthy 0 · Nicked +3 · Grazed +5 · Hurt +10 · Injured +15 · Crippled +20 (Move Actions one step harder) ·
  Down +40 (whisper only; Free Actions only, each needing a Void Point; no Move) · Out (unconscious, likely dying;
  any further damage kills).
- **Wound multiplier** (p.84 sidebar): Earth × 2 is the default; × 3, × 4, × 5 are campaign options.
- **Ambush** (p.83): before Stage 1, a contested Stealth (Ambush) / Agility against Investigation (Notice) /
  Perception (cumulative, or the leaders roll). If the ambushers win, every surprised character takes **−10 to
  Initiative Score for the skirmish**. Optional alternatives: only ambushers act in Round 1; surprised characters
  barred from some Stances (Full Defense); easier to hit.
- **Falling** (p.83): 1k1 Wounds per 10 feet. **Drowning** (p.83): Athletics (Swimming) / Strength TN 15 each
  minute (Stamina for long efforts); after a failure, breath lasts Stamina Rounds while still trying; then 2k2
  Wounds a Round, helpless.
- **Healing by rest** (p.84): each night's rest heals Stamina × 2 + Insight Rank Wounds; Skills and spells can add
  more; permanent injuries do not heal.

## R3 · Core pp.84–89: stances, actions, manoeuvres

- **Stances** (p.84): chosen in Stage 1 of the first Round; later Rounds, changed or kept at the start of the Turn.
  - **Attack:** no restrictions.
  - **Full Attack:** only attack actions (Simple or Complex), Move only toward enemies; no ranged attacks; not
    while mounted; +2k1 to attack rolls that Round; Armor TN −10; one extra 5 ft on a Move Action once a Round,
    within the Round's maximum.
  - **Defense:** Air Ring + Defense Skill Rank added to Armor TN; anything but attacks.
  - **Full Defense:** on taking it, roll Defense / Reflexes (a Complex Action) and add half the total, rounded up,
    to Armor TN until the character's next Turn; only Free Actions otherwise.
  - **Center:** no Actions at all this Round; next Round, a bonus of 1k1 plus the Void Ring on **any one roll** made
    in that Turn, and +10 Initiative Score for that Round only. The wording can be read two ways: +1k1 with the Void
    Ring added to the total (the sheet's reading), or (1 + Void)k1.
- **Actions** (p.85): one Complex + Free Actions, or two Simple + Free Actions. Each Free Action at most once a Round
  unless stated. Table 2.2:
  - Free: draw a small weapon; speak up to five words; Move (Water × 5 ft); pull out a spell scroll; drop a
    weapon or item.
  - Simple: activate a Kata; draw a medium or large weapon; Move (Water × 10 ft); dismount; Guard; pick up a weapon
    or item; put away a spell scroll; speak more than five words; stand up from Prone.
  - Complex: attack (melee or ranged); cast a spell; use any non-Weapon Skill; string a bow; mount a horse.
- **Movement** (p.85): Free Move Water × 5 ft, Simple Move Water × 10 ft; at most Water × 20 ft a Round. Moderate
  terrain counts Water one lower, difficult two lower (minimum 1); difficult terrain may give −5 or −10 to physical
  rolls.
- **Movement option** (p.86 sidebar): the Move Action rules are optional; an older rule lets a character move
  Water × 10 ft a Round besides other actions. A few Techniques and spells refer to Move Actions.
- **Manoeuvres** (pp.85–87): need Raises declared on the attack (so the Void Ring cap applies); some need certain
  Stances. The list is not exhaustive; GMs may improvise.
  - **Called Shot** (1–4 Raises): a limb 1, a hand or foot 2, the head 3, an eye or finger 4. No set effect; the GM
    may rule a part severed and held items dropped.
  - **Disarm** (3): deals only 2k1 (no Strength); then a contested Strength roll; if the attacker wins the target
    drops the weapon. Picking it up again is a Simple Action. Wood may break against steel (GM).
  - **Extra Attack** (5): the Raises give nothing else; if the first attack hits, a second attack follows at once,
    once a Turn; the second may miss harmlessly.
  - **Feint** (2): on a hit, half the margin over the Armor TN (after the 2 Raises) is added to damage, at most
    Insight Rank × 5.
  - **Guard** (0, no roll): a Simple Action, not in Full Attack. Choose one person within 5 ft; until your next Turn,
    while they stay within 5 ft their Armor TN is +10 and yours −5.
  - **Increased Damage** (1 or more): +1k0 damage per Raise. For effects that lower Raise costs, all of one Round's
    Increased Damage Raises count as one effect.
  - **Knockdown** (2 against two legs, 4 against four): normal damage, then a contested Strength roll; if the
    attacker wins the target is Prone.
- **Iaijutsu duel** (pp.87–88): both duelists are in Center Stance throughout and take only duel actions.
  - Round 1, **Assessment**, on the faster duelist's Initiative: Iaijutsu (Assessment) / Awareness against 10 +
    opponent's Insight Rank × 5; success reveals one fact, plus one per Raise (Void Ring, Reflexes, Iaijutsu Rank,
    Iaijutsu Emphases, Void Points left, Wound Rank). Beating the opponent's total by 10 or more gives +1k1 on Focus.
    Either may concede here; conceding is honourable but counts as a defeat.
  - Round 2, **Focus**, on the faster duelist's Initiative: contested Iaijutsu (Focus) / Void. Winning by 5 or more
    earns the first strike, plus a Free Raise for each further 5. Otherwise a simultaneous kharmic strike.
  - Round 3, **Strike**, on the slower duelist's Initiative: Iaijutsu / Reflexes attack against normal Armor TN,
    Free Raises from Focus apply; resolved normally; then the second duelist strikes if alive. Striking after first
    blood in a first-blood duel is badly dishonourable. A kharmic strike: both strike at once.
  - A duel to the death with both alive becomes a skirmish. The strike is each duelist's action for that Round.
  - Taryu-jiai (sidebar p.87): Spellcraft in place of Iaijutsu, damage from the shugenja's Affinity Ring.
- **Grappling** (pp.88–89): uses normal Initiative, Actions and Turns.
  - Start: a Jiujutsu / Agility attack (Complex unless an ability says otherwise) against Armor TN **ignoring
    armour**; on a hit both are grappled.
  - Control: the starter controls at first. Each grappled character must contest control at the start of their own
    Turn: contested Jiujutsu / Strength; highest controls until the next character's Turn.
  - The controller may: **Hit** (Complex; unarmed damage to one other participant; no called Raises, Free Raises
    allowed); **Throw** (Complex; one opponent lands Prone within 5 ft and leaves the grapple); **Break** (Simple;
    leave the grapple); **Pass** (Free; keep control).
  - Weapon grapples (chain weapons, some polearms): the Weapon Skill replaces Jiujutsu; Hit uses the weapon's
    damage; losing control gives the opponent two Free Raises for Disarm on their next Turn.

## R4 · Core pp.89–90: conditions and Fear

- **Dice penalties** (p.89): a −Xk0 penalty removes rolled dice; if kept dice would exceed rolled, kept drops too
  (Dazed 6k4 → 3k3).
- **Blinded** (p.89; also the Blind Disadvantage): −3k3 ranged attacks, −1k1 melee attacks; base Armor TN =
  Reflexes + 5 (armour adds normally); Water two lower for movement; each Simple Move Action needs Athletics /
  Agility TN 20 or the character falls Prone.
- **Dazed** (p.89): −3k0 to all actions; only Defense or Full Defense Stance; no iaijutsu duel. Recover with an
  **Earth Ring roll TN 20 in the Reactions Stage**, once a Round; **the TN drops by 5 after each failure**.
- **Entangled** (p.89): no Actions except trying to break free: a Strength roll against a GM TN (contested if
  someone holds them). Opponents may start a grapple with them without an attack roll.
- **Fasting** (p.89): after 24 hours without food and water, no Void recovery from rest (meditation still works).
  After two days, +5 TN to Skill rolls, physical Trait rolls and Spell Casting rolls, +5 more each further day.
  After Stamina days, 2k1 Wounds a day until fed or dead.
- **Fatigued** (p.89): after 24 hours without rest, +5 TN to Skill rolls, physical Trait rolls and Spell Casting
  rolls until rested; +5 more each further day. After Stamina days, a Willpower Trait roll TN 20 every two hours or
  fall asleep. **No Full Attack Stance while Fatigued.**
- **Grappled** (p.89): Armor TN becomes 5 + armour bonuses.
- **Mounted / Higher** (p.89): +1k0 to attacks against unmounted or lower characters (at least four feet higher).
  No Full Attack while mounted.
- **Prone** (p.89): −10 Armor TN against melee attacks until standing; no Move Actions; only Defense or Attack
  Stance; no attacks with large weapons; −2k0 to attacks with medium and small weapons. Standing is a Simple Action.
- **Stunned** (p.89): no actions; Armor TN = 5 + armour bonuses. Recover with an **Earth Ring roll TN 20 in the
  Reactions Stage**; on a failure the condition ends at the end of the next Round anyway.
- **Fear** (p.90): Fear Rank 1–10. Resist with a raw Willpower roll, TN 5 + 5 × Rank, adding Honor Rank. Failing
  gives −Rank k0 to all rolls until the encounter ends or the source goes. Failing by 15 or more: flee or cower
  (GM).
- The book calls its list guidelines, not complete (p.89).

## R5 · Initiative changes found in the Core Rulebook (pp.100–300, by search)

| Source | Effect | Page |
|---|---|---|
| Kakita Bushi R1 The Way of the Crane | + twice Iaijutsu Rank to Initiative rolls; +1k1 + School Rank to attack and Focus in Center Stance and the Round after | 109 |
| Kakita Bushi R2 Speed of Lightning | +2k0 attacks against anyone with lower Initiative | 109 |
| Tsuruchi Archer R1 Always Be Ready | +1k0 bow attacks; +3 Initiative Score | 122 |
| Bayushi Bushi R1 The Way of the Scorpion | +1k1 Initiative rolls; +5 Armor TN against anyone with lower Initiative | 126 |
| Utaku Battle Maiden R2 The Void of War | in Stage 1 of any Round, +5 to Initiative Score or Armor TN until used again or the skirmish ends | 132 |
| Battle mastery R5 | + Battle Rank to Initiative Score in skirmishes | 139 |
| Polearms mastery R3 | +5 Initiative Score in a skirmish's first Round while wielding a polearm | 142 |
| Inner Gift: Foresight | hard to surprise; +1k0 to Initiative rolls | 151 |
| **Leadership** (6, Lion 5) | once a Round **in the Reactions Stage**, add School Rank + 1k1 to one ally's Initiative Score; lasts until the next Round's Reactions Stage; nobody benefits from more than one use a Round | 151 |
| **Quick** (6, Ninja 5) | in the Reactions Stage of **each** Round in which the character did not act first, add Reflexes to Initiative Score for the rest of the skirmish (so it can build up Round after Round) | 152 |
| Water spell (p.187) | allies in the area +5 Initiative Score while it lasts | 187 |
| Badger Bushi R5 Return the Strike | before Initiative is rolled, −20 Initiative for the skirmish for Strength in unkept dice on attack and damage for two Rounds | 216 |
| Tsi weapon quality Swift | +5 Initiative Score while wielding | 223 |
| Ox (Morito) Bushi R1 | +1k0 Initiative if mounted at the start of combat; +1k0 attacks mounted | 224 |
| Morito Bushi R4 The Blade upon the Wind | once a skirmish, a Void Point (Free Action) sets Initiative Score equal to another participant's; then −5 Initiative in each Reactions Stage until the encounter ends; still one Turn a Round | 224 |
| Suzume Bushi | at the start of a Round, −5 Initiative Score for +1k0 attack and damage that Round (and other Initiative tricks) | 225 |
| Kata Striking as Void (Void 3; Mirumoto, Shiba) | Void Ring replaces Reflexes in the Initiative roll | 259 |
| Kata Breath of Wind Style (Air 3; Kakita, Bayushi) | +2 Initiative Score in each Reactions Stage while the kata lasts; it stacks, and vanishes when the kata ends | 259 |
| Kiho (Air 4 area, p.262) | +5 Initiative while making only unarmed attacks | 262 |
| Kiho Song of the World (Void 3) | contested Void against one opponent within 50 ft: theirs −5, yours +5 | 266 |

Other Core Advantages that touch combat (pp.151–152 read in full): Kharmic Tie (+1k1 attacks for or protecting the
bonded person, once a session per point); Large (+1k0 damage with large melee weapons); Luck (re-roll, keep the
higher); Paragon (Duty): a Void Point on a Skill or Spell Casting roll removes every TN penalty, wounds included;
Quick Healer (Stamina +2 for healing).

**Initiative ties:** the Core Rulebook gives no rule for two equal Initiative Scores (searched pp.75–100). The only
tie rule found is the optional Counterspelling's, which treats a tie as acting together (Book of Fire pp.182–183).
Ties are an owner question.

## R6 · Initiative changes in the supplements (search of every player-facing book; creature stat lines skipped)

| Source | Effect | Page |
|---|---|---|
| Book of Air, optional rule | play without Initiative rolls: the GM settles each Round's actions together | Air 45 |
| Fukurokujin's Eyes monks (Book of Air) | cannot be ambushed; before Initiative, a Void Point and a Perception roll for an edge | Air 194 |
| Kata (Book of Earth p.194) | on activation, lower Initiative Score by up to Earth Ring (not below 0) and raise Armor TN by the same while it lasts | Earth 194 |
| Ancestral and named swords (Book of Fire) | e.g. a Scorpion blade giving +2k2 to Initiative rolls in a loyal Scorpion's hands | Fire 128–129, 135 |
| Ujina (Book of Fire) | +1k0 Initiative rolls and +1k1 knife damage when fighting with a knife in each hand | Fire 178 |
| Fire spell (Book of Fire p.186) | target cannot be surprised and adds +1k0 to Initiative rolls while it lasts | Fire 186 |
| Optional Counterspelling | depends on acting before, or tied with, the caster in Initiative order | Fire 182–183 |
| Kata (The Great Clans p.140) | +3 to one ally's Initiative Score, stacking, gone when the kata ends | GC 140 |
| The Great Clans p.202 (a Technique choice list) | Water: swap Initiative Scores with someone; another option +3 Initiative Score | GC 202 |
| The Great Clans p.281 | +5 Initiative Score in the first Round after returning to bodily form | GC 281 |
| Imperial Histories 1 p.123 (Advanced School) | after Initiative is rolled, lower your Initiative to match an ally's; allies striking the same foe on the same Initiative gain +1k0 each | IH1 123 |
| Hiruma Scout (IH1) | + Stealth Rank to Initiative rolls unless surprised | IH1 147 |
| Saboteur (IH1) | no Initiative penalties for being surprised, Dazed or Fatigued | IH1 179 |
| Yotsu (IH1) | + Stealth Rank to Initiative in the first Round only (ends in its Reactions Stage) | IH1 277 |
| Utaku Infantryman (IH2) | moves as Water +1 on foot; +1k0 Initiative rolls | IH2 169 |
| Way of the Land (Strongholds) | a contested Void roll against one opponent before Initiative is rolled | SE 108 |
| Swift weapon quality (Secrets; also Core p.223) | +5 Initiative Score while wielding | SotE 240 |
| Emerald Empire p.286 (a bonus table) | +1k0 or +3 to Initiative among the choices | EE 286 |

## R6b · Core abilities that put conditions on someone (search of pp.95–300)

| Source | Condition and recovery | Page |
|---|---|---|
| Hida Bushi R5 The Mountain Does Not Fall | **own:** a Void Point in the Reactions Stage; next Turn act as if Healthy and ignore Dazed, Fatigued and Stunned, until the next Reactions Stage | 107 |
| Bayushi Bushi (p.126 Technique) | a target hit after choosing it when taking a Stance becomes Fatigued as if 24 hours without rest; Earth Ring TN 25 in Reactions to end it | 126 |
| Bayushi Bushi (p.127 Technique) | a melee hit Stuns; recovery Earth Ring roll against TN = the damage dealt; otherwise ends in the second Reactions Stage | 127 |
| Shosuro (p.129) | extra unkept dice against someone under a Condition; more against someone Blinded and unaware | 129 |
| Touch of the Void (Disadvantage) | after spending Void, Willpower TN 30 or **Dazed for one Round** | 162 |
| Spells (pp.178–194) | Symbol of Earth/Fire: contested rolls or Dazed and Blinded a Round; earthquake: Prone and Stunned; armour spell: attackers Fatigued until their next Turn; Wings of the Phoenix: every target hit Stunned; a Void spell: 1k1 and Dazed | 178–194 |
| Kenshinzen R3 A Single Moment (Advanced) | with one attack this Turn, anyone hit is Stunned until the start of the attacker's next Turn | 247 |
| Kiho (pp.265) | an atemi strike Dazes; Slap the Wave: contested Water or Dazed; a Water 7 atemi leaves the target effectively Stunned | 265 |
| Kansen effect (p.270) | sleeplessness: a roll each night or Fatigued | 270 |

So the same condition comes with **different ways to end it** depending on its source: the Core default (Earth TN 20,
Dazed's TN falling 5 a failure), a fixed time ("one Round", "until the attacker's next Turn"), or a source-specific
roll (Earth against the damage dealt, Earth TN 25).

## R5b · Core Advantages and Disadvantages that change combat (pp.146–162, read by search)

| Entry | Effect in our words | Page |
|---|---|---|
| Crab Hands (A) | an Unskilled Weapon Skill roll counts as Rank 1 instead | 147 |
| Daredevil (A) | Void on an Athletics roll gives +3k1 instead of +1k1 | 147 |
| Great Destiny (A) | once a session, wounds that would kill leave you at one Wound left instead | 150 |
| Strength of the Earth (A, bushi 2) | Wound Rank TN penalties reduced by 3 | 154 |
| Bad Health (D) | Earth one lower for Wound Ranks and for resisting disease | 156 |
| Dark Fate (D) | like Great Destiny: once a session a killing blow leaves one Wound (the sheet's catalogue agrees) | 158 |
| Epilepsy (D) | seizures; the resistance read already checked its rolls (discrepancy 6, cadence) | 159 |
| Lame (D) | Water counts as 1 for Move Actions; Agility rolls involving the legs penalised | 160 |
| Low Pain Threshold (D) | Wound Rank TN penalties increased by 5 each Rank | 160 |
| Missing Limb (D) | +10 to TNs that need the missing limb | 161 |
| Permanent Wound (D, bushi 5) | the first Wound Rank always counts as full | 161 |
| Phobia (D, 1–3) | facing the fear: +5 to all TNs per point | 161 |
| Touch of the Void (D) | Void gives +2k1, but after each use Willpower TN 30 or Dazed for one Round | 162 |
| Small (D) | Water one lower for Move Actions; −1k0 melee damage | 162 |
| Weakness (D) | one Trait counts one lower for all rolls and Trait-based numbers | 162 |
| Blind (D) / Bad Eyesight (D) | see Blinded (p.89); Bad Eyesight −1k1 ranged attacks and Perception rolls | 89, 156 |

Also Paragon (Duty), Kharmic Tie, Large, Luck, Quick Healer (p.151–152, above). The sheet's catalogue wording for these
matches the book except where the audit says otherwise.
