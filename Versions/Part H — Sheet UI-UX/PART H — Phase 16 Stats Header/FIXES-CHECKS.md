# Phase 16 Stats Header Fixes Round Checklist

10 December 2026 (Claude). A mirror of the Claude Doc the owner fills in:
https://claude.ai/artifact/11ct6bkk2neFseQkf1zdij. The Doc is
the record; this file only mirrors it.

**Recorded 10 December 2026, from the owner's answers in the Doc:** every check run passed on both devices (33 and 37,
both optional, not run), no comments, and all four fixes accepted. The owner: "They all passed and I am happy to
accept and proceed." Checked on preview claude-p16-10 at commit `4c874169` (build `b8a059a8`).

This round covers the four fixes the owner approved on the fixes board
(<https://claude.ai/artifact/2vnsrCfsDyveSuPZvyBWZD>) after the device round: a bigger Armor TN shield, long names that
shrink to fit, Save moved into the ⋯ menu (a first blank sheet saves itself), and the 16.8 bonus line under the
Initiative row. Everything is in one preview, **claude-p16-10** (all of release 16a with the fixes). Compare it with
**claude-p16-8**, the device round's preview, which is left as it was. Mark each row Pass, Fail or Not run per device,
add comments as you go, then pick Accept, Revise or Remove for each fix. Test characters, as before (import each with
Import JSON on the Characters screen): **P16 Kuni Shugenja (dense).json** and **P16 Kakita Bushi (Initiative).json**.

## How to check

**Do check 30 first, before importing anything.** The preview's address is new, so it starts with no characters saved,
which is what check 30 needs. Rows marked (optional) can be left blank. On a row that names one device, mark the other
Not run.

| Fix | Preview | Compared with | Checks |
|---|---|---|---|
| Save in the ⋯ menu (new unit 16.10) | [claude-p16-10](https://claude-p16-10.l5r-character-sheet-creator.pages.dev/) | [claude-p16-8](https://claude-p16-8.l5r-character-sheet-creator.pages.dev/) | 30–33 |
| The Armor TN shield (16.1) | claude-p16-10 | claude-p16-8 | 34 |
| Long names (16.1) | claude-p16-10 | claude-p16-8 | 35–37 |
| The bonus line (16.8) | claude-p16-10 | claude-p16-8 | 38–39 |

## Save in the ⋯ menu (new unit 16.10)

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 30 | **First, with nothing imported:** tap Manage, type a name on Identity and wait two seconds. The 記 seal stamps by itself. Reload: the character is on the Characters screen. | Pass | Pass | |
| 31 | Save is no longer beside the name. Tap ⋯: Save is the first item, in Play and in Manage. Tap it: the seal stamps and the menu closes. | Pass | Pass | |
| 32 | Change something on a saved character and wait two seconds: the seal stamps by itself as the sheet saves. | Pass | Pass | |
| 33 | (optional) The rest of the ⋯ menu works as before (Save As a copy in Manage, Print, Export JSON, History). | Not run | Not run | |

**Decision:** Accept

## The Armor TN shield (16.1)

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 34 | The shield round Armor TN is larger. With a two-digit Armor TN (import the Kakita Bushi, or type 10 in Combat's Armor box) it is wider, with room on both sides of the number. Put Armor back: it narrows again. | Pass | Pass | |

**Decision:** Accept

## Long names (16.1)

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 35 | iPhone: rename the character "Hida Yakamo no Kazuhiro": the name gets a little smaller and fits on its line, with no "…". | Pass | Pass | |
| 36 | iPhone: a very long name ("Kakita Toshimoko no Doji Hayaku Yasurugi Hiroshi") gets smaller only to about three-quarters of its size, then ends in "…". A short name stays full size. | Pass | Pass | |
| 37 | (optional) iPhone: turn the phone sideways and back: the name fits itself again each time. | Not run | Not run | |

**Decision:** Accept

## The bonus line (16.8)

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 38 | Import the Kakita Bushi and open Combat, then Armor & TN. The Initiative box keeps its full width. Under its row: a small "ALWAYS ON" label, then one bonus per line, the name and amount in bold: "Kakita Bushi Technique +6: twice your Iaijutsu Rank (3), Core p.109" and "Polearms mastery +5: Round 1, with a polearm listed, Core p.142". | Pass | Pass | |
| 39 | Tick Combat active and press Next Round: the Polearms line goes and Kakita's stays. Roll Initiative: the preview lists the same bonuses. | Pass | Pass | |

**Decision:** Accept

## Comments

Anything that looks wrong, or a change you want on a Revise: write it here, in the Comments column, or comment on the
row.
