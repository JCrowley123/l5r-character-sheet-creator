"""Phase 18 (Part H) deployment checks (starting equipment, release 18b with revision 1, on top of 18a), 18a's verify-live.py
with release 18b added (19 December 2026, Claude): each of the six 18b units (18.11 to 18.16) present in the deployed page
(found by its marker) adds its own harness (its count from its own pinned list), run with its own folder as the working
folder, as 18a's are. The seven older harnesses 18b changed (16.5's, 17.5's, 17.7's, B12.3's, B18's, A20's and Printed
Weapon Columns', made conditional and declared in Phase 18's README, "Older checks") are already run here at their full
counts, so they add nothing; nothing else changed. Before that, Phase 18 (Part H) deployment checks (starting equipment,
release 18a, on top of Phase 17's 17b), Phase 17's verify-live.py
with release 18a added (18 December 2026, Claude): each of the seven 18a units present in the deployed page (found by its
marker) adds its own harness (its count from its own pinned list), run with its own folder as the working folder, as Phase
17's are. The three older harnesses 18a changed (Phase 11.2.1's step list, Phase 11.2.2's and Release 15a A01's, made
conditional on unit 18.4 and declared in Phase 18's README) are already run here at their full counts, so they add nothing.
Phase 17's lists are read from Phase 17's own folder; nothing else changed. Before that, Phase 17 (Part H) deployment
checks (the Combat tab, release 17b, on top of 17a), 17a's verify-live.py with release 17b
added (16 December 2026, Claude): each of the four 17b units present in the deployed page (found by its marker) adds its own
harness (its count from its own pinned list), run as 17a's are. The six older harnesses 17b changed (declared in Phase 17's
README, "Checks in other phases' harnesses (release 17b, declared)") and the Unlucky harness corrected before chain 2 are
all already run here, so nothing else changed. Before that, Phase 17 (Part H) deployment checks (the Combat tab, release
17a, on top of Phase 16), Phase 16's verify-live.py with
Phase 17 added (13 December 2026, Claude): each of the ten units present in the deployed page (found by its marker) adds
its own harness (its count from its own pinned list), run with its own folder as the working folder; and the nine older
harnesses Phase 17 changed (declared in its README, "Checks in other phases' harnesses"), those not already run here,
with their counts from the qualification's candidate pins. Phase 16's lists are read from Phase 16's own folder;
nothing else changed. Before that, Phase 16 (Part H) deployment checks (the stats header, releases 16a and 16b, on top of B19.1), B19.1's verify-live.py
with Phase 16 added (11 December 2026, Claude): each of the ten units present in the deployed page (found by its marker)
adds its own harness (its count from its own pinned list), run with its own folder as the working folder; and the ten
older harnesses Phase 16 changed (declared in its README, "Checks in other phases' harnesses"), those not already run
here, with their counts from the qualification's candidate list. B19.1's lists and runner are read from B19.1's own
folder; nothing else changed. Before that, Release 15b B19.1 deployment checks (Search keeps up with typing, on top of group 5), group 5's verify-live.py with
B19.1 added (9 December 2026, Claude): its own harness (its count from its own pinned list), run with its own folder as the
working folder, and its light set (qa/light-unit-33ac9cd3.out: the suite harnesses that touch Search), the leaves not
already run here, through its own qa/light-run.cjs. Group 5's light list and runner are read from group 5's own folder;
nothing else changed. Before that, Release 15b group 5 deployment checks (B12 to B12.6, B13 and B13.1, on top of group 4), group 4's verify-live.py with
the nine units added (9 December 2026, Claude): each adds its own harness (its count from its own pinned list), run as group
5's qa/build/verify-preview.py runs it, and the group adds its light set (qa/light-g5.out: the suite harnesses that touch
the print, the footer, the tab bar's mon or the six screen sentences, plus Release 15a A03's), the leaves not already run
here, through the group's own qa/build/light-run.cjs. Group 4's lists and runner are read from group 4's own folder;
nothing else changed. Before that, Release 15b group 4 deployment checks (B19 revision 1, B07, B08 and B08.1, on top of group 3), group 3's verify-live.py
with the four units added (7 December 2026, Claude): each adds its own harness (its count from its own pinned list), run
as group 4's qa/verify-preview.py runs it, and the group adds its light set (qa/light-g4.out: the suite harnesses that
touch Search's page, plus Release 15a A03's), the leaves not already run here, through the group's own qa/light-run.cjs,
which gives each leaf the suite's preloads, folder and arguments; each counted once. Group 3's lists are read from group
3's own folder; nothing else changed. Before that, Release 15b group 3 deployment checks (B06, B10, B11, B11.1, B16 and B06.1 revision 1, on top of the B18 group), the B18
group's verify-live.py with the six units added (4 December 2026, Claude): each adds its own harness (its count from its own
pinned list) and the retained harnesses its light run touched (each unit's qa/light/touched/summary.json; B06.1's from its
light-touched-r1.out), and B06.1 adds Release 15a A03's harness, which follows it; each counted once. The B18 group's lists
are read from its own folder; nothing else changed. Before that, Release 15b B18 group deployment checks (B18, B18.1, B18.2,
B18.3 and B18.4, on top of group 2), group 2's verify-live.py
with the five units added (29 November 2026, Claude): each adds its own harness (its count from its own pinned list), and B18
adds the older harnesses the group made follow it, as qa/verify-preview.py runs them, each counted once; group 2's lists are
read from group 2's own folder; nothing else changed. Before that, Release 15b group 2 deployment checks (B01, B03, B05 and B09, on top of group 1), group 1's verify-live.py with this group's
four units added (24 November 2026, Claude): each adds its own harness and the layers its light checks ran (qa/light/<unit>-touched/
summary.json for round 1, and round 2's union run qa/light/r2-touched/ under B01), each counted once; group 1's lists are read
from group 1's own folder; nothing else changed. Before that, Release 15b group 1 deployment checks (A14, B04, B14 and B17, on
top of Release 15a), G6's verify-live.py with the group's
four units added (23 November 2026, Claude): each adds its own harness and the layers its light check ran
(qa/light/<unit>-touched/summary.json; B17's from its second run, on the fixed build), each counted once; nothing else
changed. Before that, Release 15a group G6 deployment checks (A19 revision 1, A20 and A19.1, on top of G5's A08 and the automatic-entries group's AE1, AE2, AE3, G4's A09, A10, A10.1,
A17, G3's 8b.1-UI-01, -02, -03, G2's A05, A06, A07, A11, A04.1 and G1's A04, A15, A16, A03.1): the automatic-entries group's
verify-live.py with A08 added (18 November 2026, Claude), then G5's with A19, A20 and A19.1 added (19 November 2026, Claude):
each adds its own harness and the layers its light check ran (qa/light/<unit>/summary.json), each counted once; nothing else changed. A08 adds its own harness and the twelve layers its light
check ran (qa/light/a08-touched-run.log), each counted once. A17 adds the splash layer's harness, run on the downloaded page and site
folder without the fast-splash preload, as the suite's service-worker leaf runs it. A03's 23 harnesses always run; each unit present
in the deployed page (found by its marker) adds its own harness and those of the layers it touches. --local verifies the committed
package without changing the live source; --url=<site> checks a hosted preview instead of production; --files-only compares the seven
files and runs no harness. Feature failures are never retried; only deployment propagation is polled."""
from pathlib import Path
import datetime, hashlib, json, re, shutil, subprocess, sys, tempfile, time, urllib.request

