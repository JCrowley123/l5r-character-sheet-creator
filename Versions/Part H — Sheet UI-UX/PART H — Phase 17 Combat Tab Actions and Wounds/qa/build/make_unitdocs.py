"""Phase 17 (Part H): writes each unit's README.md, ROLLBACK.md and qa/<short>-harness.cjs from the table below, in
Phase 16's shape (one unit = one fragment, its stylesheet if any, one seam block, one registry entry). The check count in
each README is read from the unit's own qa/expected-checks.json when it exists.
   python -X utf8 make_unitdocs.py"""
import json
from pathlib import Path
from units import U, PHASE_DIR

HARNESS = """'use strict';
// Phase 17 (Part H), unit {id} ({name}): its own checks, from the phase's shared engine
// (../../qa/build/harness-core.cjs), pinned by expected-checks.json in this folder.
//   node {short}-harness.cjs [sheet.html]          default: the Phase 0 build
//   node {short}-harness.cjs --pin [sheet.html]    run without the pins and write them from this run (only when every check passed)
const path = require('path'), fs = require('fs');
const core = require(path.join(__dirname, '..', '..', 'qa', 'build', 'harness-core.cjs'));
const args = process.argv.slice(2), pin = args.includes('--pin'), sheet = args.find(a => !a.startsWith('--'));
const pins = path.join(__dirname, 'expected-checks.json');
if (pin) {{
  const log = console.log, ids = []; let failed = 0;
  console.log = (...a) => {{ const s = a.join(' '); const m = /^(PASS|FAIL) (\\S+)/.exec(s); if (m) {{ ids.push(m[2]); if (m[1] === 'FAIL') failed++; }} log(...a); }};
  fs.writeFileSync(pins + '.tmp', JSON.stringify({{checks: []}}));
  core.run('{id}', pins + '.tmp', sheet).then(() => {{
    fs.unlinkSync(pins + '.tmp');
    const own = ids.filter(i => i !== 'EXPECTED-IDS');
    if (failed > (ids.includes('EXPECTED-IDS') ? 1 : 0)) {{ log('Not pinned: a check failed.'); process.exitCode = 1; return; }}
    fs.writeFileSync(pins, JSON.stringify({{unit: '{id}', marker: 'PART H PHASE {id}', checks: own}}, null, 1) + '\\n');
    log('Pinned ' + own.length + ' checks.'); process.exitCode = 0;
  }});
}} else core.run('{id}', pins, sheet);
"""

