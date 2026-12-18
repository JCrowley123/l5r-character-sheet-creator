"""Phase 18 (Part H): writes each unit's ROLLBACK.md and README.md from the table below and units.py, with the check
count read from the unit's own expected-checks.json. Re-run after a unit changes.
   python -X utf8 -B make_unitdocs.py"""
import json
from pathlib import Path
from units import U, PHASE_DIR

D = {
 '18.1': dict(
  what='reads a School\'s outfit line by line: what each line is (a weapon, armour, koku, zeni, a choice or an item) and what it names in the sheet\'s own lists',
  board='cards 9 to 14 (Knife is a Tanto; a Bow is a Yumi with its arrows counted; counts in Notes, pairs as two; a magari-yari as a Yari; "any 1 weapon" offers every weapon and Something else; the book\'s numbers for armour)',
  sees='Nothing by itself: it is the reading the other units use. Daisho reads as a Katana and a Wakizashi; Knife as a Tanto; Bow as a Yumi, with its arrows counted ("Bow and 20 arrows"); "spear (magari-yari)" as a Yari named Magari-yari; "ten nage-yari" as one Nage-yari with "10 carried" in its Notes; "pair of jo" and "2 Knives" as two weapons. "any 1 weapon" offers every weapon of the + Add Weapon list but Unarmed, by Skill, and Something else…; "any Spear", "Heavy Weapon or Polearm" and the like offer only their kinds. Armour lines carry the book\'s numbers (Light +5/3, Heavy +10/5, Ashigaru +3/1, Riding +4/4).',
  built='One object, `OR181`, with no element and no stylesheet. `read(line)` and `readOutfit(outfit)` return each line\'s kind and contents; `pool(choice)` the weapons a choice offers, in the + Add Weapon order (`WEAPON_SKILL_ORDER`); `pick(choice, value)` what a picked option gives. All 105 Schools\' outfits read with no weapon or armour left as a plain item (the one "Fan" is a Kakita Artisan\'s, not a war fan).',
  file_extra='', names='`OUTFIT_READER_ENABLED`, `OR181`', trunk='`WEAPON_LIBRARY`, `WEAPON_SKILL_ORDER`.',
  needs=['None.'],
  by=['18.3 (`OP183`), 18.4 (`WO184`), 18.6 (`SO186`) and 18.7 (`RS187`) read the outfit through it; each installs nothing without it.'],
  save='', switch_off='Nothing installs, and every unit that reads through it (18.3 to 18.7) installs nothing either: the sheet is as before Phase 18.'),
 '18.2': dict(
  what='Ashigaru and Riding armour join Light, Heavy and Other, with the book\'s numbers',
  board='card 14 (two new types)',
  sees='Armour you own\'s Edit window offers Light, Heavy, Ashigaru, Riding and Other. Ashigaru Armor is +3 Armor TN, Reduction 1, no TN rule. Riding Armor is +4, Reduction 4 and counts as heavy armour: the TN of every Agility or Reflexes Skill roll, attacks included, is 5 higher ("Riding armour" in the roll window, −5 to the total), never damage (Core p.198). An armour typed as 3/1 or 4/4 into the Armor & TN fields reads as Ashigaru or Riding. Riding armour\'s +12 on horseback, and its rule lifted when mounted, wait for mounted combat (FT-54).',
  built='Added to unit 17.7 from outside, by property: its `TYPES` table (two entries), `typeOf`, `modifiers` (the Riding rule, through the same adv-config seat) and `edit` (the two options inserted before Other, and the window\'s line "Light, Heavy, Ashigaru and Riding use the book\'s numbers"). No element, no stylesheet, no save field: the type is saved in 17.7\'s own `f_armour177`.',
  file_extra='', names='`MORE_ARMOUR_TYPES_ENABLED`, `AT182`', trunk='`ROLL_KINDS`.',
  needs=['17.7 (`AR177`: `TYPES`, `typeOf`, `modifiers`, `edit`, `render`, `state`, `worn`): without it this unit installs nothing.'],
  by=['None. (Unit 18.3 places an Ashigaru or Riding armour as Other, with the same numbers, when this unit is absent.)'],
  save='A save made with it can hold an armour of type Ashigaru or Riding in `f_armour177`; without the unit, 17.7 reads it as Other with its numbers (its own rule for an unknown type).',
  switch_off='Nothing installs: the Edit window offers Light, Heavy and Other, as before.'),
 '18.3': dict(
  what='Apply School puts the outfit where it belongs, with nothing equipped or worn',
  board='cards 5 to 8 (where the outfit goes; card 6 answered "Nothing equipped"; a Daisho is a Katana and a Wakizashi; koku into Koku, zeni into Zeni)',
  sees='After Apply School (by hand, or the wizard\'s School step): the outfit\'s weapons are in Weapons you own (a Daisho as a Katana and a Wakizashi), its armour in Armour you own, its koku added to Koku and a temple\'s zeni to Zeni. Nothing is equipped or worn: the player equips and wears on Equipped, as for any weapon added since unit 17.5\'s revision 1. A bow\'s arrows are a Belongings row ("Arrow — Willow Leaf", the sheet\'s own arrow rows). Clothing, packs, tools and mounts stay in Belongings as "Starting outfit" lines, as before; so does a choice until it is chosen ("any 2 weapons" becomes two lines, one pick each). The status line says where it went: "outfit placed: 2 weapons, 1 armour, 10 koku, 3 lines in Belongings (1 choice still open)." Applying another School takes back exactly what this one gave (never below 0 for money) and places the new School\'s outfit.',
  built='Wraps `saveSchoolApplied` (Apply School\'s last step, when the outfit\'s Belongings rows exist) to route each row the reader (18.1) says belongs elsewhere; wraps `revertSchoolApplied` (the next Apply School\'s first step) to take it back; wraps `setStatus` once, for Apply School\'s message; `applyData` and `resetToBaseline` for its field. What moved is kept in a receipt, the hidden field `f_outfit183` (JSON `{v:1, school, lines}`), so the trunk\'s save, load and reset carry it. Weapons are made with the trunk\'s `makeWeaponRow` (owned, `data-oe175="0"`, marked `data-op183`); armour through 17.7\'s `put`, taken off again if nothing was worn before.',
  file_extra='', names='`OUTFIT_PLACED_ENABLED`, `OP183`, `op183-on`, the hidden field `f_outfit183` and the row attribute `data-op183`', trunk='`makeWeaponRow()`, `makeEquipRow()`, `refreshAllWeaponRows()`, `saveSchoolApplied()`, `revertSchoolApplied()`, `getSchoolApplied()`, `setStatus()`, `applyData()`, `resetToBaseline()`, `recalcAll()`, `f_koku`, `f_zeni`, `#weaponsBody`, `#equipBody`, and Feature 6\'s (Part C) arrow rows (`ARROW_LIBRARY`, `arrowEquipLabel()`).',
  needs=['18.1 (`OR181`): without it this unit installs nothing.', '17.5 (`OE175`: `installed`, `signature`, `render`, the row flag `data-oe175`): without it this unit installs nothing.', '17.7 (`AR177`: `put`, `takeOff`, `remove`, `state`, `TYPES`): without it this unit installs nothing.'],
  by=['18.4 (`WO184`), 18.5 (through 18.4), 18.6 (`SO186`) and 18.7 (`RS187`): each installs nothing without it.'],
  save='A save made with it keeps `f_outfit183`; without the unit the sheet ignores it. Its weapons, armour and koku are ordinary rows and numbers and stay.',
  switch_off='Nothing installs: Apply School puts every outfit line into Belongings, as before.'),
 '18.4': dict(
  what='the creation wizard gets an Outfit step, for every School, just before Review',
  board='cards 1 to 3 and 13 (an Outfit step; for every School; just before Review; a choice left for later)',
  sees='An Outfit step just before Review. "To choose": each choice the outfit leaves, in the same box as a Skill choice, with Leave for later; "any 1 weapon" lists every weapon but Unarmed by Skill, then Something else… to name one the list lacks. "Already on your sheet": Weapons you own, Armour you own, Koku, Zeni and Belongings, as unit 18.3 placed them, and "Nothing is equipped yet: choose what you hold and wear on the Equipment page." Next asks once before leaving a choice open ("Leave for later ›"); Review lists it under Outfit. A School with no outfit in its book (the Hiruma Scout) says so.',
  built='One step object pushed into `CW112.steps` before Review, from outside. `CW1122.openFor` and `allOpen` (Phase 11.2.2, Part K) are wrapped by property, so the wizard\'s own Next reminder and Review list take the Outfit choices. A pick goes through 18.3\'s `OP183.choose`, so it is placed and recorded as Apply School\'s own lines are. `WO184.slot()` draws one choice\'s box; 18.5 reuses it. The boxes use the Skills step\'s classes (`cw1121-slot`, `cw1121-select`); its own rules are under `html body.wo184-on`.',
  file_extra='', names='`WIZARD_OUTFIT_ENABLED`, `WO184`, `wo184-on` and the `wo184-*` classes', trunk='`findAnySchoolLibraryEntry()`.',
  needs=['18.3 (`OP183`) and 18.1 (`OR181`): without 18.3 this unit installs nothing.', 'Phase 11.2 (Part K), the creation wizard (`CW112`: `steps`, `render`, `appliedSchool`, `start`): without it this unit installs nothing.', 'Phase 11.2.2 (Part K) (`CW1122`: `openFor`, `allOpen`, `openBox`), soft: without it the step works, but Next does not ask and Review does not list it.', 'Phase 11.2.1\'s (Part K) stylesheet, for the look of the boxes only (`cw1121-slot`, `cw1121-select`, `cw1121-slot-label`).'],
  by=['18.5 (`OC185`) draws its boxes with `WO184.slot()`; it installs nothing without this unit.'],
  conditional=[
   ('Phase 11.2.1 (Part K), `qa/wizard2-harness.js`', '`CW1-STEPS-INSERTED`', 'the step list with `outfit` just before `review`'),
   ('Phase 11.2.2 (Part K), `qa/wizard3-harness.js`', '`CW2-BUSHI-NO-EXTRA-STEPS`, `CW2-SHUGENJA-STEPS`, `CW2-MONK-STEPS`', 'each step list with `outfit` just before `review`'),
   ('Phase 11.2.2 (Part K), `qa/wizard3-harness.js`', '`CW2-REVIEW-LISTS-OPEN`, `CW2-REVIEW-LISTS-KIHO`', 'Review\'s open choices end with the outfit\'s own ("Outfit: any 1 weapon"; the monk\'s "Outfit: Bo (or pair of jo)")'),
   ('Phase 11.2.2 (Part K), `qa/wizard3-harness.js`', '`CW2-REVIEW-ALL-MADE` (the Kakita scenario)', 'the outfit\'s Katana is picked on the Outfit step too, so that every choice is made before Review says so'),
   ('Release 15a A01 (Part H), `qa/review-reminder-harness.js`', '`MATSU-EACH-OPEN-ONCE`, `MONK-UNIQUE-AS-CARDS`, `MONK-EACH-OPEN-ONCE`, `MONK-REMINDERS-BESIDE-SCHOOL`, `MONK-KIHO-CLEARS`, `MONK-OVERSPENT`', 'the open outfit choice is one more open item, named once, as its own reminder after the School\'s'),
   ('Release 15a A01 (Part H), `qa/wizard-drive.cjs`', '`MATSU-COMPLETE-DONE-LINE`, `MONK-COMPLETE-DONE-LINE` (filling every choice)', 'the driver fills the Outfit step as it fills Skills, Spells and Kiho, with the first weapon offered'),
  ],
  save='', switch_off='Nothing installs: the wizard has no Outfit step, and the outfit is placed by 18.3 all the same.'),
 '18.5': dict(
  what='a choice left for later is named by the character check, with Choose outfit in Manage',
  board='card 4 (a choice left for later is fixed in Manage mode)',
  sees='The character check on Identity: "Kakita Bushi: 1 outfit choice still open — Still to choose: any 1 weapon." In Manage mode the line has Choose outfit, which opens the wizard\'s own choice boxes in a window (as Choose School Skills does); a pick goes where it belongs, and Done closes it. In Play the line is there without the button. While the wizard is open the check leaves it out: the wizard\'s Review lists it already; when the wizard closes, the check is drawn again, so a choice left for later is named at once. While Sort my outfit (18.6) is offered for an older character, the Sort window holds the choice and this line waits.',
  built='One rule pushed onto Phase 5\'s (Part J) `CHARACTER_VALIDATOR_RULES` (`outfit-choices`, info). `renderValidationReport` and `MODES12.set` are wrapped to add or take away the button, as Phase 11.2.5 (Part K) does for School Skills, and the wizard\'s `CW112.close` to draw the check again when the wizard closes. The rule calls `OC185.findings` by property at each run, so a later unit can wrap it (18.6 does). The window is a `<dialog id="oc185Dialog">` drawn with 18.4\'s `WO184.slot()`; its rules are under `html body.oc185-on`.',
  file_extra='', names='`OUTFIT_CHOICES_ENABLED`, `OC185`, `oc185-on`, `#oc185Dialog`, `#oc185Body`, `#oc185Done` and the `oc185-*` classes', trunk='`recalcAll()`.',
  needs=['18.4 (`WO184.slot`) and 18.3 (`OP183`): without them this unit installs nothing.', 'Phase 5 (Part J), the character check (`CHARACTER_VALIDATOR_RULES`, `validationFinding`, `validateCharacter`, `renderValidationReport`): without it this unit installs nothing.', 'Phase 12 (Part K), Play and Manage modes (`MODES12.set`, `isPlay`): without it this unit installs nothing.', 'Phase 11.2 (Part K) (`CW112.isOpen`, `CW112.close`), soft: without it there is no wizard to leave the line out for.'],
  by=['18.6 (`SO186`) wraps `OC185.findings` by property, so the line waits while Sort my outfit is offered; without this unit 18.6 is unchanged.'], save='', switch_off='Nothing installs: a choice left for later stays a Belongings line, without a check line.'),
 '18.6': dict(
  what='a character made before Phase 18 is offered Sort my outfit from the character check',
  board='card 15 (offer to sort, from the check), and the owner\'s note 1 (an imported character\'s Light Armor was missed)',
  sees='For a character whose outfit is still "Starting outfit" lines in Belongings: the check says "Your starting outfit is in Belongings as plain lines — Sort it: weapons into Weapons you own, armour into Armour you own, koku into Koku." In Manage its line has Sort my outfit. The window lists each line and where it belongs, ticked ("Move to Armour you own"; "Move to Weapons you own as a Katana and a Wakizashi"). A weapon or armour already owned is shown as "Already owned: Katana." and is not added twice. The koku asks "Add 10 to your Koku (now 0)" or "Already in my Koku" (Add is picked when Koku is 0, Already when it is not). A choice can be made there or left; clothing and packs "Stay in Belongings". Nothing moves until Done; Cancel leaves everything as it was. While Sort my outfit is offered, the outfit\'s choices are in its window, so 18.5\'s "outfit choice still open" line waits (one reminder per thing, as Release 15a\'s A01); once sorted with a choice left, that line names it.',
  built='One rule pushed onto Phase 5\'s check (`outfit-sort`, info), the button added as 18.5\'s is, and a `<dialog id="so186Dialog">`. Done moves each ticked line through 18.3\'s own functions (`give`, `choose`, `money`) and records it in 18.3\'s receipt, so applying another School later takes it back as it would an outfit placed by Apply School. It wraps 18.5\'s `OC185.findings` by property (one reminder). Its rules are under `html body.so186-on`.',
  file_extra='', names='`SORT_OUTFIT_ENABLED`, `SO186`, `so186-on`, `#so186Dialog`, `#so186Body`, `#so186Done`, `#so186Cancel` and the `so186-*` classes', trunk='`recalcAll()`, `refreshAllWeaponRows()`, `f_koku`, `f_zeni`, `#weaponsBody`.',
  needs=['18.3 (`OP183`) and 18.1 (`OR181`): without them this unit installs nothing.', '17.5 (`OE175.render`) and 17.7 (`AR177.state`), through 18.3.', 'Phase 5 (Part J), the character check, and Phase 12 (Part K), the modes, as 18.5.', 'Phase 11.2 (Part K) (`CW112.isOpen`), soft.', '18.5 (`OC185.findings`), soft: without it there is no choice line to hold back.'],
  by=['None.'], save='', switch_off='Nothing installs: an older character\'s outfit stays as Belongings lines.'),
 '18.7': dict(
  what='Ruined City Survivor loses two outfit lines wherever they went',
  board='card 17 (every outfit line)',
  sees='Ruined City Survivor (Strongholds of the Empire p.92) still asks for two outfit lines, now every line of the outfit; a choice shows what it became ("any 1 weapon: Naginata"). A lost weapon or armour leaves Weapons you own or Armour you own, and the outfit\'s koku comes off Koku (no further than 0); a line still in Belongings is marked Missing, as before. Choosing again, or removing the Disadvantage, puts back what it took. While a line is lost, applying another School does not take it back a second time.',
  built='Wraps Feature 4.5.40\'s (Part I) `SUPP4540.markMissing`, `restoreMissing` and `survivor.steps` by property, and 18.3\'s `OP183.takeBack`. What it took is recorded in 4.5.40\'s own `marked` list (each with the string name, notes and quantity 4.5.40 checks, plus what to put back), and the receipt line is flagged while it is lost. No element, no stylesheet.',
  file_extra='', names='`SURVIVOR_OUTFIT_ENABLED`, `RS187`', trunk='`refreshAllWeaponRows()`, `f_koku`.',
  needs=['18.3 (`OP183`: `receipt`, `saveReceipt`, `money`, `addWeapon`, `removeWeapon`, `takeBack`) and 18.1 (`OR181.NOTE`): without 18.3 this unit installs nothing.', 'Feature 4.5.40 (Part I) (`SUPP4540`: `markMissing`, `restoreMissing`, `survivor`, `equipRows`, `cell`, `MISSING_NOTE`): without it this unit installs nothing.', '17.5 (`OE175.render`) and 17.7 (`AR177.put`, `remove`, `takeOff`, `state`).'],
  by=['None.'],
  save='A save made with it keeps, in the Disadvantage\'s own configuration, what was taken; without the unit, 4.5.40 restores what it can find by name (Belongings lines) and ignores the rest.',
  switch_off='Nothing installs: Ruined City Survivor marks only Belongings lines, as before (since 18.3, the outfit\'s koku is in Koku and is not taken).'),
 '18.11': dict(
  approved='approved by the owner on 17 December 2026 (the step 3.5 round 2 board, card 2: Search and a Skill list; card 6: the weapons list first, as release 18b)',
  what='Weapons you own\'s + Add Weapon opens a window: a Search box, a Skill list, then the weapons',
  sees='+ Add Weapon under Weapons you own opens the Add weapon window, in Armour you own\'s window and look: a Search box (any part of the name; capitals and spaces do not matter), a Skill list (All Skills, then the 13 weapon Skills in the order of the Weapons card\'s quick add), then every weapon as a button with its Skill, size and dice ("Kenjutsu · Medium · 3k2"; a bow shows its Strength and arrows, "Str 3, Arrow"). Choosing one closes the window and adds the weapon to Weapons you own, owned and not equipped ("Added Yari."). When nothing matches, the window says "No weapon in the list matches."',
  built='Unit 17.5\'s + Add Weapon button holds its own function directly, so a capture-phase click listener on the Weapons you own card takes the click first; `OE175.addWeapon` is also replaced by property, for anything else that asks to add a weapon. The window is unit 17.7\'s: `populateInfoOverlay`, then a `div.ar177-win` holding `ar177-field` rows and `ar177-choice` buttons (styled while 17.7 is installed); this unit\'s stylesheet only spaces the list. Choosing a weapon sets the Weapons card\'s quick add (`#weaponQuickAdd`) and fires its change event, so the row is the one the sheet\'s own quick add makes (`AW1811-SAME-AS-QUICK-ADD`). `AW1811.extras` lets a later unit add a line at the foot of the list (18.12 does).',
  file_extra='', names='`ADD_WEAPON_WINDOW_ENABLED`, `AW1811`, `aw1811-on`, `#aw1811Win` and the `aw1811-*` classes',
  trunk='`WEAPON_LIBRARY`, `WEAPON_SKILL_ORDER`, `findWeapon()`, `populateInfoOverlay()`, `closeStanceInfo()`, `#weaponQuickAdd`.',
  needs=['17.5 (`OE175`: `installed`, `owned`, `addWeapon`, `render`): without it this unit installs nothing.', '17.7, for its look only (the `ar177-win`, `ar177-field` and `ar177-choice` styles wait for `body.ar177-on`): without it the window works, unstyled.'],
  by=['18.12 (`OW1812`) adds Something else… through `AW1811.extras`, and 18.15 (`WL1815`) needs a way to add a weapon on screen: each installs nothing without this unit; remove them first (the removal chain registry does, newest first).'],
  save='', switch_off='Nothing installs: + Add Weapon opens the Weapons card at its quick add, as in release 18a (and 18.12 and 18.15 install nothing).'),
 '18.12': dict(
  approved='approved by the owner on 17 December 2026 (the step 3.5 round 2 board, card 3: Something else… adds a weapon of your own)',
  what='Something else… at the foot of the Add weapon window adds a weapon of your own',
  sees='The last line of the Add weapon window, whatever the search, is "Something else…" ("A weapon of your own: you give its Skill, dice and size"). It opens a form: Name, Skill (the 13 weapon Skills), Attack, Damage, Size (Small, Medium or Large; Medium to start) and Notes, then Save. Save without a name says "Give it a name." and adds nothing. The weapon joins Weapons you own, owned and not equipped, and rolls exactly the Attack and Damage given, as a weapon typed into the Weapons card always has. Revision 1 (the owner\'s answers to the release 18b revision board, 18 December 2026, cards 1 and 3): "Give it a name." is centred above Save, 15 px, semibold, in the maroon the creation wizard uses for its messages, and the cursor goes to Name; Notes is a box that wraps and grows to show the whole note as it is typed (Enter adds nothing; a line break pasted in becomes a space).',
  built='One line pushed onto `AW1811.extras`. Save makes the Weapons card\'s own kind of row for such a weapon (`makeWeaponRow` with no library key, the typed Attack and Damage marked as typed), then `refreshAllWeaponRows()` and `recalcAll()`, as the card\'s own + Add Weapon does. No stylesheet: the form is unit 17.7\'s window and classes. Revision 1 adds its stylesheet (the message, and the Notes `textarea` drawn as the window\'s other boxes) and `OW1812.notesBox`/`fit`, which set the box\'s height from its own scroll height on every input.',
  file_extra='', names='`OWN_WEAPON_ENABLED`, `OW1812`, `ow1812-on`, `#ow1812Win` and the `ow1812-*` classes',
  trunk='`makeWeaponRow()`, `refreshAllWeaponRows()`, `recalcAll()`, `setStatus()`, `#weaponsBody`.',
  needs=['18.11 (`AW1811`: `installed`, `extras`, `groups`): without it this unit installs nothing.', '17.5 (`OE175.render`), through 18.11, and 17.7 for its look.'],
  by=['None.'],
  save='', switch_off='Nothing installs: the Add weapon window lists only the weapons in the list.'),
 '18.13': dict(
  approved='approved by the owner on 18 December 2026 (the step 3.5 round 3 board, card 1: B, Attack and Damage on the row; card 2: one line, as armour), in place of round 2\'s i on each weapon (card 4: Change it)',
  what='each weapon\'s Attack, Damage, range and size on its row in Weapons you own, and its own rule in the Attack & Damage window',
  sees='No i on any weapon. The grey line under each name in Weapons you own reads "Kenjutsu · Attack 4k3 · Damage 5k2 · Medium", the figures the sheet works out and rolls (they change with the character). A bow adds the arrow it is loaded with ("Damage 4k2 (Willow Leaf)"), a ranged or thrown weapon its range ("Range 250 ft"), and a weapon with no damage dice says "Damage flat" (the Blowgun). A weapon of your own shows what you gave it. Each fact stays whole: a long line wraps between facts, never inside one. The Hands window\'s "Also yours" lines read the same. The Attack & Damage window (the i with the sums) ends with "Your weapons\' own rules": each weapon you own that has one, by name (the Katana\'s Void, the Wakizashi\'s throw). Revision 1 (the owner\'s answer to the release 18b revision board, 18 December 2026, card 2: both lists): a fact never splits across two lines. Each fact moves to the next line whole; only a fact wider than its whole column breaks, and only before its bracket ("Damage 4k2", then "(Willow Leaf)"); each "·" stays with the fact before it. (Device round check 13: with this unit alone the facts sit in a 148 px column beside Equip and Remove on the iPhone, and the Yumi\'s ")" started a line.)',
  built='Replaces `OE175.ownLine` by property (unit 17.5 reads it for each row and for the Hands window, and its redraw signature includes it). The line is built from the Weapons card\'s own row: its Skill box, its Attack and Damage boxes (which hold what the sheet works out, or what was typed), its library weapon\'s range, and for a bow `getRowArrowType()` (else `DEFAULT_ARROW`). Facts are joined with " · " and use no-break spaces inside. `showCombatFormulaInfo` is rebound (as Phase 16\'s Armor TN breakdown already rebinds it) to append the rules for \'attack\' only; each rule is the library weapon\'s own text, once per weapon. Revision 1 also wraps `OE175.ownedRow` by property: each row\'s grey line is drawn fact by fact (`WF1813.dress`, a `span.wf1813-fact` each, made a whole piece by its stylesheet), with no-break spaces inside a fact but for the one before a bracket. The string `OE175.ownLine` returns is unchanged (the Hands window and the redraw signature read it).',
  file_extra='', names='`WEAPON_FACTS_ENABLED`, `WF1813`, `wf1813-on`, `#wf1813Rules` and the `wf1813-*` classes',
  trunk='`findWeapon()`, `findArrow()`, `weaponUsesAmmo()`, `getRowArrowType()`, `DEFAULT_ARROW`, `showCombatFormulaInfo()`.',
  needs=['17.5 (`OE175`: `installed`, `ownLine`, `rows`, `name`, `signature`, `render`): without it this unit installs nothing.'],
  by=['None.'],
  conditional_note=['Each asks the seam whether this unit is installed (`window.__L5R_TEST__.WF1813.installed`); if not, it runs exactly as', 'before. None is relaxed. Measured on 18 December 2026: each harness passes in full on the build with all of release', '18b, on 18b without 18.15, and on release 18a\'s build (no 18b unit).'],
  conditional=[
   ('Phase 17 (Part H), unit 17.5, `qa/build/harness-core.cjs` (run by `owned-equipped-harness.cjs`)', '`OE175-OWNED-LIST`', 'the grey line under each weapon gives its Skill, then Attack and Damage, then its size ("Kenjutsu · Attack 6k3 · Damage 6k2 · Medium"), each "·" joined to the fact before it by a no-break space (revision 1); the names, badges and Equip/Unequip are as before'),
  ],
  save='', switch_off='Nothing installs: the line under each weapon reads its Skill and size, as in release 18a, and the Attack & Damage window ends with its sums.'),
 '18.14': dict(
  approved='approved by the owner on 17 December 2026 (the step 3.5 round 2 board, card 5: Edit on each weapon, as armour has)',
  what='Edit on each weapon in Weapons you own, as armour has',
  sees='Each weapon in Weapons you own has its buttons on a line under the name, as Armour you own\'s rows do: Edit, Equip (or Unequip) and Remove. Edit opens the Edit weapon window: Name, Skill, Attack, Damage, Size and Notes, then Save and Remove. Attack and Damage left empty are worked out by the sheet, as today, and the empty box shows what it works out; a number typed there is used instead, and clearing it hands it back to the sheet. A new name that is a weapon in the list makes it that weapon; any other name only renames it, so a katana you name "Grandfather\'s Katana" is still a katana and its dice are still worked out. Save changes only what you changed. Remove asks first. A weapon of your own says it rolls the Attack and Damage you give it. Revision 1 (the owner\'s answer to the release 18b revision board, 18 December 2026, card 3): Notes is a box that wraps and grows to show the whole note (the Katana\'s fills six lines on the iPhone, and the window still fits the screen); Enter adds nothing, a line break pasted in becomes a space.',
  built='Wraps `OE175.ownedRow` by property: the row gets 17.7\'s `ar177-own` class and a `div.ar177-btns` line holding Edit and 17.5\'s own Equip/Unequip and Remove buttons. Save writes each changed box of the Weapons card\'s own row with the events that box answers to; a new name fires the name box\'s change event (which relinks the weapon) only when the name is a weapon in the list or the weapon is already one of your own, so a renamed list weapon keeps its library key. Remove is `OE175.askRemove`. No stylesheet: the row and the window are 17.7\'s. Revision 1 adds its stylesheet, for the Notes `textarea` only (drawn as the window\'s other boxes), and `EW1814.notesBox`/`fit`, which set the box\'s height from its own scroll height on every input.',
  file_extra='', names='`EDIT_WEAPON_ENABLED`, `EW1814`, `ew1814-on`, `#ew1814Win` and the `ew1814-*` classes',
  trunk='`findWeapon()`, `getWeaponAttackDice()`, `getWeaponDamageDice()`, `getCharacterSkillRank()`, `getRowArrowType()`, `refreshWeaponRow()`, `recalcAll()`, `setStatus()`, `WEAPON_SKILL_ORDER`, `WEAPON_LIBRARY`.',
  needs=['17.5 (`OE175`: `installed`, `ownedRow`, `button`, `name`, `askRemove`, `signature`, `render`): without it this unit installs nothing.', '17.7, for its look only (`ar177-own`, `ar177-btns` and the window\'s classes): without it the buttons stay beside the name and the window is unstyled.'],
  by=['18.15 (`WL1815`) needs Edit to change a weapon on screen: it installs nothing without this unit; remove it first (the removal chain registry does).'],
  conditional_note=['Each asks the seam whether this unit is installed (`window.__L5R_TEST__.EW1814.installed`); if not, it runs exactly as', 'before. None is relaxed. Measured on 18 December 2026: each harness passes in full on the build with all of release', '18b, on 18b without 18.15, and on release 18a\'s build (no 18b unit).'],
  conditional=[
   ('Phase 17 (Part H), unit 17.5, `qa/build/harness-core.cjs` (run by `owned-equipped-harness.cjs`)', '`OE175-OWNED-LIST`, `OE175-REMOVE-ON-EACH-ROW`', 'each weapon\'s buttons are Edit, then Equip or Unequip, then Remove; Remove is still the last and inside the row'),
  ],
  save='', switch_off='Nothing installs: each weapon has Equip and Remove beside its name, as in release 18a.'),
 '18.15': dict(
  approved='approved by the owner on 17 December 2026 (the step 3.5 round 2 board, card 1: Weapons you own becomes the one weapons list; the Weapons card leaves the screen)',
  what='one weapons list on screen: the Weapons card is not drawn, and its i moves to Weapons you own',
  sees='The Equipment page shows one list of weapons, Weapons you own. The Weapons card (its quick add, table and own + Add Weapon) is not drawn on screen: weapons are added with 18.11\'s window, made with 18.12\'s form and changed with 18.14\'s Edit. The Attack & Damage i sits at the right-hand end of the Weapons you own heading and opens the same window, whose last sentence now says where things are with one list ("A weapon added with + Add Weapon fills its DR, Size and Skill automatically; a number typed in Edit\'s Attack or Damage box is rolled exactly as typed.") in place of the card\'s dropdown and boxes. Remove asks "Remove Katana? It leaves Weapons you own." Saves, Export, the PDF and the printed sheet are unchanged: the card is still in the page, and printing still shows it.',
  built='Its stylesheet hides `#weaponsDetails` under `@media screen` only. The i (`#combatAttackInfoBtn`) is moved by element into unit 17.5\'s Weapons you own heading, so its own click listener and Phase 16\'s name for it go with it; the heading becomes a flex row with the i at its end. `OE175.askRemove` is replaced by property with the same steps and the one-list wording. `showCombatFormulaInfo` is rebound (as Phase 16\'s Armor TN breakdown and 18.13 rebind it) to swap the window\'s last sentence for \'attack\' only, and only when it finds the sentence exactly as the sheet writes it.',
  file_extra='', names='`ONE_WEAPON_LIST_ENABLED`, `WL1815`, `wl1815-on`, `wl1815-head`',
  trunk='`#weaponsDetails`, `#combatAttackInfoBtn`, `showCombatFormulaInfo()`, `appConfirm()`, `recalcAll()`.',
  needs=['18.11 (`AW1811`) and 18.14 (`EW1814`): without them this unit installs nothing.', '17.5 (`OE175`: `installed`, `owned`, `name`, `askRemove`, `signature`, `render`): without it this unit installs nothing.'],
  by=['None.'],
  conditional_note=['Each asks the seam whether this unit is installed (`window.__L5R_TEST__.WL1815.installed`); if not, it runs exactly as', 'before. None is relaxed. Measured on 18 December 2026: each harness passes in full on the build with all of release', '18b, on 18b without 18.15, and on release 18a\'s build (no 18b unit).'],
  conditional=[
   ('Phase 16 (Part H), unit 16.5, `qa/build/harness-core.cjs` (run by `combat-i-end-harness.cjs`)', '`CE165-PHONE-ATTACK-I-AT-END`, `CE165-LAPTOP-ATTACK-I-AT-END`', 'the Attack & Damage i is in the Weapons you own heading, at its right-hand end (measured against that heading, not the Weapons card\'s)'),
   ('Release 15b B12.3 (Part H), `qa/screen-hints-harness.js`', '`SI-SCREEN-UNCHANGED-LAPTOP`, `SI-SCREEN-UNCHANGED-PHONE`', 'the fourth sentence, a custom weapon\'s "Custom weapon — rolls whatever you type…", is not on screen with or without B12.3, as its card is not drawn; the other three show as before'),
   ('Release 15b B18 (Part H), `qa/button-names-harness.js`', '`BN-COMBAT-I-PHONE`, `BN-COMBAT-I-DESKTOP`', 'the Weapons card\'s row i\'s are each still named "<weapon> information" and none is shown; the Attack & Damage i is still a 28 px ring i'),
   ('Release 15a A20 (Part H), `qa/skill-trait-choice-harness.js`', '`TC-NOT-ON-ATTACK-DESKTOP`', 'the katana\'s attack is made from its Attack button in the Combat tab\'s actions (Phase 17\'s), not the Weapons card\'s d10; the roll still offers no Trait choice'),
   ('BUGFIX — Printed Weapon Columns, `qa/printed-weapon-columns-harness.js`', '`PWC-SCREEN-UNCHANGED`', 'on screen the Weapons table has no boxes before, during and after a print (its card is not drawn); it is still the same across the print'),
  ],
  save='', switch_off='Nothing installs: the Weapons card stays under Weapons you own, closed, with the i on its heading, as in release 18a.'),
 '18.16': dict(
  approved='approved by the owner on 18 December 2026 (the release 18b revision board, card 4: wider screens, both lists; card 2: both lists), from the owner\'s comment in the device round',
  what='Edit, Equip and Remove beside the name from 768 px wide, in Weapons you own and Armour you own; Armour you own\'s facts kept whole',
  sees='On a screen 768 px wide or more (an iPad held upright, a laptop), each row of Weapons you own and Armour you own has its Edit, Equip (or Unequip, Wear, Take off) and Remove buttons beside the name and its grey line, so each row takes one line\'s height on a laptop (110 px to 55 px measured); the three buttons take one width (88 px at least), so Edit, Equip and Remove form columns down both lists. On a phone the buttons stay under the line, which keeps the row\'s full width. And Armour you own\'s grey line keeps each fact whole, as unit 18.13 does for weapons ("Light armour · +5 Armor TN · Reduction 3 ·", then "Athletics and Stealth TN +5").',
  built='Its stylesheet, under `@media screen and (min-width: 768px)`, keeps `#oe175Owned` and `#ar177Armour`\'s `.ar177-own` rows on one line (unit 17.7\'s revision 1 and unit 18.14 put the buttons in `div.ar177-btns` on a line of their own) and gives each button a 88 px minimum width. Its fragment wraps `AR177.render` by property: after 17.7 draws the list, each armour row\'s grey line is drawn fact by fact (`BB1816.dress`, a `span.bb1816-fact` each, a whole piece by the stylesheet), from the line\'s own text; nothing in 17.7\'s state or save changes.',
  file_extra='', names='`BUTTONS_BESIDE_ENABLED`, `BB1816`, `bb1816-on` and the `bb1816-*` classes',
  trunk='None.',
  needs=['17.7 (`AR177`: `installed`, `render`; the classes `ar177-own`, `ar177-btns`) and 17.5 (`OE175`: `installed`; the classes `oe175-nm`, `oe175-btn`): without them this unit installs nothing.', '18.14, for the weapons\' rows only (its rows carry `ar177-own` and `ar177-btns`): without it the weapons\' buttons stay where 17.5 draws them, beside the name already.'],
  by=['None.'],
  conditional_note=['Each asks the seam whether this unit is installed (`window.__L5R_TEST__.BB1816.installed`); if not, it runs exactly as', 'before. None is relaxed. Measured on 18 December 2026: the harness passes in full (16/16) on the build with all of', 'release 18b (`20396fa0`), on 18b without this unit (`44310b7c`), and on release 18a\'s build (`451c53e4`).'],
  conditional=[
   ('Phase 17 (Part H), unit 17.7, `qa/build/harness-core.cjs` (run by `armour-type-harness.cjs`)', '`AR177-OWN-LINE`', 'the armour\'s grey line in the same words and order, drawn fact by fact: each fact\'s spaces no-break, each "·" joined to the fact before it by a no-break space'),
  ],
  save='', switch_off='Nothing installs: the buttons are under the name on every screen, and the armour line wraps as before.'),
}

