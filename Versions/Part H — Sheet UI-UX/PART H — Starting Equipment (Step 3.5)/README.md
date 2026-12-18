# Step 3.5 after Phase 15 — starting equipment (design)

**Status, 17 December 2026:** design round 1 **answered** by the owner (02:07–02:17 UTC): 18 cards as recommended,
card 6 changed to **Nothing equipped**. The owner named the build **Phase 18, Part H**. The units below are revised to
the answers and wait for the owner's word; nothing is built. Building starts only on that word.

This folder follows steps 2 and 3 (`PART H — Stats Header (Step 2)`, `PART H — Combat Tab Actions and Wounds
(Step 3)`): it is a design record, not a build folder. The build gets its own folder and phase number at kickoff.
Work order: step 3.5, placed by the owner on 13 December as its own phase straight after Phase 17 (memory
`starting-equipment-idea-2026-12-13.md`; ledger and roadmap, main `cfec2496`), first estimate 40 points (25–60).

Where it comes from: the owner's notes 1 to 6 from release 17a's device round (13 December). The wizard offers the
School outfit's choices (the Kakita Bushi's "any 1 weapon"), like its Skills and Spells sections; a choice may be left
blank and the check on Identity then names it, put right in Manage mode; outfit lines go where they belong (armour to
Armour you own, koku to Koku, weapons to Weapons you own: Phase 17's 17.5–17.7 Equipment cards); a Daisho gives a
Katana and a Wakizashi; older characters are put right. Note 1 is the bug that started it: an imported character's
light armour was missed, because Apply School (`080-identity-build-ui.js`) has always put every outfit line into
Belongings as "Starting outfit", and 17.7 only turns the Armor & TN fields into owned armour.

## The board

- Artifact `cd44b64f-17bd-4a06-b8ca-c2e9f9f6842c`, <https://claude.ai/artifact/SM9iRBDdufUGNzB7L9gyZM>, private to
  the owner. Version `1797472981-8f43` (the page `1797472976-bcdf` with its `db` declared). Answers in its `answers`
  collection (one document per card id, plus `NOTE`), empty when checked after declaring; "Copy my answers" as the
  fallback.
- Copies: `mockups/step35-board.html` (the board) and `mockups/step35-board-page.html` (the page as made).
- Pictures from the live sheet (step 3.4 live, application sha256 `bc6fff00…168ebdf`, the same bytes as
  `recombine.py --verify` on this branch) in the project's test browser at 390 × 844, captured 17 December 01:58 UTC.
  "After" pictures are drawn in that browser only, with the sheet's own controls and cards; the After state of the
  Equipment cards was made through the sheet's own functions (weapon quick add, `OE175.equip`, `AR177.put`).
- Test character: **Kakita Aiko**, a Kakita Bushi, made twice by `qa/mockup/cards.cjs`: through the wizard (Name,
  Clan, Family, School) and through the sheet's own Clan & School pickers and Apply buttons in Manage mode. Today's
  Belongings after Apply School: Light Armor, Sturdy Clothing, Daisho, any 1 weapon, Traveling Pack, 10 koku (each
  quantity 1, "Starting outfit"); Koku 0; nothing in Weapons you own or Armour you own.
- Rebuild: `sh qa/mockup/run.sh qa/mockup/cards.cjs` (pictures to the folder named inside it), then
  `python -X utf8 qa/mockup/build_board.py <pictures> mockups/step35-board.html`. Every count a card quotes is
  asserted against `qa/outfit-read/classified.json` and `qa/mockup/cards.json`. `check-board.cjs`: no errors, no
  sideways scroll, all 17 pictures loaded, 19 answer boxes, on phone and laptop, light and dark
  (`qa/mockup/board-checks.json`, passed).
- Cards with words in place of pictures ask about a rule with nothing new on screen (14 of the 19 cards are
  questions; 5 ask to approve one change).

## Round 1: cards and answers (answered 17 December 2026)

| # | Card | Recommended | Owner's answer |
|---|---|---|---|
| 1 | The wizard gets an Outfit step: its choices, and where everything else went | Approve | Approve |
| 2 | Which Schools see the Outfit step | Every School | Every School |
| 3 | Where the Outfit step sits | Just before Review | Just before Review |
| 4 | A choice left for later: the check on Identity names it, and Manage has Choose outfit | Approve | Approve |
| 5 | Weapons go into Weapons you own and armour into Armour you own, not Belongings | Approve | Approve |
| 6 | What the outfit puts in your hands and on your body | Armour worn, first weapon in hand | **Nothing equipped** (not the recommendation; see below) |
| 7 | A Daisho gives a Katana and a Wakizashi | Approve | Approve |
| 8 | The outfit's koku goes into Koku, and a temple's 2 zeni into Zeni | Approve | Approve |
| 9 | "Knife" becomes a Tanto | Tanto | Tanto |
| 10 | "Bow" becomes a Yumi, and "20 arrows" are counted | Yumi, arrows counted | Yumi, arrows counted |
| 11 | Counts and pairs ("ten nage-yari", "6 Shuriken or Tsubute", "2 Knives", "pair of jo") | Count in Notes, pairs as two | Count in Notes, pairs as two |
| 12 | A weapon the sheet does not have: "spear (magari-yari)" | As a Yari | As a Yari |
| 13 | What "any 1 weapon" offers | Every weapon, and Something else | Every weapon, and Something else |
| 14 | Ashigaru and Riding armour become armour types, with the book's numbers | Two new types | Two new types |
| 15 | An older character: the check offers to sort the outfit, and nothing moves until you say | Offer to sort, from the check | Offer to sort, from the check |
| 16 | Stolen Identity's outfit is sorted the same way | Sorted the same way | Sorted the same way |
| 17 | Ruined City Survivor marks outfit lines Missing wherever they went | Every outfit line | Every outfit line |
| 18 | Ascetic: the outfit's koku and Traveling Pack are left out | Leave koku and Pack out | Leave koku and Pack out |
| 19 | The curse of Daikoku takes one koku off the outfit's | Take the koku off | Take the koku off |

All 19 answered in the board's `answers` collection (read with `db_list`); no "Anything else" note. Card 6 was
answered twice: its stored document is at version 2, Nothing equipped.

### What card 6's answer changes

The outfit **owns** its weapons and armour and **equips nothing**: no weapon in a hand, no armour worn, and the Armor
TN leaves the armour out until the player wears it on Equipped (as for any weapon added since Phase 17.5's revision
1). Two "after" pictures on the board showed more than that and follow card 6 instead:

- Card 1, the wizard's Outfit step: the list says "Light Armor", not "Light Armor, worn".
- Card 15, the Sort my outfit window: the armour's tick says "Move to Armour you own", without "and wear it".

Phase 17.7's `put()` wears armour added while none is worn; the outfit's armour goes in without being worn, so 18.3
needs 17.7 to offer that (declared as a dependency below).

## Round 2: one weapons list (board made 17 December 2026; waiting for the owner's answers)

The owner's note after release 18a's device round (17 December 2026, outside the checklist, which was 70 of 70 Pass
and Accept for all seven units): the Equipment page has two weapons sections; + Add Weapon takes you to the Weapons
card's list; could it open a window like Add armour, searching by name and type; and the Weapons card adds little now
that Combat rolls the weapons and the i gives the rest. So: get rid of the Weapons card, keep Weapons you own, add
through a window, and give each weapon the i.

Read from the sheet before drawing anything: the Weapons card (`#weaponsDetails`) is the sheet's own weapon table, and
Weapons you own (Phase 17 (Part H), unit 17.5) is a list drawn from its rows; Phase 17 moved the card from Combat to
Equipment, closed, as the place to change a weapon's name, Skill and notes (step 3 board, card 6). Every reader (saves,
Combat's Actions card, dual-wielding, the PDF from saved data, the printed sheet) reads the rows, not the card, so the
card can leave the screen while the table stays. What only the card gives today: adding (the quick-add list and a blank
row for a weapon of your own), changing a weapon (Name, Skill, Attack, Damage, Size, Notes), its i, its two d10s, and the
Attack and Damage formula i in its heading. 13 of the 262 older test files read the card; most only read its rows.

Board: https://claude.ai/artifact/8uKk2SvtW7kznXrSRtjLMC (artifact `3ffe325b-9c8d-43aa-b57f-5832649334bf`,
answers in its `answers` collection), `mockups/step35-r2-board.html`, 6 cards, pictures from the 18a build (`451c53e4`)
at 390 x 844; light checks pass on phone and laptop, light and dark (`qa/mockup-r2/board-checks.json`).

