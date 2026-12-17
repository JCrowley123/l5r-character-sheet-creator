"""Step 3.5 (Phase 18, Part H), round 2 board: one weapons list. The owner's note after release 18a's device round
(17 December 2026, outside the checklist). Round 1's builder and template (15b group 3's, as steps 2, 3 and round 1
used it): one card per change, Now beside After, one answer each. A card's place is either pictures from cards.cjs or,
for a question with nothing new on screen, Now and After as words.
Every count the cards quote is asserted against cards.json (measured from the 18a build).
    python -X utf8 build_board.py <pictures folder> <out.html>   (writes out.html, the board, and out-page.html, the page published)
"""
import base64
import io
import json
import sys
from html import escape as E
from pathlib import Path

from PIL import Image

HERE = Path(__file__).resolve().parent
pics = Path(sys.argv[1])
out = Path(sys.argv[2])
quality = 80
count = [0]
A = json.loads((HERE / 'cards.json').read_text(encoding='utf-8'))
assert not A.get('sheetFailure'), 'a capture failed'
assert A['sheetErrors'] == [] and A['dialogs'] == [], 'page errors or dialogs while capturing'

# ---- Counts the cards quote, measured, not typed ----
GROUPS = A['groups']
SKILLS = [g['skill'] for g in GROUPS]
WEAPONS = [w for g in GROUPS for w in g['weapons']]
KENJUTSU = next(g for g in GROUPS if g['skill'] == 'Kenjutsu')['weapons']
YARI = [w for w in WEAPONS if 'yari' in w.lower()]
assert (len(SKILLS), len(WEAPONS), len(KENJUTSU), len(YARI)) == (13, 48, 6, 2), (len(SKILLS), len(WEAPONS), len(KENJUTSU), len(YARI))
assert A['kenjutsuCount'] == len(KENJUTSU) + 1 and A['searchCount'] == len(YARI) + 1  # + Something else…
assert A['start'] == [['Katana', '1'], ['Wakizashi', '0'], ['Naginata', '0']], A['start']
assert A['cards'] == ['oe175Equipped', 'oe175Owned', 'ar177Armour', 'weaponsDetails'], A['cards']
assert A['info'].startswith('Notice Katana — Kenjutsu Printed DR 3k2'), A['info']
assert A['rowAfter'][0].endswith('EditUnequipRemove') and A['rowAfter'][1].endswith('EditEquipRemove'), A['rowAfter']
assert A['sha'].startswith('451c53e4'), 'not the 18a build'


def P(name, cap, kind):
    return ('pic', name, cap, kind)


def T(text, cap, kind):
    return ('text', text, cap, kind)


AP = [('approve', 'Approve'), ('change', 'Change it')]
UNITS = [('18.11', 'The Add weapon window', 8), ('18.12', 'A weapon of your own', 4), ('18.13', 'The i on each weapon', 2),
         ('18.14', 'Edit on each weapon', 6), ('18.15', 'One weapons list', 5)]
