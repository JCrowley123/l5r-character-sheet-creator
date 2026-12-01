# Release 15b · B10 — Old Spell Names Kept for Search Only

Group 3 (reference text), unit 2 of 5: the audit's B10, "Remove old-name tags but retain search aliases".

- **Approved:** the group 3 board, card `b10` ("“Formerly …” goes from Search; the old names still find the spell"), **Approve** at 16:01 UTC on 30 November 2026, no note. Records: [MOCKUP.md](<../G3 — Reference Text/MOCKUP.md>); board https://claude.ai/artifact/V2Kf2ryyYF54A85HoWN42j. The owner's word to build: "Build here", then "Resume after reset".
- **Built:** 1 December 2026 (Claude), on branch `claude/release-15b-b10`, stacked on B06 (`claude/release-15b-b06`, `b439eae2`).
- **Not live.**

## What changes (screen only)

| Place | Before | With B10 |
|---|---|---|
| Search's result row for Fill with Emptiness | “Spell · Void · Mastery 4 · Formerly Fill the Emptiness” | “Spell · Void · Mastery 4” |
| Its entry's line under the name | the same | the same |
| Enticing Dance of the Flame, row and entry | “Spell · Fire · Mastery 2 · Formerly Enticing the Dance of Flame” | “Spell · Fire · Mastery 2” |
| The Spells category's own list | “Void · Mastery 4 · Formerly Fill the Emptiness” | “Void · Mastery 4” |
| Typing either old name | finds the Spell, first | the same |

These two are the only Search records with an old name (1,559 checked for the board). **Unchanged:** the Search record itself (its tags still hold “Formerly …”, so the old name stays a search word and ranks the Spell first), the Spell Names fix's renaming, saves and scrolls kept under an old name, and every other row.

## How it is built

- `src/sheet/209.99999999999999999998-feat-old-spell-names.js` holds `FN15` and the switch `OLD_SPELL_NAMES_HIDDEN_ENABLED`. It wraps `SEARCHPAGE14.render` (Phase 14, Part K) outermost, and after each draw takes any “Formerly …” part out of the page's `.s14-meta` (result rows, Phase 14's list and Phase 14.1's category list) and `.s14-detail-meta` (the entry) lines. Those two lines are the only places a record's tags are drawn. Marks the page `body.fn15-on`.
- The board's build note suggested moving each old name out of `tags` into an unseen alias. Trimming only what the page draws gives the approved screen while leaving every record, and every reader of one, exactly as it was; the Spell Names fix's record checks stay as written.
- One guarded seam block, `old-spell-names-seam`. No stylesheet. Nothing is saved.

## Build

| Build | SHA-256 | Bytes |
|---|---|---|
| With B10 (this branch) | `bb28614b38a0a43c0be3dd5453110b03a3f8fcf0a41c3f0af466c08838f4342d` | 17,834,512 |
| B10 removed (B06) | `96486d743b2688770aa03ddbcda7f81e4e9607d76d1bc709d2a1fd841a9e66f3` | 17,831,540 |

## Light checks (1 December 2026)

- **Own harness** `qa/old-names-harness.js`: **11/11** (`qa/run-1.log`), ids pinned beforehand (`qa/expected-checks.json`), first run. On the build without the unit (B06): **5/11** (`qa/without-unit.log`): the six checks about the unit fail, the five guards pass.
- **Removal:** `qa/test-removal.py` **10/10** (`qa/removal.log`). Removing B10 rebuilds B06's build exactly; B06 removed next gives B18.4's live build exactly (`92dbe653…2e82`); B06 removed with B10 kept verifies.
- **Dependencies:** exit 0 (`qa/dependencies.log`). Phase 14's remover names this unit's file (`SEARCHPAGE14`, `s14-meta`, `s14-detail-meta`; `qa/surface-hits.log`), so it refuses while B10 is present; declared in both ROLLBACK files. No other older remover names it.
- **The layers it touches** (`qa/light/touched/`, group 3's runner over B18's frozen list, every leaf with the suite's two preloads): **11/11 harnesses, 424/424 checks**: Search 62/62, Search Facets 44/44 and its dependency harness 14/14, Search Focus on Close 12/12 and 15/15, Skill, Weapon and Spell References 32/32 and 23/23, Search Keystroke Speed 7/7, Spell Names 16/16 and 12/12, Library 187/187. Two harnesses changed, both declared in the ROLLBACK: the Spell Names check `SPN-SEARCH-ROW-SHOWS-FORMER` follows the switch (16/16 without the unit too, `qa/light/without-unit/`), and the facets dependency harness switches B10 off with the other later render wrappers (14/14 with and without). The first touched run read 10/11, 422/424: that harness, before its change.
- **Removal chain registry:** B10 registered after B06.