| # | Card | Asks |
|---|---|---|
| 1 | Weapons you own becomes the one weapons list; the Weapons card leaves the screen (its formula i moves to the list's heading) | Approve |
| 2 | + Add Weapon opens a window: Search and a Skill list (recommended), or one grouped list with no search | Question |
| 3 | Something else… in the window adds a weapon of your own (Name, Skill, Attack, Damage, Size, Notes) | Approve |
| 4 | An i beside each weapon, opening today's weapon window | Approve |
| 5 | Edit on each weapon, as Armour you own has (recommended), or Edit inside the i window | Question |
| 6 | Weapons first, as 18b, with the outfit's Advantages moved to 18c (recommended), or after them as 18c | Question |

Units proposed (each removable on its own; 18.15 last, as it needs 18.11 and 18.14): 18.11 The Add weapon window
(about 8 points), 18.12 A weapon of your own (4), 18.13 The i on each weapon (2), 18.14 Edit on each weapon (6), 18.15 One
weapons list (5): **about 25 points (18–34)**. Nothing is built until the owner answers.

### Round 2 answered (saved 17 December 2026, read 18 December)

The answers are in `qa/mockup-r2/answers.json` (from the board's `answers` collection).

| # | Card | Answer |
|---|---|---|
| 1 | One weapons list; the Weapons card leaves the screen | Approve |
| 2 | + Add Weapon's window | Search and a Skill list (recommended). Not chosen: one grouped list with no search (fewer controls, but a long list to scroll with no way to type a name) |
| 3 | Something else… adds a weapon of your own | Approve |
| 4 | An i beside each weapon | **Change it.** The owner: "the "i" beside each name looks a bit cluttered when you have multiple weapons with multiple tool tips is there an alternative?" |
| 5 | Edit on each weapon | Edit on each weapon, as armour has (recommended). Not chosen: Edit inside the i window (one control fewer per row, but changing a weapon hidden behind its information) |
| 6 | Order | Weapons first, as 18b (recommended); the outfit's Advantages (18.8 to 18.10) become 18c. Not chosen: the Advantages first, with the weapons list as 18c |

So units 18.11, 18.12, 18.14 and 18.15 stand as proposed. Unit 18.13 (the i on each weapon) waits for an alternative
the owner chooses: a one-card board of options comes first. Nothing is built yet.

## Round 3: each weapon's information, without an i on every row (board made 18 December 2026; waiting for the owner's answer)

On the owner's "Yes, make the card" (18 December). One card: round 2's design (an i beside each weapon) above four
alternatives, each After beside the window it opens, one answer (or Something else with a note):

| Option | What changes | For | Against |
|---|---|---|---|
| A | Tap the weapon's name (dotted underline) to open its window, as today | Nothing added to the row; the whole window | A tappable name is less plain than an i |
| **B (recommended)** | Attack and Damage on the row's own second line ("Kenjutsu · Attack 4k3 · Damage 5k2 · Medium"); the heading's one i (round 2, card 1) gives each weapon's own rule under the sums | Play numbers visible with nothing to open; one info control per card | The working leaves Equipment (the roll preview still shows it, Phase 4 (Part G)); a weapon's rule sits in the heading's list |
| C | The weapon's window at the top of its Edit window | No new control (Edit is not locked in Play: Equipment's rows are not registered with Phase 12's Play mode) | Reading means opening the edit form; the fields start lower |
| D | The heading's one i opens every weapon's window, one after another | One control, nothing lost | One long window for one weapon; nothing more on the row |

Read from the sheet first: each weapon's window is `showWeaponInfoModal` (`090-table-rows-weapons.js`), plain text
through `appAlert`; a weapon's own rule is what follows its Damage working (the Katana's Void, the Wakizashi's throw;
the Naginata has none), measured into `qa/mockup-r3/cards.json`. 18.13 stays about 2 points whichever is chosen (B and
D about 3); 18b about 25.

Board: https://claude.ai/artifact/LAJTsqLgrHyBWibJCtHk81 (artifact `9b2a1735-c73d-424a-b123-044247bd7372`, version
`1797605348-ac38` with its `db` declared; answers in its `answers` collection, empty when checked),
`mockups/step35-r3-board.html`, 1 card, 10 pictures from the 18a build (`451c53e4`) at 390 x 844; light checks pass on
phone and laptop, light and dark (`qa/mockup-r3/board-checks.json`).

