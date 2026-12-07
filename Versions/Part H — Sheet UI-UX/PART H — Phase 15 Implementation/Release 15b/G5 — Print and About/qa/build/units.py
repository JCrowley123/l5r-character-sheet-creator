"""Release 15b group 5 (B12 browser print, B13 the colophon): the nine units as built, in build order.
Each unit is one switch fragment (marks the page with one body class), one stylesheet (the change, under that class),
one guarded seam block and two manifest entries, as Release 15b B18.1 is built. This file is the one place their text
lives while they are built; the Phase 0 tree holds the result.
   python -X utf8 units.py apply [N]     add units 1..N (all by default) to the Phase 0 tree, in order, one at a time;
                                         after each, rebuild, pin the manifest's expect_sha256, verify, and record the
                                         build in stages.json (stage 0 is the build before group 5)
   python -X utf8 units.py list          the units, their files and markers
Refuses to add a unit whose files already exist; never removes anything (each unit's qa/remove-phase.py does that)."""
from __future__ import annotations

import hashlib
import json
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent


def versions() -> Path:
    for d in HERE.parents:
        if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file():
            return d
    raise SystemExit('cannot find Versions/')


V = versions()
P0 = V / 'Part F — Cross-Platform Delivery' / 'PART F — Phase 0 Source Reorganization for Maintainability'
R15B = 'PART H — Phase 15 Implementation/Release 15b'
SEAM = P0 / 'src/sheet/210-test-seam-and-init.js'
MANIFEST = P0 / 'build/manifest.json'
STAGES = HERE / 'stages.json'

U = []


def unit(**k):
    k['cls'] = k['tag'].lower() + '-on'
    U.append(k)


# ---------------------------------------------------------------- B12, card 1
unit(id='B12', folder='B12 — The Rings Row Fits the Page', marker='15.2.18', tag='RF18', switch='PRINT_RINGS_FIT_ENABLED',
     js='src/sheet/209.999999999999999999998-feat-print-rings-fit.js', css='src/css/1165-print-rings-fit.css',
     slug='print-rings-fit-seam', title='THE RINGS ROW FITS THE PAGE',
     note='the Rings row fits the page',
     about=[
         'Phase 15, Release 15b, unit B12 (group 5, the browser print). The owner, 7 December 2026, approved card',
         '"b12rings" as drawn: on paper the five Ring cards share the Rings box equally and the print is back at full size.',
         'Today the row needs 763 px of the 703 px an A4 page holds, so the browser shrinks the whole print to 93.5% and',
         'Earth is still cut off at the edge of the paper. Paper only: this fragment marks the page (body.rf18-on) and the',
         'unit\'s stylesheet (1165-print-rings-fit.css) draws the row. The screen is unchanged. Nothing is saved.'],
     cssText='''/* PART H PHASE 15.2.18 — Release 15b, B12: the Rings row fits the page (group 5's board, card "b12rings", approved by
   the owner on 7 December 2026). On paper the five Ring cards take five equal columns 8 px apart, each card 8 px in from
   its sides, the trait names kept whole on one line (letter spacing .05em) and the trait boxes 30 px wide. Today the row
   needs 763 px of a 703 px page: the browser shrinks the whole print to 93.5% and Earth is cut off at the paper's edge.
   Waits for body.rf18-on, which this unit's switch sets. Paper only: the screen is unchanged. */
@media print {
  html body.rf18-on.car-active .car-page .rings {
    grid-template-columns: repeat(5, minmax(0, 1fr)) !important;
    column-gap: 8px !important;
  }
  html body.rf18-on.car-active .car-page .rings > .ring-card {
    min-width: 0 !important;
    padding: 12px 8px !important;
    box-sizing: border-box !important;
  }
  html body.rf18-on.car-active .car-page .rings .trait-row label {
    white-space: nowrap;
    letter-spacing: .05em !important;
  }
  html body.rf18-on.car-active .car-page .rings .trait-row input {
    width: 30px !important;
  }
}
''')