QA = Path(__file__).resolve().parent
V = next(d for d in QA.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file())
F = V / 'Part F — Cross-Platform Delivery'
SOURCE = F / 'PART F — Phase 0 Source Reorganization for Maintainability/l5r-character-sheet.html'
PWA = F / 'PART F — Phase 0.6 Installable Web App'
URL = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--url=')), 'https://l5r-character-sheet-creator.pages.dev/')
FILES_ONLY = '--files-only' in sys.argv
LOCAL = '--local' in sys.argv
LOCAL_FILES = {}
# --ref=<branch> compares a preview with that branch's committed build (default HEAD), so one checkout checks every
# stacked branch's preview.
REF = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--ref=')), 'HEAD')
PREVIEW = re.sub(r'^https?://|\.l5r-character-sheet-creator\.pages\.dev/?$', '', URL).strip('/')
OUT = QA / ('local' if LOCAL else 'live' if URL == 'https://l5r-character-sheet-creator.pages.dev/' else 'hosted-preview/' + PREVIEW)
NODE = shutil.which('node') or r'C:\Program Files\nodejs\node.exe'
R15B = V / 'Part H — Sheet UI-UX' / 'PART H — Phase 15 Implementation' / 'Release 15b'   # Release 15b/
B191QA = R15B / 'B19.1 — Search Keeps Up with Typing' / 'qa'   # B19.1's own harness, light list and runner
P16 = V / 'Part H — Sheet UI-UX' / 'PART H — Phase 16 Stats Header'   # Phase 16's folder
P17 = V / 'Part H — Sheet UI-UX' / 'PART H — Phase 17 Combat Tab Actions and Wounds'   # Phase 17's folder
P18 = QA.parent                                           # Phase 18's folder
G4QA = R15B / 'G4 — Search Controls' / 'qa'               # group 4's own lists and light runner
R15A = R15B.parent / 'Release 15a'                        # Release 15a/
A03 = R15A / 'A03 — Top-Aligned Columns and Compact Skill Cards' / 'qa'
B18QA = R15B / 'B18 — One Name per Button Job' / 'qa'          # the B18 group's own lists
# Each G1 unit: its marker, and its own harness plus the harnesses of the layers it touches, with their pinned counts.
UNITS = [('A04', 'PART H PHASE 15.1.4'), ('A15', 'PART H PHASE 15.1.15'), ('A16', 'PART H PHASE 15.1.16'), ('A03.1', 'PART H PHASE 15.1.3.1'),
         ('A05', 'PART H PHASE 15.1.5'), ('A06', 'PART H PHASE 15.1.6'), ('A07', 'PART H PHASE 15.1.7'), ('A11', 'PART H PHASE 15.1.11'),
         ('A04.1', 'PART H PHASE 15.1.4.1'),
         ('8b.1-UI-01', 'PART H PHASE 15.1.21'), ('8b.1-UI-02', 'PART H PHASE 15.1.22'), ('8b.1-UI-03', 'PART H PHASE 15.1.23'),
         ('A09', 'PART H PHASE 15.1.24'), ('A10', 'PART H PHASE 15.1.25'), ('A10.1', 'PART H PHASE 15.1.26'), ('A17', 'PART H PHASE 15.1.27'),
         ('AE1', 'PART H PHASE 15.1.28'), ('AE2', 'PART H PHASE 15.1.29'), ('AE3', 'PART H PHASE 15.1.30'),
         ('A08', 'PART H PHASE 15.1.31'), ('A19', 'PART H PHASE 15.1.33'), ('A20', 'PART H PHASE 15.1.34'), ('A19.1', 'PART H PHASE 15.1.35'),
         ('A14', 'PART H PHASE 15.2.1'), ('B04', 'PART H PHASE 15.2.3'), ('B14', 'PART H PHASE 15.2.4'), ('B17', 'PART H PHASE 15.2.5'),
         ('B01', 'PART H PHASE 15.2.6'), ('B03', 'PART H PHASE 15.2.7'), ('B05', 'PART H PHASE 15.2.8'), ('B09', 'PART H PHASE 15.2.9'),
         ('B18', 'PART H PHASE 15.2.10'), ('B18.1', 'PART H PHASE 15.2.10.1'), ('B18.2', 'PART H PHASE 15.2.10.2'),
         ('B18.3', 'PART H PHASE 15.2.10.3'), ('B18.4', 'PART H PHASE 15.2.10.4'),
         ('B06', 'PART H PHASE 15.2.11'), ('B10', 'PART H PHASE 15.2.12'), ('B11', 'PART H PHASE 15.2.13'),
         ('B11.1', 'PART H PHASE 15.2.13.1'), ('B16', 'PART H PHASE 15.2.14'), ('B06.1', 'PART H PHASE 15.2.11.1'),
         ('B19', 'PART H PHASE 15.2.15'), ('B07', 'PART H PHASE 15.2.16'), ('B08', 'PART H PHASE 15.2.17'),
         ('B08.1', 'PART H PHASE 15.2.17.1'),
         ('B12', 'PART H PHASE 15.2.18'), ('B12.1', 'PART H PHASE 15.2.19'), ('B12.2', 'PART H PHASE 15.2.20'),
         ('B12.3', 'PART H PHASE 15.2.21'), ('B12.4', 'PART H PHASE 15.2.22'), ('B12.5', 'PART H PHASE 15.2.23'),
         ('B12.6', 'PART H PHASE 15.2.24'), ('B13', 'PART H PHASE 15.2.25'), ('B13.1', 'PART H PHASE 15.2.26'),
         ('B19.1', 'PART H PHASE 15.2.15.1'),
         ('16.1', 'PART H PHASE 16.1'), ('16.2', 'PART H PHASE 16.2'), ('16.3', 'PART H PHASE 16.3'), ('16.4', 'PART H PHASE 16.4'),
         ('16.5', 'PART H PHASE 16.5'), ('16.6', 'PART H PHASE 16.6'), ('16.7', 'PART H PHASE 16.7'), ('16.8', 'PART H PHASE 16.8'),
         ('16.10', 'PART H PHASE 16.10'), ('16.9', 'PART H PHASE 16.9'),
         ('17.1', 'PART H PHASE 17.1'), ('17.2', 'PART H PHASE 17.2'), ('17.3', 'PART H PHASE 17.3'), ('17.4', 'PART H PHASE 17.4'),
         ('17.5', 'PART H PHASE 17.5'), ('17.6', 'PART H PHASE 17.6'), ('17.7', 'PART H PHASE 17.7'), ('17.8', 'PART H PHASE 17.8'),
         ('17.9', 'PART H PHASE 17.9'), ('17.10', 'PART H PHASE 17.10'),
         ('17.11', 'PART H PHASE 17.11'), ('17.12', 'PART H PHASE 17.12'), ('17.13', 'PART H PHASE 17.13'),
         ('17.14', 'PART H PHASE 17.14'),
         ('18.1', 'PART H PHASE 18.1'), ('18.2', 'PART H PHASE 18.2'), ('18.3', 'PART H PHASE 18.3'), ('18.4', 'PART H PHASE 18.4'),
         ('18.5', 'PART H PHASE 18.5'), ('18.6', 'PART H PHASE 18.6'), ('18.7', 'PART H PHASE 18.7'),
         ('18.11', 'PART H PHASE 18.11'), ('18.12', 'PART H PHASE 18.12'), ('18.13', 'PART H PHASE 18.13'),
         ('18.14', 'PART H PHASE 18.14'), ('18.15', 'PART H PHASE 18.15'), ('18.16', 'PART H PHASE 18.16')]
