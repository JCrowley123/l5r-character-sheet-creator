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
         'Phone: the name and its buttons share one line (a long name shrinks to fit, down to three-quarters of its size, and '
         'only then ends in "…") and two lines of stats sit under it. '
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
             '**Soft, on Phase 12.8 (Part K)\'s action row:** the phone rules keep the name and `#pm128Actions` on one line.',
             '**Soft, on unit 16.10** (Save in the ⋯ menu): with Save out of the row a phone name has about 214 px instead of '
             '162. This unit\'s harness measures the name\'s row against Manage/Done, which stays either way, and picks the '
             'name its shrink check uses by whether 16.10 is installed (declared there too).'],
    dependents=['**Units 16.2, 16.3 and 16.4 depend on this unit** (hard): each installs only while `SH161.installed`. '
                'Remove them first (the removal chain does). 16.3 then brings Quick Access back by itself.',
                '**Unit 16.8** soft: it fixes `#f_initiative` before the header reads it; without the header it still works.',
                '**Unit 16.9 depends on this unit** (hard): the picture goes into the header (`SH161.band` on a phone, inside '
                'the name\'s block on a laptop) and installs only while `SH161.installed`. Remove it first (the removal chain does).'],
    extra='## Device-round fixes (owner\'s board, 10 December 2026)\n\n'
          'Asked for after the device round (all checks passed; the owner commented on the shield and on long names) and '
          'built on the owner\'s word the same day.\n\n'
          '- **The shield (card 1, approved):** 26 × 29 px for a one-digit Armor TN (was 20 × 22), 33 px wide for two digits, '
          'the number at 14.5 px with about 15 px of room either way. The outline stretches to the box '
          '(`preserveAspectRatio="none"`) and keeps its line weight (`vector-effect: non-scaling-stroke`); the class '
          '`sh161-two` is set on each refresh. The header\'s height is unchanged (142 px phone, 96 px laptop).\n'
          '- **Long names (card 2, "C. Both" chosen):** the name shrinks in half-pixel steps until it fits, never below 75% '
          '(`SH161.NAME_FLOOR`), and only then ends in "…". It is refitted when its text changes (a MutationObserver on '
          '`#headerName`) and when its place changes width (a ResizeObserver; turning the phone, or Save leaving the row). '
          'Only the name\'s own inline font size is written. With unit 16.10 (Save in the ⋯ menu) a phone fits about 26 '
          'letters; this unit alone, about 19.\n\n'
          'Options not chosen for long names, kept with their pros and cons in the phase README: A (shrink only), B (Save '
          'into ⋯ only), D (wrap to two lines), E (the name on its own line).',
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
         'can see, each saying why (its name, what it adds, its book and page), in the roll preview and under the Combat '
         'card\'s Initiative row (a small "Always on" label, then one bonus per line, the name and amount in bold): Kakita Bushi (twice Iaijutsu Rank, Core p.109), Bayushi Bushi (+1k1, p.126), '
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
          'sheet cannot see; Polearms counts while a Polearms weapon is in the Weapons list (no "held" state).\n\n'
          '## Device-round fix (owner\'s board, 10 December 2026, card 4, approved)\n\n'
          'On the device round the line looked cramped. Cause: it was placed inside the Initiative row, which is a flex row, '
          'and squeezed the box to an empty 20 px square on a phone. Now the line goes after the row (`row.after(line)`), so '
          'the box keeps its full width (270 px phone, 231 px laptop), and reads as a small "Always on" label followed by one '
          'bonus per line: the name and amount in bold, then shorter words (for example "Kakita Bushi Technique +6: twice '
          'your Iaijutsu Rank (3), Core p.109"; "Polearms mastery +5: Round 1, with a polearm listed, Core p.142"). The '
          'labels drop "(Rank 3)" and "(Rank 5)"; the notes no longer repeat the amount. The roll preview shows the same '
          'words. Not chosen: leave it for the Combat tab overhaul (step 3) - it is a bug, not a design choice.',
)
R['16.10'] = dict(
    what='Save leaves the header for the top of the ⋯ menu, on phones and laptops alike: the name\'s row keeps Characters, '
         '⋯, Manage/Done and the 記 seal, so a long name has room (with 16.1\'s shrink to fit, about 26 letters on a phone). '
         'A brand-new blank sheet, with no characters saved yet, saves itself the first time the player changes it, one '
         'autosave pause later (1.2 seconds), as "Create New Character" would; from then on the sheet\'s autosave follows it. '
         'The seal stamps on every save, a pressed Save and an autosave alike, so the player can see the sheet has saved.',
    board='the device-round fixes board, cards 2 and 3, answered 10 December 2026',
    how='Installed from Phase 11 (Part K)\'s toolbar hook, once Phase 12.8 (Part K) has built its ⋯ menu. `#btnSave` itself '
        'is moved (not copied) to the top of `#pm128Menu` and given the menu items\' role and classes, so its listeners, '
        'the trunk\'s `saveCharacter()` and every wrapper on it keep working; the menu\'s own click handler closes the '
        'menu. The first save: a capture listener on input, change, click and contextmenu notes a person\'s own change '
        '(`event.isTrusted`; a change made by code never counts) while the sheet is fresh and no character is open. Fresh '
        'means nothing loaded or imported over it since it opened (`applyData` is wrapped to clear the flag; '
        '`resetToBaseline` to set it again). 1.2 seconds later, if the sheet differs from the untouched one and the '
        'characters list is empty, it calls `saveCharacter(true)` with the trunk\'s `setStatus()` wrapped for that one call '
        'so its "Saved …" message is held back (the seal says it) and whatever the status line already shows is left as '
        'it was; any other message, a failed save\'s included, still shows. The '
        'seal: `CL11.write` is wrapped so each successful autosave write calls the trunk\'s `stampSeal()`.',
    owns_extra='It adds no save field and no storage key; the characters it saves are ordinary saves. No stylesheet, '
               'deliberately: the ⋯ menu\'s own rules style Save once it carries their classes.',
    names='`SAVE_IN_MENU_ENABLED`, `SV1610`, `sv1610-on`, `sv1610-item`',
    depends=['**Hard, on Phase 12.8 (Part K)** (`MODES128.menu()`, `#pm128Menu`, `#pm128More`): without the menu this unit '
             'installs nothing and Save stays where it was. Declared in that phase\'s ROLLBACK.md.',
             '**Hard, on Phase 11 (Part K)** (`CL11.addToolbarButton`, `ready`, `blank`, `snapshot()`, `view`, `write`, '
             '`AUTOSAVE_DELAY`): without it this unit installs nothing. Declared in that phase\'s ROLLBACK.md.',
             '**Trunk:** `saveCharacter()`, `getIndex()`, `applyData()`, `resetToBaseline()`, `stampSeal()`, `setStatus()`, '
             '`currentId`, `#btnSave`, `#seal`.'],
    dependents=['None. Unit 16.1\'s harness picks the long name its shrink check uses by whether this unit is installed '
                '(declared in 16.1\'s ROLLBACK.md).',
                '**Unit 16.9** soft: a picture chosen on a first blank sheet arms this unit\'s first save the way a person\'s '
                'change does (`SV1610.timer`, `SV1610.check`, `SV1610.fresh`), through a guard; without this unit the picture '
                'is not saved until the character is.'],
    extra='## The test seam\'s load ends the blank first sheet (qualification correction, 11 December 2026)\n\n'
          'The test seam (`window.__L5R_TEST__`) is built before `init()` and keeps the `applyData` that existed then, so a test '
          'page\'s load through it skipped this unit\'s wrapper and left the blank first sheet on; the test\'s taps then armed '
          'this unit\'s first save. Release 15a A03\'s `VALUES-KEPT` failed on it at CPU x4 in Phase 16\'s first qualification '
          'chain (`qa/qualify/VALUES-KEPT-INVESTIGATION.md`). The owner chose the fix: this unit\'s own seam block wraps the '
          'seam\'s `applyData` to end the blank first sheet (`fresh` false, the timer cleared), exactly as its wrapper does on a '
          'real load. The sheet people use is unchanged; the lines go with this block on removal. A reset through the seam '
          'is left as it was (it does not make the sheet blank again).\n\n'
          '## It revises Phase 12.8 (Part K)\n\n'
          'Phase 12.8 put Save in the header on the owner\'s choice of 30 September 2026. After the Phase 16 device round '
          'the owner chose to move it into the ⋯ menu (fixes board card 3, "Approve: a blank sheet saves itself"), so '
          'that long names have room. Phase 12.8\'s code is untouched: this unit moves the button after that phase has '
          'placed it, and removing this unit puts it back.\n\n'
          'Options not chosen (kept in the phase README with their pros and cons): keeping Save in the header (long '
          'names keep less room); opening Create New Character when there are no characters, instead of the blank '
          'sheet saving itself (the blank sheet stays reachable from the Sheet tab, so it closes the gap less surely).\n\n'
          '## Checks in other phases\' harnesses made conditional on this unit (declared)\n\n'
          'Each check below pressed Save on screen, or looked for it in the header. Each now asks the seam whether this '
          'unit is installed (`window.__L5R_TEST__.SV1610.installed`). If it is, a Save press opens the ⋯ menu first, as a '
          'person would, and the check holds the new place exactly. If it is not, the check runs exactly as before. None '
          'is relaxed, and each passes both with this unit in the build and with it removed. Harnesses that press Save '
          'from a script (`element.click()`) needed no change: a button in a closed menu still answers. Phase 11\'s '
          '(Part K) `CL-AUTOSAVE-SKIPS-UNSAVED` also runs unchanged and still passes: it changes a blank sheet from a '
          'script, which this unit never counts as a person\'s change (a person\'s first change is what now saves).\n\n'
          'The Phase 14 and Phase 11.3 (Part K) rows were added after the first full-suite run on 10 December 2026, '
          'which those checks failed: they list the menu\'s items and had not been given the Save-first term.\n\n'
          '| Harness | Checks | With this unit installed, the check requires |\n|---|---|---|\n'
          '| Phase 12.8 (Part K), `toolbar-harness.js` | `PM128-ROW-ORDER` | the row holds Characters and ⋯ only |\n'
          '| Phase 12.8 (Part K), `toolbar-harness.js` | `PM128-MENU-ITEMS`, `PM128-PLAY-ITEMS` | Save listed first in the menu |\n'
          '| Phase 12.8 (Part K), `toolbar-harness.js` | `PM128-PLAY-SAVE-SHOWN` | Save shown in the opened menu in Play |\n'
          '| Phase 12.8 (Part K), `toolbar-harness.js` | every Save press (`SAVE`, `MENU` and `PLAY` scenarios) | ⋯ opened first |\n'
          '| BUGFIX — Dependant Inline Typing, `dependant-typing-harness.js` | the "Saved immediately" press | ⋯ opened first |\n'
          '| Release 15a A08, `quick-tap-undo-harness.js` | `QT-SAVE-ENDS-GROUP-DESKTOP` | ⋯ opened first |\n'
          '| Release 15b B18, `button-names-harness.js` | `BN-PDF-PHONE` | ⋯ opened first |\n'
          '| Phase 14 (Part K), `search-harness.js` | `S14-MENU-ITEMS-MANAGE`, `S14-MENU-ITEMS-PLAY` | the menu list starts with Save |\n'
          '| Phase 11.3 (Part K), `appbar-harness.js` | `AB-DUPLICATES-HIDDEN` | the menu list starts with Save |\n'
          '| Phase 16 (Part H) 16.1, `stats-header-harness.cjs` | `SH161-PHONE-LONG-NAME-SHRINKS`, `SH161-PHONE-NAME-REFITS-ON-RESIZE` | the long name is "Hida Yakamo no Kazuhiro" (else "Kakita Toshimoko") |\n\n'
          '## The first full-suite run (10 December 2026)\n\n'
          'The first run of the whole suite with this unit built (7,924 of 7,929) found three things. (1) The Apply '
          'School Skill Rows sweep applies 106 Schools to a blank sheet; its first click started the first-blank save, '
          'which then cleared the status line just as the sweep read "Applied …" for one School. The save no longer '
          'touches a message already shown (above), and `SV1610-FIRST-SAVE-KEEPS-STATUS` fails on the first build. '
          '(2) Two menu-list harnesses had not been given the Save-first term (the Phase 14 and Phase 11.3 rows above). '
          '(3) The splash screen\'s fade-timing check missed its window once under the suite\'s load; it passed 3 runs '
          'of 3 alone on the same build, and is not this unit\'s. The phase README\'s QA section has the figures.',
)


