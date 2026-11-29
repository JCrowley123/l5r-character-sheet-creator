# Release 15b · B18 group (B18, B18.1, B18.2, B18.3, B18.4) — handover

26 November 2026 (Claude); device round recorded 27 November; round 3 built 29 November; qualified and live 29 November. **Accepted, qualified and live.** Every unit passed the owner's device checks and was accepted: B18, B18.1 and B18.2 on 27 November; B18.3 and B18.4 (the owner's two device-round notes, mocked up as round 3 and approved) on 29 November. **Qualified on 29 November** (on the owner's word): the chain passed at its second attempt, and the one full pass passed, **7,644/7,644** with the group and **7,489/7,489** without it; see [Qualification](#qualification-29-november-2026). **Live on 29 November** (on the owner's word): `main` `b5729354`; production **6,378/6,378** in 165 harnesses and smoke 22/22; see [Production](#production).

**What the group is:** B18, one name per button job, as the owner approved it on the mock-up board (https://claude.ai/artifact/CEVcuCGBbiamEg8spLQ3o2), in five units on stacked branches on top of group 2 as live (`450362b9`, application `1f002be9…5819`):

- **B18:** the words and spoken names (round 1: 19 cards approved; Touch of the Void kept as "Keep control (TN 30)"; Reset approved as a word).
- **B18.1:** every Reset one size, 28 px in capitals, with the buttons on its row (round 2, card `size`).
- **B18.2:** the i at the right end of its row (round 2, card `iright`).
- **B18.3:** Luck without its i (round 3, card `lucki`; the owner's device-round note).
- **B18.4:** one look for Rank windows: Unlucky's and Elemental Imbalance's Rank in Wealthy's and Perceived Honor's look, and the Disadvantage window's empty bar gone (round 3, cards `unlucky`, `imbalance`, `emptybar`; the owner's other device-round note).

**Branches and build:** the group tip is `claude/release-15b-b18-4` (B18.3 on `-b18-3` below it; `-b18-2`, the tip the owner checked on 27 November, below that). `-b18-2` carries B18's revision of 26 November (a word change keeps what is inside the button; see "Found while building"); the lower branches (`-b18`, `-b18-1`) keep the version before it, as group 2's lower branches kept its round 1. Tip application `92dbe6531e6c386f197380a71bcfe3664c562b145970ee4edbd9bb28af713e82`, 17,822,452 bytes (B18.3's branch `676f65bd…3ad6`, 17,816,517; the checked tip `56b280e2…aab1`, 17,813,266).

## Approvals

- **Rulings** (24 November 2026) and **round 1** (25 November, 19:26–19:32 UTC): 19 approved, `touch` kept, `order` "Next, before group 3", `reset` "Change it" (the word approved; a size and i pass asked for). **Round 2** (25 November, 20:25–20:26 UTC): `size` and `iright` approved as shown, no notes. The owner's words, verbatim: [MOCKUP.md](MOCKUP.md).
- **Device round:** the checklist is a private artifact, [B18 Device Checks](https://claude.ai/artifact/PaVBJfu4N4j5KKKEMkgdfJ): 24 cards, one change per card, Pass / Fail / Not run on the iPhone and on the laptop, a note; Accept / Revise / Remove for each unit. Answers save on the page (collection `answers`). Mirrored in [DEVICE-CHECKS.md](DEVICE-CHECKS.md), with the owner's results verbatim.
- **Device round answered (27 November 2026, 20:36–20:58 UTC):** all 24 cards Pass on the iPhone and on the laptop; B18, B18.1 and B18.2 **Accept**. Two notes, verbatim: “I have noticed when picking unlucky the rank is not the same picker as any other rank picker” and “I think we can remove the "i" tool tip from lucky as I don't think there is any extra information that it provides”. The answers as saved: `qa/answers-device/answers/`.
- **Round 3 mock-ups (27 November):** https://claude.ai/artifact/33HybUMniMLz5BZDX6Cyf6, four cards: Luck’s i goes; Unlucky’s rank window looks like the other rank windows (Wealthy’s and Perceived Honor’s number box, since Unlucky has no top Rank); Elemental Imbalance’s Rank step the same; the empty bar goes from the other Disadvantage windows. See [MOCKUP.md](MOCKUP.md#round-3-the-device-round-notes-27-november-2026). **Answered 29 November (16:09–16:11 UTC): all four approved, no notes** (`qa/answers-round3/answers/`). Built as B18.3 and B18.4 the same day.
- **Round-3 device checks:** a private artifact, [B18 Round 3 Device Checks](https://claude.ai/artifact/F8ahMj1HNrU6cHxhpJMsEi): 4 cards and Accept / Revise / Remove for B18.3 and B18.4. Answers save on the page (collection `answers`).
- **Round-3 device checks answered (29 November 2026, 16:57–16:58 UTC):** all 4 cards Pass on the iPhone and on the laptop; B18.3 and B18.4 **Accept**; no notes. Recorded in [DEVICE-CHECKS-ROUND3.md](DEVICE-CHECKS-ROUND3.md); the answers as saved: `qa/answers-device-r3/answers/`. Mirrored in [DEVICE-CHECKS-ROUND3.md](DEVICE-CHECKS-ROUND3.md).

| Site | What it has |
|---|---|
| https://claude-release-15b-b18-4.l5r-character-sheet-creator.pages.dev/ | Group 2 as live, plus B18, B18.1, B18.2, B18.3 and B18.4 (the tip) |
| https://claude-release-15b-b18-2.l5r-character-sheet-creator.pages.dev/ | Group 2 as live, plus B18, B18.1 and B18.2 (what the owner checked on 27 November) |
| https://l5r-character-sheet-creator.pages.dev/ | Live, to compare with |

## Units

| Unit | Marker | Tag / switch | Own checks | Branch |
|---|---|---|---:|---|
| B18 One Name per Button Job | `PART H PHASE 15.2.10` | `BN15` / `ONE_NAME_PER_JOB_ENABLED` | 35 | `claude/release-15b-b18`; its revision on the tip |
| B18.1 One Size for Reset | `PART H PHASE 15.2.10.1` | `RS15` / `RESET_ONE_SIZE_ENABLED` | 11 | `claude/release-15b-b18-1` |
| B18.2 The i at the End of Its Row | `PART H PHASE 15.2.10.2` | `IE15` / `INFO_AT_ROW_END_ENABLED` | 11 | `claude/release-15b-b18-2` |
| B18.3 Luck Without Its i | `PART H PHASE 15.2.10.3` | `LI15` / `LUCK_WITHOUT_I_ENABLED` | 12 | `claude/release-15b-b18-3` |
| B18.4 One Look for Rank Windows | `PART H PHASE 15.2.10.4` | `RW15` / `RANK_WINDOWS_ALIKE_ENABLED` | 13 | `claude/release-15b-b18-4` (the tip) |

Each unit's folder has its README, ROLLBACK, harness with pinned ids, remover and removal proof; all five are registered in the removal chain after B09. B18's records (inventory, mock-ups, this handover) share its folder.

**How it is built.** B18 changes each word only where today's exact words are found, as the control is drawn: wrappers of the functions that draw each row, window, roll result, menu and wizard step, installed last so they run after every earlier layer; no page-wide observer and no `!important`. The corner ✕'s and the four Honour/Glory/Status/Taint cards' − and + are named through `aria-labelledby`. B18.1 and B18.2 are a switch that marks the page and one stylesheet each, outranking each row's own rule by specificity. B18.3 wraps Phase 4.54's `R454.decorate` (Part I), outermost, so Luck's Reset is marked as considered before an i is drawn. B18.4 wraps Phase 4.5.2's `D45.renderModal` (Part I), outermost, and redraws a Disadvantage's Rank step in the Rank box's look, keeping Phase 4.5.2's own box; its stylesheet restates that look under its own classes and hides the window's empty message box.

**The tier question.** The screen-only tier, as group 2's: every change is set synchronously as a control is drawn or in the same event's handlers (the Emphasis bar's are capture or bubble listeners that run after the bar's own handlers in the same event). Nothing waits on a timer, an animation frame, the network or a chain of awaits, and B18 has no observer of its own (Phase 4.54's existing observer calls the `R454.decorate` it wraps, which is that phase's microtask). B18.3 is the same kind of wrapper of `R454.decorate` (it marks Luck's Reset before the i would be drawn, in the same call); B18.4 redraws the Rank step inside the same `D45.renderModal` call that draws it; B18.1, B18.2 and B18.4's stylesheet are rules under a body class set once at load. So the 4× CPU screen does not apply.

## Found while building

- **Fourteen older harnesses pin B18's old words** (found by a discovery run of all 213 live harnesses): each now follows `BN15` with the same ids and counts, declared in both ROLLBACKs. **One more pins B18.1's size**: Dark Paragon's `DP-GEOMETRY-*` (32 px), now following `RS15`.
- **Release 15a A08's quick-tap Undo** tells the Honour cards' − and + by their `aria-label`; renaming them stopped it grouping taps. B18 names those eight through `aria-labelledby` instead; taps still make one Undo.
- **Luck's i window was headed "Reset session"** (Phase 4.54 heads it with the button's words): B18 shows "Reset".
- **Without Release 15a A04** (the "15a removed, group kept" check), Phase 4.54 puts Luck's i inside its Reset; B18's word change removed it. Revised on the tip: a word change keeps what is inside the button, and that i is heard "Reset information".
- **Two Ancestor gift notes** said press “Use it now” on the card; they say press “Use”. The Ancestor's own question's "Use it now" reads "Use".
- **Left for the owner:** the creation wizard's − and + ("Raise Agility") were not on the approved list and are not renamed (the Creation Cap fix finds them by their `aria-label`). An Emphasis's ✕ is heard "Remove Emphasis", as the board pictured it, without the Emphasis's name.

## Light checks (26 November 2026)

- **Own harnesses on the tip:** B18 35/35, B18.1 11/11, B18.2 11/11; the same with all 26 Release 15a units removed (`qa/light/tip-own/`, `qa/light/tip-15a-removed/`; the 15a removal itself: `qa/build/remove-15a-keep-group.log`, all 26 removed, rebuild verifies, the group kept).
- **The board's 41 places** read on the tip: 41/41 as approved (`qa/build/probe-tip/probe.json`).
- **Removal proofs on the tip:** 10/10 for each unit. Removing B18.2 gives B18 + B18.1 (`a85cb648…c429`); B18.1 then gives B18 (`0a55634f…754a`); B18 then gives group 2 as live exactly (`1f002be9…5819`).
- **Dependencies:** each unit's checker exit 0. Older removers that now refuse while a unit is present (remove the unit first; reciprocal notes in each ROLLBACK): for B18, Release 15b A14, B04, B17, the Ancestor Gifts fix, Phase 4.5.14, 4.5.32, 4.8, 11.1, 11.2, 11.2.1, 11.2.5 and 13; for B18.1, Phase 4.5.23, 4.5.32 and 4.8; for B18.2, Phase 4.5.23. No Release 15a remover names the group, so the "15a removed, group kept" stage can run.
- **The live suite on the tip** (application `56b280e2…aab1`, after B18's revision): **213/213 harnesses, 7,562/7,562 checks**, five at a time with the suite's preloads, the live-site leaves included (`qa/light/full-tip-revised/`). Before the revision, on `c7d7f0a3…1b19`: the same (`../B18.2 …/qa/light/full-tip/`). Every older harness keeps its count.
- **The preview** on its deployed files (`qa/verify-preview.py`, 27 November): the page, service worker, manifest and icons match the tip's build byte for byte (deployed page `fa0713a3…`, 17,820,043 bytes; application `56b280e2…aab1`), and the three units' harnesses and the 15 older harnesses they touch pass on the downloaded page: **883/883** (`qa/hosted-preview/claude-release-15b-b18-2/`, `qa/preview-tip.log`).

## Light checks, round 3 (29 November 2026)

- **Own harnesses:** B18.3 **12/12**, B18.4 **13/13**, ids pinned before the first run (B18.4's first run 12/13: one recipe miss). On the build without each unit they fail as they should (4/12, 4/13).
- **The group on the new tip** (`92dbe653…3e82`): B18 35/35, B18.1 11/11, B18.2 11/11, B18.3 12/12, B18.4 13/13; the same with all 26 Release 15a units removed (`af0ef66c…df88`, `qa/build/remove-15a-keep-group.py` now keeps all five units). On B18.3's own build: B18 35/35, B18.1 11/11, B18.2 11/11, B18.3 12/12.
- **Older harnesses changed:** two, for B18.3 (it takes away Luck's i): B18's `BN-I-WINDOW-HEADING-PHONE` and `BN-INFO-PHONE`, and B18.2's moved-i list and `IE-STILL-OPENS-PHONE`. Same ids and counts; 35/35 and 11/11 with B18.3 and without it. None for B18.4.
- **Removal proofs:** B18.3 10/10 (rebuilds the checked tip `56b280e2…aab1` exactly), B18.4 10/10 (rebuilds `676f65bd…3ad6` exactly). Dependencies exit 0 for both; no older remover names either.
- **The live suite on the new tip:** **213/213 harnesses, 7,562/7,562 checks**, four at a time with the suite's preloads, the live-site leaves included (B18.4's `qa/light/full-tip/`).
- **The preview** on its deployed files (`qa/verify-preview.py`, 29 November): the page, service worker, manifest and icons match the tip's build byte for byte (deployed page `9d4e2f91…`, 17,829,229 bytes; application `92dbe653…3e82`), and the five units' harnesses and the 15 older harnesses they touch pass on the downloaded page: **908/908** (`qa/hosted-preview/claude-release-15b-b18-4/`, `qa/preview-tip-r3.log`).
- **Measured look:** Unlucky's label and box have the same computed styles as Perceived Honor's on a phone and a laptop (B18.4's `RW-SAME-AS-PERCEIVED-HONOR-*`).

## Qualification (29 November 2026)

The owner's words: “Yes, run them”, “go ahead with the official chain”, “go ahead with the full pass when it passes”. Screen-only tier (see "The tier question"). Everything is in `qa/qualify/`; the tip application qualified is `92dbe653…3e82` (`qualified-sha256.txt`). Counts pinned before the run: candidate **7,644** (218 leaves), retained **7,489** (211 leaves).

- **Before the chain, a trial run of the group removal proof** (`test-removal-group.py`, not a qualification stage): **38/41** (`pre-run-group-removal.log`). The three misses were B18.1's, B18.2's and B18.3's harnesses on the build without B18: each read a word B18 sets. Fixed in those harnesses with the same ids and counts, declared in their ROLLBACKs; the three then passed without B18 and with it.
- **Chain attempt 1** (17:17–17:26 UTC): removal-final **41/41**, then dependencies **failed** and later stages did not start (`qualification-92dbe653.json`, `removal-final-92dbe653.log`, `dependencies-92dbe653.log`). Cause: B18 was searched with its seam block's name, `button-names-seam`, which is also part of B01's live block name `check-button-names-seam`, so the checker gave B01's block to B18. A search-term fault, not a code one: B18's block is still found through `BN15` on its own line. `dependencies.py` no longer passes that name for B18 (its comment says why). Attempt 1's records are kept.
- **Chain attempt 2** (17:27–17:37 UTC): removal-final **41/41**, dependencies **5/5** exit 0; **passed** (`qualification-92dbe653-2.json`, `removal-final-92dbe653-2.log`, `dependencies-92dbe653-2.log`). The 41 checks: the whole group removed through the removal chain rebuilds group 2 as live exactly (`1f002be9…5819`, 17,773,727 bytes) with no marker left; B18, B18.1, B18.2 and B18.3 each removed alone, the others kept, rebuild and the kept units' harnesses run in full (B18.4 alone is its own `test-removal.py`); B09 removed with the group kept; and the owner's decision 3, all 26 Release 15a units removed newest first with the group kept, rebuild and all five harnesses run in full.
- **The one full pass** (`run-final-once.py`, launched once at 17:37:31 UTC on mains power, finished 18:42:10 UTC; `run-final-once.log`, `full-launched.txt`, `final-run-1/`): **FINAL QA PASSED**.
  - **01-full, the candidate:** **7,644/7,644**, 218 leaves, 0 failures, none reused, 34 minutes (fingerprint `7366160a…8182`). The scratch build matched the frozen tip.
  - **02/03, the group taken out** through the removal chain (B18.4, B18.3, B18.2, B18.1, B18, newest first): the rebuild is group 2 as live **exactly**, `1f002be9…5819`, 17,773,727 bytes, BYTE-IDENTICAL.
  - **04-retained:** **7,489/7,489**, 211 leaves, 0 failures, none reused, 30 minutes (fingerprint `af0a20c6…49e8`).
  - The per-leaf results (`final-run-1/candidate-leaves/`, `retained-leaves/`, 5 MB) stay on disk in the worktree and are not committed, as group 2 kept only the logs and `summary.json`.

## Production

**29 November 2026 · the B18 group live (Claude).** On the owner's word ("Yes, go live", to the question "Shall I put the B18 group live?"), `main` was fast-forwarded from `450362b9` to `b5729354` at 19:15 UTC, with no merge commit and no force (20 commits).

Production checks:

- **Files:** all seven deployed files match the qualified build.
  - Deployed page `9d4e2f91b3e34b6f5bd6cdfd275dadad7115cba940209dd7a3531ea6f9a905a9`, 17,829,229 bytes.
  - Application `92dbe653…3e82`.
  - Service worker build `0d7a6f1ae2cc9c49`.
- **Harnesses:** 165 application harnesses passed **6,378/6,378** on the downloaded production files (finished 21:42 UTC; it started late because the account reached its five-hour limit after the files-only check).
  - A03's 23 always run, plus each unit's own harness and the layers it touches, each counted once.
  - The B18 group adds its five harnesses (35, 11, 11, 12 and 13 checks) and the older harnesses it made follow it (those not already counted: Phase 11.1's 33).
- **Browser/offline smoke:** **22/22** (21:42 UTC).

**Evidence:**
- [qa/live/live-verification.json](qa/live/live-verification.json), [qa/live/live-qa.log](qa/live/live-qa.log) and [qa/live/live-browser-smoke.json](qa/live/live-browser-smoke.json);
- `qa/verify-live.log`, `qa/browser-smoke.log`, and the files-only check before it.

**How they ran:** on the downloaded production files, with `qa/verify-live.py` (group 2's script with the five units added; group 2's lists read from group 2's folder) and the Older School Choices browser smoke.

The ledger (MD and HTML: header, parts 1, 2, 3, 4 and one entry at the top of part 6), the roadmap and a CLAUDE.md line are updated. The ledger page is not republished; that waits for the owner.

## Next

1. ~~The owner's device checks of B18.3 and B18.4~~: done, all Pass, both accepted (29 November).
2. ~~On the owner's word: the qualification chain and one full pass~~: done, passed (29 November; see [Qualification](#qualification-29-november-2026)).
3. ~~The owner's word to go live, the merge and the records~~: done (29 November; see [Production](#production)).

Next: Release 15b group 3 (B06, B10, B11, B16), mock-ups first. Left for the owner's choice: the creation wizard's − and + keep their names, and an Emphasis's ✕ is heard without the Emphasis's name ("Found while building").
