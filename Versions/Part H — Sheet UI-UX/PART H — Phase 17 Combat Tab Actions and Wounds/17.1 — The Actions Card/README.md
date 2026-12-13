# 17.1 — The Actions Card

Phase 17 (Part H), the Combat tab (step 3 after Phase 15), unit 17.1: approved by the owner on 12 December 2026 (the step 3 board, round 1 card 1 (the Actions card) and card 2 (the Void spends inside it)).
Release: 17a (actions). Marker `PART H PHASE 17.1`, switch `ACTIONS_CARD_ENABLED`.

## What the player sees

One Actions card on the Combat page, second, under Armor & TN. Its top line holds In a fight, the round, Next Round and Reset (moved from the Void card). Under it: "This turn: 1 Complex action, or 2 Simple, and any Free actions" with one i (Kinds of action, Core p.85). Three groups follow: Complex actions (one a turn) with each weapon's Attack and Damage and Use a Skill; Simple actions (two a turn) with Draw or put away a weapon and Guard someone (greyed with the reason in Full Attack stance); Free actions (each once a Round) with the Void card's spends, moved as they are, and Draw a small weapon, or drop something. The Void card itself is no longer drawn.

## How it is built

One card built at install, after `#armorTnDetails`. The toggle's label, the round box and the Void card's spend list, reason line, damage box and note are MOVED into it (the same elements, so every trunk handler still works). Rows come from `AC171.ownRows()` plus providers other units register (`AC171.register({id, group, order, rows})`); weapon rows pass through `AC171.weaponFilter` and `AC171.weaponDecorators`. It redraws on `recalcAll()`, `renderCombatRoundUI()` and the Weapons table's own input, change and row changes, only when the rows' signature changes. Attack and Damage call the trunk's `rollWeaponAttack()` and `rollWeaponDamage()`.

## Revision 1 (13 December 2026)

Approved on the 17a revision board (https://claude.ai/artifact/2RCS72aRKB4C3fteBQ1i7n), from the owner's device round. Card 1: on a phone, Next Round and Reset size themselves to the screen so the top line stays one row (measured at 390, 375 and 360 px wide, also at "Round 10"); their height stays 28 px, and the laptop is unchanged. Card 5: Use a Skill's › opens a "Use a Skill" window over Combat instead of going to the Skills page: Your Skills (each with its dice; Roll opens that Skill's own roll window, from the Skills table's own d10), then Untrained ("Rolled on the Trait alone: 10s are not rolled again, and no Raises.") with the sheet's own Untrained Skills list, each chip rolled by that list's own Unskilled Roll. The Skills page only if the window cannot open.

Checks changed: `AC171-SKILL-GOES-TO-SKILLS` (the old rule) gives way to `AC171-SKILL-WINDOW`, `-SKILL-WINDOW-ROLLS` and `-SKILL-UNTRAINED-ROLLS`; added `AC171-PHONE-TOP-ONE-ROW`, `AC171-TOP-ONE-ROW-360` and `AC171-LAPTOP-TOP-FULL-SIZE`.

## Checks

`qa/actions-card-harness.cjs` (29 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 and laptop 1440 × 1000 on the step 3 board's Mirumoto Kenji. Run with the QA
environment (Versions/CLAUDE.md): `node "qa/actions-card-harness.cjs" [sheet.html]`. Checks marked `// guard` in
`../qa/build/harness-core.cjs` must also pass with the unit removed.

Removal proof, the device round and qualification follow the grouped QA process and are recorded in the phase README
when run.