# Per unit: the board card, what the player sees, how it is built, the fixture/devices the checks use, the names it
# owns beyond the switch/tag/body class, the trunk it reads, the other units/phases it needs, and who needs it.
D = {
 '17.1': dict(card='round 1 card 1 (the Actions card) and card 2 (the Void spends inside it)',
   sees="One Actions card on the Combat page, second, under Armor & TN. Its top line holds In a fight, the round, Next Round and Reset (moved from the Void card). Under it: \"This turn: 1 Complex action, or 2 Simple, and any Free actions\" with one i (Kinds of action, Core p.85). Three groups follow: Complex actions (one a turn) with each weapon's Attack and Damage and Use a Skill; Simple actions (two a turn) with Draw or put away a weapon and Guard someone (greyed with the reason in Full Attack stance); Free actions (each once a Round) with the Void card's spends, moved as they are, and Draw a small weapon, or drop something. The Void card itself is no longer drawn.",
   built="One card built at install, after `#armorTnDetails`. The toggle's label, the round box and the Void card's spend list, reason line, damage box and note are MOVED into it (the same elements, so every trunk handler still works). Rows come from `AC171.ownRows()` plus providers other units register (`AC171.register({id, group, order, rows})`); weapon rows pass through `AC171.weaponFilter` and `AC171.weaponDecorators`. It redraws on `recalcAll()`, `renderCombatRoundUI()` and the Weapons table's own input, change and row changes, only when the rows' signature changes. Attack and Damage call the trunk's `rollWeaponAttack()` and `rollWeaponDamage()`.",
   checks='phone 390 × 844 and laptop 1440 × 1000 on the step 3 board\'s Mirumoto Kenji',
   names='`#ac171Actions`, `#ac171Info` and the `ac171-*` classes; the API `AC171.register`, `AC171.weaponFilter`, `AC171.weaponDecorators`, `AC171.handsTarget`',
   trunk='`#armorTnDetails`, `#voidDetails` (its `.combat-round-box`, `#voidDisabledReason`, `#voidSpendButtons`, `#voidDamageRow`, `#voidPanelNote`), `#combatActiveToggle`, `#weaponsBody`, `#combatTnInfoBtn` (copied), `rollWeaponAttack()`, `rollWeaponDamage()`, `getRowHand()`, `getCurrentStance()`, `populateInfoOverlay()`, `recalcAll()`, `renderCombatRoundUI()`, the carousel\'s `goToTab()`',
   needs=['Look only: Release 15b B18\'s `BN15.ringI()` draws the i as the sheet\'s others are drawn when B18 is in; without it this unit\'s stylesheet draws a plain circled i.'],
   needed_by=['17.2, 17.3, 17.4 and 17.10 register rows or decorators with `AC171` and install nothing without it.', '17.5 sets `AC171.weaponFilter` and `AC171.handsTarget` (guarded: without 17.1 it still installs on the Equipment page).'],
   extra="""## Checks in other phases' harnesses made conditional on this unit (declared)

Each asks the seam whether this unit is installed (`window.__L5R_TEST__.AC171.installed`); if not, it runs exactly as
before. None is relaxed.

| Harness | Checks | With this unit installed, the check requires |
|---|---|---|
| Release 15a A19.1, `damage-row-harness.js` | every check (its measure) | the damage row measured against the Actions card's Void section, where it now sits, instead of `.void-panel`; every bound as before |
| Phase 11.1 (Part K), `pdf-harness.js` | `PDF-COMBAT-EXPANDED` | five Combat cards, all opened for print (the Actions card is the fifth), instead of four |
| Release 15b B12.6, `no-empty-panels-harness.js` | `EP-SCREEN-UNCHANGED-LAPTOP`, `EP-SCREEN-UNCHANGED-PHONE`, `EP-CLASS-IS-THE-CHANGE` | the Void panel at exactly 0 characters on screen and on paper (the card is no longer drawn); everything else as before |
"""),
 '17.2': dict(card='round 1 card 3',
   sees="A caster's spells in the Actions card, each a Complex action with a Cast button, after the weapons and before Use a Skill. The line under each name gives the Element, Mastery and \"uses a slot\" (Maho: \"no spell slot\"). With more than five spells, only the ones marked Memorised are listed, then \"All spells ›\", which opens the Techniques page.",
   built="One provider registered with 17.1 (`group: 'complex'`, before Use a Skill). Cast presses the spell entry's own Cast button on the Techniques page, so casting is exactly today's (the same slot and Ring questions). The list follows `#techList` through a MutationObserver and its input and change events.",
   checks='phone 390 × 844 on Release 15a A03\'s dense test character (a Kuni Shugenja with spells)',
   names='the `sp172-*` classes', trunk='`#techList`, each spell entry\'s `.spell-cast-btn` and its `data-spell-*` attributes, the carousel\'s `goToTab()`',
   needs=['17.1 (`AC171`): without it this unit installs nothing.'], needed_by=[]),
 '17.3': dict(card='round 1 card 4',
   sees="Each Kata in Simple actions with Activate: tapping it makes it your active Kata (the row and button say so, and its text opens); tapping again clears it; leaving the fight clears it. Each Kiho in Free actions with Use: a window with its text and two ways to activate it, Spend a Void Point (Free) or Roll Meditation (TN 15 Complex, TN 30 Simple).",
   built="Two providers registered with 17.1. Kata and Kiho are read from the Techniques list's own entries by their \"[Kata — Ring Mastery]\" / \"[Kiho — Ring Mastery, Type]\" description prefix. Use presses the Void card's own \"Activate a Kiho\" spend, or the Meditation Skill's roll button.",
   checks='phone 390 × 844 on the Mirumoto Kenji, with a Kata and a Kiho added',
   names='the `kk173-*` classes; `KK173.active` (never saved)', trunk='`#techList`, `#voidSpendButtons`, `#voidDisabledReason`, `findSkillRowByName()`, `populateInfoOverlay()`, `closeStanceInfo()`, `#combatActiveToggle`',
   needs=['17.1 (`AC171`): without it this unit installs nothing.'], needed_by=[]),
 '17.4': dict(card='round 1 card 5 (combat audit question 9, "Show Move with distances")',
   sees="Move in Simple actions, \"Up to N ft (Water W × 10)\", and in Free actions, \"Up to N ft (Water W × 5); at most N ft a Round\" (Core p.86). Lame, Blind and Small lower the Water Ring for movement as their library text says, and the line names it (\"Water 3, counted as 1 for Lame\").",
   built="Two providers registered with 17.1. The Water Ring is read from `#ring_water`; the Disadvantages from `#disadvList`, which a MutationObserver follows.",
   checks='phone 390 × 844 on the Mirumoto Kenji and on the dense test character (Blind)',
   names='the `mv174-*` classes', trunk='`#ring_water`, `#disadvList`', needs=['17.1 (`AC171`): without it this unit installs nothing.'], needed_by=[]),
 '17.5': dict(card='round 2 card 1',
   sees="The Equipment page opens with Equipped (what you hold) and Weapons you own (each with its hand badge and Equip or Unequip, then + Add Weapon). The full Weapons table moves to the Equipment page, closed, under them. Only equipped weapons appear on Combat. On Combat, Draw or put away a weapon's › goes to the Equipment page.",
   built="Each weapon row carries `data-oe175` ('1' equipped, '0' owned); `collectData()` saves it as `weapons[i].equipped` and `makeWeaponRow()` reads it back (a save without it loads every weapon equipped). `weaponRows()` (dual-wielding) and Phase 16.8's Polearm check (`IB168.polearmListed`) read only equipped weapons. Sets 17.1's `weaponFilter` and `handsTarget`. Redraws on `recalcAll()` and the Weapons table's changes.",
   checks='phone 390 × 844 and laptop 1440 × 1000 on the Mirumoto Kenji',
   names='`#oe175Equipped`, `#oe175Owned` and the `oe175-*` classes; the save field `weapons[i].equipped`; the API `OE175.slotLines`, `OE175.slotDecorators`, `OE175.equip`, `OE175.button`, `OE175.slotLine`',
   trunk='`#weaponsDetails` (moved), `#weaponsBody`, `#weaponsTable`, `#weaponQuickAdd`, `collectData()`, `makeWeaponRow()`, `weaponRows()`, `recalcAll()`, `setStatus()`, the carousel\'s `goToTab()`',
   needs=['Soft: 17.1 (`AC171.weaponFilter`, `handsTarget`), guarded; without 17.1 it still installs.', 'Soft: Phase 16.8 (`IB168.polearmListed` is replaced with an equipped-only test), guarded; without 16.8 nothing is replaced.'],
   needed_by=['17.6 (sets `OE175.slotLines` and `OE175.equip`) and 17.7 (pushes a Worn slot onto `OE175.slotDecorators`) install nothing without it.'],
   extra="""## Checks in other phases' harnesses made conditional on this unit (declared)

Each asks the seam whether this unit is installed (`window.__L5R_TEST__.OE175.installed`); if not, it runs exactly as
before. None is relaxed.

| Harness | Check | With this unit installed, the check requires |
|---|---|---|
| Phase 16 (Part H), unit 16.8, `qa/build/harness-core.cjs` (run by `initiative-bonuses-harness.cjs`) | `IB168-POLEARMS-ROUND-1` | the added Nagamaki gives no bonus while only owned; equipped as a player does (Equip, the main hand if asked), it gives Polearms 3's +5 in Round 1, as before |
"""),
 '17.6': dict(card='round 2 card 2',
   sees="Equipped shows a Main hand line and an Off hand line, each with Change (a window listing your weapons and Empty hand). A bow, or a weapon the library calls two-handed, takes both hands (\"Both hands — Yumi takes both hands\"). Equip puts a weapon in a free hand, or asks which to replace when both are full. The Hand box in the Weapons table is hidden: the slots set it.",
   built="Replaces 17.5's `slotLines` and `equip` by property. Placing a weapon sets the row's own `.wp-hand` select and its equipped flag, puts away whatever the hand held, and refreshes. A save loads as saved: a weapon whose hand is already taken loads as owned (an older save with every weapon in the main hand never starts dual-wielding). Something that still sets the hidden Hand box places that weapon.",
   checks='phone 390 × 844 on the Mirumoto Kenji',
   names='the `hs176-*` classes', trunk='`.wp-hand` selects, `getRowHand()`, `weaponUsesAmmo()`, `WEAPON_LIBRARY` notes, `populateInfoOverlay()`, `closeStanceInfo()`, `applyData()`, `isDualWieldActive()` (read by checks)',
   needs=['17.5 (`OE175`): without it this unit installs nothing.'], needed_by=[],
   extra="""## Checks in other phases' harnesses made conditional on this unit (declared)

Each asks the seam whether this unit is installed (`window.__L5R_TEST__.HS176.installed`); if not, it runs exactly as
before. None is relaxed.

| Harness | Check | With this unit installed, the check requires |
|---|---|---|
| BUGFIX — Printed Weapon Columns, `printed-weapon-columns-harness.js` | `PWC-DATA-UNCHANGED` | the data snapshot taken after this unit has settled the two added rows, before any print; the print must change nothing |
| BUGFIX — Printed Weapon Text, `printed-weapons-harness.js` | `PW-DATA-UNCHANGED` | the data snapshot taken after this unit has settled the three added rows, before any print; the print must change nothing |
"""),
 '17.7': dict(card='round 2 card 3 (combat audit question 8)',
   sees="Armour you own, under Weapons you own: each armour with its type (Light, Heavy or Other), Armor TN bonus, Reduction and rule, and Edit plus Wear or Take off; + Add Armour. Equipped gains a Worn line with Change. Light armour (+5, Reduction 3) makes the TN of Athletics and Stealth rolls 5 higher; Heavy (+10, Reduction 5) makes the TN of every Agility or Reflexes Skill roll 5 higher, attacks included (Core p.198). Shown in the roll window as −5 to the total.",
   built="One hidden save field `f_armour177` (JSON `{owned, worn}`) in its card, so the trunk's save, load and reset carry it. An older save (no field) becomes one worn armour from the Armor & TN fields. Wearing writes the worn armour's name and numbers into `f_armorName`, `f_armorTN`, `f_armorRed` (only on an explicit action); typing in those fields updates the worn armour. The TN rule reaches the dice through the adv-config seat (`advConfigExtendedRollModifiers`), SKILL and ATTACK rolls only, never damage.",
   checks='phone 390 × 844 on the Mirumoto Kenji',
   names='`#ar177Armour`, the hidden field `f_armour177` and the `ar177-*` classes', trunk='`f_armorName`, `f_armorTN`, `f_armorRed`, `applyData()`, `resetToBaseline()`, `recalcAll()`, `populateInfoOverlay()`, `ROLL_KINDS`',
   needs=['17.5 (`OE175`): without it this unit installs nothing.', 'Phase 4.5 (Part I) adv-config seat (`advConfigExtendedRollModifiers`): wrapped by the guarded seat pattern; without it the type is shown but no TN rule reaches a roll.'], needed_by=[]),
 '17.8': dict(card='round 3 card 1',
   sees="A weapon attack's roll window gains a Raises section: \"N of M called · your Void Ring is M\". Knockdown (2, or 4 against four legs), Feint (2), Called Shot (Limb 1, Hand or foot 2, Head 3, Eye 4), Increased Damage (+1k0 to +Void k0), Disarm (3) and Extra Attack (5), each with its cost; a move that does not fit is greyed with \"Needs N Raises; you can call M\". The total shows −5 a Raise.",
   built="One provider registered with Feature 4.5.15's (Part I) declaration registry (`RD4515.register('raises', …)`), so its ticks are fresh each roll, disarmed on Cancel, never on damage, and reach the dice through the adv-config seat (the registry stays at seven seats). Its own section is drawn by wrapping `rd4515PreviewHtml()` (and the registry's plain list hides it). The called Raises are kept on the roll context (`context.raises178`) and in `RA178.last` for 17.9.",
   checks='phone 390 × 844 on the Mirumoto Kenji (Void 2)',
   names='the `ra178-*` classes; the provider id `"raises"`; `RA178.last`, `context.raises178`', trunk='`#ring_void`, `ROLL_KINDS`, `#rollPreviewBody`',
   needs=['Feature 4.5.15 (Part I), the roll declaration registry (`RD4515`): without it this unit installs nothing.'],
   needed_by=['17.9 reads `RA178.last` (guarded): without 17.8 the result shows Hit or Miss with no Raises line.', '17.14 (release 17b) keeps `RA178.last`\'s called Raises with a kept fight and puts them back (guarded): without 17.8 the fight is kept without them.'],
   extra="""## Checks in other phases' harnesses made conditional on this unit (declared)

Each asks the seam whether this unit is installed (`window.__L5R_TEST__.RA178`); if not, it runs exactly as before. None
is relaxed: the provider list must still be exactly the expected one, with this unit's `raises` set aside as the older
providers already are.

| Harness | Check | With this unit installed |
|---|---|---|
| Feature 4.5.15 (Part I), `roll-declarations-harness.js` | `RD-NO-PRODUCTION-PROVIDER` | `raises` is set aside from the provider list |
| Feature 4.5.16 (Part I), `heart-vengeance-harness.js` | its provider-list check | `raises` is set aside from the provider list |
"""),
 '17.9': dict(card='round 3 card 2',
   sees="A weapon attack's result asks \"What did the GM say?\" with Hit (\"Roll damage 6k2\") and Miss. With Raises called, the line under the total reads \"N rolled, −X for k Raises (names)\" and follows the dice you tap. Hit rolls the damage at once, Increased Damage's dice included; Feint adds half the margin over the Armor TN you type in (at most Insight Rank × 5); Disarm rolls only 2k1 (no Strength). The damage result lists what comes next for each manoeuvre. Miss closes the window.",
   built="Wraps `performWeaponAttack()` (after a result, decorate it) and `getWeaponDamageDice()` (adds Increased Damage's dice for the one Hit roll only, through `HM179.pending`). The lines under the totals follow the live total through a MutationObserver that ignores its own writes.",
   checks='phone 390 × 844 on the Mirumoto Kenji',
   names='`#hm179Ask`, `#hm179Next` and the `hm179-*` classes; `HM179.pending`', trunk='`performWeaponAttack()`, `getWeaponDamageDice()`, `rollWeaponDamage()`, `showRollResult()`, `rollDicePool()`, `closeRollModal()`, `#rollTotalDisplay`, `#rollModalBody`, `f_insightRank`',
   needs=['Soft: 17.8 (`RA178.last`), guarded.'], needed_by=[]),
 '17.10': dict(card='round 3 card 3',
   sees="A bow's row in the Actions card reads \"Bow · Willow Leaf · 20 left · range asked when you attack\" (the arrow it is loaded with, or the only kind held, and how many). In Full Attack stance it is greyed with \"Full Attack: no ranged attacks this round\" and its buttons do nothing.",
   built="One weapon decorator pushed onto 17.1's `AC171.weaponDecorators`. Arrows are read through Feature 6 (Part C)'s own `arrowFromEquipLabel()` from the Equipment list, which it follows; it also redraws after each attack.",
   checks='phone 390 × 844 on the Mirumoto Kenji, holding the Yumi',
   names='the `rg1710-*` classes', trunk='`weaponUsesAmmo()`, `getRowArrowType()`, `arrowFromEquipLabel()`, `#equipTable`, `getCurrentStance()`, `performWeaponAttack()`',
   needs=['17.1 (`AC171`): without it this unit installs nothing.'], needed_by=[]),
 '17.11': dict(card='round 1 cards 12 (Take damage) and 13 (Heal)',
   sees="Two buttons in the Combat page's Wounds section, Take damage and Heal (44 px high). Each opens the Wounds window (the sheet's information window, \"Wounds\", with \"N of 38 · Level\" under it) on its own tab. Take damage: type the damage rolled; your armour's Reduction comes off (\"− Reduction 3 = 9 Wounds\"), a Void Point is offered (\"Spend a Void Point: 10 fewer\", greyed with the reason when you cannot), the Wound track shows where you are and where the hit leaves you, a hit past the track's end says it would kill you (with Great Destiny's button when you have it), and \"Take 9 Wounds\" applies it. Heal: type how much (Medicine, a spell, a potion); under it a night's rest, \"Heals 7 (2 × Stamina 3 + Insight Rank 1)\" (Core p.84; Quick Healer counts Stamina two higher, Core p.152). Tapping Wounds in the header, or the Void card's Reduce damage by 10, opens the same window over the page you are on (Void ticked from the Void card).",
   built="The window is drawn into the trunk's `#stanceInfoOverlay` through `populateInfoOverlay()`. Taking damage writes `#f_woundsTaken` and calls `renderWounds()` and `recalcAll()`; the Void Point goes through the trunk's own `canSpendVoid('damage')`, `consumeVoidPoint()` and, in a fight, `recordRoundSpend('void', 'damage')`. Every change is an entry (`WD1711.change`) passed to `WD1711.listeners` (unit 17.12's log listens); `WD1711.revert(entry)` takes one back, with `WD1711.reverters` per kind (a damage entry gives its Void Point back). It wraps the trunk's `toggleVoidDamageRow()` (showing the old damage row opens the window instead) and 16.2's `TS162.go` (the header's Wounds opens the window, no page turn). `WD1711.showOldRow()` shows the old row for older checks.",
   checks='phone 390 × 844 and laptop 1440 × 1000 on the step 3 board\'s Mirumoto Kenji (38 Wounds, Reduction 3, Void Ring 2)',
   names='`#wd1711Buttons`, `#wd1711OpenTake`, `#wd1711OpenHeal`, `#wd1711Damage`, `#wd1711Void`, `#wd1711Take`, `#wd1711Heal`, `#wd1711HealGo` and the `wd1711-*` classes; the API `WD1711.change`, `WD1711.revert`, `WD1711.listeners`, `WD1711.reverters`, `WD1711.nightLinks`, `WD1711.night`, `WD1711.tabs`, `WD1711.refresh`, `WD1711.show`',
   trunk='`#f_woundsTaken`, `#woundBar`, `.wound-section`, `renderWounds()`, `computeWoundThresholds()`, `WOUND_LEVELS`, `#f_armorRed`, `#f_insightRank`, `trait_stamina`, `#advList`, `canSpendVoid()`, `consumeVoidPoint()`, `recordRoundSpend()`, `getRoundSpend()`, `clearRoundSpend()`, `isCombatActive()`, `getCombatRound()`, `renderVoidPanel()`, `renderVoidPips()`, `toggleVoidDamageRow()` (wrapped), `populateInfoOverlay()`, `closeStanceInfo()`, `recalcAll()`, `setStatus()`',
   needs=['16.1 (Part H) (`SH161`) and 16.2 (Part H) (`TS162`), soft: without them the header does not open the window; the buttons still do.', 'Feature 4.5.32 (Part I) (`DSX4532`), soft: the Great Destiny button.'],
   needed_by=['17.12 (`WL1712`) uses the tab hook, show, subtitle and refresh in revision 1. Both 17.12 and 17.13 (`RS1713`) install nothing without this unit.', 'Release 15a A19 and A19.1, Phase 16 16.2: their checks ask the seam whether this unit is in the build (declared changes).'],
   extra='## Checks in other phases\' harnesses made conditional on this unit (declared)\n\nEach asks the seam whether this unit is installed (`window.__L5R_TEST__.WD1711.installed`); if not, it runs exactly as\nbefore. None is relaxed. Each passes on the 17b build and on 17a as live (`6f47ff28`), 14 December 2026.\n\n| Harness | Checks | With this unit installed, the check requires |\n|---|---|---|\n| Release 15a A19, `void-spend-undo-harness.js` | `VU-TOUCH-SAVE-KEEPS-UNDO-PHONE`, `VU-DAMAGE-UNDO-DESKTOP` | the old damage row opened through the seam (`WD1711.showOldRow()`), since "Reduce damage by 10" now opens the Wounds window; the row and A19\'s Undo checked as before |\n| Release 15a A19.1, `damage-row-harness.js` | every check (its `openRow()`) | the same: the row opened through the seam, then measured as before |\n| Phase 16 (Part H) 16.2, Phase 16\'s `qa/build/harness-core.cjs` | `TS162-PHONE-WOUNDS`, `TS162-LAPTOP-WOUNDS` | tapping Wounds opens the Wounds window over the page you are on (Skills), titled Wounds, instead of turning to Combat |\n'),
 '17.12': dict(card='round 1 cards 14 (the log) and 15 (Undo), with the owner\'s cap of 10 entries',
   sees="Open Take damage or Heal and select Log. The newest change appears first, \"Round 2 · took 9 (12 − Reduction 3) → Hurt\" (the Round only in a fight). Undo on the latest line only (\"Only the latest entry can be undone.\"); undoing a hit that spent a Void Point gives the Void Point back. \"Adjust total\" (a link) opens today's −, slider and +; Done logs one line, \"total set to 11 (was 9)\". Back to no Wounds, the log keeps only the line that brought you there; the next Wound starts a new log. At most 10 lines. The printed sheet keeps the controls in the Wounds section.",
   built="Listens to unit 17.11's `WD1711.listeners` and keeps its own list (`WL1712.entries`, 10 at most); Undo calls `WD1711.revert()`. Adjust total moves the original `.wound-controls` into the Log tab. Done, leaving that tab or closing the window records a changed total once and returns the controls to their original position. It wraps `applyData()` and `resetToBaseline()` so another character starts with an empty log. `WL1712.load(list)` is unit 17.14's way in.",
   checks='phone 390 × 844, laptop 1440 × 1000 and the print view on Mirumoto Kenji',
   names='`#wl1712Log`, `#wl1712Adjust`, `#wl1712Undo` and the `wl1712-*` classes; the API `WL1712.entries`, `WL1712.load`, `WL1712.clear`, `WL1712.adjust`',
   trunk='`.wound-section`, `.wound-controls`, `#woundStepUp`, `#woundStepDown`, `#woundsTakenSlider`, `#f_woundsTaken`, `#stanceInfoRing`, `populateInfoOverlay()`, `closeStanceInfo()`, `collectData()`, `applyData()` and `resetToBaseline()` (wrapped)',
   needs=['17.11 (`WD1711`), including its tabs, show, subtitle and refresh methods. Without it this unit installs nothing.'],
   needed_by=['17.14 (`FK1714`), soft: without this unit the fight is kept without its log.', 'Phase 1.6 (Part H) and Release 15a A02: their checks open Adjust total first when this unit is in the build (declared changes).'],
   extra="## Checks in other phases' harnesses made conditional on this unit (declared)\n\nEach asks the seam whether this unit is installed (`window.__L5R_TEST__.WL1712.installed`); if not, it runs exactly as\nbefore. None is relaxed. Each passes on the 17b build and on 17a as live (`6f47ff28`), 14 December 2026.\n\n| Harness | Checks | With this unit installed, the check requires |\n|---|---|---|\n| Phase 1.6 (Part H), `wound-bar-harness.js` | the + step | the harness opens `WD1711.open('log')`, clicks Adjust total before + and closes the window before testing the rest of the page |\n| Release 15a A02, `floating-strip-harness.js` | `COMBAT-WOUND-PLUS-REACHABLE` | the same, before measuring that the floating controls leave + reachable |\n"),
 '17.13': dict(card='round 1 cards 16 and 17, and round 2\'s icon',
   sees="A Rest button in the header, drawn like Manage, with a small campfire (a flame over two crossed logs, 18 px) before the word. On a phone it sits at the end of the stats' second row, beside Void; on a laptop it comes after the stats. It opens the Rest window (the campfire at 24 px in its title, \"Nothing is spent until you press Rest\"): A night (8 hours) lists Wounds (healed 2 × Stamina + Insight Rank, as the Wounds window says), Void Points (back to your Void Ring), Spell slots (every used one back, Bonus slots too, for a caster) and Not reset (uses once a session, Luck for example, keep their own Reset buttons); Cancel and Rest 8 hours. With Touch of the Spirit Realms (Yume-do) a Short (4 hours) tab brings back Void Points only. After a rest: what it did, with Undo rest. While In a fight is ticked the button is greyed; a tap says \"Rest waits until the fight ends: untick In a fight first.\" under the header. The Wounds window's night's rest line ends \"Rest ›\".",
   built="The button is placed in 16.1's `SH161.stats` (phone, grid column 3) or after it in `SH161.band` (laptop), again on each `SH161.onRender`. Wounds go through unit 17.11's `WD1711.change()` (kind `rest`, so unit 17.12 logs it and its Undo takes all of the rest back through `WD1711.reverters.rest`); Void Points and spell slots are written to the trunk's own fields (`void_current`, `spell_used_<element>`, `spell_bonus_used_shared`, `spell_bonus_used_visual_<element>`) and redrawn with `renderVoidPips()`, `renderAllSpellSlots()` and `renderVoidPanel()`.",
   checks='phone 390 × 844 and laptop 1440 × 1000 on the Mirumoto Kenji (with Touch of the Spirit Realms, Yume-do, added for the short rest), and the dense test character (a caster) on a phone',
   names='`#rs1713Rest`, `#rs1713Why`, `#rs1713Night`, `#rs1713Short`, `#rs1713Undo`, `#rs1713FromHeal` and the `rs1713-*` classes',
   trunk='`#void_current`, `#ring_void`, `ring_<element>`, `SPELL_ELEMENTS`, `spell_used_<element>`, `spell_bonus_used_shared`, `spell_bonus_used_visual_<element>`, `renderVoidPips()`, `renderAllSpellSlots()`, `renderVoidPanel()`, `isCombatActive()`, `populateInfoOverlay()`, `#stanceInfoTitle`, `closeStanceInfo()`, `recalcAll()`, `setStatus()`',
   needs=['17.11 (`WD1711`): without it this unit installs nothing.', '16.1 (Part H) (`SH161`): without the header this unit installs nothing.', 'Feature 4.5.24 (Part I) (`TR4524`), soft: the short rest.'],
   needed_by=[]),
 '17.14': dict(card='round 1 card 18',
   sees="A fight survives the app closing or the page reloading. Opening the character again brings back the Round, the stance, Full Defense's bonus, the Void spent this Round, the Void effects waiting for a roll, In a fight, the wound log and the Raises called for the latest attack, with \"Your fight was kept\" at the top of the Combat page (\"Round 3, Defense stance, the Void you spent this Round and the wound log.\") and a ✕. The note goes on ✕, when the fight ends, or when another character is opened.",
   built="It wraps `collectData()`, `applyData()` and `resetToBaseline()` (as 16.9 does for the picture): while In a fight is ticked, or while unit 17.12's log has lines, the save carries `fight1714` (version 1); the sheet's own autosave (Phase 11 (Part K)) writes it as you play. Loading a save with an active kept fight writes the trunk's own hidden fight fields back (`#combatRoundNumber`, `#combatRoundLedger`, `#combatStance`, `#fullDefenseBonus`, `#fullDefenseRound`, `#voidPendingEffects`, `#voidInitSkirmish`, `setCombatActive(true)`) and redraws. It also wraps `setCombatActive()` (the fight ending hides the note).",
   checks='phone 390 × 844 on the Mirumoto Kenji: saved into the Characters list, the page reloaded, opened from the list',
   names='`#fk1714Kept`, `#fk1714Close` and the `fk1714-*` classes; the save key `fight1714`',
   trunk='`collectData()`, `applyData()`, `resetToBaseline()` and `setCombatActive()` (wrapped), `isCombatActive()`, `getCombatRound()`, `getRoundLedger()`, `getCurrentStance()`, `STANCE_LIBRARY`, `resetCombatRound()`, the hidden fight fields above, `renderCombatRoundUI()`, `renderStanceTiles()`, `renderVoidPanel()`, `recalcAll()`',
   needs=['17.12 (`WL1712`), soft: the wound log.', '17.8 (`RA178`), soft. Restore the called Raises in `RA178.last` or clear them on a fresh load.'],
   needed_by=['Feature 4.5.35 (Part I): its save check sets this unit\'s key aside when this unit is in the build (declared change).'],
   extra="## Checks in other phases' harnesses made conditional on this unit (declared)\n\nAsks the seam whether this unit is installed (`window.__L5R_TEST__.FK1714.installed`); if not, it runs exactly as before.\nPasses on the 17b build and on 17a as live (`6f47ff28`), 14 December 2026.\n\n| Harness | Checks | With this unit installed, the check requires |\n|---|---|---|\n| Feature 4.5.35 (Part I), `initiative-score-harness.js` | `IS-NOTHING-SAVED` | the rest of the save unchanged by an initiative roll, with this unit's own key (`fight1714`, the fight in progress) set aside: the harness rolls in a fight, and the roll is part of the Round this unit keeps |\n\n" + "## The save key\n\nA save made with this unit may carry `fight1714`. Without the unit the sheet ignores it and loads the character as it did before (the fight is not brought back). A save from before this unit has no key and opens out of combat at Round 1. In revision 1 removing this unit also removes the fix for fights carrying over between characters. As nothing else in the save changed, no save-format step (Phase 7 (Part J)) is needed.\n"),
}