TOTAL = sum(u[2] for u in UNITS)
assert TOTAL == 25
CARDS = [
    dict(id='one-list', part='One weapons list', group='The list',
         title='Weapons you own becomes the one weapons list; the Weapons card leaves the screen',
         where='Equipment, under Weapons you own and Armour you own',
         places=[('Kakita Aiko’s Equipment page (phone)', [P('n1-equipment', 'Now: Weapons you own, Armour you own, then the Weapons card', 'now'),
                                                           P('a1-equipment', 'After: one list; the card’s i beside its heading', 'after')])],
         lines=['Now each weapon is on the page twice: in Weapons you own and again in the Weapons card, closed under Armour you own. Phase 17 (Part H) moved that card from Combat to here as the place to change a weapon.',
                'After, Weapons you own is the only weapons list. The card’s i (how Attack and Damage are worked out) moves beside the Weapons you own heading, so the list keeps one i of its own.',
                'Nothing is lost from a save, the Export, the PDF or the printed sheet: every weapon is kept exactly as today, and on paper the weapons table prints as today. Rolling stays on Combat, for the weapons you hold.'],
         options=AP, rec='approve'),
    dict(id='add-window', part='Adding a weapon', group='Adding · a question',
         title='+ Add Weapon opens a window: search by name, or pick a Skill',
         where='Equipment, Weapons you own, + Add Weapon',
         places=[('Pressing + Add Weapon', [P('n2-add-now', 'Now: it opens the Weapons card at its list', 'now'),
                                            P('a2-add-window', 'After: the Add weapon window, Skill Kenjutsu (recommended)', 'after')]),
                 ('Typing part of a name', [T(f'No search today: the list is the phone’s own list of all {len(WEAPONS)} weapons, grouped by Skill.', 'Now', 'now'),
                                            P('a2-add-search', f'After: “yari” typed, All Skills: {len(YARI)} spears', 'after')])],
         lines=[f'The window is Add armour’s: a Search box (any part of the name), a Skill list (All Skills, then the {len(SKILLS)} weapon Skills), then the weapons as buttons with their Skill, size and dice. Choose one and it goes into Weapons you own, owned and not equipped (as a weapon added today), and the window closes.',
                'Search and a Skill list: finds a weapon by name or by kind, as you asked. Against: two controls above the list.',
                'One grouped list, as the wizard’s Choose box (18.4): nothing to type. Against: no search, and on a phone all 48 weapons in one long list.'],
         options=[('search', 'Search and a Skill list'), ('grouped', 'One grouped list, no search'), ('change', 'Something else')], rec='search',
         note='What should it be?'),
    dict(id='add-own', part='', group='Adding',
         title='Something else… adds a weapon of your own',
         where='The Add weapon window, at the foot of the list',
         places=[('A weapon the list does not have', [P('n3-custom-row', 'Now: a blank row in the Weapons card, typed in', 'now'),
                                                     P('a3-own-form', 'After: Something else… asks for its details', 'after')])],
         lines=['Now the Weapons card’s + Add Weapon adds a blank row; a name the list does not know makes a weapon of your own, which rolls what you type in Attack and Damage.',
                'After, Something else… opens the window’s form: Name, Skill, Attack, Damage, Size and Notes, then Save, as Add armour’s Other asks for its own numbers. It rolls what you give it, as today.'],
         options=AP, rec='approve'),
    dict(id='info-i', part='Each weapon', group='Each weapon',
         title='An i beside each weapon in Weapons you own',
         where='Equipment, Weapons you own, each weapon’s name',
         places=[('Weapons you own', [P('n4-owned', 'Now: no i on the list', 'now'), P('a4-owned-i', 'After: an i beside each name', 'after')]),
                 ('What the i opens', [T('Today this window opens only from the i in the Weapons card’s row.', 'Now', 'now'),
                                       P('a4-i-window', 'After: the same window, from Weapons you own', 'after')])],
         lines=['The window is today’s, unchanged: the printed dice and keywords, how the Attack and Damage rolls are worked out for this character, and the weapon’s notes.'],
         options=AP, rec='approve'),
    dict(id='edit', part='', group='Each weapon · a question',
         title='Edit on each weapon, for what the Weapons card changed',
         where='Equipment, Weapons you own, each weapon',
         places=[('Changing a weapon', [P('n5-row', 'Now: the Weapons card’s row, typed in', 'now'),
                                        P('a5-owned-edit', 'After: Edit, Equip or Unequip, Remove (recommended)', 'after')]),
                 ('Edit', [T('Today each box is typed in the Weapons card’s row.', 'Now', 'now'),
                           P('a5-edit-window', 'After: the Edit weapon window', 'after')])],
         lines=['Edit opens a window with Name, Skill, Attack, Damage, Size and Notes, then Save and Remove, as Armour you own’s Edit does (Phase 17 (Part H), unit 17.7). Attack and Damage left empty are worked out by the sheet; a number you type is used instead, as today.',
                'Edit on each weapon: the buttons sit on a line under the name, as on Armour you own, so both lists work the same way. Against: three buttons and an i on each weapon.',
                'Edit inside the i window: fewer buttons on the list. Against: the i would do two jobs (explain and change), and Armour you own would work differently.'],
         options=[('edit', 'Edit on each weapon, as armour has'), ('in-i', 'Edit inside the i window'), ('change', 'Something else')], rec='edit',
         note='What should it be?'),
    dict(id='order', part='When', group='When · a question',
         title='Build the weapons list before or after the outfit’s Advantages',
         where='Phase 18, after release 18a',
         places=[('The releases after 18a', [T('Release 18b as planned: 18.8 Stolen Identity, 18.9 Ascetic, 18.10 Daikoku (the outfit’s Advantages and Disadvantages), about 12 points.', 'Now: as planned', 'now'),
                                             T('18b: ' + ', '.join(f'{n} {t}' for n, t, _ in UNITS) + f', about {TOTAL} points (18 to 34). Then 18c: 18.8 to 18.10 as planned.',
                                               'After: weapons first (recommended)', 'after')])],
         lines=['Weapons first: the Equipment page settles before the next device round, and it is the change you are looking at now. Against: the outfit’s Advantages wait one release.',
                'After them, as 18c: the plan stays as agreed. Against: the Equipment page changes again after 18b’s device round.',
                'The five units, each removable on its own: ' + '; '.join(f'{n} {t} (about {p})' for n, t, p in UNITS) + '. 18.15 takes the card off the screen, so it comes last and needs 18.11 and 18.14.'],
         options=[('first', 'Weapons first, as 18b'), ('after', 'After them, as 18c'), ('change', 'Something else')], rec='first',
         note='What should it be?'),
]


