# Release 15b group 4 (B19 revision 1, B07, B08, B08.1): negative-variant pins, prepared before any run

6 December 2026 (Claude), on the owner's word "start qualification for group 4 now". **Behaviour tier**, as the 15b work order set it for this group: B19 slides its bar on scroll and keeps focus while typing; B07's filters open, close and return focus.

Frozen candidate `099e504170b56f6c1d93fd021069e7188d846213a9fe8fb121cee127ce1424fb`, 17,887,824 bytes, on `claude/affectionate-chebyshev-7353d2` (code `9d7086f5`; B19 revision 1, then B07, B08 and B08.1). Every exact failed-check id is in `variants.json`.

## Baselines

Each unit's baseline is the stage before it, rebuilt from the frozen candidate by the removal chain and checked against its pinned hash (B19 revision 1's stages exist only that way, so G6's `git show` of one branch point is not used). `--dry-run` rebuilt all four exactly:

| Unit | Baseline | Application |
|---|---|---|
| B19 | group 3 as live (`main` `c9e3e90b`) | `598a70f0…a727`, 17,849,809 bytes |
| B07 | B19 revision 1 alone | `be13efbf…da11`, 17,863,592 bytes |
| B08 | B07 on it | `d0a20b9c…ac05`, 17,871,227 bytes |
| B08.1 | B08 on it | `c153768b…2f00`, 17,879,961 bytes |

## Cases and predictions

10 mutations plus 4 baselines. Each mutation changes exactly one unique string of the frozen page (`--dry-run`: all ten unique).

| Case | Mutation | Predicted failures | Basis |
|---|---|---:|---|
| B19:baseline | group 3 as live | 17 of 21 | known 13 (`without-unit.log`) + reasoned 4 |
| B19:disabled | `SEARCH_BAR_ENABLED = false` | 17 | reasoned |
| B19:no-capture | revision 1's capturing listener removed | 4 | known: the same page as `rev1-breakages.py` (`af41adaf`) |
| B19:no-top | the results no longer set at their top | 2 | known: the same page (`632b8c61`) |
| B19:clears | leaving an entry clears the list's filters | 1 | known: the same page (`ba84cdba`) |
| B07:baseline | B19 revision 1 alone | 12 of 17 | known (`without-unit.log`) |
| B07:disabled | `SEARCH_BAR_FILTERS_ENABLED = false` | 12 | reasoned |
| B07:no-focus-back | Escape in the open filters closes them but no longer returns focus to "Filters" | 1 | reasoned |
| B08:baseline | B07 on B19 revision 1 | 14 of 18 | known (`without-unit.log`) |
| B08:disabled | `MORE_FILTERS_ENABLED = false` | 14 | reasoned |
| B08:no-count | "More filters" never shows its count | 3 | reasoned |
| B08.1:baseline | B08 on it | 15 of 21 | known (`without-unit.log`) |
| B08.1:disabled | `CLANS_OR_FAMILIES_ENABLED = false` | 15 | reasoned |
| B08.1:static-counts | the All / Clans / Families numbers ignore the text and the filters | 2 | reasoned |

"Known" baselines come from each unit's `without-unit.log` at build time. B07's, B08's and B08.1's were run on the stages before B19 revision 1. Revision 1 changed only how typing in the box behaves, which none of those three harnesses does.

## Why each reasoned case fails where it does

