# 16.8 — Always-On Initiative Bonuses

Phase 16 (Part H), the stats header (step 2 after Phase 15), unit 16.8: approved by the owner on 10 December 2026 (the combat groundwork audit, question 7 (option 1, 9 December 2026), and the owner's ruling of 10 December 2026).
Release: 16a (the header). Marker `PART H PHASE 16.8`, switch `INITIATIVE_BONUSES_ENABLED`.

## What the player sees

The Initiative roll, the Combat card's Initiative and the header add the always-on Initiative bonuses the sheet can see, each saying why (its name, what it adds, its book and page), in the roll preview and under the Combat card's Initiative row (a small "Always on" label, then one bonus per line, the name and amount in bold): Kakita Bushi (twice Iaijutsu Rank, Core p.109), Bayushi Bushi (+1k1, p.126), Tsuruchi Archer (+3, p.122), Battle mastery at Rank 5 (Battle Rank in a skirmish, p.139), Hiruma Scout (Stealth Rank, not when surprised, Imperial Histories p.147), Utaku Mounted Infantry (+1k0, Imperial Histories 2 p.169), Polearms mastery at Rank 3 (+5 in Round 1 with a polearm in the Weapons list, p.142).

## How it is built

The bonuses reach the dice through the adv-config seat by wrapping `advConfigExtendedRollModifiers()` (Feature 4.5.15 (Part I)'s route); only Initiative rolls get them; seven seats kept. Polearms' Round 1 bonus joins the Initiative Score's re-read bonuses (`IS4535.SOURCES.polearms`) so it leaves the Score after Round 1. `#f_initiative` is rebuilt from the same parts recalcAll() uses, only while a bonus applies.

## Checks

`qa/initiative-bonuses-harness.cjs` (16 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 and
laptop 1440 × 1000 on Release 15a A03's dense test character. Run with the QA environment (Versions/CLAUDE.md):
`node "qa/initiative-bonuses-harness.cjs" [sheet.html]`. The phase's light check (`../qa/build/light.cjs`) covers units 16.1-16.7 together.

Removal proof, the group QA, the device round and qualification follow the grouped QA process and are recorded in
the phase README when run.