# Revision 1 (13 December 2026, the 17a revision board, from the owner's device round; all ten cards approved as
# recommended the same day): what each revised unit gained. Kept apart from the table above so the units as first
# approved stay readable; each README gains a "Revision 1" section from 'rev' and 'revchecks'.
BOARD1 = 'https://claude.ai/artifact/2RCS72aRKB4C3fteBQ1i7n'
REV1 = {
 '17.1': dict(rev="Card 1: on a phone, Next Round and Reset size themselves to the screen so the top line stays one row (measured at 390, 375 and 360 px wide, also at \"Round 10\"); their height stays 28 px, and the laptop is unchanged. Card 5: Use a Skill's › opens a \"Use a Skill\" window over Combat instead of going to the Skills page: Your Skills (each with its dice; Roll opens that Skill's own roll window, from the Skills table's own d10), then Untrained (\"Rolled on the Trait alone: 10s are not rolled again, and no Raises.\") with the sheet's own Untrained Skills list, each chip rolled by that list's own Unskilled Roll. The Skills page only if the window cannot open.",
   revchecks="Checks changed: `AC171-SKILL-GOES-TO-SKILLS` (the old rule) gives way to `AC171-SKILL-WINDOW`, `-SKILL-WINDOW-ROLLS` and `-SKILL-UNTRAINED-ROLLS`; added `AC171-PHONE-TOP-ONE-ROW`, `AC171-TOP-ONE-ROW-360` and `AC171-LAPTOP-TOP-FULL-SIZE`.",
   add={'names': ", and from revision 1 `AC171.rollUntrained`, `AC171.skillsWindow`, `AC171.trainedSkills`",
        'trunk': "; from revision 1 `showUntrainedSkillsModal()`, `#untrainedSkillsBody`, `#untrainedSkillsModalOverlay` and its `.untrained-chip` buttons, `#skillsBody` (`.sk-name`, `.sk-rank`, `.sk-trait`, `.sk-roll`), `getTraitValueByName()`, `closeStanceInfo()`"},
   add_item={'needed_by': "17.3's Roll Meditation calls `AC171.rollUntrained` (revision 1, guarded; 17.3 already installs nothing without 17.1)."},
   sub=[('extra', "before. None is relaxed.\n", "before. None is relaxed; the one marked as the owner's ruling follows a behaviour the owner changed.\n"),
        ('extra', "(the card is no longer drawn); everything else as before |\n", "(the card is no longer drawn); everything else as before |\n| Release 15b B18.1, `reset-size-harness.js` | `RS-ONE-SIZE-PHONE` | the owner's ruling of 13 December 2026 (revision 1, card 1): on a phone (480 px wide or less) the round counter's Next Round and Reset are held to each other (28 px tall, capitals, the same letters, at least 10 px) instead of to the other Resets, which are held exactly as before; on a laptop nothing changes |\n")]),
 '17.3': dict(rev="Card 2: a Kiho's Roll Meditation opens a roll window over Combat: with a Rank in Meditation, that Skill's own roll (as before); without one, an untrained Meditation roll (Void rolled and kept, 10s not rolled again), the Untrained Skills list's own roll through 17.1's `AC171.rollUntrained`. Before, without the Skill it went to the Skills page.",
   revchecks="Checks added: `KK173-MEDITATION-RANKED`, `KK173-MEDITATION-UNTRAINED`.",
   sub=[('needs', "- 17.1 (`AC171`): without it this unit installs nothing.", "- 17.1 (`AC171`): without it this unit installs nothing. From revision 1, Roll Meditation without a Rank in Meditation uses `AC171.rollUntrained` (guarded; without it, the Skills page as before).")]),
 '17.5': dict(rev="Card 3: a weapon you add (+ Add Weapon, the quick add, or anything else that adds a row outside a load) is owned only: you equip it yourself. A load (a save, an import, an undo) keeps each weapon as saved. Card 4: Draw or put away a weapon's › opens a Hands window over Combat instead of going to the Equipment page: \"Medium or large: a Simple action. Small: a Free action.\", In your hands (each held weapon with Put away) and Also yours (the others with Draw; with 17.6, Draw is off with the reason when there is no free hand). Put away and Draw are this page's own Unequip and Equip; the window stays open and redraws. Card 7: each row of Weapons you own gets Remove, which asks first (the sheet's own confirm window) and then removes the weapon as the Weapons card's own remove button does.",
   revchecks="Checks changed: `OE175-HANDS-GOES-TO-EQUIPMENT` (the old rule) gives way to `OE175-HANDS-WINDOW`, `-HANDS-PUT-AWAY` and `-HANDS-DRAW`; added `OE175-REMOVE-ON-EACH-ROW`, `-NEW-WEAPON-OWNED-ONLY`, `-REMOVE-ASKS` and `-REMOVE-REMOVES`. The clicks on a row's Equip or Unequip now name that button, since each row has two.",
   add={'names': ", and from revision 1 `OE175.handsWindow`, `OE175.handLines`, `OE175.canDraw`, `OE175.askRemove`, `OE175.gotoEquipment`, `OE175.loading`",
        'trunk': "; from revision 1 `applyData()` (wrapped, to tell a load from an added weapon), `appConfirm()`, each Weapons row's own remove button (`.rm-btn`), `populateInfoOverlay()`, `#stanceInfoBody`"},
   sub=[('sees', "On Combat, Draw or put away a weapon's › goes to the Equipment page.", "On Combat, Draw or put away a weapon's › opens a Hands window over Combat (revision 1, below)."),
        ('needed_by', "17.6 (sets `OE175.slotLines` and `OE175.equip`)", "17.6 (sets `OE175.slotLines`, `OE175.equip`, and from revision 1 `OE175.handLines` and `OE175.canDraw`)")]),
 '17.6': dict(rev="Card 3 (with 17.5): a weapon added later is owned only, even with a free hand (before, it went to a free main hand). Card 4: 17.5's Hands window shows these two hand slots (\"Both hands\" when a bow takes them), and its Draw is off with the reason when there is no free hand: \"Both hands are full: put one away first\", or for a bow or other two-handed weapon \"Takes both hands: put away what you hold first\". So a third weapon is never drawn until one is put away.",
   revchecks="Checks added: `HS176-HANDS-WINDOW-SLOTS`, `-DRAW-OFF-WHEN-FULL`, `-DRAW-ON-WHEN-FREE`, `-DRAW-INTO-FREE-HAND`, `-WINDOW-BOW-BOTH-HANDS`. The clicks on a row's Equip now name that button.",
   sub=[('needs', "- 17.5 (`OE175`): without it this unit installs nothing.", "- 17.5 (`OE175`): without it this unit installs nothing. From revision 1 it also sets `OE175.handLines` and `OE175.canDraw` (17.5's Hands window).")]),
 '17.7': dict(rev="Card 6: each piece of Armour you own has Remove on its row (before, only inside Edit's window). Remove asks first wherever it is pressed (\"Remove Old Plate? You are wearing it: it is taken off too.\"); removing the worn piece takes it off. With three buttons (Edit, Wear or Take off, Remove), the buttons sit on a line under the name, so the name and its numbers keep the row's full width.",
   revchecks="Checks added: `AR177-REMOVE-ON-ROW`, `-REMOVE-ASKS`, `-REMOVE-WORN-TAKES-OFF`, `-EDIT-REMOVE-ASKS`.",
   add={'trunk': "; from revision 1 `appConfirm()`"}),
 '17.8': dict(rev="Card 8: a picked Raise takes the picked stance tile's look (the Clan colour's outline, a light tint, an inset ring and the name in bold) in place of solid ink, under which its name had turned ink on ink.",
   revchecks="Check added: `RA178-PICKED-LOOKS-LIKE-STANCE` (the picked chip's colours read from the page and compared with the picked stance tile's)."),
 '17.10': dict(rev="Card 9 (the owner chose to fix it with these revisions, though it is older than Phase 17): an attack whose roll window is cancelled gives back the arrow it spent (Feature 6 (Part C) spends it when it is picked, before the roll window). A rolled attack still spends it, hit or miss.",
   revchecks="Checks added: `RG1710-CANCEL-GIVES-ARROW-BACK`, `RG1710-ROLLED-ARROW-SPENT`.",
   add={'trunk': "; from revision 1 `spendArrow()` (wrapped, to note an attack's arrows), `addArrowToEquipment()`, `getLastArrowUsed()`, `setLastArrowUsed()`, `setStatus()` (all Feature 6 (Part C) or older)"}),
}
# Owner's word, 14 December 2026 (release 17b): 17.9's Feint check floored at 0 (a declared change to a qualified check).
D['17.9']['extra'] = (D['17.9'].get('extra') or '') + """## The Feint check floored at 0 (owner's word, 14 December 2026)

During release 17b's run of every older check, `HM179-FEINT-ADDED` failed once on a very low attack: 8 rolled, −10 for
two Raises, a total of −2. The check expected a Feint bonus of `Math.min(Math.floor(-2 / 2), 5)` = −1; the sheet adds
+0, because it floors the bonus at 0 (you cannot beat the TN by less than nothing). The sheet was right; the check
missed the floor. On the owner's word ("fix 17a's Feint check so it stops at 0") the expected value in
`qa/build/harness-core.cjs` is now `Math.max(0, …)` of the same expression. Nothing else in the check changed: the
bonus must still equal that value exactly and the total must still be the rolled damage plus it. The check id and
count (11) are unchanged. Shown passing on the 17b build and on 17a as live, with ordinary dice and with every die
forced to 1 (Phase 17's README, release 17b).
"""
for k, r in REV1.items():
    d = D[k]
    d['rev'], d['revchecks'] = r['rev'], r['revchecks']
    for f, extra in r.get('add', {}).items():
        d[f] = d[f] + extra
    for f, item in r.get('add_item', {}).items():
        d[f] = list(d[f]) + [item]
    for f, old, new in r.get('sub', []):
        if isinstance(d[f], str):
            assert d[f].count(old) == 1, (k, f, old); d[f] = d[f].replace(old, new)
        else:
            hits = [i for i, x in enumerate(d[f]) if old in ('- ' + x)]
            assert len(hits) == 1, (k, f, old); i = hits[0]; d[f] = list(d[f]); d[f][i] = ('- ' + d[f][i]).replace(old, new)[2:]