# ---------------------------------------------------------------- B12.1, card 2 (changed by the owner)
unit(id='B12.1', folder='B12.1 — No Buttons on Paper', marker='15.2.19', tag='PC19', switch='PRINT_WITHOUT_CONTROLS_ENABLED',
     js='src/sheet/209.9999999999999999999981-feat-print-no-controls.js', css='src/css/1166-print-no-controls.css',
     slug='print-no-controls-seam', title='NO BUTTONS ON PAPER',
     note='no buttons on paper, pickers print their value only',
     about=[
         'Phase 15, Release 15b, unit B12.1 (group 5, the browser print). The owner, 7 December 2026, on card',
         '"b12controls": "Change it", with the note "I Think it be that non of the buttons are printed, unless it is a',
         'picker for example missing limb", then "Value only" when asked how a picker prints. So on paper no button',
         'prints (Choose…, Change, the i\'s, Add koku, Resist Lord Moon, Cast, ?, the weapon\'s eye, the badges\' i), the',
         'Void and spell-slot circles still print (they are for a pen), the Affinity and Deficiency badges still print',
         '(they are values), and a picker prints its value with no arrow; a picker with nothing chosen prints as an empty',
         'line. Paper only: this fragment marks the page (body.pc19-on) and the unit\'s stylesheet',
         '(1166-print-no-controls.css) does the rest. The screen is unchanged. Nothing is saved.'],
     cssText='''/* PART H PHASE 15.2.19 — Release 15b, B12.1: no buttons on paper (group 5's board, card "b12controls": the owner, 7
   December 2026, "Change it": none of the buttons print, unless it is a picker, for example Missing Limb; then "Value
   only"). Every button in the sheet's sections leaves the paper except the Void and spell-slot circles (kept for a pen)
   and the Affinity and Deficiency badges (they show a value; only their i goes). A picker prints its value only, with
   no arrow; a picker with nothing chosen ("— choose —", "— No Ancestor —") prints as an empty line, its underline kept.
   Waits for body.pc19-on, which this unit's switch sets. Paper only: the screen is unchanged. */
@media print {
  html body.pc19-on .section button:not(.void-pip):not(.spell-pip):not(.spell-bonus-pip):not(.school-affinity-badge),
  html body.pc19-on .section .school-affinity-badge .badge-hint {
    display: none !important;
  }
  html body.pc19-on .section select {
    -webkit-appearance: none !important;
    appearance: none !important;
    background-image: none !important;
  }
  html body.pc19-on .section select:has(option:checked[value=""]) {
    color: transparent !important;
  }
}
''')

# ---------------------------------------------------------------- B12.2, card 3
unit(id='B12.2', folder='B12.2 — No Roll Column on Paper', marker='15.2.20', tag='RC20', switch='PRINT_WITHOUT_ROLL_COLUMN_ENABLED',
     js='src/sheet/209.9999999999999999999982-feat-print-no-roll-column.js', css='src/css/1167-print-no-roll-column.css',
     slug='print-no-roll-column-seam', title='NO ROLL COLUMN ON PAPER',
     note="the Skills table's empty Roll column leaves the paper",
     about=[
         'Phase 15, Release 15b, unit B12.2 (group 5, the browser print). The owner, 7 December 2026, approved card',
         '"b12roll" as drawn: the Skills table\'s Roll column leaves the paper. Its die is a screen button the print already',
         'leaves off, so on paper the column is a heading over empty cells; without it the other columns take its width.',
         'Paper only: this fragment marks the page (body.rc20-on) and the unit\'s stylesheet',
         '(1167-print-no-roll-column.css) takes the column off. The screen is unchanged. Nothing is saved.'],
     cssText='''/* PART H PHASE 15.2.20 — Release 15b, B12.2: no Roll column on paper (group 5's board, card "b12roll", approved by the
   owner on 7 December 2026). The Skills table's Roll column holds only the die, a screen button the print leaves off, so
   on paper it is a heading over empty cells. Its heading (the table's second-last, "Roll") and each row's die cell
   leave the paper; the other columns take the room. Waits for body.rc20-on, which this unit's switch sets. Paper only:
   the screen is unchanged. */
@media print {
  html body.rc20-on #skillsTable > thead > tr > th:nth-last-child(2),
  html body.rc20-on #skillsTable > tbody > tr > td:has(> .sk-roll) {
    display: none !important;
  }
}
''')