TOUCHED = {
    'A04': [(R15A / 'A04 — One Information Pattern/qa/info-pattern-harness.js', 35),
            (V / 'PART I — Phase 4.5.4 Configuration UX Pass/qa/adv-config-ux-harness.js', 28),
            (V / 'PART I — Phase 4.5.14 Darling of the Court and Servant/qa/court-servant-harness.js', 225),
            (V / 'PART I — Phase 4.5.36 Weakness and the Curse of Hotei/qa/weakness-hotei-harness.js', 45),
            (V / 'BUGFIX — Hotei Where the Sheet Spends Void/qa/hotei-auto-harness.js', 16),
            (V / 'PART I — Phase 4.5.11 Seven Fortunes Curse/qa/disadv-fortune-harness.js', 74)],
    'A15': [(R15A / 'A15 — Court Badges/qa/court-badges-harness.js', 33),
            (V / 'PART I — Phase 4.5.14 Darling of the Court and Servant/qa/court-servant-harness.js', 225),
            (V / 'PART K — Phase 12.5 Play Mode Advantages and Disadvantages/qa/advantages-harness.js', 212),
            (V / 'PART K — Phase 12 Play and Management Modes/qa/modes-harness.js', 25),
            (V / 'Part H — Sheet UI-UX/PART H — Phase 9 Clan-Themed Look/qa/clan-theming-harness.js', 17)],
    'A16': [(R15A / 'A16 — No Bottom i in the Seven Pickers/qa/picker-info-harness.js', 50),
            (V / 'PART I — Phase 4.5.21 Seven Fortunes Blessing/qa/fortune-blessing-harness.js', 77),
            (V / 'PART I — Phase 4.5.23 Dark Paragon/qa/dark-paragon-harness.js', 67),
            (V / 'PART I — Phase 4.5.18 Paragon/qa/paragon-harness.js', 80),
            (V / 'PART I — Phase 4.5.19 Soul of Artistry/qa/soul-artistry-harness.js', 92),
            (V / 'PART I — Phase 4.5.24 Touch of the Spirit Realms/qa/spirit-realms-harness.js', 50),
            (V / 'PART I — Phase 4.5.20 Void Versatility/qa/void-versatility-harness.js', 66)],
    'A03.1': [(R15A / 'A03.1 — Masteries in the Skill Information/qa/skill-masteries-harness.js', 19),
              (V / 'BUGFIX — Skill Traits/qa/skill-traits-harness.js', 38)],
    'A05': [(R15A / 'A05 — Missing Limb Picker/qa/limb-picker-harness.js', 22),
            (V / 'PART I — Phase 4.5.31 Checks and Conditions/qa/checks-conditions-harness.js', 101),
            (V / 'PART K — Phase 12.5 Play Mode Advantages and Disadvantages/qa/advantages-harness.js', 212)],
    'A06': [(R15A / 'A06 — Grant Actions and Their State/qa/grant-actions-harness.js', 20),
            (V / 'PART I — Phase 4.5.17 Wealthy Koku Grant/qa/wealthy-grant-harness.js', 87),
            (V / 'PART I — Phase 4.5.40 Supplement Identity and Outfit/qa/identity-outfit-harness.js', 21)],
    'A07': [(R15A / 'A07 — The Moon Row/qa/moon-row-harness.js', 26),
            (V / 'BUGFIX — Moon Curse Full Moon/qa/moon-harness.js', 17),
            (V / 'BUGFIX — Moon Resist Label/qa/moon-label-harness.js', 5)],
    'A11': [(R15A / 'A11 — Explanatory Text Gaps and One Left Edge/qa/text-edges-harness.js', 22),
            (V / 'PART K — Phase 12 Play and Management Modes/qa/modes-harness.js', 25),
            (V / 'PART K — Phase 12.2 Play Mode Identity/qa/identity-harness.js', 17),
            (V / 'PART I — Phase 4.5.32 Damage, Sessions and XP/qa/damage-sessions-xp-harness.js', 69)],
    'A04.1': [(R15A / 'A04.1 — One Way to Show Choices in Pickers/qa/inline-rules-harness.js', 56),
              (V / 'PART I — Phase 4.5.21 Seven Fortunes Blessing/qa/fortune-blessing-harness.js', 77),
              (V / 'PART I — Phase 4.5.2 Disadvantages/qa/disadv-config-harness.js', 163),
              (V / 'PART I — Phase 4.5.10 Cursed by the Realm/qa/disadv-realm-harness.js', 62),
              (V / 'PART I — Phase 4.5.11 Seven Fortunes Curse/qa/disadv-fortune-harness.js', 74),
              (V / 'PART I — Phase 4.5.22 Naishou Citizen/qa/naishou-citizen-harness.js', 36),
              (V / 'PART I — Phase 4.5.4 Configuration UX Pass/qa/adv-config-ux-harness.js', 28)],
    '8b.1-UI-01': [(R15A / '8b.1-UI-01 — Starting-Spell Review and Its Actions/qa/spell-review-harness.js', 32),
                   (V / 'BUGFIX — Older School Choices/qa/older-review-harness.js', 20),
                   (V / 'PART K — Phase 11.2.5 School Choices from the Character Check/qa/school-choices-harness.js', 30)],
    '8b.1-UI-02': [(R15A / '8b.1-UI-02 — Readable Spell Name and School Tag/qa/spell-name-harness.js', 28),
                   (V / 'PART K — Phase 12.6 Play Mode Techniques/qa/techniques-harness.js', 16),
                   (V / 'Part J — Data Integrity & Validation/PART J — Phase 8 Why Cant I Cast This/qa/casting-diagnostics-harness.js', 36)],
    '8b.1-UI-03': [(R15A / '8b.1-UI-03 — Remove Apart from Memorised/qa/spell-remove-harness.js', 34),
                   (V / 'PART K — Phase 12.5 Play Mode Advantages and Disadvantages/qa/advantages-harness.js', 212),
                   (V / 'PART I — Phase 4.5.2 Disadvantages/qa/disadv-config-harness.js', 163)],
    'A09': [(R15A / 'A09 — Phone Text Entry and Repeated Taps/qa/phone-text-entry-harness.js', 20),
            (V / 'BUGFIX — Characteristic Card Editing/qa/card-editing-harness.js', 46),
            (V / 'BUGFIX — Compact Characteristic Controls/qa/compact-points-harness.js', 33),
            (V / 'PART K — Phase 12.2 Play Mode Identity/qa/identity-harness.js', 17)],
    'A10': [(R15A / 'A10 — Cross-Page Actions Move Focus/qa/cross-page-focus-harness.js', 23),
            (V / 'BUGFIX — Advanced Schools Pointer/qa/school-pointer-harness.js', 12),
            (V / 'BUGFIX — Compact Advanced Schools Button/qa/school-button-harness.js', 9),
            (V / 'PART I — Phase 4.7 Advanced Schools/qa/advanced-schools-harness.js', 196),
            (V / 'BUGFIX — Screen Focus from the App Bar/qa/screen-focus-harness.js', 11)],
    'A10.1': [(R15A / 'A10.1 — The Page Ring Only for the Keyboard/qa/keyboard-page-ring-harness.js', 16),
              (V / 'BUGFIX — Search Focus on Close/qa/search-focus-harness.js', 12),
              (V / 'BUGFIX — Screen Focus from the App Bar/qa/screen-focus-harness.js', 11)],
    'A17': [(R15A / 'A17 — The Splash Fills the Screen/qa/splash-fill-harness.js', 25)],
    # The automatic-entries group: each unit's own harness and the layers its preview checks ran (verify-preview.py).
    'AE1': [(R15A / 'AE1 — Sense for the Yogo Wardmaster/qa/yogo-given-spells-harness.js', 13),
            (V / 'PART K — Phase 11.2.4 Wizard Starting Spells for Every School/qa/wizard5-harness.js', 71),
            (V / 'PART K — Phase 11.2.5 School Choices from the Character Check/qa/school-choices-harness.js', 30)],
    'AE2': [(R15A / 'AE2 — Given Spells Credited on Opening/qa/given-spells-harness.js', 21),
            (V / 'BUGFIX — Older School Choices/qa/older-review-harness.js', 20),
            (V / 'PART K — Phase 11.2.5 School Choices from the Character Check/qa/review-regression-harness.js', 6),
            (V / 'PART K — Phase 11 Characters List and Save Model/qa/characters-harness.js', 70),
            (V / 'Part J — Data Integrity & Validation/PART J — Phase 7 Save Format and Migration/qa/save-format-harness.js', 45),
            (V / 'BUGFIX — Clan and School Pickers Follow the Character/qa/cfs-sync-harness.js', 72)],
    'AE3': [(R15A / 'AE3 — No XP Box or Remove on Automatic Entries/qa/automatic-entry-controls-harness.js', 20),
            (R15A / '8b.1-UI-03 — Remove Apart from Memorised/qa/spell-remove-harness.js', 34),
            (V / 'PART K — Phase 12.6 Play Mode Techniques/qa/techniques-harness.js', 16)],
    # G5: A08's own harness and the layers its light check ran.
    'A08': [(R15A / 'A08 — One Undo for Quick Taps/qa/quick-tap-undo-harness.js', 21),
            (R15A / 'A09 — Phone Text Entry and Repeated Taps/qa/phone-text-entry-harness.js', 20),
            (V / 'BUGFIX — Undone Change Not Unsaved Work/qa/undone-change-harness.js', 6),
            (V / 'Part J — Data Integrity & Validation/PART J — Phase 7.1 Audit Log/qa/audit-harness.js', 17),
            (V / 'BUGFIX — Characteristic Card Editing/qa/card-editing-harness.js', 46),
            (V / 'PART K — Phase 11 Characters List and Save Model/qa/characters-harness.js', 70),
            (V / 'PART K — Phase 12 Play and Management Modes/qa/modes-harness.js', 25),
            (V / 'Part J — Data Integrity & Validation/PART J — Phase 7 Save Format and Migration/qa/save-format-harness.js', 45),
            (V / 'BUGFIX — Social Rank and Points/qa/social-rank-points-harness.js', 30),
            (V / 'BUGFIX — Taint Points and Growth/qa/taint-harness.js', 26),
            (V / 'BUGFIX — Imperial Scion Shared Status/qa/scion-harness.js', 12),
            (V / 'BUGFIX — Honour Resistance Bonus/qa/honour-harness.js', 20),
            (V / 'BUGFIX — Compact Characteristic Controls/qa/compact-points-harness.js', 33)],
    # G6: each unit's own harness and the layers its light check ran (A19's revision 1 run, A20's final run, A19.1's).
    'A19': [(R15A / 'A19 — Undo the Last Void Spend/qa/void-spend-undo-harness.js', 25),
            (R15A / 'A08 — One Undo for Quick Taps/qa/quick-tap-undo-harness.js', 21),
            (R15A / 'A07 — The Moon Row/qa/moon-row-harness.js', 26),
            (V / 'BUGFIX — After-Preview Refund/qa/refund-harness.js', 9),
            (V / 'BUGFIX — Moon Curse Full Moon/qa/moon-harness.js', 17),
            (V / 'BUGFIX — Void Raise Not on Initiative/qa/void-raise-harness.js', 12),
            (V / 'BUGFIX — Hotei Where the Sheet Spends Void/qa/hotei-auto-harness.js', 16),
            (V / 'BUGFIX — Ancestor Gifts Used and Favour/qa/ancestor-gifts-harness.js', 12),
            (V / 'Part G — Combat & Roll Engine/PART G — Phase 1.5 Roll Pipeline Consolidation/qa/roll-pipeline-baseline.js', 35),
            (V / 'Part G — Combat & Roll Engine/PART G — Phase 3 Smart Roll Preview/qa/roll-preview-harness.js', 50),
            (V / 'Part G — Combat & Roll Engine/PART G — Phase 4 Explain This Roll/qa/roll-breakdown-harness.js', 22),
            (V / 'Part H — Sheet UI-UX/PART H — Phase 1.6 Combat Tab Streamlining/qa/wound-bar-harness.js', 23),
            (V / 'Part H — Sheet UI-UX/PART H — Phase 2 Quick-Access Sidebar/qa/quick-access-sidebar-harness.js', 19),
            (V / 'PART I — Phase 4.5.20 Void Versatility/qa/void-versatility-harness.js', 66),
            (V / 'PART I — Phase 4.5.23 Dark Paragon/qa/dark-paragon-harness.js', 67),
            (V / 'PART K — Phase 11 Characters List and Save Model/qa/characters-harness.js', 70),
            (V / 'PART K — Phase 12 Play and Management Modes/qa/modes-harness.js', 25),
            (V / 'PART K — Phase 12.7 Play Mode Combat/qa/combat-harness.js', 55),
            (V / 'Part J — Data Integrity & Validation/PART J — Phase 7 Save Format and Migration/qa/save-format-harness.js', 45),
            (V / 'PART I — Phase 4.8 Ancestors/qa/ancestors-harness.js', 349),
            (V / 'BUGFIX — Ancestor Corrections (Void Offer, Info Button, Clan Picker)/qa/ancfix-harness.js', 28),
            (V / 'PART I — Phase 4.5.29 Wound Entries/qa/wound-entries-harness.js', 45),
            (V / 'PART I — Phase 4.5.31 Checks and Conditions/qa/checks-conditions-harness.js', 101),
            (V / 'PART I — Phase 4.5.33 Void and Initiative Entries/qa/void-initiative-harness.js', 44),
            (V / 'PART I — Phase 4.5.36 Weakness and the Curse of Hotei/qa/weakness-hotei-harness.js', 45),
            (V / 'BUGFIX — Roll Preview Opens at the Top/qa/roll-preview-top-harness.js', 10),
            (V / 'BUGFIX — Void Card Reasons on a Phone/qa/void-reasons-harness.js', 14)],
    'A20': [(R15A / 'A20 — A Trait for One Skill Roll/qa/skill-trait-choice-harness.js', 18),
            (R15A / 'A08 — One Undo for Quick Taps/qa/quick-tap-undo-harness.js', 21),
            (R15A / 'A03 — Top-Aligned Columns and Compact Skill Cards/qa/compact-skills-harness.js', 37),
            (V / 'BUGFIX — After-Preview Refund/qa/refund-harness.js', 9),
            (V / 'BUGFIX — Empty Quiver Rolls On/qa/quiver-harness.js', 8),
            (V / 'PART I — Phase 4.5 Modal-Configured Advantages-Disadvantages/qa/adv-config-harness.js', 51),
            (V / 'PART I — Phase 4.5 Modal-Configured Advantages-Disadvantages/qa/adv-config-expansion-harness.js', 48),
            (V / 'PART I — Phase 4.5.2 Disadvantages/qa/disadv-config-harness.js', 163),
            (V / 'Part G — Combat & Roll Engine/PART G — Phase 1.5 Roll Pipeline Consolidation/qa/roll-pipeline-baseline.js', 35),
            (V / 'Part G — Combat & Roll Engine/PART G — Phase 3 Smart Roll Preview/qa/roll-preview-harness.js', 50),
            (V / 'Part G — Combat & Roll Engine/PART G — Phase 4 Explain This Roll/qa/roll-breakdown-harness.js', 22),
            (V / 'PART I — Phase 4.5.7 Unlucky/qa/disadv-unlucky-harness.js', 32),
            (V / 'PART I — Phase 4.5.8 Dependant and Wrath of the Kami/qa/disadv-dependant-wrath-harness.js', 55),
            (V / 'PART I — Phase 4.5.9 Doubt/qa/disadv-doubt-harness.js', 38),
            (V / 'PART I — Phase 4.5.10 Cursed by the Realm/qa/disadv-realm-harness.js', 62),
            (V / 'PART I — Phase 4.5.11 Seven Fortunes Curse/qa/disadv-fortune-harness.js', 74),
            (V / 'PART I — Phase 4.5.12 Seven Fortunes Curse Bishamon/qa/disadv-bishamon-harness.js', 51),
            (V / 'BUGFIX — Negative Roll Modifier Display/qa/negative-roll-modifier-harness.js', 12),
            (V / 'PART I — Phase 4.5.15 Roll Declaration Registry/qa/roll-declarations-harness.js', 53),
            (V / 'PART I — Phase 4.5.20 Void Versatility/qa/void-versatility-harness.js', 66),
            (V / 'PART I — Phase 4.5.21 Seven Fortunes Blessing/qa/fortune-blessing-harness.js', 77),
            (V / 'PART I — Phase 4.5.23 Dark Paragon/qa/dark-paragon-harness.js', 67),
            (V / 'PART I — Phase 4.5.24 Touch of the Spirit Realms/qa/spirit-realms-harness.js', 50),
            (V / 'BUGFIX — Apply School Skill Rows/qa/school-skill-rows-harness.js', 37),
            (V / 'PART K — Phase 12.4 Play Mode Skills/qa/skills-harness.js', 17),
            (V / 'BUGFIX — Rank 0 Skill Rolls Explode/qa/rank-zero-harness.js', 19),
            (V / 'PART I — Phase 4.5.26 Dice Rolling Entries/qa/dice-entries-harness.js', 110),
            (V / 'PART I — Phase 4.5.27 Situational Roll Entries/qa/situational-entries-harness.js', 117),
            (V / 'PART I — Phase 4.5.28 Situational Entry Buttons and Gates/qa/situational-buttons-harness.js', 71),
            (V / 'PART I — Phase 4.5.30 Automatic Roll Entries/qa/automatic-entries-harness.js', 41),
            (V / 'BUGFIX — Skill Traits/qa/skill-traits-harness.js', 38),
            (V / 'PART I — Phase 4.5.36 Weakness and the Curse of Hotei/qa/weakness-hotei-harness.js', 45),
            (V / 'BUGFIX — Roll Preview Opens at the Top/qa/roll-preview-top-harness.js', 10),
            (V / 'BUGFIX — Honour Resistance Bonus/qa/honour-harness.js', 20)],
    'A19.1': [(R15A / 'A19.1 — The Damage Row Fits a Phone/qa/damage-row-harness.js', 9),
            (R15A / 'A07 — The Moon Row/qa/moon-row-harness.js', 26),
            (V / 'BUGFIX — Moon Curse Full Moon/qa/moon-harness.js', 17),
            (V / 'BUGFIX — Hotei Where the Sheet Spends Void/qa/hotei-auto-harness.js', 16),
            (V / 'Part H — Sheet UI-UX/PART H — Phase 1.6 Combat Tab Streamlining/qa/wound-bar-harness.js', 23),
            (V / 'Part H — Sheet UI-UX/PART H — Phase 2 Quick-Access Sidebar/qa/quick-access-sidebar-harness.js', 19),
            (V / 'PART K — Phase 12 Play and Management Modes/qa/modes-harness.js', 25),
            (V / 'PART K — Phase 12.7 Play Mode Combat/qa/combat-harness.js', 55),
            (V / 'PART I — Phase 4.5.33 Void and Initiative Entries/qa/void-initiative-harness.js', 44),
            (V / 'PART I — Phase 4.5.36 Weakness and the Curse of Hotei/qa/weakness-hotei-harness.js', 45),
            (V / 'BUGFIX — Void Card Reasons on a Phone/qa/void-reasons-harness.js', 14)],
}
# Release 15b group 1: each unit's own harness and the layers its light check ran, read from its light summary (in group 1's folder).
G1QA = R15B / 'G1 — Totals and Their Breakdowns' / 'qa'
def _light(name, qa=G1QA):
    return [(V / row['harness'], row['total']) for row in json.load(open(qa / 'light' / name / 'summary.json', encoding='utf-8'))['rows']]