for u in U:
    d = D[u['id']]
    folder = PHASE_DIR / u['folder']
    files = [('Fragment', '`' + u['js'] + '`. Holds `' + u['tag'] + '` and the switch `' + u['switch'] + '`.')]
    if u['css']: files.append(('Stylesheet', '`' + u['css'] + '` (every rule under `html body.' + u['tag'].lower() + '-on`).'))
    files += [('Manifest', 'The entries naming ' + ('those files' if u['css'] else 'that file') + ', after the previous unit\'s.'),
              ('Shared block', '`src/sheet/210-test-seam-and-init.js`, block `' + u['slug'] + '` (a guarded `Object.assign`), before the Init line.'),
              ('Registry', 'Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`.')]
    title = u['folder']
    rb = ['# Removing ' + title, '',
          u['id'] + ' is one independently removable unit of Phase 18 (Part H), starting equipment: ' + d['what'] + '.', '',
          '- **Marker:** `PART H PHASE ' + u['id'] + '`.', '- **Tag:** `' + u['tag'] + '`.', '- **Switch:** `' + u['switch'] + '`.', '',
          '## What it owns', '', '| Kind | Item |', '|---|---|'] + ['| ' + k + ' | ' + v + ' |' for k, v in files] + ['',
          ('It adds the save field noted below and no storage key.' if 'f_outfit183' in d['names'] else 'It adds no save field and no storage key.') + ' Its names: ' + d['names'] + '.', '',
          '## How to remove it', '',
          '1. Copy the Phase 0 tree to an external scratch folder (never the live tree).',
          '2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal',
          '   chain registry).', '3. Run the scratch copy\'s `build/recombine.py --verify`.', '',
          '**Switching it off instead:** set `' + u['switch'] + ' = false` in its fragment. ' + d['switch_off']]
    if d['save']: rb += ['', '**' + d['save'].split(';')[0].split(',')[0] + '**' + d['save'][len(d['save'].split(';')[0].split(',')[0]):] if False else '', d['save']]
    rb += ['', '## Dependencies (declared)', '', '- **Trunk:** ' + d['trunk'], '', '**What it needs from other removable work:**', ''] + ['- ' + x for x in d['needs']] + \
          ['', '**Who depends on this unit:**', ''] + ['- ' + x for x in d['by']] + ['']
    if d.get('conditional'):
        rb += ['## Checks in other phases\' harnesses made conditional on this unit (declared)', ''] + d.get('conditional_note', [
               'Each asks the seam whether this unit is installed (`window.__L5R_TEST__.WO184.installed`, or the Outfit step being',
               'there); if not, it runs exactly as before. None is relaxed. Measured on 17 December 2026: each harness passes in',
               'full both on the build with this unit and on stage 3 (units 18.1 to 18.3, no Outfit step).']) + ['',
               '| Harness | Check | With this unit installed, the check requires |', '|---|---|---|'] + \
              ['| ' + h + ' | ' + c + ' | ' + w + ' |' for h, c, w in d['conditional']] + ['']
    rb = [l for i, l in enumerate(rb) if not (l == '' and i and rb[i - 1] == '')]
    (folder / 'ROLLBACK.md').write_bytes(('\n'.join(rb)).encode('utf-8'))
    pins = json.loads((folder / 'qa' / 'expected-checks.json').read_text(encoding='utf-8'))['checks']
    harness = next((folder / 'qa').glob('*-harness.cjs')).name
    rd = ['# ' + title, '',
          'Phase 18 (Part H), starting equipment (step 3.5 after Phase 15), unit ' + u['id'] + ': ' + d.get('approved', 'approved by the owner on 17 December 2026 (the step 3.5 board, ' + d.get('board', '') + ')') + '.',
          'Release: ' + u['release'] + '. Marker `PART H PHASE ' + u['id'] + '`, switch `' + u['switch'] + '`.', '',
          '## What the player sees', '', d['sees'], '', '## How it is built', '', d['built'], '',
          '## Checks', '', '`qa/' + harness + '` (' + str(len(pins)) + ' checks, pinned in `qa/expected-checks.json`). Run with the QA',
          'environment (Versions/CLAUDE.md): `node "qa/' + harness + '" [sheet.html]`. The checks pass on this unit\'s own stage of the',
          'removal chain, without the units after it (`../qa/build/stages-check.py`).', '',
          'Removal proof, the device round and qualification are recorded in the phase README.', '']
    (folder / 'README.md').write_bytes(('\n'.join(rd)).encode('utf-8'))
    print('wrote', u['id'], len(pins))
