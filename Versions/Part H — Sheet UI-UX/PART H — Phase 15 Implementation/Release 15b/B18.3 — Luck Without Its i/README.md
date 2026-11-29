# Release 15b · B18.3 — Luck Without Its i

Round 3 of B18 (one name per button job): the first of the owner's two device-round notes.

- **Where it came from:** the owner's note on the device checklist (27 November 2026, card “The lines that name Reset say ‘Reset’”, verbatim): "I think we can remove the "i" tool tip from lucky as I don't think there is any extra information that it provides". In the chat the same evening: "I have rerun the checks and the test pass but I think we should remove the "i" from lucky and I think the rank picker for unlucky need to chandd".
- **Approved:** round 3, card `lucki`, "Luck’s i goes", **Approve** (29 November 2026, 16:09 UTC), no note. Records: [MOCKUP.md](<../B18 — One Name per Button Job/MOCKUP.md>); board https://claude.ai/artifact/33HybUMniMLz5BZDX6Cyf6.
- **Built:** 29 November 2026 (Claude), on branch `claude/release-15b-b18-3`, stacked on `claude/release-15b-b18-2` (the group's tip as the owner checked it).
- **Not live.**

## What changes

Luck's card has no i, in Play and in Manage, on a phone and a laptop. The i was Phase 4.54's (Part I): it is drawn for any control whose hover line explains it, and Luck's Reset has one, so its window (headed “Reset”) said only “Restore Luck to its per-session maximum”. It was the only Reset with an i like that.

**Unchanged:** the Reset's word, its hover line on a laptop, its spoken name (“Reset Luck for a new session”) and what it does; Luck's pips, its Change, its window and its reroll; every other i (Kharmic Tie's and Dark Paragon's say how the Advantage works; the cards still needing a choice keep theirs).

## How it is built

`src/sheet/209.99999999999999999995-feat-luck-without-i.js` holds `LI15` and the switch `LUCK_WITHOUT_I_ENABLED`. It wraps Phase 4.54's `R454.decorate` by property, outermost (installed after B18's and Release 15a A04's wrappers): before any of them runs, Luck's Reset is given Phase 4.54's own `data-ux-info="skip"`, so the i is never drawn, with or without A04. An i drawn before the unit was installed, inside the Reset or beside it, is taken away. No stylesheet, no observer, no timer; nothing is saved.

## Light checks (29 November 2026)

- **Own harness** `qa/luck-without-i-harness.js`: **12/12** on the first run (`qa/run-1.log`), ids pinned beforehand. On the build without the unit (the checked tip, `56b280e2…aab1`): 4/12 (`qa/without-unit.log`): the eight checks about the unit fail, as they should. On B18.3's own build (`676f65bd…3ad6`) and on the group's new tip with B18.4 (`92dbe653…3e82`): 12/12; with all 26 Release 15a units removed: 12/12 (`qa/light/`, and B18.4's `qa/light/`).
- **Removal:** `qa/test-removal.py` **10/10** (`qa/removal.log`, on the new tip). Removing B18.3 (after B18.4) rebuilds the checked tip exactly (`56b280e2…aab1`, 17,813,266 bytes); B18.2 removed next gives B18 + B18.1 exactly (`a85cb648…c429`); B18.2 removed with B18.3 kept verifies.
- **Dependencies:** exit 0 (`qa/dependencies.log`); no older remover names it (`qa/surface-hits.log`).
- **Older harnesses that follow it:** B18's (`BN-I-WINDOW-HEADING-PHONE`, `BN-INFO-PHONE`) and B18.2's (Luck's place in its list of moved i's; `IE-STILL-OPENS-PHONE` opens Dark Paragon's i when Luck has none). Same ids and counts: 35/35 and 11/11 with B18.3 and without it (`qa/light/tip-own/`, `qa/light/without-b183/`). Declared in [ROLLBACK.md](ROLLBACK.md) and in B18's and B18.2's.
- **The live suite on the new tip** (`92dbe653…3e82`, B18.3 and B18.4 both in): **213/213 harnesses, 7,562/7,562 checks** (B18.4's `qa/light/full-tip/`).