def img(name, alt):
    im = Image.open(pics / (name + '.png')).convert('RGB')
    cap = 640
    if im.width > cap:
        im = im.resize((cap, round(im.height * cap / im.width)), Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, 'WEBP', quality=quality, method=6)
    count[0] += 1
    return (f'<img src="data:image/webp;base64,{base64.b64encode(buf.getvalue()).decode("ascii")}" width="{im.width}" '
            f'height="{im.height}" alt="{E(alt)}" loading="lazy">')


parts = []
toc = []
for n, c in enumerate(CARDS, 1):
    cid = c['id']
    if c['part']:
        parts.append(f'<h2 class="part"><span>Part</span>{E(c["part"])}</h2>')
        toc.append(f'<p class="tp">{E(c["part"])}</p>')
    toc.append(f'<li><a href="#{cid}">{E(c["title"])}</a> <span class="ans" id="t-{cid}"></span></li>')
    parts.append(f'<article class="card" id="{cid}"><p class="count">Card {n} of {len(CARDS)} · {E(c["group"])}</p>'
                 f'<h2>{E(c["title"])}</h2><p class="where"><b>Where:</b> {E(c["where"])}</p>')
    for pname, figs in c['places']:
        made = []
        for kind, what, cap, k in figs:
            body = img(what, pname + ': ' + cap) if kind == 'pic' else f'<div class="txt {k}">{E(what)}</div>'
            made.append(f'<figure><figcaption class="{k}">{E(cap)}</figcaption>{body}</figure>')
        parts.append(f'<div class="place"><p class="pname">{E(pname)}</p><div class="pair">' + ''.join(made) + '</div></div>')
    parts.append('<ul class="lines">' + ''.join(f'<li>{E(l)}</li>' for l in c['lines']) + '</ul>')
    btns = ''.join(f'<label class="opt"><input type="radio" name="r-{cid}" id="r-{cid}-{v}" value="{v}"><span>{E(t)}'
                   f'{"<small>Recommended</small>" if v == c["rec"] else ""}</span></label>' for v, t in c['options'])
    parts.append(f'<fieldset class="answer" id="d-{cid}"><legend>Your answer</legend><div class="opts">{btns}</div>'
                 f'<div class="notewrap" id="nw-{cid}" hidden><label for="n-{cid}">{E(c.get("note", "What should it be instead?"))}</label>'
                 f'<textarea id="n-{cid}" rows="2"></textarea></div><p class="saved" id="sv-{cid}" aria-live="polite"></p></fieldset></article>')
body = (f'<details class="toc"><summary>All {len(CARDS)} cards</summary><ol>' + ''.join(toc) + '</ol></details>' + ''.join(parts))

SINCE = [
    'Your note (17 December, after release 18a’s device round, outside the checklist): there are two weapons sections; + Add Weapon takes you to the Weapons card’s list; why not a window like Add armour, searching by name and type; and the Weapons card adds little now that Combat rolls the weapons and the i gives the rest. So: one list, a window to add, and the i on each weapon.',
    'What the Weapons card is today (read from the sheet): the sheet’s own weapon table, which Weapons you own (Phase 17 (Part H), unit 17.5) shows as a list. Phase 17 moved it from Combat to Equipment, closed, as the place to change a weapon’s name, Skill and notes (step 3 board, card 6). It holds the weapon list, each weapon’s Name, Skill, Attack, Damage, Size and Notes, its i, its two d10s and its ✕.',
    'So taking it off the screen needs a way to add a weapon (cards 2 and 3) and a way to change one (card 5); the i (card 4) gives the rest.',
]
NOTICED = [
    'Rolling: a weapon you own but do not hold is no longer rolled on Equipment. Equip it and roll it on Combat, which has shown only the weapons you hold since Phase 17 (Part H).',
    'Saves, the Export, the PDF and the printed sheet keep every weapon as today: the weapon table stays inside the sheet, only off the screen.',
    'A bow’s arrows are still chosen when you roll; main hand and off hand still follow Equip and the hand slots (17.6).',
    'The weapon window’s title reads “Notice”, as today; it could carry the weapon’s name instead. Not changed unless you ask.',
    'The wizard’s Outfit step and Sort my outfit keep their weapon box (one grouped list), as accepted in 18a.',
    'Older checks: 13 of the 262 older test files read the Weapons card; the few that press its buttons will use the new window when it is there, declared as 18.4’s were, with nothing relaxed.',
]


def swap(t, a, b):
    assert t.count(a) == 1, (a[:60], t.count(a))
    return t.replace(a, b)