TOUCHED['A14'] = [(R15B / 'A14 — One Net Wound Penalty/qa/net-wound-harness.js', 17)] + _light('a14-touched')
TOUCHED['B04'] = [(R15B / 'B04 — One Armor TN Breakdown/qa/armor-tn-harness.js', 12)] + _light('b04-touched')
TOUCHED['B14'] = [(R15B / "B14 — Jigoku's Total, Then Its Arithmetic/qa/jigoku-total-harness.js", 10)] + _light('b14-touched')
TOUCHED['B17'] = [(R15B / 'B17 — One Row for Kharmic Tie/qa/kharmic-row-harness.js', 13)] + _light('b17-touched-2')
# Release 15b group 2: the same, from group 2's folder; round 2's union run (every layer the group touches) is listed under B01.
G2QA = R15B / 'G2 — Action Labels and Wording' / 'qa'
TOUCHED['B01'] = [(R15B / 'B01 — Check Buttons Named for What They Do/qa/check-names-harness.js', 23)] + _light('b01-touched', G2QA) + _light('r2-touched', G2QA)
TOUCHED['B03'] = [(R15B / 'B03 — Lead an Ally/qa/lead-an-ally-harness.js', 15)] + _light('b03-touched', G2QA)
TOUCHED['B05'] = [(R15B / 'B05 — You Remain in Control/qa/remain-in-control-harness.js', 10)] + _light('b05-touched', G2QA)
TOUCHED['B09'] = [(R15B / 'B09 — Skill Picker Traits from the Final List/qa/picker-traits-harness.js', 9)] + _light('b09-touched', G2QA)
# The B18 group: each unit's own harness, its count read from its own pinned list; under B18, the older harnesses the group
# made follow it (B18's qa/light/changed-on-b18/ and B18.1's Dark Paragon run), as qa/verify-preview.py runs them.
B18_HARNESS = {'B18': B18QA / 'button-names-harness.js',
               'B18.1': R15B / 'B18.1 — One Size for Reset/qa/reset-size-harness.js',
               'B18.2': R15B / 'B18.2 — The i at the End of Its Row/qa/info-row-end-harness.js',
               'B18.3': R15B / 'B18.3 — Luck Without Its i/qa/luck-without-i-harness.js',
               'B18.4': R15B / 'B18.4 — One Look for Rank Windows/qa/rank-windows-harness.js'}
