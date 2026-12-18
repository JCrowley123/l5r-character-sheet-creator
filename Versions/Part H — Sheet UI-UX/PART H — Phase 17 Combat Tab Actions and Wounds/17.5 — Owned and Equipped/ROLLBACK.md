# Removing 17.5 — Owned and Equipped

17.5 is one independently removable unit of Phase 17 (Part H), the Combat tab: the Equipment page shows what you own and what you have equipped; only equipped weapons reach Combat.

- **Marker:** `PART H PHASE 17.5`.
- **Tag:** `OE175`.
- **Switch:** `OWNED_EQUIPPED_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999205-feat-owned-equipped.js`. Holds `OE175` and the switch `OWNED_EQUIPPED_ENABLED`. |
| Stylesheet | `src/css/1185-owned-equipped.css` (every rule under `html body.oe175-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `owned-equipped-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds the save field noted below and no storage key. Its names: `OWNED_EQUIPPED_ENABLED`, `OE175`, `oe175-on`, `#oe175Equipped`, `#oe175Owned` and the `oe175-*` classes; the save field `weapons[i].equipped`; the API `OE175.slotLines`, `OE175.slotDecorators`, `OE175.equip`, `OE175.button`, `OE175.slotLine`, and from revision 1 `OE175.handsWindow`, `OE175.handLines`, `OE175.canDraw`, `OE175.askRemove`, `OE175.gotoEquipment`, `OE175.loading`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `OWNED_EQUIPPED_ENABLED = false` in its fragment. Nothing installs and the sheet is as before, except as noted under Dependencies.

**A save made with it** keeps its field; without the unit the sheet ignores it (a weapon saved as owned loads as an ordinary weapon row).

## Dependencies (declared)

- **Trunk:** `#weaponsDetails` (moved), `#weaponsBody`, `#weaponsTable`, `#weaponQuickAdd`, `collectData()`, `makeWeaponRow()`, `weaponRows()`, `recalcAll()`, `setStatus()`, the carousel's `goToTab()`; from revision 1 `applyData()` (wrapped, to tell a load from an added weapon), `appConfirm()`, each Weapons row's own remove button (`.rm-btn`), `populateInfoOverlay()`, `#stanceInfoBody`.

**What it needs from other removable work:**

- Soft: 17.1 (`AC171.weaponFilter`, `handsTarget`), guarded; without 17.1 it still installs.
- Soft: Phase 16.8 (`IB168.polearmListed` is replaced with an equipped-only test), guarded; without 16.8 nothing is replaced.

**Who depends on this unit:**

- 17.6 (sets `OE175.slotLines`, `OE175.equip`, and from revision 1 `OE175.handLines` and `OE175.canDraw`) and 17.7 (pushes a Worn slot onto `OE175.slotDecorators`) install nothing without it.
- Phase 18 (Part H), starting equipment, units 18.3 (`OP183`), 18.6 and 18.7: they add the outfit's weapons as
  owned only (`data-oe175="0"`) and redraw the cards (`OE175.signature`, `OE175.render()`). Each installs nothing without
  this unit; remove them first (the removal chain registry does, newest first).
- Phase 18 (Part H), release 18b (one weapons list): unit 18.11 (`AW1811`) takes + Add Weapon's click on the Weapons
  you own card and replaces `OE175.addWeapon`; 18.13 (`WF1813`) replaces `OE175.ownLine`; 18.14 (`EW1814`) wraps
  `OE175.ownedRow` and calls `OE175.askRemove`; 18.15 (`WL1815`) replaces `OE175.askRemove` and moves the Attack &
  Damage i into the Weapons you own heading (`OE175.owned`); 18.12 and 18.15 install nothing without 18.11. Each
  installs nothing without this unit; remove them first (the removal chain registry does, newest first).
- Phase 18 (Part H), release 18b's revision (18 December 2026): 18.13 (`WF1813`) also wraps `OE175.ownedRow`, to draw
  each row's grey line fact by fact; unit 18.16 (`BB1816`) installs nothing without this unit (`OE175.installed`) and
  styles this unit's `oe175-nm` and `oe175-btn` in Weapons you own from 768 px wide. Remove them first (the removal
  chain registry does, newest first).

## Checks in other phases' harnesses made conditional on this unit (declared)

Each asks the seam whether this unit is installed (`window.__L5R_TEST__.OE175.installed`); if not, it runs exactly as
before. None is relaxed.

| Harness | Check | With this unit installed, the check requires |
|---|---|---|
| Phase 16 (Part H), unit 16.8, `qa/build/harness-core.cjs` (run by `initiative-bonuses-harness.cjs`) | `IB168-POLEARMS-ROUND-1` | the added Nagamaki gives no bonus while only owned; equipped as a player does (Equip, the main hand if asked), it gives Polearms 3's +5 in Round 1, as before |

## Phase 18 (Part H), release 18b (18 December 2026)

Two checks in this unit's own harness (`qa/build/harness-core.cjs`, section 17.5) follow release 18b's units 18.13 and
18.14. With 18.13 installed (`WF1813.installed`), `OE175-OWNED-LIST` expects each weapon's grey line to give its Skill,
then Attack and Damage, then its size ("Kenjutsu · Attack 6k3 · Damage 6k2 · Medium"), each "·" joined to the fact
before it by a no-break space (18.13's revision 1, 18 December 2026; measured: 21/21 on the build with all of 18b,
`20396fa0`, on 18b without 18.13 to 18.16, `5186b15e`, and on 18a's, `451c53e4`). With 18.14 installed
(`EW1814.installed`), `OE175-OWNED-LIST` reads Equip or Unequip from the second button, after Edit, and
`OE175-REMOVE-ON-EACH-ROW` expects three buttons, Edit first and Remove last, still inside the row. Without them each
check runs exactly as before. Declared in 18.13's and 18.14's `ROLLBACK.md`.
