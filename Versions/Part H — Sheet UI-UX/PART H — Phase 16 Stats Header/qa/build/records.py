"""Phase 16 (Part H): writes each unit's README.md and ROLLBACK.md from the table below and units.py, so the eight
records say the same things the same way. Re-run after a change; it overwrites only those two files per unit.
   python -X utf8 records.py"""
from __future__ import annotations
import json
import importlib.util
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('units', HERE / 'units.py')
units = importlib.util.module_from_spec(spec)
spec.loader.exec_module(units)

APPROVED = 'approved by the owner on 10 December 2026'
R = {}
R['16.1'] = dict(
    what='Your key stats sit under your name on every page, drawn in the sheet\'s own materials (its small capitals and '
         'hairlines, the Void card\'s dots, an ink shield round Armor TN, a small copy of the Combat page\'s wound track). '
         'Phone: the name and its buttons share one line (a long name ends in "…") and two lines of stats sit under it. '
         'Laptop: the same stats in the name row\'s empty middle. Wounds turn red once hurt. Initiative shows the '
         'Initiative Score once one is set, otherwise the dice. Spell slots show for casters only (every slot left, the '
         'shared Bonus slots included). While the moon is full (Lord Moon\'s Curse) Void adds "+ the moon’s", as Quick '
         'Access did.',
    board='the step 2 board, round 1 cards 1-2 and round 2 cards 1-2',
    how='One fragment builds the header once (`#sh161Header`) and refreshes its values after the sheet\'s own render '
        'functions run (recalcAll, refreshAllAdvConfigControls, renderWounds, renderVoidPips, renderSpellPips, '
        'renderCombatRoundUI, the Initiative Score\'s refresh) and when the Wounds box is typed in. It reads every value '
        'from the element the sheet treats as the authority; it computes nothing for the rules and saves nothing. Other '
        'units add to it through `SH161.onRender` and its elements (`SH161.wrap`, `band`, `stats`, `cells`).',
    owns_extra='It adds no save field and no storage key.',
    names='`STATS_HEADER_ENABLED`, `SH161`, `sh161-on`, `#sh161Header` and the `sh161-*` classes',
    depends=['**Trunk:** `getCurrentWoundLevelName()`, `#woundBar`, `#f_currentTN`, `#f_initiative`, `#voidPips`, '
             '`#void_current`, `#ring_void`, `characterCasterLock()`, `SPELL_ELEMENTS`, the spell slot fields, the top bar.',
             '**Soft, on Feature 4.5.35 (Part I)** (`IS4535.score()`): without it Initiative shows the dice only.',
             '**Soft, on the Lord Moon\'s Curse fix** (`LM7.full()`): without it Void never adds "+ the moon’s".',
             '**Soft, on Phase 12.8 (Part K)\'s action row:** the phone rules keep the name and `#pm128Actions` on one line.'],
    dependents=['**Units 16.2, 16.3 and 16.4 depend on this unit** (hard): each installs only while `SH161.installed`. '
                'Remove them first (the removal chain does). 16.3 then brings Quick Access back by itself.',
                '**Unit 16.8** soft: it fixes `#f_initiative` before the header reads it; without the header it still works.'],
)
R['16.2'] = dict(
    what='Each stat in the header is a button to the card it comes from: Wounds → the Combat page\'s Wounds; Armor TN and '
         'Initiative → the Combat page\'s Armor & TN, opened; Void → the Void card on Rings & Traits; Spell slots → the '
         'Spell Slots page. The page turns, the card scrolls to the top of its page and its heading takes focus for that '
         'moment (the Phase 15 rule for buttons that open another page): no ring drawn, no phone keyboard.',
    board='the step 2 board, round 1 card 3',
    how='The five header cells get `role="button"`, `tabindex="0"`, a description and click and Enter/Space handlers. '
        'The page turns with the carousel\'s own `goToTab()`; after it settles, the card\'s scrolling box is moved and '
        'the heading focused (tabindex -1 given back when it loses focus).',
    owns_extra='It adds no save field and no storage key.',
    names='`STAT_TAP_ENABLED`, `TS162`, `ts162-on`, `data-ts162`, `data-ts162-target`',
    depends=['**Hard, on unit 16.1** (`SH161.cells`): without the header it installs nothing.',
             '**Trunk / carousel:** `window.__L5R_CAROUSEL__.goToTab()` and `whenSettled()`, `.wound-section`, '
             '`#armorTnDetails`, the Void card, `#spellSlotsSection`.'],
    dependents=['None.'],
)
R['16.3'] = dict(
    what='Quick Access\'s floating button (bottom left) and its panel leave the screen: the header now shows the same '
         'stats on every page. The floating dice stays, bottom right.',
    board='the step 2 board, round 1 card 4',
    how='Phase 2 (Part H) is not edited. Its code still builds and refreshes the panel and the features that write into '
        'it still do; this unit hides the button and the panel (`display:none`) and closes the panel if it was open. It '
        'installs only while the header (16.1) is installed, so removing or switching off the header brings Quick Access '
        'back by itself.',
    owns_extra='It adds no save field and no storage key.',
    names='`QUICK_ACCESS_GONE_ENABLED`, `QG163`, `qg163-on`',
    depends=['**Hard, on unit 16.1** (`SH161.installed`).',
             '**On Phase 2 (Part H)** (`#quickAccessToggleBtn`, `#quickAccessPanel`, `isQuickAccessPanelOpen()`, '
             '`closeQuickAccessPanel()`, all guarded): without Phase 2 this unit hides nothing and changes nothing. '
             'Declared in Phase 2\'s ROLLBACK.md as well.'],
    dependents=['None.'],
    extra='## What lived in the Quick Access panel, and where it is now\n\n'
          '| In the panel | Owner | Where it is now |\n|---|---|---|\n'
          '| Wounds, Armor TN, Initiative, Void, Spell slots (and the Bonus pool) | Phase 2 (Part H) | The header (16.1), every page |\n'
          '| Initiative Score line | Feature 4.5.35 (Part I) | The header\'s Initiative (the Score once set) and the Combat card\'s own line |\n'
          '| "+ the moon’s" on Void | the Lord Moon\'s Curse fix | The header\'s Void (16.1) and the Void card |\n'
          '| Net wound penalty i | Release 15b A14 | The i on the Combat page\'s Wounds line (A14 puts one there as well) |\n'
          '| Armor TN breakdown i | Release 15b B04 | The Combat card\'s own TN i, which shows the same breakdown |\n'
          '| Blind note under Armor TN | Feature 4.5.34 (Part I) | The Combat card\'s line under Base TN |\n'
          '| Session Resources (Luck, Kharmic Tie uses) | Phase 4.5 (Part I) | Each entry\'s own row on Adv & Disadv (its pips and Reset); Unlucky\'s uses (4.5.7) likewise |\n\n'
          'The layers that place or style the button and panel (Release 15a A02\'s corner placement, 1128-floating-strip.css; '
          'the app bar\'s clearance, 59.999983-feat-app-bar.css; Phase 2\'s own styles) are unchanged and simply have nothing '
          'to show. The corner on the bottom left is empty.\n\n'
          '## Checks in other phases\' harnesses made conditional on this unit (declared)\n\n'
          'Each check below pressed Quick Access open. Each now asks the seam whether this unit is installed '
          '(`window.__L5R_TEST__.QG163.installed`). If it is, the check holds the new state exactly: Quick Access\'s button '
          'and panel not drawn, and the same information where it now lives. If it is not, the check runs exactly as before. '
          'None is relaxed, and each passes both with this unit in the build and with it removed.\n\n'
          '| Harness | Checks | With this unit installed, the check requires |\n|---|---|---|\n'
          '| Release 15a A02, `floating-strip-harness.js` | `QA-OPENS-UPWARD`, `QA-PANEL-BESIDE-BUTTON`, `QA-CLOSES`, `SMALL-PHONE-CLEAR` (both phone sizes), `OVERLAYS-ABOVE` | button and panel not drawn, the panel closed (also after Escape), the header drawn, nothing in the bottom-left corner; the small-phone sweep unchanged; the Characters screen covers the dice and the stats header (two things, as before) |\n'
          '| Release 15b A14, `net-wound-harness.js` | `WP-QA-NET-AND-I-PHONE` | Quick Access not drawn, the header\'s Wounds reads "Nicked", and the Combat Wounds line\'s i opens the same Nicked window |\n'
          '| Release 15b B04, `armor-tn-harness.js` | `AT-QA-I-PHONE`, `AT-QA-WINDOW-PHONE`, `AT-SIGHTED-ARMOR-AND-STANCE-PHONE`, `AT-QA-WINDOW-DESKTOP` | Quick Access not drawn, the header\'s Armor TN equal to Current TN, and the same breakdown rows in the Combat card\'s own window |\n'
          '| Release 15b B18, `button-names-harness.js` | `BN-INFO-PHONE` | the Armor TN i keeps its name "Armor TN information"; it and the Quick Access button are not drawn |\n'
          '| Phase 11.3 (Part K), `appbar-harness.js` | `AB-QUICK-ACCESS-CLEAR` | Quick Access not drawn after the click, and the stats header clear of the app bar |',
)
R['16.4'] = dict(
    what='While the Combat page\'s "Combat active" is ticked, the header adds one line under the stats: '
         '"In a fight · Round N · {Stance} stance". Out of a fight the line is not there. Step 4 adds conditions to it.',
    board='the step 2 board, round 1 card 5 and round 2 card 3',
    how='The line is built once inside the header and redrawn from `SH161.onRender`, reading `isCombatActive()`, '
        '`getCombatRound()` and `getCurrentStance()`.',
    owns_extra='It adds no save field and no storage key.',
    names='`FIGHT_LINE_ENABLED`, `IF164`, `if164-on`, `.if164-fight`',
    depends=['**Hard, on unit 16.1** (`SH161.wrap`, `SH161.onRender`).',
             '**Trunk:** `isCombatActive()`, `getCombatRound()`, `getCurrentStance()`.'],
    dependents=['None.'],
)
R['16.5'] = dict(
    what='On the Combat page, the i on the "Armor & TN" and "Weapons" headings sits at the right-hand end of the heading, '
         'where the other cards\' i sits. The buttons, their names and their windows are unchanged.',
    board='the step 2 board, round 1 card 6',
    how='Layout only: `margin-left:auto` on the two buttons (the headings are already flex rows). The fragment is the '
        'switch and the seam.',
    owns_extra='It adds no save field and no storage key.',
    names='`COMBAT_I_AT_END_ENABLED`, `CE165`, `ce165-on`',
    depends=['**Trunk:** `#combatTnInfoBtn`, `#combatAttackInfoBtn` and their headings.'],
    dependents=['None.'],
)
R['16.6'] = dict(
    what='The Stance card\'s five i\'s (one under each tile) become one i at the right-hand end of the "Stance" heading. '
         'It opens one window listing all five stances in the sheet\'s own words, the one you are in marked '
         '("Your stance now") and scrolled to.',
    board='the step 2 board, round 1 card 7',
    how='The i is a copy of the Armor & TN heading\'s i (so it is drawn the same, as Release 15b B18 draws it), named '
        '"Stance information". It fills the sheet\'s own stance window through `populateInfoOverlay()` and then lists the '
        'stances from `STANCE_LIBRARY`. `populateInfoOverlay()` is wrapped so the next window opened through it is plain '
        'text again. The five tile i\'s stay in the page, hidden by the stylesheet. The new i carries no text of its own '
        '(its glyph is drawn by the stylesheet), so the heading still reads "Stance": Release 15b B12.6 finds the panel '
        'by those words when printing.',
    owns_extra='It adds no save field and no storage key.',
    names='`ONE_STANCE_I_ENABLED`, `SI166`, `si166-on`, `#si166StanceInfo` and the `si166-*` classes',
    depends=['**Trunk:** `#stanceDetails`, `#combatTnInfoBtn` (copied), `populateInfoOverlay()`, `STANCE_LIBRARY`, '
             '`getCurrentStance()`, `#stanceInfoOverlay`.',
             '**Comment-only / look:** the copied i carries Release 15b B18\'s `bn15-i` class when B18 is in, so it is '
             'drawn as B18 draws the others; without B18 this unit\'s stylesheet draws a plain circled i.'],
    dependents=['None.'],
    extra='## Checks in other phases\' harnesses made conditional on this unit (declared)\n\n'
          'Each asks the seam whether this unit is installed (`window.__L5R_TEST__.SI166.installed`); if not, it runs exactly '
          'as before. None is relaxed.\n\n'
          '| Harness | Checks | With this unit installed, the check requires |\n|---|---|---|\n'
          '| Release 15b B18, `button-names-harness.js` | `BN-COMBAT-I-PHONE` | the five tile i\'s keep their names and are not drawn; the heading\'s one i is named "Stance information", has the ring look, and opens the "Stances" window with the stance unchanged |\n'
          '| Release 15b B18, `button-names-harness.js` | `BN-COMBAT-I-DESKTOP` | four ring i\'s on the Combat page (TN, Attack, the weapon, Stance), not eight, the tile i\'s not drawn |',
)
R['16.7'] = dict(
    what='Wound penalties no longer come off Initiative rolls (the owner\'s answer to the combat groundwork audit\'s '
         'question 2, option 1, audit row I02). Wound penalties raise TNs (Core pp.81-82) and the owner\'s house rule '
         'takes them off totals instead; an Initiative roll has no TN. Every other roll keeps the penalty exactly as before.',
    board='the combat groundwork audit, question 2 (answered 9 December 2026)',
    how='The pre-roll registry\'s "wounds" seat (Feature 3 (Part C), priority 40) is registered again under the same id '
        'and priority with a function that gives nothing for an Initiative roll and hands every other roll to the '
        'function the seat held before. The registry keeps its seven seats (Phase 1.5 (Part G)\'s baseline).',
    owns_extra='It adds no save field, no storage key and no stylesheet (it draws nothing).',
    names='`INITIATIVE_WITHOUT_WOUNDS_ENABLED`, `WI167`',
    depends=['**Trunk:** `PREROLL_MODIFIER_REGISTRY`, `registerPreRollModifier()`, `ROLL_KINDS`, the "wounds" seat.'],
    dependents=['None.'],
)
R['16.8'] = dict(
    what='The Initiative roll, the Combat card\'s Initiative and the header add the always-on Initiative bonuses the sheet '
         'can see, each with a line saying why (its name, what it adds, its book and page), in the roll preview and under '
         'the Combat card\'s Initiative: Kakita Bushi (twice Iaijutsu Rank, Core p.109), Bayushi Bushi (+1k1, p.126), '
         'Tsuruchi Archer (+3, p.122), Battle mastery at Rank 5 (Battle Rank in a skirmish, p.139), Hiruma Scout (Stealth '
         'Rank, not when surprised, Imperial Histories p.147), Utaku Mounted Infantry (+1k0, Imperial Histories 2 p.169), '
         'Polearms mastery at Rank 3 (+5 in Round 1 with a polearm in the Weapons list, p.142).',
    board='the combat groundwork audit, question 7 (option 1, 9 December 2026), and the owner\'s ruling of 10 December 2026',
    how='The bonuses reach the dice through the adv-config seat by wrapping `advConfigExtendedRollModifiers()` (Feature '
        '4.5.15 (Part I)\'s route); only Initiative rolls get them; seven seats kept. Polearms\' Round 1 bonus joins the '
        'Initiative Score\'s re-read bonuses (`IS4535.SOURCES.polearms`) so it leaves the Score after Round 1. '
        '`#f_initiative` is rebuilt from the same parts recalcAll() uses, only while a bonus applies.',
    owns_extra='It adds no save field and no storage key.',
    names='`INITIATIVE_BONUSES_ENABLED`, `IB168`, `ib168-on`, `#ib168Line`, modifier sources `ib168-*` and `polearms`',
    depends=['**Trunk:** `getSchoolsList()`, `getCharacterSkillRank()`, `getCombatRound()`, `formatRollNotation()`, '
             '`getTraitValueByName()`, `getStanceInitiativeBonus()`, `getVoidInitiativeBonus()`, `#weaponsBody` rows (`.wp-skill`, `.wp-key`, `findWeapon()`).',
             '**Phase 4.5 (Part I)** (`advConfigExtendedRollModifiers`): without it this unit installs nothing.',
             '**Soft, on Feature 4.5.35 (Part I)** (`IS4535.SOURCES`) and **Feature 4.5.36** (`weakness4536Reflexes`).'],
    dependents=['None.'],
    extra='## The ruling, and the option not chosen\n\n'
          'Asked 10 December 2026: three bonuses need something the sheet cannot see (Inner Gift: Foresight is free text '
          'on its Advantage row; no weapon has a Swift quality; the sheet has no "kata on" state for Striking as Void).\n\n'
          '- **Chosen: "Build what it can see".** Those three wait for step 6, where choices made in play are built, with Ox '
          'Bushi (mounted), Ujina and Yotsu. Pro: nothing new to design now; no control the owner has not seen. Con: '
          'those three still have to be added by hand until step 6.\n'
          '- **Not chosen: "Add small ticks now"** (three ticks: "I have Foresight", "I\'m holding a Swift weapon", '
          '"Striking as Void is on"). Pro: all ten bonuses at once. Con: new controls not on the board, so a mock-up first; '
          'step 6 would likely replace them.\n\n'
          'Interpretations, stated on the lines: Hiruma Scout\'s bonus applies unless the player is surprised, which the '
          'sheet cannot see; Polearms counts while a Polearms weapon is in the Weapons list (no "held" state).',
)