# ---------------------------------------------------------------- B12.3, card 4
unit(id='B12.3', folder='B12.3 — Screen Instructions Stay on Screen', marker='15.2.21', tag='SI21', switch='PRINT_WITHOUT_SCREEN_HINTS_ENABLED',
     js='src/sheet/209.9999999999999999999983-feat-print-no-screen-hints.js', css='src/css/1168-print-no-screen-hints.css',
     slug='print-no-screen-hints-seam', title='SCREEN INSTRUCTIONS STAY ON SCREEN',
     note='six sentences that only say how to use the screen leave the paper',
     about=[
         'Phase 15, Release 15b, unit B12.3 (group 5, the browser print). The owner, 7 December 2026, approved card',
         '"b12hints" as drawn: six sentences that only say how to use the screen leave the paper. The Void card\'s "Click a',
         'filled circle…", Identity\'s "Purchase the Multiple Schools Advantage to enable this.", the Initiative line\'s',
         '"Roll Initiative, or type the total you rolled.", a custom weapon\'s "Custom weapon — rolls whatever you type…",',
         'and the two notes on Hotei\'s Curse about its Void button. Rules text stays (each Ring\'s "Ring = lower of its two',
         'traits (auto)", Hotei\'s own line). Paper only: this fragment marks the page (body.si21-on) and, for the print,',
         'the Initiative sentence; the unit\'s stylesheet (1168-print-no-screen-hints.css) takes the six off. The screen is',
         'unchanged. Nothing is saved.'],
     extra='''
    // The Initiative line's sentence is an instruction only while no score is set: with a score, the same element holds
    // the score's arithmetic, which is the character's own and prints. So it is marked for the print alone, by its words.
    api.UNSET = 'Roll Initiative, or type the total you rolled.';
    api.mark = function(){
      if(!api.installed) return;
      document.querySelectorAll('.is4535-detail').forEach(function(el){
        el.classList.toggle('si21-hint', el.textContent.trim() === api.UNSET);
      });
    };
    api.unmark = function(){
      document.querySelectorAll('.si21-hint').forEach(function(el){ el.classList.remove('si21-hint'); });
    };''',
     after='''
  if(PRINT_WITHOUT_SCREEN_HINTS_ENABLED && SI21.installed){
    // UI hook: the browser's print events (Export to PDF's print path goes through window.print() and fires them too).
    window.addEventListener('beforeprint', SI21.mark);
    window.addEventListener('afterprint', SI21.unmark);
    // A browser that announces printing only through the print media query is followed there as well.
    if(window.matchMedia){
      const si21Print = window.matchMedia('print');
      const si21Change = function(event){ if(event.matches) SI21.mark(); else SI21.unmark(); };
      if(si21Print.addEventListener) si21Print.addEventListener('change', si21Change);
      else if(si21Print.addListener) si21Print.addListener(si21Change);
    }
  }''',
     cssText='''/* PART H PHASE 15.2.21 — Release 15b, B12.3: screen instructions stay on screen (group 5's board, card "b12hints",
   approved by the owner on 7 December 2026). Six sentences that only say how to use the screen leave the paper: the
   Void card's "Click a filled circle…" (the note right after its Void Points), Identity's "Purchase the Multiple Schools
   Advantage to enable this.", the Initiative line's "Roll Initiative, or type the total you rolled." (marked for the
   print by this unit's fragment, since the same line holds the score's arithmetic once a score is set), a custom
   weapon's "Custom weapon — rolls whatever you type…", and the two notes on Hotei's Curse about its Void button. Rules
   text stays: each Ring's "Ring = lower of its two traits (auto)" and Hotei's own line. Waits for body.si21-on, which
   this unit's switch sets. Paper only: the screen is unchanged. */
@media print {
  html body.si21-on .void-pts-block + .void-note,
  html body.si21-on #addSchoolHint,
  html body.si21-on .is4535-detail.si21-hint,
  html body.si21-on .wp-note-custom,
  html body.si21-on .hotei4536-note,
  html body.si21-on .ht7-note {
    display: none !important;
  }
}
''')

# ---------------------------------------------------------------- B12.4, card 5
unit(id='B12.4', folder='B12.4 — Advantages Beside Disadvantages', marker='15.2.22', tag='AT22', switch='PRINT_ADVANTAGES_AT_TOP_ENABLED',
     js='src/sheet/209.9999999999999999999984-feat-print-advantages-top.js', css='src/css/1169-print-advantages-top.css',
     slug='print-advantages-top-seam', title='ADVANTAGES BESIDE DISADVANTAGES',
     note='Advantages start at the top, beside Disadvantages',
     about=[
         'Phase 15, Release 15b, unit B12.4 (group 5, the browser print). The owner, 7 December 2026, approved card',
         '"b12adv" as drawn: on paper Advantages start at the top of their column, beside Disadvantages (today they start',
         'far below it). Paper only: this fragment marks the page (body.at22-on) and the unit\'s stylesheet',
         '(1169-print-advantages-top.css) sets the two columns at the top. The screen is unchanged. Nothing is saved.'],
     cssText='''/* PART H PHASE 15.2.22 — Release 15b, B12.4: Advantages beside Disadvantages (group 5's board, card "b12adv", approved
   by the owner on 7 December 2026). On paper the two columns of Advantages & Disadvantages both start at the top, so
   Advantages begin beside Disadvantages instead of far below them. Waits for body.at22-on, which this unit's switch
   sets. Paper only: the screen is unchanged. */
@media print {
  html body.at22-on .section .grid.g-2:has(> div > #advList) {
    align-items: start !important;
  }
}
''')

