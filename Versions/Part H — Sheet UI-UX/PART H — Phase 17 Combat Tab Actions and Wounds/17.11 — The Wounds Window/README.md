# 17.11 — The Wounds Window

Phase 17 (Part H), the Combat tab (step 3 after Phase 15), unit 17.11: approved by the owner on 12 December 2026 (the step 3 board, round 1 cards 12 (Take damage) and 13 (Heal)).
Release: 17b (wounds and rest). Marker `PART H PHASE 17.11`, switch `WOUNDS_WINDOW_ENABLED`.

## What the player sees

Two buttons in the Combat page's Wounds section, Take damage and Heal (44 px high). Each opens the Wounds window (the sheet's information window, "Wounds", with "N of 38 · Level" under it) on its own tab. Take damage: type the damage rolled; your armour's Reduction comes off ("− Reduction 3 = 9 Wounds"), a Void Point is offered ("Spend a Void Point: 10 fewer", greyed with the reason when you cannot), the Wound track shows where you are and where the hit leaves you, a hit past the track's end says it would kill you (with Great Destiny's button when you have it), and "Take 9 Wounds" applies it. Heal: type how much (Medicine, a spell, a potion); under it a night's rest, "Heals 7 (2 × Stamina 3 + Insight Rank 1)" (Core p.84; Quick Healer counts Stamina two higher, Core p.152). Tapping Wounds in the header, or the Void card's Reduce damage by 10, opens the same window over the page you are on (Void ticked from the Void card).

## How it is built

The window is drawn into the trunk's `#stanceInfoOverlay` through `populateInfoOverlay()`. Taking damage writes `#f_woundsTaken` and calls `renderWounds()` and `recalcAll()`; the Void Point goes through the trunk's own `canSpendVoid('damage')`, `consumeVoidPoint()` and, in a fight, `recordRoundSpend('void', 'damage')`. Every change is an entry (`WD1711.change`) passed to `WD1711.listeners` (unit 17.12's log listens); `WD1711.revert(entry)` takes one back, with `WD1711.reverters` per kind (a damage entry gives its Void Point back). It wraps the trunk's `toggleVoidDamageRow()` (showing the old damage row opens the window instead) and 16.2's `TS162.go` (the header's Wounds opens the window, no page turn). `WD1711.showOldRow()` shows the old row for older checks.

## Revision 1 (14 December 2026)

[Release 17b revision board](https://claude.ai/artifact/2zPeaFqzqeyGX9sJUT1DeC). Card 1 adds `WD1711.tabs` for optional panes. The two original tabs keep their widths when no extra tab registers. Recalculate both previews after a correction or Undo, preserving typed amounts.

The new `WD1711-TABS` check expects exactly Take damage and Heal at stage 11, with Log added when 17.12 is installed.

## Checks

`qa/wounds-window-harness.cjs` (19 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 and laptop 1440 × 1000 on the step 3 board's Mirumoto Kenji (38 Wounds, Reduction 3, Void Ring 2). Run with the QA
environment (Versions/CLAUDE.md): `node "qa/wounds-window-harness.cjs" [sheet.html]`. Checks marked `// guard` in
`../qa/build/harness-core-17b.cjs` must also pass with the unit removed.

Removal proof, the device round and qualification follow the grouped QA process and are recorded in the phase README
when run.
