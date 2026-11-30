# Release 15b · B06 — The School in One Line

Group 3 (reference text), unit 1 of 5: the audit's B06, "Reduce repeated Clan and School prose".

- **Approved:** the group 3 board, cards `b06hint` ("The page’s instructions become one line, shown only in Manage", 15:59 UTC) and `b06school` ("The School’s details move behind an i at the end of its line", 16:00 UTC), each **Approve** on 30 November 2026, no notes. Records: [MOCKUP.md](<../G3 — Reference Text/MOCKUP.md>); board https://claude.ai/artifact/V2Kf2ryyYF54A85HoWN42j. The owner's word to build: "Build here".
- **Built:** 30 November 2026 (Claude), on branch `claude/release-15b-b06`, stacked on the group's mock-up branch (`claude/release-15b-g3-f04a51`), which sits on `main` `4dadac7c` (B18 live).
- **Not live.**

## What changes (screen only)

| Place | Before | With B06 |
|---|---|---|
| The Clan & School card's instruction, Manage | “Pick your Clan, Family, and School, then apply each — it fills in trait bonuses, starting Honor, starting Skills, and starting Outfit for you. Technique names are listed for reference only; check your rulebook (or sourcebook noted) for the exact rules text.” | “Choose, then Apply each. Apply fills in Traits, Honor, Skills and Outfit, and asks before it replaces anything.” |
| The same, Play | the same two sentences | none (the line shows only while the card's Apply School button does) |
| The School paragraph (184 px on a phone) | Benefit, Honor, Skills, Outfit, “Techniques (names only)”, any monk notes, the School's description and page | one line, “Kuni Shugenja — Benefit +1 Willpower · Honor 2.5”, with the sheet's ring i at its right end, read aloud “Kuni Shugenja information” |
| The i | — | opens the sheet's information window (the one the Ancestor i and the Combat i's open): the School as heading, the description's page under it, then Benefit, Honor, Skills, Outfit, Techniques, any monk notes and the description, word for word |

The line follows the School picked in Manage before Apply, as the paragraph did. **Unchanged:** the paragraph itself and the card's own instruction (left in the page and only hidden on screen, so print, the template PDF export and every reader of them see what they did); the pickers, the Apply buttons and their question (“Replace your School, …?”); the Affinity and Deficiency badges; the Ancestor section; saved characters.

## How it is built

- `src/sheet/209.99999999999999999997-feat-school-one-line.js` holds `SL15` and the switch `SCHOOL_ONE_LINE_ENABLED`. It adds the instruction line (`#sl15Hint`) after the card's own and marks the card's own (`.sl15-own-hint`); it adds the School line (`#sl15School`, with the i `#sl15Info`, the sheet's `.adv-config-info`) after the paragraph. The line is read from the paragraph as drawn each time 080's `renderSchoolInfo` rewrites it (a `MutationObserver` on `#cfs_schoolInfo` that writes only outside it). The instruction follows the card's Apply School button (an observer on the page's class and the button's attributes). The i calls the trunk's `populateInfoOverlay`. It names nothing of Phase 9.1 (Part H) or Phase 12 (Part K), so neither of their removers refuses while it is present. Marks the page `body.sl15-on`.
- `src/css/1159-school-one-line.css`, screen only: the card's own instruction and the paragraph hidden, the instruction line hidden while `[hidden]`, the School line's layout (a 44 px row, the paragraph's size and colour, the i at the right end).
- One guarded seam block, `school-one-line-seam`. Nothing is saved.

## Build

| Build | SHA-256 | Bytes |
|---|---|---|
| With B06 (this branch) | `96486d743b2688770aa03ddbcda7f81e4e9607d76d1bc709d2a1fd841a9e66f3` | 17,831,540 |
| B06 removed (B18.4, live) | `92dbe6531e6c386f197380a71bcfe3664c562b145970ee4edbd9bb28af713e82` | 17,822,452 |

## Light checks (30 November 2026)

- **Own harness** `qa/school-line-harness.js`: **14/14** (`qa/run-3.log`), ids pinned beforehand (`qa/expected-checks.json`). Run 1 (first version of the unit): 12/14, two recipe misses in the harness, not the unit: its print check assumed the card's paragraph prints (on paper the print sheet hides the instruction and Phase 11.1 hides the paragraph, so the check now compares the card's printed text with and without the unit's page class), and its monk check did not allow for the description's page moving to the window's heading, as approved. Run 2: 14/14. The unit was then changed so that no older remover names it (below), and run 3 is on that build. On the build without the unit (B18.4, live): **5/14** (`qa/without-unit.log`): the nine checks about the unit fail, the five guards pass.
- **Removal:** `qa/test-removal.py` **10/10** (`qa/removal.log`). Removing B06 rebuilds B18.4's live build exactly; B18.4 removed next gives B18.3's build exactly (`676f65bd…3ad6`); B18.4 removed with B06 kept verifies.
- **Dependencies:** exit 0 (`qa/dependencies.log`). No older remover names this unit's files (`qa/surface-hits.log`). The first version named Phase 9.1's `SCHOOLLORE9` and Phase 12's `pm12-play`, which would have made those two removers refuse while B06 is present; both were replaced (the description is read from the paragraph, the instruction follows the Apply button).
- **The layers it touches** (`qa/light/touched/`, group 3's runner over B18's frozen 218-leaf list, every leaf with the suite's two preloads): **19/19 harnesses, 1,139/1,139 checks** on this build: B18 35/35, B18.2 11/11, A04 35/35, the creation wizard 43/43, Phase 12 25/25, Phase 12.1 14/14, Ancestors 349/349, Clan and School Prices 45/45, Advanced Schools 196/196, Supplemental Advanced Schools 156/156, Missing Basic Schools 38/38, Export to PDF 33/33, School Flavour 19/19 and its dependency harness 23/23, the two Clan & School picker fixes 72/72 and 16/16, and the three Older School Choices harnesses 5/5, 4/4 and 20/20. None needed changing.
- **Removal chain registry:** B06 registered after B18.4. `qa/test-chain.py` runs 9/11: two tests fail the same way without B06's entry (unregistered fragments of older releases, and three older chain entries out of manifest order), so they are not this unit's; recorded as a follow-up in the group's records.