# The device re-check covers 17.12–17.14. The tab hook is owned by 17.11.
R17B_REVISIONS = {
    '17.11': ('Card 1 adds `WD1711.tabs` for optional panes. The two original tabs keep their widths when no extra tab registers. Recalculate both previews after a correction or Undo, preserving typed amounts.',
              'The new `WD1711-TABS` check expects exactly Take damage and Heal at stage 11, with Log added when 17.12 is installed.'),
    '17.12': ('Cards 1 and 2 put the newest ten lines and Correct the total inside Log. While editing, Undo waits for Done so it cannot reverse the wrong entry. Printing uses the original controls in their usual place. A `collectData()` wrapper keeps the Wounds field in its original position in the save while the controls are in the window.',
              'The original 16 checks read the log inside the window. Seven more check placement, one combined correction, updated Heal, returning the controls on close, logging that change, taking damage after Undo and zero autosave writes for an unchanged adjustment. Phase 1.6 and A02 open Log before pressing Adjust total.'),
    '17.13': ('Cards 3 and 4 use the same counts in the preview and the Rested summary. For example, Air 0 of 2 left → 2 of 2 and Void Points 2 of 3 left → 3 of 3. Bonus uses its own shared capacity.',
              'Night, Short, restored totals, spell slots and the Log tab now have exact expectations for the new wording and location. Two extra checks cover the summary with Bonus and the Air and Void example on the Kuni.'),
    '17.14': ('Card 5 fixes device check 32. Characters, Import and New clear the previous fight when there is no valid active fight to restore. That includes the Round ledger, stance, Full Defense, pending Void effects and called Raises. A saved log alone returns without a fight or banner.',
              'The Log tab now supplies `FK1714-LOG-BACK` and the old-save check. Twelve new checks include saving and reopening the Kuni, returning to Kenji, Import, New, invalid data and a log without an active fight.')
}


