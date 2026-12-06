# Release 15b · B08 — More Filters

Group 4 (Search's controls). The audit's B08 ([AUDIT.md](<../../PART H — Phase 15 UI Consistency Audit/AUDIT.md>), from the owner's notes FT-25 to FT-27) asked for fewer filters in view at once in Search's lists, with Skill as the weapons' main filter. Group 4's board ([G4 — Search Controls/MOCKUP.md](<../G4 — Search Controls/MOCKUP.md>)) answered it in five cards; this unit is three of them. The fourth, All / Clans / Families, is its own unit, [B08.1](<../B08.1 — Clans or Families/README.md>) (a build-time call: it touches a different list and Phase 14.1's data, and either can come out alone).

- **Approved:** card `b08cost` ("Cost moves into “More filters”"), card `b08item` ("Weapon or Arrow becomes “Item type”, in More filters") and card `b08keep` ("Filters still combine, count and clear as they do today"), each **Approve** on 5 December 2026 (02:17–02:19 UTC), no notes. Card `b08skill` ("Weapons’ Skill filter names the kind of weapon"): **Keep Skill’s names as they are**, so Skill's options are untouched. The owner's word to build: "Build here".
- **Built:** 5 December 2026 (Claude), on branch `claude/affectionate-chebyshev-7353d2`, stacked on B07.
- **Not live.**

## What changes (screen only)

| Place | Before | With B08 |
|---|---|---|
| Advantages' filters | Type, Cost (side by side) | Type, **"More filters ▾"** in Cost's place; the top the same height |
| Disadvantages' filters | Type, Value | Type, "More filters ▾" (Value inside) |
| Ancestors' filters | Clan, Cost | Clan, "More filters ▾" (Cost inside) |
| Weapons' filters | Skill, Type ("Weapon" or "Arrow") | Skill, "More filters ▾"; inside, **"Item type: any"** (Arrow, Weapon), so Skill is the one weapon filter in view |
| "More filters" tapped | — | "More filters ▴"; the filter appears on a row of its own under the first, the same select with the same counts (moved, not copied); tapped again, it shuts |
| A filter on inside it | — | the button reads **"More filters · 1"** and, while shut, is outlined as a select that is on |
| The list redrawn, an entry opened and closed | — | it stays as it was |
| Another list, Search's start, a search across lists, or a list opened afresh | — | it starts shut |

**Unchanged:** every other list's filters, what each filter does, the counts, combining filters (Social with 3 points: 8 entries, as before), "Clear filters" (it clears the ones inside too), Skill's names, B07's "Filters" in Search's bar (the box goes where the filters go), paper and saved characters. The button is drawn like the selects beside it (their font, size, border and corners); on a phone it and the select beside it are 168 px each, as the two selects were.

## How it is built

- `src/sheet/209.999999999999999999996-feat-more-filters.js` holds `MF17` and the switch `MORE_FILTERS_ENABLED`; it wraps `SEARCHPAGE14.render` outermost (after B07) and `SEARCHPAGE14.open`, and after each draw keeps the button and the box in Phase 14.1's own filter row. ROLLBACK.md lists everything it does.
- `src/css/1163-more-filters.css`: the button drawn like a select, its outline while a filter in the shut box is on, and the box's row.
- One guarded seam block, `more-filters-seam`. Nothing is saved.

## Build

| Build | SHA-256 | Bytes |
|---|---|---|
| With B08 (this branch) | `90eb6d965915f33dd817701c250c0e499f050ee35292edefa6ff31fd0fe378b9` | 17,878,178 |
| B08 removed (B07) | `0bff9de75cf28918fc21077398aa61fe78f36227d77fdd3eafbbf7f092975427` | 17,869,444 |

## Light checks (5 December 2026)

- **Own harness** `qa/more-filters-harness.js`, ids pinned beforehand (`qa/expected-checks.json`): **18/18** (`qa/run-3.log`; runs 1 and 2 also 18/18).
  - `MF-ONE-SELECT-PHONE` passed without the unit in its first form (one Cost select, the same element); it was tightened after run 1 to require the select out of the first row.
  - Eight deliberate breakages (`qa/mutations.log`): no count on the button, the box not shutting when the list changes, Weapons' Type keeping its name, the box beside the button instead of under it, the button in the sheet's font, no outline while a filter inside is on, a list opened afresh keeping the box open, and the box shutting on every redraw. Six were caught at once. The other two were not, because `MF-SHUTS-ON-LIST-CHANGE-PHONE` reached each list through `open()`, which shut the box by itself. That check now leaves the list by Search's own "‹ All categories" (as B19's Back does) and also opens the same list afresh (declared in the pins); it catches both. Run 3 is the harness as it stands.
- On the build without the unit (B07's): **4/18** (`qa/without-unit.log`): the 14 checks about the unit fail; the four guards pass (Skill's names as they are, nothing saved, no errors on phone or laptop).
- **Light set** (the 23 suite harnesses that touch Search's page, with Release 15a A03's page-wide layout harness), on the group's build (`8968c117…f384`, all of group 4): **24/24 harnesses, 742/742 checks** ([`light-g4.out`](<../G4 — Search Controls/qa/light-g4.out>)). On the same build the group's four own harnesses: B19 16/16, B07 17/17, B08 18/18, B08.1 21/21 ([`own-g4.out`](<../G4 — Search Controls/qa/own-g4.out>)).
- **Removal:** `qa/test-removal.py` **10/10** (`qa/removal.log`, run with B08.1 registered after it: "1 later"). Removing B08 rebuilds B07's build exactly; B07 removed next gives B19's build exactly (`2fc4e158…6a48`); B07's remover runs with B08 kept and the rebuild verifies (no dependency either way).
- **Dependencies:** exit 0 (`qa/dependencies.log`). Phase 14's and Phase 14.1's removers name this unit's surface, so each refuses while it is present; declared in all three ROLLBACK files.
- **B07's and B19's harnesses:** B07's `SBF-SAME-FILTERS-PHONE` names Weapons' Type "Item type" while this unit is installed (test-only, declared in ROLLBACK.md): 17/17 with B08 and without it; B19's 16/16 (`qa/b07-harness.log`, `qa/b19-harness.log`).
- **Removal chain registry:** B08 registered after B07; the registry's `qa/test-chain.py` with all of group 4 registered: **11/11 OK** ([`test-chain-g4.log`](<../G4 — Search Controls/qa/test-chain-g4.log>)).

## Restacked on B19 revision 1 (6 December 2026)

B19 changed under this unit (its input listener: the owner's check-8 card; [B19's README](<../B19 — Search's Bar at the Top/README.md>), "Revision 1"). This unit's own files are unchanged.

- Own harness on the revision build (`099e5041…24fb`): **18/18** (`G4 — Search Controls/qa/own-rev1.out`).
- `qa/test-removal.py`: its predecessor re-pinned to B07 on B19 revision 1, `d0a20b9c…ac05` (17,871,227; before it `0bff9de7…5427`); the one before that to B19 revision 1 alone, `be13efbf…da11` (before it `2fc4e158…6a48`). **10/10** (`qa/rev1-removal.log`).
- The group's removal matrix with the stages as revised: passed (`G4 — Search Controls/qa/removal-matrix-rev1.out`).