# ---------------------------------------------------------------- B12.5, card 6
unit(id='B12.5', folder='B12.5 — Sections Run On', marker='15.2.23', tag='RO23', switch='PRINT_SECTIONS_RUN_ON_ENABLED',
     js='src/sheet/209.9999999999999999999985-feat-print-sections-run-on.js', css='src/css/1170-print-sections-run-on.css',
     slug='print-sections-run-on-seam', title='SECTIONS RUN ON',
     note='sections run on to the next page, never splitting one thing',
     about=[
         'Phase 15, Release 15b, unit B12.5 (group 5, the browser print). The owner, 7 December 2026, approved card',
         '"b12flow" as drawn: a section may run on to the next page instead of jumping whole to a new one, but one thing is',
         'never split: an entry or table row, a Ring card or the Rings row, the Honour, Glory, Status and Taint boxes, a',
         'Combat panel, a spell-slot row, the Void Points, a field and its label; and no heading is left alone at the foot of',
         'a page. Paper only: this fragment marks the page (body.ro23-on) and the unit\'s stylesheet',
         '(1170-print-sections-run-on.css) sets the breaks. The screen is unchanged. Nothing is saved.'],
     cssText='''/* PART H PHASE 15.2.23 — Release 15b, B12.5: sections run on (group 5's board, card "b12flow", approved by the owner on
   7 December 2026). Today every section is kept whole on one page, so a long one jumps to a new page and leaves the one
   before half empty. With this a section may run on to the next page, but one thing is never split: an entry or table
   row, a Ring card or the Rings row, the Honour, Glory, Status and Taint boxes, a Combat panel, a spell-slot row, the Void
   Points, a field; a heading is never left alone at a page's foot, nor a list's label away from its list. Waits for
   body.ro23-on, which this unit's switch sets. Paper only: the screen is unchanged. */
@media print {
  html body.ro23-on .section {
    break-inside: auto !important;
  }
  html body.ro23-on .section h2,
  html body.ro23-on .section h3,
  html body.ro23-on .combat-summary {
    break-after: avoid-page !important;
  }
  html body.ro23-on .entry,
  html body.ro23-on tr,
  html body.ro23-on .ring-card,
  html body.ro23-on #ringsWrap,
  html body.ro23-on .rank-block,
  html body.ro23-on .cp7-card,
  html body.ro23-on .field,
  html body.ro23-on .combat-details,
  html body.ro23-on .spell-slot-row,
  html body.ro23-on .void-pts-block {
    break-inside: avoid !important;
  }
  html body.ro23-on #advList,
  html body.ro23-on #disadvList,
  html body.ro23-on .entry-list {
    break-before: avoid !important;
  }
  html body.ro23-on .grid.g-2 > div > label,
  html body.ro23-on .grid.g-2 > div > .lbl {
    break-after: avoid !important;
  }
}
''')

# ---------------------------------------------------------------- B12.6, card 7
unit(id='B12.6', folder='B12.6 — No Empty Panels on Paper', marker='15.2.24', tag='EP24', switch='PRINT_WITHOUT_EMPTY_PANELS_ENABLED',
     js='src/sheet/209.9999999999999999999986-feat-print-no-empty-panels.js', css='src/css/1171-print-no-empty-panels.css',
     slug='print-no-empty-panels-seam', title='NO EMPTY PANELS ON PAPER',
     note="Combat's empty Stance and Void panels leave the paper",
     about=[
         'Phase 15, Release 15b, unit B12.6 (group 5, the browser print). The owner, 7 December 2026, approved card',
         '"b12empty" as drawn: the Combat page\'s Stance and Void panels leave the paper. Everything in them is a screen',
         'control the print already leaves off, so on paper each is a title over an empty box. A panel that ever holds',
         'something that prints is kept. Paper only: this fragment marks the page (body.ep24-on) and the unit\'s',
         'stylesheet (1171-print-no-empty-panels.css) takes them off. The screen is unchanged. Nothing is saved.'],
     cssText='''/* PART H PHASE 15.2.24 — Release 15b, B12.6: no empty panels on paper (group 5's board, card "b12empty", approved by
   the owner on 7 December 2026). Everything in the Combat page's Stance and Void panels is a screen control the print
   already leaves off (marked print-hide), so on paper each is a title over an empty box. Each leaves the paper while its
   body holds nothing else; a panel that ever holds something that prints is kept. Waits for body.ep24-on, which this
   unit's switch sets. Paper only: the screen is unchanged. */
@media print {
  html body.ep24-on #stanceDetails:not(:has(> .combat-details-body > :not(.print-hide):not([hidden]))),
  html body.ep24-on #voidDetails:not(:has(> .combat-details-body > :not(.print-hide):not([hidden]))) {
    display: none !important;
  }
}
''')