B18_FOLLOWERS = {}
for _summary in (B18QA / 'light' / 'changed-on-b18' / 'summary.json', R15B / 'B18.1 — One Size for Reset/qa/light/dp-and-facets-on-b181/summary.json'):
    for _row in json.load(open(_summary, encoding='utf-8')):
        if _row and _row.get('total') and 'facets-harness' not in _row['file'] and 'Template PDF' not in _row['file']:
            B18_FOLLOWERS[V.parent / _row['file'].replace(chr(92), '/')] = _row['total']
for _unit, _harness in B18_HARNESS.items():
    TOUCHED[_unit] = [(_harness, len(json.load(open(_harness.parent / 'expected-checks.json', encoding='utf-8'))['checks']))]
TOUCHED['B18'] += sorted(B18_FOLLOWERS.items(), key=lambda kv: str(kv[0]))
# Release 15b group 3: each unit's own harness (count from its pinned list) and the retained harnesses its light run touched.
G3_HARNESS = {'B06': R15B / 'B06 — The School in One Line/qa/school-line-harness.js',
              'B10': R15B / 'B10 — Old Spell Names Kept for Search Only/qa/old-names-harness.js',
              'B11': R15B / 'B11 — Blackmail on Four Different People/qa/blackmail-words-harness.js',
              'B11.1': R15B / 'B11.1 — Every Counted Requirement in Search/qa/counted-requirements-harness.js',
              'B16': R15B / 'B16 — One Link for a Page Range/qa/page-range-harness.js',
              'B06.1': R15B / "B06.1 — The Clan Picker in Line and the Badges' Ring i/qa/line-ring-harness.js"}
for _unit, _harness in G3_HARNESS.items():
    TOUCHED[_unit] = [(_harness, len(json.load(open(_harness.parent / 'expected-checks.json', encoding='utf-8'))['checks']))]
    _summary = _harness.parent / 'light' / 'touched' / 'summary.json'
    if _summary.is_file():
        TOUCHED[_unit] += [(V / _row['harness'], _row['total']) for _row in json.load(open(_summary, encoding='utf-8'))['rows']]
_out = (G3_HARNESS['B06.1'].parent / 'light-touched-r1.out').read_text(encoding='utf-8')
TOUCHED['B06.1'] += [(V / _m[2], int(_m[1])) for _m in re.findall(r'^OK +(\d+)/(\1) +(.+?) +\(\d+ s\)$', _out, re.M)]
TOUCHED['B06.1'].append((A03 / 'compact-skills-harness.js', 37))   # follows B06.1 (group 3's qualification)
# Release 15b group 4: each unit's own harness (count from its pinned list), run with its own folder as the working folder,
# as group 4's verify-preview.py runs it; and the group's light set, as its light runs gave it (qa/light-g4.out), the leaves
# whose harness is not already run above, through the group's own light-run.cjs (the suite's preloads, folder and arguments).
G4_HARNESS = {'B19': R15B / "B19 — Search's Bar at the Top/qa/search-bar-harness.js",
              'B07': R15B / "B07 — Filters in Search's Bar/qa/filters-bar-harness.js",
              'B08': R15B / 'B08 — More Filters/qa/more-filters-harness.js',
              'B08.1': R15B / 'B08.1 — Clans or Families/qa/clans-families-harness.js'}
G4_COUNT = {u: len(json.load(open(h.parent / 'expected-checks.json', encoding='utf-8'))['checks']) for u, h in G4_HARNESS.items()}
for _unit in G4_HARNESS:
    TOUCHED[_unit] = []                       # run in main(), after the harnesses above
G4_LIGHT = [(m.group(3), int(m.group(2))) for m in re.finditer(r'^OK\s+(\d+)/(\d+)\s+(.+?)\s+\(\d+ s\)$',
            (G4QA / 'light-g4.out').read_text(encoding='utf-8'), re.M)]
G4_RUNNER = G4QA / 'light-run.cjs'
# Release 15b group 5: the same shape as group 4's: each unit's own harness, run with its own folder as the working folder,
# and the group's light set (qa/light-g5.out), the leaves not already run above, through qa/build/light-run.cjs.
G5_HARNESS = {'B12': R15B / 'B12 — The Rings Row Fits the Page/qa/rings-fit-harness.js',
              'B12.1': R15B / 'B12.1 — No Buttons on Paper/qa/no-buttons-harness.js',
              'B12.2': R15B / 'B12.2 — No Roll Column on Paper/qa/no-roll-column-harness.js',
              'B12.3': R15B / 'B12.3 — Screen Instructions Stay on Screen/qa/screen-hints-harness.js',
              'B12.4': R15B / 'B12.4 — Advantages Beside Disadvantages/qa/advantages-top-harness.js',
              'B12.5': R15B / 'B12.5 — Sections Run On/qa/sections-run-on-harness.js',
              'B12.6': R15B / 'B12.6 — No Empty Panels on Paper/qa/no-empty-panels-harness.js',
              'B13': R15B / 'B13 — The Footer Goes/qa/no-footer-harness.js',
              'B13.1': R15B / 'B13.1 — The Mon Leaves the Tab Bar/qa/no-tab-bar-mon-harness.js'}
def _pinned(h):
    data = json.load(open(h.parent / 'expected-checks.json', encoding='utf-8'))
    return len(data['checks'] if isinstance(data, dict) else data)
G5_COUNT = {u: _pinned(h) for u, h in G5_HARNESS.items()}
for _unit in G5_HARNESS:
    TOUCHED[_unit] = []                       # run in main(), after group 4's
G5QA = R15B / 'G5 — Print and About' / 'qa'               # group 5's own light list and runner
G5_LIGHT = [(m.group(3), int(m.group(2))) for m in re.finditer(r'^OK\s+(\d+)/(\d+)\s+(.+?)\s+\(\d+ s\)$',
            (G5QA / 'light-g5.out').read_text(encoding='utf-8'), re.M)]
G5_RUNNER = G5QA / 'build' / 'light-run.cjs'
# Release 15b B19.1: the same shape again: its own harness, run with its own folder as the working folder, and its light
# set (qa/light-unit-33ac9cd3.out), the leaves not already run above, through its own qa/light-run.cjs.
B191_HARNESS = {'B19.1': B191QA / 'keeps-pace-harness.js'}
B191_COUNT = {u: _pinned(h) for u, h in B191_HARNESS.items()}
TOUCHED['B19.1'] = []                         # run in main(), after group 5's
B191_LIGHT = [(m.group(3), int(m.group(2))) for m in re.finditer(r'^OK\s+(\d+)/(\d+)\s+(.+?)\s+\(\d+ s\)$',
             (B191QA / 'light-unit-33ac9cd3.out').read_text(encoding='utf-8'), re.M)]
B191_RUNNER = B191QA / 'light-run.cjs'
# Phase 16: each unit's own harness (count from its pinned list), run with its own folder as the working folder, as the
# qualification's suite runs it; then the older harnesses it changed, as the runs above run them, each counted once.
P16_HARNESS = {'16.1': P16 / '16.1 — Your Stats Under Your Name/qa/stats-header-harness.cjs',
               '16.2': P16 / '16.2 — Tap a Stat to Reach Its Card/qa/stat-tap-harness.cjs',
               '16.3': P16 / '16.3 — Quick Access Goes/qa/quick-access-goes-harness.cjs',
               '16.4': P16 / '16.4 — In a Fight/qa/fight-line-harness.cjs',
               '16.5': P16 / "16.5 — The Combat i's at the End of Their Headings/qa/combat-i-end-harness.cjs",
               '16.6': P16 / '16.6 — One Stance i/qa/one-stance-i-harness.cjs',
               '16.7': P16 / '16.7 — Wounds Leave Initiative Alone/qa/initiative-without-wounds-harness.cjs',
               '16.8': P16 / '16.8 — Always-On Initiative Bonuses/qa/initiative-bonuses-harness.cjs',
               '16.10': P16 / '16.10 — Save in the Menu/qa/save-in-menu-harness.cjs',
               '16.9': P16 / '16.9 — The Character Picture/qa/character-picture-harness.cjs'}
P16_COUNT = {u: _pinned(h) for u, h in P16_HARNESS.items()}
for _unit in P16_HARNESS:
    TOUCHED[_unit] = []                       # run in main(), after B19.1's
P16_CHANGED = [(R15A / 'A02 — Floating Controls Above the Tabs/qa/floating-strip-harness.js', 23),
               (R15B / 'A14 — One Net Wound Penalty/qa/net-wound-harness.js', 17),
               (R15B / 'B04 — One Armor TN Breakdown/qa/armor-tn-harness.js', 12),
               (B18QA / 'button-names-harness.js', 35),
               (V / 'PART K — Phase 11.3 App Bar/qa/appbar-harness.js', 25),
               (V / 'PART K — Phase 12.8 Play Mode Toolbar/qa/toolbar-harness.js', 37),
               (V / 'BUGFIX — Dependant Inline Typing/qa/dependant-typing-harness.js', 73),
               (R15A / 'A08 — One Undo for Quick Taps/qa/quick-tap-undo-harness.js', 21),
               (V / 'PART K — Phase 14 Search/qa/search-harness.js', 62),
               (V / 'BUGFIX — Manage Button Clipping/qa/manage-toggle-harness.js', 36)]