def owns_table(u):
    rows = [f"| Fragment | `{u['js']}`. Holds `{u['tag']}` and the switch `{u['switch']}`. |"]
    if u['css']:
        rows.append(f"| Stylesheet | `{u['css']}` (every rule under `html body.{u['cls']}`). |")
    rows.append('| Manifest | The entr' + ('ies' if u['css'] else 'y') + ' naming ' + ('those files' if u['css'] else 'that file') + ', after the previous unit\'s. |')
    rows.append(f"| Shared block | `src/sheet/210-test-seam-and-init.js`, block `{u['slug']}` (a guarded `Object.assign`), before the Init line. |")
    rows.append(f"| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |")
    return '| Kind | Item |\n|---|---|\n' + '\n'.join(rows)


def main():
    for u in units.U:
        if u['id'] not in R:
            continue
        r = R[u['id']]
        d = units.PHASE_DIR / u['folder']
        harness = u['short'] + '-harness.cjs'
        pins = d / 'qa' / 'expected-checks.json'
        n = len(json.loads(pins.read_text(encoding='utf-8'))['checks']) if pins.is_file() else None
        title = u['folder'].split(' — ', 1)[1]
        readme = f"""# {u['id']} — {title}

Phase 16 (Part H), the stats header (step 2 after Phase 15), unit {u['id']}: {APPROVED} ({r['board']}).
Release: {'16a (the header)' if u['release'] == '16a' else '16b (the picture)'}. Marker `PART H PHASE {u['id']}`, switch `{u['switch']}`.

## What the player sees

{r['what']}

## How it is built

{r['how']}

## Checks

`qa/{harness}` ({n if n is not None else 'not yet pinned'} checks, pinned in `qa/expected-checks.json`), phone 390 × 844 and
laptop 1440 × 1000 on Release 15a A03's dense test character. Run with the QA environment (Versions/CLAUDE.md):
`node "qa/{harness}" [sheet.html]`. The phase's light check (`../qa/build/light.cjs`) covers units 16.1-16.7 together.

Removal proof, the group QA, the device round and qualification follow the grouped QA process and are recorded in
the phase README when run.
"""
        rollback = f"""# Removing {u['id']} — {title}

{u['id']} is one independently removable unit of Phase 16 (Part H), the stats header: {u['note']}.

- **Marker:** `PART H PHASE {u['id']}`.
- **Tag:** `{u['tag']}`.
- **Switch:** `{u['switch']}`.

## What it owns

{owns_table(u)}

{r['owns_extra']} Its names: {r['names']}.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `{u['switch']} = false` in its fragment. Nothing installs and the sheet is as before.

## Dependencies (declared)

""" + '\n'.join('- ' + x for x in r['depends']) + """

**Who depends on this unit:**

""" + '\n'.join('- ' + x for x in r['dependents']) + '\n' + (('\n' + r['extra'] + '\n') if r.get('extra') else '')
        (d / 'README.md').write_bytes(readme.encode('utf-8'))
        (d / 'ROLLBACK.md').write_bytes(rollback.encode('utf-8'))
        print('wrote', u['id'])


if __name__ == '__main__':
    main()