# ---------------------------------------------------------------- B13, card 10
unit(id='B13', folder='B13 — The Footer Goes', marker='15.2.25', tag='FT25', switch='FOOTER_REMOVED_ENABLED',
     js='src/sheet/209.9999999999999999999987-feat-no-footer.js', css='src/css/1172-no-footer.css',
     slug='no-footer-seam', title='THE FOOTER GOES',
     note='the footer leaves the Background page and the paper',
     about=[
         'Phase 15, Release 15b, unit B13 (group 5, the colophon). The owner, 7 December 2026, approved card "b13footer"',
         'and, on card "b13about", left About out and chose "Both just go": the footer at the end of the Background page',
         '(the advice to use Export JSON and an old build line) leaves the screen and the paper. Nothing takes its place. This',
         'fragment marks the page (body.ft25-on) and the unit\'s stylesheet (1172-no-footer.css) takes the footer off,',
         'both copies (the Background page\'s own and the carousel\'s). Nothing is saved.'],
     cssText='''/* PART H PHASE 15.2.25 — Release 15b, B13: the footer goes (group 5's board, card "b13footer", approved by the owner
   on 7 December 2026, with "Both just go" when About was left out). The footer at the end of the Background page (the
   advice to use Export JSON, and an old build line) leaves the screen and the paper; nothing takes its place. Both copies
   go: the Background page's own and the carousel's. Waits for body.ft25-on, which this unit's switch sets. */
html body.ft25-on footer.note {
  display: none !important;
}
''')

# ---------------------------------------------------------------- B13.1, card 11
unit(id='B13.1', folder='B13.1 — The Mon Leaves the Tab Bar', marker='15.2.26', tag='TM26', switch='TAB_BAR_MON_REMOVED_ENABLED',
     js='src/sheet/209.9999999999999999999988-feat-no-tab-bar-mon.js', css='src/css/1173-no-tab-bar-mon.css',
     slug='no-tab-bar-mon-seam', title='THE MON LEAVES THE TAB BAR',
     note='the Clan mon leaves the tab bar',
     about=[
         'Phase 15, Release 15b, unit B13.1 (group 5, the colophon). The owner, 7 December 2026, approved card "b13mon"',
         'and, with About left out, chose "Both just go": the small Clan mon in the middle of the tab bar (it moved with',
         'the tabs) leaves the screen and is shown nowhere else. The pages\' large mon watermark stays. The paper already',
         'leaves it off. This fragment marks the page (body.tm26-on) and the unit\'s stylesheet (1173-no-tab-bar-mon.css)',
         'takes it off. Nothing is saved.'],
     cssText='''/* PART H PHASE 15.2.26 — Release 15b, B13.1: the mon leaves the tab bar (group 5's board, card "b13mon", approved by
   the owner on 7 December 2026, with "Both just go" when About was left out). The small Clan mon in the middle of the tab
   bar (#clanMonColophon, Phase 9 (Part H)) leaves the screen and is shown nowhere else; the pages' large mon watermark
   stays, and the paper already left it off. Its own show and hide (the hidden attribute) is untouched. Waits for
   body.tm26-on, which this unit's switch sets. */
html body.tm26-on #clanMonColophon {
  display: none !important;
}
''')


def fragment(u) -> str:
    about = '\n'.join('  // ' + line for line in u['about'])
    return (f"  // ============ PART H PHASE {u['marker']} — {u['title']} ============\n"
            f"{about}\n"
            f"  const {u['switch']} = true;\n\n"
            f"  const {u['tag']} = (function(){{\n"
            f"    const api = {{installed: false}};\n"
            f"    api.enabled = function(){{ return {u['switch']} === true && !!document.body; }};\n"
            f"    api.install = function(){{\n"
            f"      if(api.installed || !api.enabled()) return false;\n"
            f"      document.body.classList.add('{u['cls']}');\n"
            f"      api.installed = true;\n"
            f"      return true;\n"
            f"    }};{u.get('extra', '')}\n"
            f"    return api;\n"
            f"  }})();\n"
            f"  if({u['switch']}) {u['tag']}.install();{u.get('after', '')}\n"
            f"  // ============ END PART H PHASE {u['marker']} {u['tag']} ============\n")