tpl = (HERE / 'board-template.html').read_text(encoding='utf-8')
tpl = swap(tpl, '<title>Group 3 Reference Text Board</title>', '<title>Phase 18 Weapons List Board</title>')
tpl = swap(tpl, '/* Release 15b group 3 (B06, B10, B11, B16), 30 November 2026.', '/* Step 3.5 (Phase 18, Part H), round 2: one weapons list, 17 December 2026. 15b group 3’s template, as round 1 used it.')
tpl = swap(tpl, '.pair.one{grid-template-columns:minmax(0,420px)}',
           '.pair.one{grid-template-columns:minmax(0,420px)}\n.txt{border:1px solid var(--line);border-radius:6px;background:var(--paper);padding:10px 12px;font-size:.92rem}\n.txt.now{border-left:4px solid var(--now)}\n.txt.after{border-left:4px solid var(--after)}')
tpl = swap(tpl, '<p class="kicker">Release 15b · Group 3 · Reference text</p>', '<p class="kicker">After Phase 15 · Step 3.5 · Phase 18 · Round 2</p>')
tpl = swap(tpl, '<h1>The Clan &amp; School page, and three fixes in Search</h1>', '<h1>One weapons list, with a window to add a weapon</h1>')
lede_at = tpl.index('<p class="lede">')
lede_end = tpl.index('</p>', lede_at) + 4
tpl = tpl[:lede_at] + (f'<p class="lede">{len(CARDS)} cards from your note after release 18a’s device round: the one list, adding a weapon, '
                       'each weapon’s i and Edit, and when to build it. Each card shows today’s sheet beside one change; three ask a '
                       'question, my recommendation first; three ask you to approve one change. Nothing is built until you answer.</p>') + tpl[lede_end:]
tpl = swap(tpl, '<h2>Since the audit (31 October)</h2>', '<h2>Where this comes from</h2>')
foot_at = tpl.index('from the live sheet (B18 live)')
foot_end = tpl.index('</p>', foot_at)
tpl = tpl[:foot_at] + ('from release 18a’s build (accepted, not yet live; application sha256 ' + A['sha'][:8] + '…' + A['sha'][-6:] + ') in the project’s test browser, '
                       'at 390 × 844 (a phone), as Kakita Aiko, a Kakita Bushi applied through the sheet’s own pickers, with the outfit’s weapon chosen '
                       '(Naginata) and the Katana in her main hand. The “after” pictures have the change drawn in that browser only, with the sheet’s '
                       'own windows, cards and buttons: Add armour’s window, Armour you own’s row buttons, and the weapon window the Weapons card’s i opens today.') + tpl[foot_end:]
tpl = swap(tpl, "localStorage.setItem('g3r1-'+id", "localStorage.setItem('s35r2-'+id")
tpl = swap(tpl, "localStorage.getItem('g3r1-'+id)", "localStorage.getItem('s35r2-'+id)")
tpl = swap(tpl, "board:'15b-g3',round:1,", "board:'step3.5-weapons',round:2,")
ids = [{'id': c['id'], 'group': c['group'], 'title': c['title']} for c in CARDS]
page = (tpl.replace('{{CARDS}}', body).replace('{{TOTAL}}', str(len(CARDS)))
        .replace('{{SINCE}}', ''.join(f'<li>{E(r)}</li>' for r in SINCE))
        .replace('{{NOTICED}}', ''.join(f'<li>{E(r)}</li>' for r in NOTICED))
        .replace('{{CAPTURED}}', E(A['captured'][:16].replace('T', ' ') + ' UTC'))
        .replace('{{IDS}}', json.dumps(ids, ensure_ascii=False))
        .replace('{{WORDS}}', json.dumps({c['id']: dict(c['options']) for c in CARDS}, ensure_ascii=False)))
assert '{{' not in page
assert len(CARDS) == 6 and sum(1 for c in CARDS if c['options'] is not AP) == 3
TITLE = '<title>Phase 18 Weapons List Board</title>'
SEARCH = ('A mock-up board for a character sheet: cards showing the sheet beside a proposed change to how weapons are listed, '
          'added and changed, with an answer to pick on each card. Reads like a design review or sign-off sheet.')
full = ('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' + TITLE +
        f'<meta name="claude:search" content="{E(SEARCH)}">'
        '<style>:root{padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>'
        '</head><body>' + swap(page, TITLE, '') + '</body></html>\n')
out.write_text(page, encoding='utf-8', newline='\n')
whole = out.with_name(out.stem + '-page.html')
whole.write_text(full, encoding='utf-8', newline='\n')
print(f'{len(CARDS)} cards, {count[0]} pictures; {out} {out.stat().st_size:,} bytes; {whole.name} {whole.stat().st_size:,} bytes')