for u in U:
    d = D[u['id']]
    folder = PHASE_DIR / u['folder']
    (folder / 'qa').mkdir(parents=True, exist_ok=True)
    name = u['folder'].split(' — ', 1)[1]
    harness = folder / 'qa' / (u['short'] + '-harness.cjs')
    text = HARNESS.format(id=u['id'], name=name, short=u['short'])
    if u.get('release') == '17b':
        text = text.replace('harness-core.cjs', 'harness-core-17b.cjs')
    harness.write_bytes(text.encode('utf-8'))
    pins = folder / 'qa' / 'expected-checks.json'
    n = len(json.loads(pins.read_text(encoding='utf-8'))['checks']) if pins.is_file() else None
    files = [f for f in (u['js'], u['css']) if f]
    rev = (f"## Revision 1 (13 December 2026)\n\nApproved on the 17a revision board ({BOARD1}), from the owner's device round. {d['rev']}\n\n{d['revchecks']}\n\n") if d.get('rev') else ''
    if u['id'] in R17B_REVISIONS:
        change, checks = R17B_REVISIONS[u['id']]
        rev = f"## Revision 1 (14 December 2026)\n\n[Release 17b revision board](https://claude.ai/artifact/2zPeaFqzqeyGX9sJUT1DeC). {change}\n\n{checks}\n\n"
    readme = f"""# {u['folder']}

Phase 17 (Part H), the Combat tab (step 3 after Phase 15), unit {u['id']}: approved by the owner on 12 December 2026 (the step 3 board, {d['card']}).
Release: {'17b (wounds and rest)' if u.get('release') == '17b' else '17a (actions)'}. Marker `PART H PHASE {u['id']}`, switch `{u['switch']}`.

## What the player sees

{d['sees']}

## How it is built

{d['built']}

{rev}## Checks

`qa/{u['short']}-harness.cjs` ({str(n) + ' checks' if n is not None else 'checks'}, pinned in `qa/expected-checks.json`), {d['checks']}. Run with the QA
environment (Versions/CLAUDE.md): `node "qa/{u['short']}-harness.cjs" [sheet.html]`. Checks marked `// guard` in
`../qa/build/{'harness-core-17b.cjs' if u.get('release') == '17b' else 'harness-core.cjs'}` must also pass with the unit removed.

Removal proof, the device round and qualification follow the grouped QA process and are recorded in the phase README
when run.
"""
    own = [('Fragment', f"`{u['js']}`. Holds `{u['tag']}` and the switch `{u['switch']}`.")]
    if u['css']:
        own.append(('Stylesheet', f"`{u['css']}` (every rule under `html body.{u['cls']}`)."))
    own += [('Manifest', 'The entries naming ' + ('those files' if len(files) > 1 else 'that file') + ", after the previous unit's."),
            ('Shared block', f"`src/sheet/210-test-seam-and-init.js`, block `{u['slug']}` (a guarded `Object.assign`), before the Init line."),
            ('Registry', 'Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`.')]
    rows = '\n'.join(f'| {k} | {v} |' for k, v in own)
    needs = '\n'.join('- ' + x for x in d['needs']) or '- Nothing outside the trunk.'
    needed = '\n'.join('- ' + x for x in d['needed_by']) or '- None.'
    rollback = f"""# Removing {u['folder']}

{u['id']} is one independently removable unit of Phase 17 (Part H), the Combat tab: {u['note']}.

- **Marker:** `PART H PHASE {u['id']}`.
- **Tag:** `{u['tag']}`.
- **Switch:** `{u['switch']}`.

## What it owns

| Kind | Item |
|---|---|
{rows}

{'It adds the save field noted below and no storage key.' if u['id'] in ('17.5', '17.7') else 'It adds one top-level save key (`fight1714`, below) and no storage key.' if u['id'] == '17.14' else 'It adds no save field and no storage key.'} Its names: `{u['switch']}`, `{u['tag']}`, `{u['cls']}`, {d['names']}.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `{u['switch']} = false` in its fragment. Nothing installs and the sheet is as before{', except as noted under Dependencies' if d['needed_by'] else ''}.
{chr(10) + '**A save made with it** keeps its field; without the unit the sheet ignores it (a weapon saved as owned loads as an ordinary weapon row).' + chr(10) if u['id'] == '17.5' else ''}{chr(10) + '**A save made with it** keeps `f_armour177`; without the unit the sheet ignores it and the Armor & TN fields carry the worn armour as before.' + chr(10) if u['id'] == '17.7' else ''}
## Dependencies (declared)

- **Trunk:** {d['trunk']}.

**What it needs from other removable work:**

{needs}

**Who depends on this unit:**

{needed}
"""
    if d.get('extra'):
        rollback += '\n' + d['extra']
    (folder / 'README.md').write_bytes(readme.encode('utf-8'))
    (folder / 'ROLLBACK.md').write_bytes(rollback.encode('utf-8'))
    print('wrote', u['id'], n)