- **B19 baseline: the four entry checks added in revision 1.**
  - Without B19, Phase 14 hides its box while an entry is open. `typeInBox` cannot tap it and returns false. So `SB-TYPE-FROM-ENTRY-EVERY-LETTER-PHONE`, `-AT-TOP-PHONE`, `-KEEPS-FILTERS-PHONE` (its second half types from Katana's entry) and `-EVERY-LETTER-LAPTOP` fail.
  - `SB-TYPE-ON-LIST-AT-TOP-LAPTOP` is predicted to **hold**. On the list, Phase 14's own box sits at the top of the scroller. Playwright's click scrolls it into view, which brings the scroller to its top before the word is typed.
  - `SB-NOTHING-SAVED-PHONE` and both `SB-NO-ERRORS` checks hold, as in `without-unit.log`.
- **B19 disabled.** No bar is installed. B07's `build()` finds no bar and returns false, so it adds nothing and throws nothing; B08 and B08.1 sit in Phase 14.1's own row. B19's harness therefore sees what it sees on the baseline: the same 17.
- **B07 disabled.** No "Filters" button. B08's and B08.1's controls stay in Phase 14.1's row at the list's top. B07's harness fails what it fails on the baseline: the same 12. Its start, Home, nothing-saved and no-errors checks hold.
- **B07 no-focus-back.** Escape still closes the filters and still stops there, but focus is left on the hidden drop's control, not "Filters". Only `SBF-ESCAPE-CLOSES-PHONE` reads the focused element. The checks after it start with taps.
- **B08 disabled.** No "More filters" button and no box. The same 14 as the baseline. `MF-SKILL-NAMES-KEPT-PHONE`, nothing-saved and no-errors hold.
- **B08 no-count.** The button always reads "More filters". The checks that read its count fail: `MF-COMBINE-COUNT-PHONE`, `MF-SHUT-SHOWS-COUNT-PHONE` and `MF-ITEM-TYPE-PHONE`, the same three a build-time breakage of the count failed (`B08/qa/mutations.log`, `mut-b08-nocount`).
  - `MF-CLEAR-PHONE` holds: after Clear, the button is expected to read "More filters" anyway.
- **B08.1 disabled.** No All / Clans / Families buttons: the same 15 as the baseline.
- **B08.1 static-counts.** The buttons show the whole list's numbers. Only the two checks that expect them to follow a Clan filter (`CF-BUTTON-COUNTS-FOLLOW-PHONE`) or the text (`CF-TEXT-PHONE`) fail. A build-time breakage of the same kind failed the same two (`B08.1/qa/mutations.log`, `mut-cf-staticnumbers`).

## Counts pinned before full QA

- **Candidate: 7,797 checks in 228 leaves.** That is group 3's 7,720 in 224, plus B19 21, B07 17, B08 18 and B08.1 21 (`candidate-list.json`, `flat-suite-runner.js --list`).
- **Retained: 7,647 in 222 leaves.** The group is removed, which gives group 3 as live: group 3's units 76, plus group 3's retained 7,571. Equivalently, 7,720 less the two live-site leaves' 73 (`retained-list.json`).
- **Pinned counts:** the ten older harnesses B19 and B07 changed test-only are pinned in both runners at their own counts, with each listed exactly once: topbar 30, gift-ih 20, Search Focus on Close's two 15 and 12, Search 62, facets 44, and the three references harnesses 30, 32 and 40, flavour 19. Search Facets' dependency harness was already pinned, at 14.
- **4× CPU screen: 201 leaves.** G6's pattern picks 193 of this list, the four units' harnesses among them. The terms for Search's page, box, filters and bar add 8.

## How the removal is proved

The group removal (`test-removal-group.py`) proves these:

- all four units out gives group 3 as live, exactly;
- B07 and B08 each out alone, with the kept units' harnesses run in full; B08.1 is the last unit, so its own `test-removal.py` covers it;
- B19's remover refuses while B07 is present, and writes nothing. This is the declared dependency;
- B06.1 out with the group kept;
- all of Release 15a out with the group kept, the owner's decision 3. Every unit's harness runs in full on each of these.

The dependency check (`dependencies.py`) expects exit 0 for B07, B08 and B08.1. For B19 it expects exit 1, with every outside reference owned by B07's marker, `PART H PHASE 15.2.16`. A trial before the chain found 12 such references and passed 4/4 (`pre-run-dependencies.log`).

## Discovery

Discovery ran once on 6 December 2026 (18:07 to 18:15 UTC), after the predictions were committed and pushed (`01e0ec32`).

- **Evidence:** `variants-discover.log` and `variants-discover-099e5041/summary.json`.
- **All 14 cases matched every predicted id exactly.** Every reasoned prediction held, including `SB-TYPE-ON-LIST-AT-TOP-LAPTOP` holding on group 3 as live.
- **Counts:**
  - B19: baseline and disabled 4/21; no-capture 17/21, no-top 19/21, clears 20/21.
  - B07: baseline and disabled 5/17; no-focus-back 16/17.
  - B08: baseline and disabled 4/18; no-count 15/18.
  - B08.1: baseline and disabled 6/21; static-counts 19/21.
- **No correction was needed.** The qualification chain asserts every pin as written.