# Phase 17, release 17a: the same shape again: each unit's own harness (count from its pinned list), run with its own
# folder as the working folder, as the qualification's suite runs it; then the older harnesses it changed, those not
# already run above, each counted once (their counts are the qualification's candidate pins).
P17_HARNESS = {'17.1': P17 / '17.1 — The Actions Card/qa/actions-card-harness.cjs',
               '17.2': P17 / '17.2 — Spells in the List/qa/spells-in-list-harness.cjs',
               '17.3': P17 / '17.3 — Kata and Kiho in the List/qa/kata-kiho-in-list-harness.cjs',
               '17.4': P17 / '17.4 — Move/qa/move-in-list-harness.cjs',
               '17.5': P17 / '17.5 — Owned and Equipped/qa/owned-equipped-harness.cjs',
               '17.6': P17 / '17.6 — Hand Slots/qa/hand-slots-harness.cjs',
               '17.7': P17 / '17.7 — Armour With a Type/qa/armour-type-harness.cjs',
               '17.8': P17 / '17.8 — Raises Before the Roll/qa/raises-harness.cjs',
               '17.9': P17 / '17.9 — Hit or Miss/qa/hit-or-miss-harness.cjs',
               '17.10': P17 / '17.10 — Ranged in the List/qa/ranged-in-list-harness.cjs',
               '17.11': P17 / '17.11 — The Wounds Window/qa/wounds-window-harness.cjs',     # release 17b
               '17.12': P17 / '17.12 — The Wound Log/qa/wound-log-harness.cjs',
               '17.13': P17 / '17.13 — Rest/qa/rest-harness.cjs',
               '17.14': P17 / '17.14 — The Fight Kept/qa/fight-kept-harness.cjs'}
P17_COUNT = {u: _pinned(h) for u, h in P17_HARNESS.items()}
for _unit in P17_HARNESS:
    TOUCHED[_unit] = []                       # run in main(), after Phase 16's
P17_CHANGED = [(V / 'PART I — Phase 4.5.15 Roll Declaration Registry/qa/roll-declarations-harness.js', 53),
               (V / 'PART I — Phase 4.5.16 Heart of Vengeance/qa/heart-vengeance-harness.js', 91),
               (P16 / '16.8 — Always-On Initiative Bonuses/qa/initiative-bonuses-harness.cjs', 16),
               (R15B / 'B12.6 — No Empty Panels on Paper/qa/no-empty-panels-harness.js', 11),
               (R15B / 'B18.1 — One Size for Reset/qa/reset-size-harness.js', 11),
               (R15A / 'A19.1 — The Damage Row Fits a Phone/qa/damage-row-harness.js', 9),
               (V / 'PART K — Phase 11.1 Export to PDF/qa/pdf-harness.js', 33),
               (V / 'BUGFIX — Printed Weapon Text/qa/printed-weapons-harness.js', 15),
               (V / 'BUGFIX — Printed Weapon Columns/qa/printed-weapon-columns-harness.js', 17)]
for _h, _n in P17_CHANGED: assert _h.is_file(), _h
# Phase 18, release 18a: the same shape again: each unit's own harness (count from its pinned list), run with its own
# folder as the working folder; then the older harnesses it changed, those not already run above (none: all three are).
P18_HARNESS = {'18.1': P18 / '18.1 — The Outfit Reader/qa/outfit-reader-harness.cjs',
               '18.2': P18 / '18.2 — Ashigaru and Riding Armour/qa/more-armour-types-harness.cjs',
               '18.3': P18 / '18.3 — The Outfit Where It Belongs/qa/outfit-placed-harness.cjs',
               '18.4': P18 / '18.4 — The Outfit Step in the Wizard/qa/wizard-outfit-harness.cjs',
               '18.5': P18 / '18.5 — Outfit Choices in the Check/qa/outfit-choices-harness.cjs',
               '18.6': P18 / '18.6 — Sort My Outfit/qa/sort-outfit-harness.cjs',
               '18.7': P18 / '18.7 — Ruined City Survivor Follows the Outfit/qa/survivor-outfit-harness.cjs',
               # release 18b (with revision 1); the older harnesses it changed are all run above already
               '18.11': P18 / '18.11 — The Add Weapon Window/qa/add-weapon-window-harness.cjs',
               '18.12': P18 / '18.12 — A Weapon of Your Own/qa/own-weapon-harness.cjs',
               '18.13': P18 / "18.13 — Each Weapon's Facts on Its Row/qa/weapon-facts-harness.cjs",
               '18.14': P18 / '18.14 — Edit on Each Weapon/qa/edit-weapon-harness.cjs',
               '18.15': P18 / '18.15 — One Weapons List/qa/one-weapon-list-harness.cjs',
               '18.16': P18 / '18.16 — Buttons Beside the Name on Wider Screens/qa/buttons-beside-harness.cjs'}
P18_COUNT = {u: _pinned(h) for u, h in P18_HARNESS.items()}
for _unit in P18_HARNESS:
    TOUCHED[_unit] = []                       # run in main(), after Phase 17's
P18_CHANGED = [(V / 'PART K — Phase 11.2.1 Wizard Skills and Advantages/qa/wizard2-harness.js', 32),
               (V / 'PART K — Phase 11.2.2 Wizard Free Choices Spells and Kiho/qa/wizard3-harness.js', 52),
               (R15A / 'A01 — One Reminder per School Choice/qa/review-reminder-harness.js', 31)]
for _h, _n in P18_CHANGED: assert _h.is_file(), _h
SPLASH = F / 'PART F — Phase 0.6.2 Splash Screen/qa/splash-harness.js'
# The older harnesses print their totals in three shapes: "N/M checks passed", {"passed":N,"total":M} and
# {"total":M,"passed":N} (Phase 4.54's), or "FEATURE 4.5.11 — N/M checks passed".
def count_of(out):
    found = re.findall(r'(\d+)/(\d+) checks passed', out)
    found += re.findall(r'"passed":\s*(\d+),\s*"total":\s*(\d+)', out)
    found += [(p, t) for t, p in re.findall(r'"total":\s*(\d+),\s*"passed":\s*(\d+)', out)]
    return found[-1] if found else None


def committed(path):
    # Deployment builds from Git blobs; older PWA files in this checkout carry CRLF.
    return subprocess.check_output(['git', 'show', REF + ':' + path.relative_to(V.parent).as_posix()], cwd=V.parent)


def download(name):
    if LOCAL: return LOCAL_FILES[name]
    request = urllib.request.Request(URL + name + ('&' if '?' in name else '?') + 'g1=' + str(int(time.time())),
                                     headers={'Cache-Control': 'no-cache', 'User-Agent': 'L5R release verification'})
    with urllib.request.urlopen(request, timeout=45) as response:
        return response.read()


