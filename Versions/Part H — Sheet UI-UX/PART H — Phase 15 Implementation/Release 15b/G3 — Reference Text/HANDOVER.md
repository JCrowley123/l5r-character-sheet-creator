# Release 15b · group 3 (reference text) — handover

4 December 2026 (Claude). **Accepted, qualified and live.** Every unit passed the owner's device checks and was accepted: B10, B11, B11.1 and B16 on 1 December; B06's revision, B06.1, at its revision 1 on 4 December. **Qualified on 4 December** (on the owner's word, "Yes, qualify group 3"): the chain passed first time; full pass run 1 failed on one check of an older harness, which now follows B06.1, and run 2 passed; see [Qualification](#qualification-4-december-2026). **Live on 4 December** (on the owner's word, "Yes, go live"): `main` `8cfd4c95`; production **6,929/6,929** in 186 harnesses and smoke 22/22; see [Production](#production).

**What the group is:** the reference-text group of Release 15b, as the owner approved it on the mock-up boards, in six units on stacked branches on top of the B18 group as live (`main` `4dadac7c`, application `92dbe653…3e82`):

- **B06:** the Clan & School page's instructions become one line, shown only in Manage; the School's details move behind an i at the end of its line (round 1, cards `b06hint`, `b06school`).
- **B10:** "Formerly …" goes from Search; the old spell names still find the spell (round 1, `b10`).
- **B11:** Search says the Scorpion Instigator needs Blackmail on 4 different people (round 1, `b11`).
- **B11.1:** Search names what the picker counts for 13 more Advanced Schools and 10 Paths (round 1, `b11wide`, "as its own unit").
- **B16:** a page range is one link, with the Library badge after it (round 1, `b16`).
- **B06.1:** B06's revision after the owner's device round: in Manage the Clan picker lines up with Family and School (round 2, `b06clan`); the Affinity and Deficiency badges are their words alone, with no i (revision 1: round 4, `b06noi`, "Approve: no i on the badges").

Search's bar at the top (B19; round 2 `s14nav` "Change it", round 3 approved) is **not** in the group: it is paused on its own branch (`claude/release-15b-b19`, built on B06.1 revision 0) on the owner's word ("Not yet"), with one open Search Focus timing failure. When resumed it moves onto B06.1 revision 1.

## Approvals

- **Round 1 board** (30 November 2026): https://claude.ai/artifact/V2Kf2ryyYF54A85HoWN42j, seven cards, all approved as recommended. **Round 2** (3 December): https://claude.ai/artifact/XzDX3uES2cRtsBt71v7W36, `b06clan` and `b06ring` Approve, `s14nav` Change it. **Round 3** (3 December): https://claude.ai/artifact/Y3Z6kbn3vKY547LwsxSB2M, the Search bar revised, approved (B19, paused). **Round 4** (3 December): the badges without their i, approved. The owner's words, verbatim: [MOCKUP.md](MOCKUP.md).
- **Device rounds** (Claude Docs, the owner's default checklist style; results and comments verbatim in [DEVICE-CHECKS.md](DEVICE-CHECKS.md)):
  - Round 1, 1 December: https://claude.ai/artifact/GvHwVzz5k7EQg9FsmBd2Db, 50/50 Pass; B06 **Revise**, B10, B11, B11.1 and B16 **Accept**.
  - Round 2, 3 December (B06.1): https://claude.ai/artifact/SjJocarYsyvdXMfo7UjSP4, 14/14 Pass; **Revise** (the badges' i: does it need to be there?).
  - Round 3, 4 December (B06.1 revision 1): https://claude.ai/artifact/4S87CfNiZ91mn7fkNR9bnc, all run checks Pass; **Accept**.

| Site | What it has |
|---|---|
| https://claude-release-15b-b06-1-r1.l5r-character-sheet-creator.pages.dev/ | The B18 group as live, plus the whole group (the tip) |
| https://l5r-character-sheet-creator.pages.dev/ | Live, to compare with |

## Units

| Unit | Marker | Tag / switch | Own checks | Branch |
|---|---|---|---:|---|
| B06 The School in One Line | `PART H PHASE 15.2.11` | `SL15` / `SCHOOL_ONE_LINE_ENABLED` | 14 | `claude/release-15b-b06` |
| B10 Old Spell Names Kept for Search Only | `PART H PHASE 15.2.12` | `FN15` / `OLD_SPELL_NAMES_HIDDEN_ENABLED` | 11 | `claude/release-15b-b10` |
| B11 Blackmail on Four Different People | `PART H PHASE 15.2.13` | `IB15` / `BLACKMAIL_FOUR_PEOPLE_ENABLED` | 10 | `claude/release-15b-b11` |
| B11.1 Every Counted Requirement in Search | `PART H PHASE 15.2.13.1` | `RQ15` / `COUNTED_REQUIREMENTS_ENABLED` | 14 | `claude/release-15b-b11-1` |
| B16 One Link for a Page Range | `PART H PHASE 15.2.14` | `PR15` / `PAGE_RANGE_LINK_ENABLED` | 12 | `claude/release-15b-b16` |
| B06.1 The Clan Picker in Line and the Badges' Ring i | `PART H PHASE 15.2.11.1` | `LR15` / `CLAN_LINE_BADGE_RING_ENABLED` | 15 | `claude/release-15b-b06-1` (revision 0); `claude/release-15b-b06-1-r1` (revision 1, the tip) |

Each unit's folder has its README, ROLLBACK, harness with pinned ids, remover and removal proof; all six are registered in the removal chain after B18.4. Tip application `598a70f005d824325bcaa6c8d276117bd3397a2c1a06f500e0aa94104fc3a727`, 17,849,809 bytes.

**The tier question.** The screen-only tier, as the B18 group's. B10, B11, B11.1 and B16 wrap synchronously (Search's render and record, the Library's citations): words and links are set as a row, a record or an entry is drawn. B06 and B06.1 each have MutationObservers of their own, as B09 has: their callbacks are microtasks that redraw the School line and mark the badges after the sheet's own redraw. No unit has a timer, an animation frame or a network wait. So the 4× CPU screen does not apply.

**Dependencies declared:** B10, B11 and B11.1 depend on Search (Phase 14) and B16 on the Library (Phase 13); those removers refuse while the units are present, declared in both ROLLBACK files of each pair. B06 and B06.1 name nothing of each other's. Older harnesses that follow the group: the Spell Names fix's `SPN-SEARCH-ROW-SHOWS-FORMER` and Search Facets' dependency harness follow B10; Release 15a A03's `OTHER-GRIDS-UNCHANGED` follows B06.1 (found at qualification, below). Same ids and counts in each.

## Light checks and previews

Recorded per unit in each README and for the group in [DEVICE-CHECKS.md](DEVICE-CHECKS.md) ("The build stage"): own harnesses, removal proofs (10/10 each), dependencies, the touched layers on B18's frozen candidate list, the "15a removed, group kept" stage, the read-only code review (`qa/code-review.md`), and the previews on their deployed files (B16's 1,995/1,995; B06.1 revision 1's 2,010/2,010, `qa/preview-b06-1-r1.log`).

## Qualification (4 December 2026)

The owner's word: "Yes, qualify group 3". Screen-only tier. Everything is in `qa/qualify/`; the application qualified is `598a70f0…a727` (`qualified-sha256.txt`). Counts pinned before any run, by arithmetic and by the recorded leaf lists (`candidate-list.json`, `retained-list.json`): candidate **7,720** (224 leaves: the B18 group's 7,644 in 218, plus B06 14, B10 11, B11 10, B11.1 14, B16 12, B06.1 15); retained **7,571** (216 leaves: the B18 group as live less the two live-site leaves).

- **Before the chain, trials** (not qualification stages): the dependency check 6/6 (`pre-run-dependencies.log`) and the group removal proof **54/54** (`pre-run-group-removal.log`).
- **The chain** (14:30–14:35 UTC): removal-final **54/54**, dependencies **6/6**; **passed** first time (`qualification-598a70f0.json`, `removal-final-598a70f0.log`, `dependencies-598a70f0.log`). The 54 checks: the whole group removed through the removal chain rebuilds the B18 group as live exactly (`92dbe653…3e82`, 17,822,452 bytes) with no marker left; B06, B10, B11, B11.1 and B16 each removed alone, the others kept, rebuild and the kept units' harnesses run in full (B06.1, the last, is its own `test-removal.py`); B18.4 removed with the group kept; and the owner's decision 3, all 26 Release 15a units removed newest first with the group kept (`1fb11a66…a8b2`, 17,656,586 bytes), rebuild and all six harnesses run in full.
- **Full pass run 1** (14:35–15:07 UTC; `run-final-once.log`, `final-run-1/`): **failed**. Candidate **7,719/7,720**: one failed leaf, Release 15a A03's `compact-skills-harness.js`, 36/37 on `OTHER-GRIDS-UNCHANGED` (`final-run-1/failed-leaf-043-compact-skills.log`); the retained stage did not start. Kept as it ran (`05adc240`), not run again.
  - **Cause:** the check reads every grid on every page and expects all but Adv & Disadv's at the carousel's bottom alignment. B06.1 starts one more row at the top, the Clan & School pickers row (`#cfsSection > .grid`), which is the line-up the owner approved. The application is right; the check predates B06.1. B06.1's light checks had not run A03's harness, because they choose older harnesses by the names a unit uses, and this check names none.
  - **Correction** (`127fa1d6`; `a03-grids-change.json`): the check expects that row at the top while B06.1 is installed (`body.lr15-on`) and at the bottom otherwise; every other grid as before. Same ids, count (37) and `expected-checks.json`; no application change. Declared in A03's and B06.1's ROLLBACK files; A03's count pinned in both runners.
  - **Scoped proof** (`a03-grids-validation.py`, `a03-grids-validation/`): **5/5** as expected: 37/37 on the candidate, on the candidate without B06.1 (B16's build, `7df755ec…ee56`) and on the group removed (`92dbe653…3e82`); and the check still fails when every other grid is moved to the top, or when B06.1's row is put back at the bottom.
  - **Continuation** (`continue-after-a03-grids.py`, `qualification-598a70f0-a03-grids.json`, `74fa6eed`): checks the chain and run 1 exactly as kept, the change record, the proof and every hash, and that nothing but A03's harness, the records that declare it and this group's own records changed since run 1.
- **Full pass run 2** (`run-final-after-a03-grids.py`, `run-final-after-a03-grids.log`, `full-launched-2.txt`, `final-run-2/`), launched once at 15:14:52 UTC on mains power, finished 16:13:49 UTC: **FINAL QA PASSED**.
  - **01-full, the candidate:** **7,720/7,720**, 224 leaves, 0 failures, none reused, 30 minutes (fingerprint `dca2eecc…`). The scratch build matched the frozen tip.
  - **02/03, the group taken out** through the removal chain (B06.1, B16, B11.1, B11, B10, B06, newest first): the rebuild is the B18 group as live **exactly**, `92dbe653…3e82`, 17,822,452 bytes, BYTE-IDENTICAL.
  - **04-retained:** **7,571/7,571**, 216 leaves, 0 failures, none reused, 28 minutes (fingerprint `68666640…`).
  - The per-leaf results (`final-run-*/candidate-leaves/`, `retained-leaves/`) stay on disk in the worktree and are not committed, as before.

**Lesson for later groups:** a unit that changes layout should run, among its light checks, the older harnesses that check layout page-wide (A03's `OTHER-GRIDS-UNCHANGED` reads every grid on every page), not only those a name search finds.

## Production

**4 December 2026 · group 3 live (Claude).** On the owner's word ("Yes, go live"), `main` was fast-forwarded from `4dadac7c` to `8cfd4c95` at 16:57:47 UTC, with no merge commit and no force (34 commits).

Production checks:

- **Files:** all seven deployed files match the qualified build (`qa/live/files-only.json`, 17:00 UTC).
  - Deployed page `0b391894ddd0e30d4fa7c35426007ca0627e93edb78a4b04120e1586ba20c112`, 17,856,586 bytes.
  - Application `598a70f0…a727`.
  - Service worker build `a960d0f7ba6a0480`.
- **Harnesses:** 186 application harnesses passed **6,929/6,929** on the downloaded production files (finished 17:31 UTC).
  - A03's 23 always run, plus each unit's own harness and the layers it touches, each counted once.
  - Group 3 adds its six harnesses (14, 11, 10, 14, 12 and 15 checks) and the layers their light checks touched; A03's harness, which now follows B06.1, is among A03's 23.
- **Browser/offline smoke:** **22/22** (17:31 UTC).

**Evidence:**
- [qa/live/live-verification.json](qa/live/live-verification.json), [qa/live/live-qa.log](qa/live/live-qa.log) and [qa/live/live-browser-smoke.json](qa/live/live-browser-smoke.json);
- `qa/verify-live.log`, `qa/browser-smoke.log`, and the files-only check before it.

**How they ran:** on the downloaded production files, with `qa/verify-live.py` (the B18 group's script with the six units added; the B18 group's lists read from its own folder) and the Older School Choices browser smoke.

The ledger (MD and HTML: header, parts 1, 2, 3, 4 and one entry at the top of part 6), the roadmap and a CLAUDE.md line are updated. The ledger page is not republished; that waits for the owner.

## Next

1. ~~On the owner's word: go live, and the records~~: done (4 December; see [Production](#production)). Next: Release 15b group 4 (B07, B08), mock-ups first.
2. B19, Search's bar at the top: paused until the owner says to resume it; then rebase it onto B06.1 revision 1 (its remover's and removal test's predecessor become `598a70f0…a727`) and settle the Search Focus failure.