**Card 2, added 18 December** (board version `1797607307-c322`; no answers had been saved, so none were lost). The owner
liked B and asked how it looks with longer, more complex weapons, and why B is recommended. Measured first
(`qa/mockup-r3/probe-long.json`, every one of the sheet's 48 weapons added to Kakita Aiko and read as the sheet works
it out): the longest B line is 48 characters (Heavy and Chain Weapons); bows carry the arrow they are loaded with and a
range; the Blowgun has no damage dice (its damage box shows only "auto"; its window says "Flat DR — no Trait is
added"), so B must take Damage from the sheet's working, not the box, and shows "Damage flat"; the Lance has the
longest rule (221 characters). Pictured with nine weapons (Katana main hand, Wakizashi off hand, Naginata, Yumi,
Kusarigama, Masakari, Blowgun, Lance, a no-dachi of her own with a long name) at 390 and 360 wide, each fact kept whole
with no-break spaces. Card 2 asks: one line, as Armour you own already shows its numbers (recommended: one pattern for
both lists), or two lines (Skill, size and range; then Attack and Damage). Card 1 gained the reasons for B: the play
numbers on the row with nothing to open (remind, not remember); one i per card (the owner's rule), which removes the
clutter; it matches Armour you own; nothing lost (the roll preview shows the working; the heading's i the rules).
Against, shown: with nine weapons the heading's window scrolls. Noticed, not proposed: Armour you own's line can break
inside a fact on a phone ("Athletics / and Stealth TN +5").

### Round 3 answered (saved 18 December 2026, 15:25 to 15:26 UTC)

The answers are in `qa/mockup-r3/answers.json` (from the board's `answers` collection). Both as recommended:

| # | Card | Answer | Not chosen, and its case as the board put it |
|---|---|---|---|
| 1 | Each weapon's information, without an i on every row | **B · Attack and Damage on the row** | A, tap the name (nothing added to the row, but a tappable name is less plain than an i); C, inside Edit (no new control, but reading means opening the edit form); D, all in the heading's i (one control, nothing lost, but one long window for one weapon and nothing on the row) |
| 2 | If B: one line or two | **One line, as Armour you own** | Two lines (Attack and Damage in the same place on every weapon, but a line more per weapon and no longer matching the armour list) |

So unit 18.13 becomes **Each weapon's facts on its row** (about 3 points): the line under each weapon's name in
Weapons you own reads Skill · Attack · Damage (a bow adds the arrow it is loaded with) · Range (ranged weapons) · Size,
taken from the sheet's own working (so the Blowgun reads "Damage flat"), each fact kept whole so a line wraps only
between facts; no i on any row; the heading's one i (round 2, card 1) gives the Attack & Damage sums and then each
weapon's own rule. Release 18b is 18.11 to 18.15, about 26 points (18–35). Nothing is built until the owner says so.

## The options weighed (the owner's choices, with the others kept)

The approve cards (1, 4, 5, 7, 8) offered Approve or Change it; all approved. The question cards, with the options
not chosen and their case as the board put it:

- **2, Which Schools see the Outfit step — chosen: every School** (one step for everyone; it shows where the outfit
  went, which is new; against: one more Next for the 32 Schools with nothing to choose). Not chosen: *only the 73
  Schools with a choice* — one step fewer for the others, as the Spells step shows only for a Shugenja; against:
  where the outfit went is then seen only on the Equipment page.
- **3, Where the step sits — chosen: just before Review** (the weapon can follow the Skills taken; an Ascetic or
  Daikoku chosen under Disadvantages is already known; against: some steps after the School it belongs to). Not
  chosen: *straight after School* — beside the School it comes from; against: chosen before Skills and
  Disadvantages.
- **6, What the outfit equips — chosen: nothing equipped** (the most hands-off; against, as the board said: two
  things to set before a first fight, and the Armor TN leaves out armour plainly worn). Not chosen: *armour worn,
  first weapon in the main hand* (recommended) — a new character can fight from the Combat page at once; against:
  the sheet decides what is in hand. *Armour worn, weapons owned only* — Phase 17.5's rule for any weapon added;
  against: the Combat page has no weapon until the player equips one.
- **9, "Knife" — chosen: Tanto** (the samurai's knife; the daisho stand holds daisho and tanto, Core p.205). Not
  chosen: *Aiguchi* — the other plain knife; against: a less familiar name. *Choose among the five Knives each time*
  — true to "a knife"; against: one more choice for 26 Schools, most of them courtiers and shugenja.
- **10, "Bow" — chosen: Yumi, with "20 arrows" counted as Willow Leaf** (the basic bow, Core p.200; the standard
  arrow, p.199). Not chosen: *Yumi, arrows left out* — fires uncounted, as a bow with no arrows does today; against:
  the outfit's 20 arrows are lost. *Choose among the three bows* — against: one more choice, and the Dai-kyu is a
  mounted archer's bow.
- **11, Counts and pairs — chosen: one weapon with the count in Notes; a pair as two weapons** (a short list; both
  hands can hold one of a pair; against: thrown weapons are not counted down). Not chosen: *one row per piece* —
  against: ten Nage-yari rows for one School. *One weapon, count dropped* — simplest; against: the number is lost.
- **12, The magari-yari — chosen: a Yari named Magari-yari** (the outfit calls it a spear; against: no book read
  gives it numbers of its own). Not chosen: *name only, dice typed by the player* (the Weapons card's custom weapon)
  — against: the player looks up and types its numbers. *Left in Belongings* — against: the one outfit weapon that
  never reaches Combat.
- **13, "any 1 weapon" — chosen: every weapon in + Add Weapon's list by Skill (no Unarmed), plus "Something else…"**
  (the book says any; the shape chosen for resistances, question 9). Not chosen: *only the weapons of Skills the
  character has* — shorter; against: the book does not limit it. *The list without Something else* — simpler;
  against: a weapon from a book the sheet lacks cannot be chosen. Narrower lines offer only their kind either way.
- **14, Ashigaru and Riding armour — chosen: two new armour types with the book's numbers** (applied as Light and
  Heavy are; Riding's +12 mounted waits for FT-54). Not chosen: *Other armour with the numbers filled in* — smaller;
  against: no TN rule for Riding armour. *Other, typed by the player* — against: remember, not remind.
- **15, Older characters — chosen: the check offers Sort my outfit; nothing moves until Done.** Not chosen: *sorted
  automatically when the save opens, with Undo* — nothing to do; against: a save changes without a word, and koku
  already counted could be counted twice. *Left as they are* — against: note 1 stays for every older character.
- **16, Stolen Identity — chosen: sorted the same way** (one rule for every outfit; against: a little more to
  build). Not chosen: *left in Belongings* — against: the same missed-armour problem for this Advantage.
- **17, Ruined City Survivor — chosen: every outfit line, wherever it went; put back if the entry goes** (the rule
  as written). Not chosen: *Belongings lines only, koku off Koku* — smaller; against: a lost Katana could not be
  chosen. (Without one or the other the entry breaks: its koku line no longer exists.)
- **18, Ascetic — chosen: the outfit's koku and Traveling Pack left out; chosen later, it offers once to take them
  back.** Not chosen: *a reminder on the row* — against: remember, not remind. *No change.*
- **19, Daikoku — chosen: one koku less goes into Koku; chosen later, the row offers once to take one off, with a
  receipt.** Not chosen: *keep the reminder* — nothing to build; against: remember, not remind.

## Measured

- **The outfit read** (`OUTFIT-READ.md`, scripts and data in `qa/outfit-read/`): 106 outfit entries, 105 Schools
  (61 `SCHOOL_LIBRARY`, 21 Minor Clan, 22 Brotherhood, 2 from Phase 4.7.2; the Toritaka Bushi is listed twice).
  73 Schools have something to choose (54 one thing, 18 two, the Moto Bushi three); 32 have nothing. Koku in 82
  Schools (1 to 10), 2 zeni in all 22 temples; a Daisho in 36; "Knife" in 20, and in 6 more as "or Knife" or
  "2 Knives"; "Bow" in 7; Ashigaru or Riding armour offered by 11; one weapon the sheet lacks (magari-yari).
- **The book, for the new readings** (owner's Core Rulebook PDF): Ashigaru Armor +3 Armor TN, Reduction 1; Riding
  Armor +4 (+12 on horseback), Reduction 4, counts as heavy armour, Agility and Reflexes rolls TN +5 unless mounted
  (p.198); the Yumi "the basic bow" (p.200); the Willow Leaf the standard arrow (p.199); the daisho stand holds the
  daisho and tanto (p.205); Ascetic's outfit (p.156). The magari-yari is named in The Great Clans (p.138, the Lion
  Elite Spearmen's technique) with no numbers found.
- **Today, after Apply School** (Kakita Aiko): six Belongings lines, Koku 0, nothing owned or equipped, Armor TN
  without armour.

## Found while designing

- **Ruined City Survivor reads the koku line.** Its Missing mark finds the outfit's koku as a Belongings line
  `N koku` on a School row (`isKokuRow` in `209.99999999997-feat-supplement-identity-outfit.js`). Once koku goes into
  Koku that line is gone, so card 17 is not optional: the entry must follow the koku wherever it goes, or it breaks.
- **Zakyo Toshi Citizen and Daikoku** read the School's starting koku from the outfit string, not from Belongings;
  both keep working. Daikoku's reminder says the sheet "does not change your koku" because there was nothing
  idempotent to debit (Feature 4.5.11); this phase gives it one (card 19).
- **The Hiruma Scout has no outfit** (Imperial Histories 1 p.147, "no outfit specified"): the Outfit step says so.
- **The Toritaka Bushi is in two libraries** with the same outfit; counted once.
- **Book and sheet differ on two horses**: the book's Moto Bushi has a "Unicorn riding horse" and the Utaku Battle
  Maiden an "Utaku Warhorse" (Core pp.133, 135); the sheet says "Horse". Not changed here.

## Noticed, not proposed

- Mounts (Horse, Steed; 10 Schools) stay in Belongings: the sheet has no mount. Mounted combat is FT-54, which is
  also where Riding armour's +12 on horseback belongs.
- "tools for chosen specialty" (Shiba Artisan) stays a Belongings line, as written.
- Wealthy and Zakyo Toshi Citizen work as now, on a Koku that now also holds the outfit's koku.
- Print, Search and the Library show the outfit text as today.

## Units (revised to the answers, 17 December; waiting for the owner's word)

**Phase 18, Part H** (the owner, 17 December), after Phases 16 and 17 (steps 2 and 3), one build folder
`PART H — Phase 18 Starting Equipment`. Part K (the wizard's Part, e.g. Phase 11.2.7) was the alternative; not
chosen, because most of the work lands on Phase 17's Equipment cards. Each unit is its own fragment with its own
marker (`PART H PHASE 18.n`), kill switch, `ROLLBACK.md` section, harness and Removal Chain Registry entry, per
`Versions/CLAUDE.md`; every dependency declared in both phases' `ROLLBACK.md` before shipping.

| Unit | What | Cards | Depends on | Points |
|---|---|---|---|---|
| 18.1 | The outfit reader: one pure function turns an outfit string into weapons, armour, money, choices and belongings (Daisho, Knife as Tanto, Bow as Yumi with Willow Leaf arrows, counts in Notes and pairs as two, the magari-yari as a Yari, armour types). No screen. Its harness reads all 105 Schools | 7, 9–12 | trunk libraries | 5 |
| 18.2 | Ashigaru (+3, Reduction 1) and Riding (+4, Reduction 4, counts as heavy, Agility and Reflexes rolls TN +5) armour types | 14 | 17.7 | 3 |
| 18.3 | Apply School puts the outfit where it belongs: weapons and armour owned, **nothing equipped or worn**; koku and zeni added with a receipt; arrows as Belongings rows; another School takes it all back | 5, 6, 7, 8 | 18.1, 18.2, 17.5, 17.7 (armour added unworn), Feature 6 (arrows) | 7 |
| 18.4 | The wizard's Outfit step for every School, just before Review: the choices ("any 1 weapon" = every weapon by Skill plus Something else…), Leave for later, and where everything went | 1, 2, 3, 13 | 18.3, 11.2.1/11.2.2 | 6 |
| 18.5 | Open outfit choices in the character check; Choose outfit in Manage | 4 | 18.4, 11.2.5 (SC8) | 4 |
| 18.6 | Older characters: Sort my outfit, from the check; nothing moves until Done; koku Add or Already in my Koku | 15 | 18.3, 18.5 | 6 |
| 18.7 | Ruined City Survivor across every outfit line, wherever it went; put back if the entry goes | 17 | 18.3, 4.5.40 | 3 |
| 18.8 | Stolen Identity's outfit sorted the same way | 16 | 18.3, 4.5.40 | 3 |
| 18.9 | Ascetic leaves out the koku and Traveling Pack; chosen later, offers once to take them back | 18 | 18.3, Ascetic (trunk) | 3 |
| 18.10 | Daikoku: one koku less; chosen later, offers once to take one off, with a receipt | 19 | 18.3, 4.5.11 | 2 |

Releases: **18a** = 18.1–18.7 (the owner's notes, with Ruined City Survivor moved in: routing koku would break its
koku mark, so it must go live with 18.3 rather than behind a holding fix), **18b** = 18.8–18.10 (the other rules).
Each release has its own device round (checklist in the standard Claude Doc style), qualification and go-live.

**Re-estimate:** design round about 5 points (meter 29% at the start, 34% with the answers recorded); build 42
(18a 34, 18b 8); device rounds, qualification, go-live and records about 10: **about 57 points (45–75)**, over the
first 40 (25–60) because sorting older characters and the other rules were not costed then. Card 6's answer saves
about a point in 18.3. 18a alone, with its share of the rounds: about 45.

## Files

- `OUTFIT-READ.md` — the outfit read.
- `qa/outfit-read/` — `dump-outfits.cjs` (every outfit, the weapon, arrow and armour libraries, from the live app),
  `classify.cjs` (forms), `pdfgrep.py` (book look-ups), `outfits.json`, `classified.json`.
- `qa/mockup/` — `cards.cjs` (pictures and facts), `probe.cjs` (Equipment page layout), `build_board.py`,
  `board-template.html` (15b group 3's, as steps 2 and 3 used it), `check-board.cjs`, `common.cjs`, `run.sh`,
  `cards.json`, `board-checks.json`, `answers.json` (the owner's answers as read).
- `qa/mockup-r2/` — round 2 (one weapons list): `cards.cjs`, `build_board.py`, `check-board.cjs`, `common.cjs`, `run.sh`,
  `board-template.html` (round 1's), `cards.json`, `board-checks.json`.
- `qa/mockup-r3/` — round 3 (each weapon's information): `cards.cjs`, `build_board.py`, `check-board.cjs`, `common.cjs`,
  `run.sh`, `board-template.html` (round 2's), `cards.json`, `board-checks.json`.
- `mockups/` — the boards (`step35-board.html`, round 1; `step35-r2-board.html`, round 2; `step35-r3-board.html`, round 3).