def main():
    head = committed(PWA / 'src/head-pwa.html').decode('utf-8').rstrip('\n') + '\n'
    expected = committed(SOURCE).decode('utf-8').replace('</head>', head + '</head>', 1).encode('utf-8')
    if LOCAL:
        LOCAL_FILES[''] = expected
    for attempt in range(21):           # the deploy takes a few minutes to go live; the bytes themselves are never retried
        actual = download('')
        if actual == expected:
            break
        print('waiting for the deploy:', hashlib.sha256(actual).hexdigest()[:12], len(actual), flush=True)
        time.sleep(30)
    else:
        print('DEPLOYMENT NOT CURRENT: expected', hashlib.sha256(expected).hexdigest(), len(expected))
        return 2
    digest = hashlib.sha256(expected)
    names = ['manifest.webmanifest'] + ['icons/' + p.name for p in sorted((PWA / 'icons').glob('*.png'))]
    for name in names:
        digest.update(name.encode('utf-8'))
        digest.update(committed(PWA / ('src' if name == 'manifest.webmanifest' else '') / name))
    sw_id = digest.hexdigest()[:16]
    if LOCAL:
        LOCAL_FILES['sw.js'] = committed(PWA / 'src/sw.js').replace(b'__BUILD_ID__', sw_id.encode('ascii'))
        for name in names:
            LOCAL_FILES[name] = committed(PWA / ('src' if name == 'manifest.webmanifest' else '') / name)
        site = OUT / 'site'
        for name, data in LOCAL_FILES.items():
            target = site / (name or 'index.html')
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data)
    sw = download('sw.js')
    if sw != committed(PWA / 'src/sw.js').replace(b'__BUILD_ID__', sw_id.encode('ascii')):
        print('DEPLOYED SERVICE WORKER DIFFERS from build', sw_id)
        return 3
    lines = ['Live page matches the expected PWA build byte for byte.', 'Service worker matches build ' + sw_id + '.']
    results = {}
    with tempfile.TemporaryDirectory(prefix='l5r-p18-live-') as tmp:
        site = Path(tmp).resolve() / 'site'
        (site / 'icons').mkdir(parents=True)
        (site / 'index.html').write_bytes(actual)
        (site / 'sw.js').write_bytes(sw)
        asset_hashes = {}
        for name in names:
            data = download(name)
            expected_asset = committed(PWA / ('src' if name == 'manifest.webmanifest' else '') / name)
            if data != expected_asset:
                raise RuntimeError('Deployed asset differs: ' + name)
            (site / name).write_bytes(data)
            asset_hashes[name] = hashlib.sha256(data).hexdigest()
        sheet = site / 'index.html'
        fast = ['--require', str(V / 'PART K — Phase 14.2 Kata and Kiho References/qa/navigation-budget.cjs'),
                '--require', str(F / 'PART F — Phase 0.6.2 Splash Screen/qa/splash-fast.cjs')]
        runs = [
            (A03/'compact-skills-harness.js', [sheet], 37, fast),
            (V/'PART K — Phase 12.4 Play Mode Skills/qa/skills-harness.js', [sheet], 17, fast),
            (R15A/'A02 — Floating Controls Above the Tabs/qa/floating-strip-harness.js', [sheet], 23, fast),
            (V/'Part H — Sheet UI-UX/PART H — Phase 1 UI-UX Foundations/qa/ui-foundations-harness.js', [sheet], 9, fast),
            (V/'Part H — Sheet UI-UX/PART H — Phase 2 Quick-Access Sidebar/qa/quick-access-sidebar-harness.js', [sheet], 19, fast),
            (V/'PART K — Phase 11.3 App Bar/qa/appbar-harness.js', [sheet], 25, fast),
            (V/'BUGFIX — Carousel Settles on Its Destination/qa/carousel-destination-harness.js', [sheet], 9, fast),
            (R15A/'A01 — One Reminder per School Choice/qa/review-reminder-harness.js', [sheet], 31, fast),
            (V/'PART K — Phase 11.2.6 Rank Advancement Spell Choices/qa/rank-spell-harness.js', [sheet], 36, fast),
            (V/'BUGFIX — Older School Choices/qa/legacy-grants-harness.js', [sheet], 4, fast),
            (V/'BUGFIX — Older School Choices/qa/older-review-harness.js', [sheet], 20, fast),
            (V/'BUGFIX — Older School Choices/qa/allocation-boundaries-harness.js', [sheet], 5, fast),
            (V / 'PART K — Phase 11.2.5 School Choices from the Character Check/qa/school-choices-harness.js', [sheet], 30, fast),
            (V / 'PART K — Phase 11.2.5 School Choices from the Character Check/qa/review-regression-harness.js', [sheet], 6, fast),
            (V / 'BUGFIX — Free Choice Note Clears/qa/free-choice-harness.js', [sheet], 9, fast),
            (V / 'BUGFIX — Starting Spells Are Scrolls/qa/scrolls-harness.js', [sheet], 5, fast),
            (V / 'BUGFIX — Wizard Skill Remove/qa/wizard-remove-harness.js', [sheet], 5, fast),
            (V / 'PART K — Phase 11.2 Creation Wizard/qa/wizard-harness.js', [sheet], 43, fast),
            (V / 'PART K — Phase 11.2.1 Wizard Skills and Advantages/qa/wizard2-harness.js', [sheet], 32, fast),
            (V / 'PART K — Phase 11.2.2 Wizard Free Choices Spells and Kiho/qa/wizard3-harness.js', [sheet], 52, fast),
            (V / 'PART K — Phase 11.2.3 Wizard Starting Spells/qa/wizard4-harness.js', [sheet], 25, fast),
            (V / 'PART K — Phase 11.2.4 Wizard Starting Spells for Every School/qa/wizard5-harness.js', [sheet], 71, fast),
            (V / 'BUGFIX — Apply School Skill Rows/qa/school-skill-rows-harness.js', [sheet], 37, fast),
        ]
        text = actual.decode('utf-8', 'replace')
        present = [u for u, marker in UNITS if re.search(re.escape(marker) + r'(?![\d.]*\d)', text)]
        seen = {str(h) for h, *_ in runs}
        for unit in present:
            for harness, total in TOUCHED[unit]:
                if str(harness) not in seen:
                    seen.add(str(harness))
                    runs.append((harness, [sheet], total, fast))
        if 'A17' in present:
            runs.append((SPLASH, [sheet, site], 19, []))
        lines.append('G1 units in the deployed page: ' + (', '.join(present) or 'none'))
        g4_own = [(G4_HARNESS[u], G4_COUNT[u]) for u in present if u in G4_HARNESS]
        g4_light = [(p, n) for p, n in G4_LIGHT if str(V / p) not in seen] if g4_own else []
        g5_own = [(G5_HARNESS[u], G5_COUNT[u]) for u in present if u in G5_HARNESS]
        _done = seen | {str(h) for h, _ in g4_own} | {str(V / p) for p, _ in g4_light}
        g5_light = [(p, n) for p, n in G5_LIGHT if str(V / p) not in _done] if g5_own else []
        b191_own = [(B191_HARNESS[u], B191_COUNT[u]) for u in present if u in B191_HARNESS]
        _done |= {str(h) for h, _ in g5_own} | {str(V / p) for p, _ in g5_light}
        b191_light = [(p, n) for p, n in B191_LIGHT if str(V / p) not in _done] if b191_own else []
        p16_own = [(P16_HARNESS[u], P16_COUNT[u]) for u in present if u in P16_HARNESS]
        _done |= {str(h) for h, _ in b191_own} | {str(V / p) for p, _ in b191_light}
        p16_changed = [(h, n) for h, n in P16_CHANGED if str(h) not in _done] if p16_own else []
        p17_own = [(P17_HARNESS[u], P17_COUNT[u]) for u in present if u in P17_HARNESS]
        _done |= {str(h) for h, _ in p16_own} | {str(h) for h, _ in p16_changed}
        p17_changed = [(h, n) for h, n in P17_CHANGED if str(h) not in _done] if p17_own else []
        p18_own = [(P18_HARNESS[u], P18_COUNT[u]) for u in present if u in P18_HARNESS]
        _done |= {str(h) for h, _ in p17_own} | {str(h) for h, _ in p17_changed}
        p18_changed = [(h, n) for h, n in P18_CHANGED if str(h) not in _done] if p18_own else []
        EXPECT = (len(runs) + len(g4_own) + len(g4_light) + len(g5_own) + len(g5_light) + len(b191_own) + len(b191_light)
                  + len(p16_own) + len(p16_changed) + len(p17_own) + len(p17_changed) + len(p18_own) + len(p18_changed),
                  sum(t for _, _, t, _ in runs) + sum(n for _, n in g4_own) + sum(n for _, n in g4_light)
                  + sum(n for _, n in g5_own) + sum(n for _, n in g5_light)
                  + sum(n for _, n in b191_own) + sum(n for _, n in b191_light)
                  + sum(n for _, n in p16_own) + sum(n for _, n in p16_changed)
                  + sum(n for _, n in p17_own) + sum(n for _, n in p17_changed)
                  + sum(n for _, n in p18_own) + sum(n for _, n in p18_changed))
        if FILES_ONLY: runs, g4_own, g4_light, g5_own, g5_light, b191_own, b191_light, p16_own, p16_changed, p17_own, p17_changed, p18_own, p18_changed = [], [], [], [], [], [], [], [], [], [], [], [], []
        for harness, args, total, preload in runs:
            print("Checking deployed files:", harness.name, flush=True)
            run = subprocess.run([NODE, *preload, str(harness), *map(str, args)], cwd=str(V.parent),
                                 capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=1200)
            label = harness.parent.parent.name + '/' + harness.name
            lines.append('== ' + label + '\n' + run.stdout + run.stderr)
            counts = count_of(run.stdout)
            results[label] = {'counts': counts, 'expected': total,
                              'passed': run.returncode == 0 and counts == (str(total), str(total))}
        for harness, total in g4_own:
            print('Checking deployed files:', harness.name, flush=True)
            run = subprocess.run([NODE, *fast, str(harness), str(sheet)], cwd=str(harness.parent), capture_output=True, text=True,
                                 encoding='utf-8', errors='replace', timeout=1200)
            label = harness.parent.parent.name + '/' + harness.name
            lines.append('== ' + label + '\n' + run.stdout + run.stderr)
            counts = count_of(run.stdout)
            results[label] = {'counts': counts, 'expected': total,
                              'passed': run.returncode == 0 and counts == (str(total), str(total))}
        if g4_light:
            print('Checking deployed files: group 4\'s light set (' + str(len(g4_light)) + ' leaves)', flush=True)
            pattern = '/Versions/(' + '|'.join(re.escape(p) for p in sorted({p for p, _ in g4_light})) + ')$'
            run = subprocess.run([NODE, str(G4_RUNNER), str(sheet), pattern, str(Path(tmp).resolve() / 'light')], cwd=str(G4QA),
                                 capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=7200)
            lines.append('== group 4 light set\n' + run.stdout + run.stderr)
            got = {}
            for m in re.finditer(r'^(OK|FAIL)\s+(\d+)/(\d+)\s+(.+?)\s+\(\d+ s\)$', run.stdout, re.M):
                got.setdefault(m.group(4), []).append((m.group(2), m.group(3), m.group(1) == 'OK'))
            taken = {}
            for p, total in g4_light:                 # a harness with two leaves (Phase 13's library-dependency.js) has two rows
                i = taken[p] = taken.get(p, -1) + 1
                rows = got.get(p, [])
                c, t_, ok = rows[i] if i < len(rows) else (None, None, False)
                results['light ' + str(i + 1) + ': ' + p] = {'counts': (c, t_) if c else None, 'expected': total,
                                                       'passed': ok and (c, t_) == (str(total), str(total))}
        for harness, total in g5_own:
            print('Checking deployed files:', harness.name, flush=True)
            run = subprocess.run([NODE, *fast, str(harness), str(sheet)], cwd=str(harness.parent), capture_output=True, text=True,
                                 encoding='utf-8', errors='replace', timeout=1200)
            label = harness.parent.parent.name + '/' + harness.name
            lines.append('== ' + label + '\n' + run.stdout + run.stderr)
            counts = count_of(run.stdout)
            results[label] = {'counts': counts, 'expected': total,
                              'passed': run.returncode == 0 and counts == (str(total), str(total))}
        if g5_light:
            print('Checking deployed files: group 5\'s light set (' + str(len(g5_light)) + ' leaves)', flush=True)
            pattern = '/Versions/(' + '|'.join(re.escape(p) for p in sorted({p for p, _ in g5_light})) + ')$'
            run = subprocess.run([NODE, str(G5_RUNNER), str(sheet), pattern, str(Path(tmp).resolve() / 'light-g5')], cwd=str(G5_RUNNER.parent),
                                 capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=7200)
            lines.append('== group 5 light set\n' + run.stdout + run.stderr)
            got = {}
            for m in re.finditer(r'^(OK|FAIL)\s+(\d+)/(\d+)\s+(.+?)\s+\(\d+ s\)$', run.stdout, re.M):
                got.setdefault(m.group(4), []).append((m.group(2), m.group(3), m.group(1) == 'OK'))
            taken = {}
            for p, total in g5_light:
                i = taken[p] = taken.get(p, -1) + 1
                rows = got.get(p, [])
                c, t_, ok = rows[i] if i < len(rows) else (None, None, False)
                results['g5 light ' + str(i + 1) + ': ' + p] = {'counts': (c, t_) if c else None, 'expected': total,
                                                          'passed': ok and (c, t_) == (str(total), str(total))}
        for harness, total in b191_own:
            print('Checking deployed files:', harness.name, flush=True)
            run = subprocess.run([NODE, *fast, str(harness), str(sheet)], cwd=str(harness.parent), capture_output=True, text=True,
                                 encoding='utf-8', errors='replace', timeout=1200)
            label = harness.parent.parent.name + '/' + harness.name
            lines.append('== ' + label + '\n' + run.stdout + run.stderr)
            counts = count_of(run.stdout)
            results[label] = {'counts': counts, 'expected': total,
                              'passed': run.returncode == 0 and counts == (str(total), str(total))}
        if b191_light:
            print('Checking deployed files: B19.1\'s light set (' + str(len(b191_light)) + ' leaves)', flush=True)
            pattern = '/Versions/(' + '|'.join(re.escape(p) for p in sorted({p for p, _ in b191_light})) + ')$'
            run = subprocess.run([NODE, str(B191_RUNNER), str(sheet), pattern, str(Path(tmp).resolve() / 'light-b191')], cwd=str(B191_RUNNER.parent),
                                 capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=7200)
            lines.append('== B19.1 light set\n' + run.stdout + run.stderr)
            got = {}
            for m in re.finditer(r'^(OK|FAIL)\s+(\d+)/(\d+)\s+(.+?)\s+\(\d+ s\)$', run.stdout, re.M):
                got.setdefault(m.group(4), []).append((m.group(2), m.group(3), m.group(1) == 'OK'))
            taken = {}
            for p, total in b191_light:
                i = taken[p] = taken.get(p, -1) + 1
                rows = got.get(p, [])
                c, t_, ok = rows[i] if i < len(rows) else (None, None, False)
                results['b19.1 light ' + str(i + 1) + ': ' + p] = {'counts': (c, t_) if c else None, 'expected': total,
                                                             'passed': ok and (c, t_) == (str(total), str(total))}
        for harness, total in p16_own:
            print('Checking deployed files:', harness.name, flush=True)
            run = subprocess.run([NODE, *fast, str(harness), str(sheet)], cwd=str(harness.parent), capture_output=True, text=True,
                                 encoding='utf-8', errors='replace', timeout=1200)
            label = harness.parent.parent.name + '/' + harness.name
            lines.append('== ' + label + '\n' + run.stdout + run.stderr)
            counts = count_of(run.stdout)
            results[label] = {'counts': counts, 'expected': total,
                              'passed': run.returncode == 0 and counts == (str(total), str(total))}
        for harness, total in p16_changed:
            print('Checking deployed files:', harness.name, '(changed by Phase 16)', flush=True)
            run = subprocess.run([NODE, *fast, str(harness), str(sheet)], cwd=str(V.parent), capture_output=True, text=True,
                                 encoding='utf-8', errors='replace', timeout=1200)
            label = 'changed by Phase 16: ' + harness.parent.parent.name + '/' + harness.name
            lines.append('== ' + label + '\n' + run.stdout + run.stderr)
            counts = count_of(run.stdout)
            results[label] = {'counts': counts, 'expected': total,
                              'passed': run.returncode == 0 and counts == (str(total), str(total))}
        for harness, total in p17_own:
            print('Checking deployed files:', harness.name, flush=True)
            run = subprocess.run([NODE, *fast, str(harness), str(sheet)], cwd=str(harness.parent), capture_output=True, text=True,
                                 encoding='utf-8', errors='replace', timeout=1200)
            label = harness.parent.parent.name + '/' + harness.name
            lines.append('== ' + label + '\n' + run.stdout + run.stderr)
            counts = count_of(run.stdout)
            results[label] = {'counts': counts, 'expected': total,
                              'passed': run.returncode == 0 and counts == (str(total), str(total))}
        for harness, total in p17_changed:
            print('Checking deployed files:', harness.name, '(changed by Phase 17)', flush=True)
            run = subprocess.run([NODE, *fast, str(harness), str(sheet)], cwd=str(V.parent), capture_output=True, text=True,
                                 encoding='utf-8', errors='replace', timeout=1200)
            label = 'changed by Phase 17: ' + harness.parent.parent.name + '/' + harness.name
            lines.append('== ' + label + '\n' + run.stdout + run.stderr)
            counts = count_of(run.stdout)
            results[label] = {'counts': counts, 'expected': total,
                              'passed': run.returncode == 0 and counts == (str(total), str(total))}
        for harness, total in p18_own:
            print('Checking deployed files:', harness.name, flush=True)
            run = subprocess.run([NODE, *fast, str(harness), str(sheet)], cwd=str(harness.parent), capture_output=True, text=True,
                                 encoding='utf-8', errors='replace', timeout=1200)
            label = harness.parent.parent.name + '/' + harness.name
            lines.append('== ' + label + '\n' + run.stdout + run.stderr)
            counts = count_of(run.stdout)
            results[label] = {'counts': counts, 'expected': total,
                              'passed': run.returncode == 0 and counts == (str(total), str(total))}
        for harness, total in p18_changed:
            print('Checking deployed files:', harness.name, '(changed by Phase 18)', flush=True)
            run = subprocess.run([NODE, *fast, str(harness), str(sheet)], cwd=str(V.parent), capture_output=True, text=True,
                                 encoding='utf-8', errors='replace', timeout=1200)
            label = 'changed by Phase 18: ' + harness.parent.parent.name + '/' + harness.name
            lines.append('== ' + label + '\n' + run.stdout + run.stderr)
            counts = count_of(run.stdout)
            results[label] = {'counts': counts, 'expected': total,
                              'passed': run.returncode == 0 and counts == (str(total), str(total))}
    passed = (FILES_ONLY and not results) or (len(results) == EXPECT[0] and sum(r['expected'] for r in results.values()) == EXPECT[1] and all(r['passed'] for r in results.values()))
    report = {'commit': subprocess.check_output(['git','rev-parse',REF], cwd=V.parent, text=True).strip(), 'downloaded_asset_sha256': asset_hashes, 'checked_utc': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'url': 'local build preview' if LOCAL else URL,
              'source_sha256': hashlib.sha256(committed(SOURCE)).hexdigest(),
              'page_sha256': hashlib.sha256(actual).hexdigest(), 'page_bytes': len(actual),
              'service_worker_build': sw_id, 'service_worker_sha256': hashlib.sha256(sw).hexdigest(),
              'g1_units': present, 'expected': {'harnesses': EXPECT[0], 'checks': EXPECT[1]}, 'harnesses': results, 'passed': passed}
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / ('files-only.json' if FILES_ONLY else 'live-verification.json')).write_bytes((json.dumps(report, indent=2) + '\n').encode('utf-8'))
    (OUT / 'live-qa.log').write_bytes(('\n'.join(lines).rstrip() + '\n').encode('utf-8'))
    print(json.dumps({k: v for k, v in report.items() if k not in ('harnesses', 'downloaded_asset_sha256')}, indent=2))
    for label, r in results.items():
        print(('PASS ' if r['passed'] else 'FAIL ') + label + ' ' + '/'.join(r['counts'] or ['?']))
    total = sum(r['expected'] for r in results.values())
    print('LIVE VERIFICATION ' + ('PASSED: all seven files match (files only, no harness run)' if FILES_ONLY and passed else f'PASSED: {total}/{total} on the deployed files' if passed else 'FAILED'))
    return 0 if passed else 1


if __name__ == '__main__':
    sys.exit(main())