R['16.9'] = dict(
    what='A picture of your character in the header, shown only once you choose one. With no picture, Play shows the '
         'header exactly as before. In Manage a dashed "Add picture" frame takes the picture\'s place: on a phone at '
         'the left of the stats (54 px square, beside the two stat lines, so the header is no taller), on a laptop '
         'before the name (42 px), in the room of the sheet\'s fixed subtitle under the name ("Legend of the Five Rings — '
         '4th Edition Character Sheet"), which gives way while the picture or the frame shows, as it already does on a '
         'phone. The header keeps its height and its lines at every width and nothing else in it moves; only the name '
         'moves over, and a name too long for the room left beside the picture fades out at its usual end. The frame is '
         'drawn in the 記 seal\'s colour. In '
         'Manage, tap the frame to choose a picture, tap the picture to choose another, or tap its × to remove it (the '
         'sheet asks first). A chosen photo first opens in a frame step: move it (drag, or the arrow keys) and zoom it '
         '(pinch, the mouse wheel or the slider) behind a square with guide lines at the thirds; OK keeps that square, '
         'Cancel or Esc changes nothing. It starts on the square choosing cut before: the upper part of a tall photo. '
         'In Play, tap the picture to see it large in the middle of the screen; a tap anywhere, Esc or its × closes '
         'it. The framed square is saved at 600 px with the character; Export JSON carries it. Loading another character, starting a new one or '
         'opening one without a picture shows none.',
    board='the step 2 board, round 2 card 3, answered "Change it" with the owner\'s two points (ring-fenced; shown only '
          'once chosen) and the "Add picture" frame in Manage agreed on 10 December 2026; built on the owner\'s word '
          'after the fixes round ("happy to accept and proceed"). After the owner\'s picture checklist (every check passed, '
          'decision Revise), the frame step and the larger view in Play were added on the owner\'s answers to '
          '`PICTURE-ADDITIONS-BOARD.html` ("Build both as recommended", 10 December 2026): the picture saved at 600 px '
          '(not chosen: 320 px, smaller saves but a little soft when large; or no larger view), and only the framed '
          'square kept, so framing again means choosing the photo again (not chosen: keeping the whole photo too, '
          'which could be 1 MB or more per character; or no frame step)',
    how='One element (`#cp169Picture`): a frame button holding the picture (`img`) or the "Add picture" drawing, a '
        'remove button (×), and a file input (`#cp169File`, `accept="image/*"`, hidden by the stylesheet, not '
        '`display:none`, which some phones will not open). It is placed first in 16.1\'s `SH161.band` on a phone and '
        'inside the name\'s block, just before `#headerName`, on a laptop, and moves when the screen changes width '
        '(16.1\'s own media query). On the laptop layout, while the picture or the frame shows, its stylesheet lays it '
        'over the block\'s left edge (absolute, level with the block\'s middle), hides the `.sub` line with '
        '`visibility:hidden` (so it keeps its height and width), and gives `#headerName` a 54 px left padding and a -54 px '
        'right margin (so the name keeps exactly the room it has without the picture, and the block keeps its size), a '
        'clip at the block\'s edge, and a relative move down by `--cp169-name-shift`: half the room the subtitle keeps, '
        'measured by the fragment because it depends on the font. A name cut at the edge fades over its last 18 px '
        '(`--cp169-name-fade`, set only then). Both properties are set on the name\'s block and kept current by a '
        'ResizeObserver on the name and its block, a MutationObserver on the name\'s text, and the fonts\' arrival. '
        'Choosing: the file opens in the frame step (`.cp169-crop`, a full-screen window, z-index 10052): the photo '
        'behind `.cp169-crop-square`, moved by pointer drag or the arrow keys, zoomed by a two-pointer pinch, the '
        'wheel or the range input (1 to 4 times), and kept covering the square; OK draws the framed square on a '
        '600 px canvas on white as a JPEG data URL (quality 0.82, then 0.7, 0.58 or 0.46 for a very busy photo, so '
        'it stays within 400,000 characters); Cancel or Esc changes nothing. Play: a tap on the picture opens '
        '`.cp169-view` (the picture large, centred, over a darkened sheet, with the character\'s name); a tap '
        'anywhere, Esc or its × closes it. While either window is open, Esc is taken by this unit alone. Saving: '
        '`collectData()` is wrapped to add `characterPicture` only when there is a picture, so a save without one is '
        'exactly what it was; `applyData()` is wrapped to show a loaded save\'s picture or none (a value that is not '
        'a JPEG, PNG or WebP data URL counts as none); `resetToBaseline()` clears it. A change of picture asks Phase '
        '11\'s (Part K) autosave to run (`CL11.schedule()`) and, on a first blank sheet, arms 16.10\'s first save. '
        'Play and Manage: Phase 12\'s (Part K) `pm12-play` body class hides the frame when there is no picture and '
        'the ×; `MODES12.set` is wrapped so the frame\'s name and tab stop follow the mode. A file the browser cannot '
        'read leaves the picture as it was and says so on the status line.',
    owns_extra='It adds one save key, `characterPicture`, written only when a picture is chosen, and no storage key.',
    names='`CHARACTER_PICTURE_ENABLED`, `CP169`, `cp169-on`, `#cp169Picture`, `#cp169File`, `cp169`, `cp169-frame`, '
          '`cp169-img`, `cp169-add`, `cp169-remove`, `cp169-has`, `cp169-phone`, `cp169-laptop`, `--cp169-name-shift`, '
          '`--cp169-name-fade`, `characterPicture`',
    depends=['**Hard, on unit 16.1** (`SH161.installed`, `SH161.band`, `SH161.phone()`, `SH161.PHONE`): the picture goes into '
             'the header; without it this unit installs nothing. Declared in 16.1\'s ROLLBACK.md.',
             '**Soft, on Phase 12 (Part K)** (`MODES12.set`, the `pm12-play` body class): without it the sheet is always in '
             'Manage, so the frame always shows. Declared in that phase\'s ROLLBACK.md.',
             '**Soft, on Phase 11 (Part K)** (`CL11.schedule()`, `CL11.AUTOSAVE_DELAY`): without it a change of picture is '
             'saved with the next save. Declared in that phase\'s ROLLBACK.md.',
             '**Soft, on unit 16.10** (`SV1610.installed`, `fresh`, `timer`, `check`): a picture chosen on a first blank sheet '
             'arms that unit\'s first save. Declared in 16.10\'s ROLLBACK.md.',
             '**Trunk:** `collectData()`, `applyData()`, `resetToBaseline()`, `appConfirm()`, `setStatus()`, `currentId`, '
             '`#headerName` and its block (the picture is placed inside the block; two custom properties are set on it), '
             'the subtitle `.titlebar .sub` (hidden while the picture or frame shows on the laptop layout), `#seal` (its '
             'colour, through `--shu`).'],
    dependents=['None.'],
    extra='## A save with a picture, once this unit is removed\n\n'
          'Measured at build (10 December 2026) with `qa/build/picture-removed.cjs`, phone, A03\'s dense character imported '
          'twice through Import (as it is, and carrying `characterPicture`): the save with a picture loads with no error, '
          'the header is exactly as with the plain save (top bar and stats, in Play and in Manage), the key is not read, '
          'and the next save of that character (Save, or an autosave) writes it without the key, so the picture is '
          'dropped then. 6 of 6 checks on the build without this unit (removal-chain stage 9, `b8a059a8`, 17,980,778 '
          'bytes, the fixes round\'s build) and 6 of 6 with the unit switched off (`CHARACTER_PICTURE_ENABLED = false` in '
          'the final build `852e4cdf`: `08fb23d049ed`, 17,999,898 bytes), re-run on the final build.\n\n'
          '## Narrower laptop screens (the owner\'s answer, 10 December 2026)\n\n'
          'The board drew the header at 390 px and 1,440 px only. The first full suite with this unit (10 December 2026, '
          '7,926 of 7,929 on `441dcd96`; log kept, not re-run) found that between about 820 and 1,210 px wide (a phone '
          'held sideways, a small laptop or tablet) the picture, then 45 px and placed before the name\'s block, and the '
          'frame pushed the laptop header onto a second line, up to 54 px taller, and that a header whose height changed '
          'with the mode moved the page sideways for a moment as the carousel re-laid itself (A02\'s sideways-phone check, '
          'Phase 15). The owner was shown the header at 1,180 px and 1,440 px, now and with the subtitle giving way, and '
          'chose **Hide the subtitle**.\n\n'
          'Built as the picture taking the subtitle\'s room: hiding the subtitle outright freed more room than the picture '
          'took, so the header could also break onto lines differently, and the titlebar spreads a line\'s items to both '
          'ends, which pulled the picture and the name apart at 844 px. With the picture inside the name\'s block and the '
          'subtitle keeping its room, the header is the same at every width: the harness holds its height and every other '
          'part\'s place at 821, 844, 926, 1,024, 1,100, 1,180, 1,280 and 1,440 px, in Play and Manage with the frame and '
          'with a picture, on a blank sheet, the dense character and the dense character renamed "Doji Hotaru, Emerald '
          'Champion of the Crane" (`CP169-SAME-HEIGHT-ALL-WIDTHS-*`, `CP169-OTHERS-STAY-PUT-*`). Two broken copies of '
          'the build prove the checks bite: without the name\'s -54 px margin, 50 of 53 (the long-name checks fail); with '
          'the subtitle removed instead of hidden, 45 of 53.\n\n'
          'Options not chosen: **Let the header grow** (keep the subtitle; the header goes onto a second line at those '
          'widths in Manage or with a picture, up to 54 px taller; two older checks would need exceptions; it breaks the '
          'board\'s "adds no height"). **No picture there** (below about 1,280 px on the laptop layout, hide the picture '
          'and the frame; wide laptops and upright phones unchanged, but a phone held sideways shows no picture).\n\n'
          '## Checks in other phases\' harnesses made conditional on this unit (declared)\n\n'
          '| Harness | Checks | With this unit installed, the check requires |\n|---|---|---|\n'
          '| BUGFIX — Manage Button Clipping, `manage-toggle-harness.js` | the 1024 px scenario (`MT-W1024-*`) | where '
          'this unit has put its picture in the name\'s block, a test-only style sets the picture aside and puts the '
          'subtitle and the name back as they are without this unit; every other element of the header is held exactly '
          'as before |\n\n'
          'By this unit\'s agreed design the frame shows in Manage only, so the header\'s contents change with the mode on '
          'purpose; this unit\'s own harness holds that exactly. Declared in that fix\'s ROLLBACK.md too.'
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