def seam_block(u) -> str:
    return (f"  // PART H PHASE {u['marker']} BEGIN {u['slug']}\n"
            f"  if(typeof {u['tag']} === 'object' && {u['tag']}) Object.assign(window.__L5R_TEST__, {{{u['tag']}, {u['switch']}}});\n"
            f"  // END {u['tag']} {u['slug']}\n")


def manifest_line(u, which) -> str:
    return f'    {{ "file": "{u[which]}", "note": "PART H PHASE {u["marker"]} - Release 15b {u["id"]}, {u["note"]}" }},\n'


def sha(path: Path):
    data = path.read_bytes()
    return hashlib.sha256(data).hexdigest(), len(data)


def rebuild():
    out = P0 / 'l5r-character-sheet.html'
    r = subprocess.run([sys.executable, str(P0 / 'build/recombine.py')], capture_output=True, text=True, encoding='utf-8')
    if r.returncode not in (0, 1):
        raise SystemExit(r.stdout + r.stderr)
    digest, size = sha(out)
    text = MANIFEST.read_bytes().decode('utf-8')
    import re
    text, n = re.subn(r'("expect_sha256"\s*:\s*")[0-9a-f]{64}(")', lambda m: m.group(1) + digest + m.group(2), text)
    assert n == 1
    MANIFEST.write_bytes(text.encode('utf-8'))
    r = subprocess.run([sys.executable, str(P0 / 'build/recombine.py'), '--verify'], capture_output=True, text=True, encoding='utf-8')
    assert r.returncode == 0 and 'BYTE-IDENTICAL' in r.stdout, r.stdout + r.stderr
    return digest, size


def add(u, prev):
    for rel in (u['js'], u['css']):
        assert not (P0 / rel).exists(), f'{rel} exists already'
    (P0 / u['js']).write_bytes(fragment(u).encode('utf-8'))
    (P0 / u['css']).write_bytes(u['cssText'].encode('utf-8'))
    text = MANIFEST.read_bytes().decode('utf-8')
    lines = text.splitlines(keepends=True)
    css_after = prev['css'] if prev else 'src/css/1164-clans-or-families.css'
    js_after = prev['js'] if prev else 'src/sheet/209.999999999999999999997-feat-clans-or-families.js'
    for after, which in ((css_after, 'css'), (js_after, 'js')):
        idx = [i for i, l in enumerate(lines) if f'"file": "{after}"' in l]
        assert len(idx) == 1, after
        lines.insert(idx[0] + 1, manifest_line(u, which))
    MANIFEST.write_bytes(''.join(lines).encode('utf-8'))
    seam = SEAM.read_bytes().decode('utf-8')
    anchor = '  // ---------- Init ----------\n'
    assert seam.count(anchor) == 1
    seam = seam.replace(anchor, seam_block(u) + anchor)
    SEAM.write_bytes(seam.encode('utf-8'))


def main():
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'list'
    if cmd == 'list':
        for i, u in enumerate(U, 1):
            print(i, u['id'], u['marker'], u['tag'], u['switch'], u['js'], u['css'], sep=' | ')
        return
    if cmd == 'apply':
        n = int(sys.argv[2]) if len(sys.argv) > 2 else len(U)
        stages = json.loads(STAGES.read_text(encoding='utf-8')) if STAGES.is_file() else []
        if not stages:
            digest, size = sha(P0 / 'l5r-character-sheet.html')
            stages.append({'stage': 0, 'after': 'B08.1 (group 4, as live)', 'sha256': digest, 'bytes': size})
        for i, u in enumerate(U[:n]):
            if (P0 / u['js']).exists():
                continue
            add(u, U[i - 1] if i else None)
            digest, size = rebuild()
            stages.append({'stage': i + 1, 'after': u['id'], 'marker': u['marker'], 'sha256': digest, 'bytes': size})
            print(u['id'], digest, size)
        STAGES.write_bytes((json.dumps(stages, indent=1, ensure_ascii=False) + '\n').encode('utf-8'))
        return
    raise SystemExit(__doc__)


if __name__ == '__main__':
    main()
