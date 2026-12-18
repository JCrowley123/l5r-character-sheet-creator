"""Phase 18 (Part H) release 18b revision board, round 1 (18 December 2026): four cards, one change each, from the
owner's 18b device round (Doc BpQsagBCR8GDsigwTaHcnF: Revise 18.13 and 18.14, comments on checks 7 and 16, and the
chat's laptop picture of the row buttons). Step 3.5 round 3's builder and template: Now beside After, one answer each.
Every fact a card quotes is asserted against cards-18b-r1.json (measured by cards-18b-r1.cjs) before it is drawn.
    python -X utf8 build_board_18b_r1.py <pictures folder> <out.html>   (writes out.html, the board, and out-page.html, the page published)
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
A = json.loads((HERE / 'cards-18b-r1.json').read_text(encoding='utf-8'))
M = A['measured']
assert A['errors'] == [] and A['dialogs'] == [], 'page errors or dialogs while capturing'
assert A['build']['sha256'].startswith('5acd0dd4') and A['stage10']['sha256'].startswith('fec55ff7')
assert len(A['pictures']) == 14, A['pictures']
rows = lambda k: {r['name']: r for r in M[k]}

# Card 1: "Give it a name."
N0, N1 = M['needNow'], M['needAfter']
assert N0['text'] == 'Give it a name.' and N0['shown'] and N0['fontSize'] == '13px' and N0['align'] == 'start' and N0['weight'] == '400', N0
assert N1['fontSize'] == '15px' and N1['align'] == 'center' and N1['weight'] == '600' and N1['color'] == 'rgb(124, 38, 32)', N1
assert N0['focused'] == 'ow1812-name', N0
# Card 2: facts kept whole
S0, S1, FP, AA = rows('s10Now'), rows('s10After'), rows('fullPhoneNow'), rows('armourAfter')
assert S0['Yumi']['textW'] == 148 and S0['Yumi']['lines'] == ['Kyujutsu · Attack 4k3 ·', 'Damage 4k2 (Willow Leaf', ') · Range 250 ft · Large'], S0['Yumi']
assert S1['Yumi']['lines'] == ['Kyujutsu · Attack 4k3 ·', 'Damage 4k2', '(Willow Leaf) ·', 'Range 250 ft · Large'], S1['Yumi']
assert S1['Katana']['lines'] == S0['Katana']['lines'] and S1['Wakizashi']['lines'] == S0['Wakizashi']['lines']
assert FP['Yumi']['textW'] == 318 and FP['Yumi']['lines'] == ['Kyujutsu · Attack 4k3 · Damage 4k2 (Willow Leaf) ·', 'Range 250 ft · Large'], FP['Yumi']
assert FP['Light Armor']['lines'] == ['Light armour · +5 Armor TN · Reduction 3 · Athletics', 'and Stealth TN +5'], FP['Light Armor']
assert AA['Light Armor']['lines'] == ['Light armour · +5 Armor TN · Reduction 3 ·', 'Athletics and Stealth TN +5'], AA['Light Armor']
# Card 3: Notes
T0, T1 = M['notesNow'], M['notesAfter']
assert T0['tag'] == 'INPUT' and T0['cutOff'] and T0['w'] == 176 and len(T0['value']) == 103 and T0['value'].startswith('Spend 1 Void Point'), T0
assert T1['tag'] == 'TEXTAREA' and not T1['cutOff'] and T1['h'] == 144 and T0['windowH'] == 565 and T1['windowH'] == 665, T1
# Card 4: buttons beside the name
LN, LA, IN, IA, PN, PA = (M['lists_%s_%s' % (s, t)] for s in ('laptop', 'ipad', 'phone') for t in ('now', 'after'))
assert LN == {'oe175Owned': 437, 'ar177Armour': 205} and LA == {'oe175Owned': 273, 'ar177Armour': 150}, (LN, LA)
assert IN == LN and IA == {'oe175Owned': 288, 'ar177Armour': 165}, IA
assert PN == PA == {'oe175Owned': 469, 'ar177Armour': 221}, (PN, PA)
RL0, RL1, RI1, RP1 = rows('rows_laptop_now'), rows('rows_laptop_after'), rows('rows_ipad_after'), rows('rows_phone_after')
assert all(r['h'] == 110 and r['buttonsBeside'] is False for r in RL0.values()) and RL0['Katana']['w'] == 1108, RL0
assert all(r['h'] == 55 and r['buttonsBeside'] for r in RL1.values()), RL1
assert RL0['Katana']['buttons'] == ['Edit', 'Unequip', 'Remove'] and RL0['Light Armor']['buttons'] == ['Edit', 'Wear', 'Remove']
assert all(r['buttonsBeside'] and r['textW'] == 366 for r in RI1.values()), RI1
assert RI1['Light Armor']['lines'] == ['Light armour · +5 Armor TN · Reduction 3 ·', 'Athletics and Stealth TN +5'], RI1['Light Armor']
assert all(r['buttonsBeside'] is False and r['w'] == 318 for r in RP1.values()), RP1
saved = (LN['oe175Owned'] - LA['oe175Owned']) + (LN['ar177Armour'] - LA['ar177Armour'])
assert saved == 219, saved


def P(name, cap, kind):
    return ('pic', name, cap, kind)


CARDS = [
    dict(id='need', group='18.12 · A weapon of your own',
         title='“Give it a name.” easier to see',
         where='Equipment, Weapons you own, + Add Weapon, Something else…, Save with no name',
         places=[('Now: Save pressed with no name (iPhone)', [P('n1-need', 'Now: small and grey, at the left', 'now')]),
                 ('After', [P('a1-need', 'After: centred, larger, in the sheet’s own error maroon (recommended)', 'after'),
                            P('a1-need-outline', 'After, with the Name box outlined in the same maroon too', 'after')])],
         lines=['Your comment on check 7: move “Give it a name.” more to the centre, a bit bigger and in red, so the player sees exactly why the weapon did not save.',
                f'After: {N0["fontSize"]} to {N1["fontSize"]}, semibold and centred above Save, in the maroon the creation wizard already uses for its messages (the real maroon, not the Clan colour), so the sheet’s error messages look alike. The cursor already goes to Name, as now.',
                'With the Name box outlined as well. For: it points at the box to fill in. Against: one more red thing in a small window; the message already says what is missing.'],
         options=[('approve', 'Approve, as drawn'), ('outline', 'Approve, and outline the Name box'), ('change', 'Something else')], rec='approve',
         note='What should it be?'),
    dict(id='whole', group='18.13 · Each weapon’s facts on its row, and Armour you own',
         title='A fact never splits across two lines',
         where='Equipment, the grey line under each name in Weapons you own and Armour you own',
         places=[('18.13 alone, iPhone (preview claude-p18-13): the facts beside Equip and Remove',
                  [P('n2-s10', 'Now: “(Willow Leaf”, then “)” on the next line', 'now'),
                   P('a2-s10', 'After: “Damage 4k2”, then “(Willow Leaf) ·”', 'after')]),
                 ('With 18.14 and 18.15 (the whole release), iPhone', [P('b2-full', 'As built: the line has the row’s full width, and every fact is whole', 'now')]),
                 ('Armour you own, iPhone (as live since release 17a)', [P('n2-armour', 'Now: “Athletics”, then “and Stealth TN +5”', 'now'),
                                                                       P('a2-armour', 'After: “Athletics and Stealth TN +5” whole on the next line', 'after')])],
         lines=[f'Check 13 failed on your iPhone: the Yumi’s “)” started the next line. Measured: with 18.13 alone the facts sit in a {S0["Yumi"]["textW"]} px column beside Equip and Remove, and “Damage 4k2 (Willow Leaf)” is wider than that, so the browser had to split it at its last letter. From 18.14 on, the buttons are under the line, which then has {FP["Yumi"]["textW"]} px, and the fact is whole (as on claude-p18-14 and -15).',
                'After: each fact moves to the next line whole. Only a fact wider than its whole column may break, and only before its bracket (“Damage 4k2”, then “(Willow Leaf)”). Each “·” stays with the fact before it, so no line starts with one.',
                'Armour you own’s line splits a fact on the iPhone today (“Athletics” / “and Stealth TN +5”). Both lists: one rule for both, as they already show their facts the same way. Weapons only: the armour line stays as it is.',
                'Where it is built: the weapons in 18.13; the armour line in card 4’s new unit, which changes Armour you own’s rows anyway (or its own small unit, if card 4 is not chosen).'],
         options=[('both', 'Both lists'), ('weapons', 'Weapons only'), ('change', 'Something else')], rec='both',
         note='What should it be?'),
    dict(id='notes', group='18.14 · Edit on each weapon',
         title='Notes shows the whole note',
         where='Equipment, Weapons you own, Edit (and Something else…’s form)',
         places=[('Edit on the Katana, iPhone', [P('n3-notes', 'Now: one line; the rest is cut off', 'now'),
                                                P('a3-notes', 'After: the box grows down to show it all', 'after')])],
         lines=['Your comment on check 16: the Notes box cuts the note off; selecting the text scrolls it, but it is hard to read. “Maybe have the note fill down?”',
                f'Measured: the Katana’s note is {len(T0["value"])} characters, and on the iPhone the box is {T0["w"]} px wide, one line. After: a box that wraps and grows to fit the note, here {T1["h"]} px; the window grows from {T0["windowH"]} to {T1["windowH"]} px and still fits the iPhone’s screen. It grows as you type and shrinks back.',
                'Something else…’s form gets the same Notes box (empty until you type), so the two windows match.',
                'For: the whole rule is on screen, nothing to scroll. Against: a long note makes the window taller (a window too tall for the screen scrolls inside, as the sheet’s windows already do).'],
         options=[('approve', 'Approve'), ('change', 'Something else')], rec='approve',
         note='What should it be?'),
    dict(id='beside', group='A new unit, 18.16 · Weapons you own and Armour you own',
         title='Edit, Equip and Remove beside the name on wider screens',
         where='Equipment, each row of Weapons you own and Armour you own, on screens 768 px wide and up',
         places=[('Laptop (1440 wide)', [P('n4-laptop', 'Now: the buttons on a line of their own', 'now'),
                                         P('a4-laptop', 'After: beside the name and facts (recommended)', 'after')]),
                 ('An iPad held upright (768 wide)', [P('a4-ipad', 'After: still beside; a long line wraps between facts (card 2)', 'after')]),
                 ('iPhone (390 wide)', [P('n4-phone', 'Unchanged: the buttons stay under the line', 'now')])],
         lines=['Your comment in the chat, with a laptop picture: move Edit, Equip and Remove up, to take away the unused space beside them, and do the same for armour.',
                f'Measured with three weapons and the Light Armor: on the laptop each row goes from 110 to 55 px; Weapons you own from {LN["oe175Owned"]} to {LA["oe175Owned"]} px and Armour you own from {LN["ar177Armour"]} to {LA["ar177Armour"]} px, {saved} px less in all. On an iPad held upright: {IA["oe175Owned"]} and {IA["ar177Armour"]} px.',
                'The three buttons take one width (88 px), so Edit, Equip and Remove form columns down both lists; Unequip is the widest word.',
                f'From 768 px wide (an iPad held upright, and wider): the facts keep {RI1["Katana"]["textW"]} px beside the buttons. On the iPhone the buttons stay under the line: the row is {RP1["Katana"]["w"]} px wide, and three buttons beside it would leave less than 90 px for the name and facts. That is the layout armour’s rows were given for the phone in 17.7’s revision (13 December).',
                'Built as a new unit, 18.16, so it can be removed on its own and the live armour unit (17.7) is not edited. Weapons only: Armour you own keeps its buttons under the line everywhere, and the two lists no longer match.'],
         options=[('both', 'Wider screens, both lists'), ('weapons', 'Weapons only'), ('change', 'Something else')], rec='both',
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
for n, c in enumerate(CARDS, 1):
    cid = c['id']
    parts.append(f'<article class="card" id="{cid}"><p class="count">Card {n} of {len(CARDS)} · {E(c["group"])}</p>'
                 f'<h2>{E(c["title"])}</h2><p class="where"><b>Where:</b> {E(c["where"])}</p>')
    for pname, figs in c['places']:
        made = []
        for kind, what, cap, k in figs:
            made.append(f'<figure><figcaption class="{k}">{E(cap)}</figcaption>{img(what, pname + ": " + cap)}</figure>')
        parts.append(f'<div class="place"><p class="pname">{E(pname)}</p><div class="pair' + (' one' if len(made) == 1 else '') + '">' + ''.join(made) + '</div></div>')
    parts.append('<ul class="lines">' + ''.join(f'<li>{E(l)}</li>' for l in c['lines']) + '</ul>')
    btns = ''.join(f'<label class="opt"><input type="radio" name="r-{cid}" id="r-{cid}-{v}" value="{v}"><span>{E(t)}'
                   f'{"<small>Recommended</small>" if v == c["rec"] else ""}</span></label>' for v, t in c['options'])
    parts.append(f'<fieldset class="answer" id="d-{cid}"><legend>Your answer</legend><div class="opts">{btns}</div>'
                 f'<div class="notewrap" id="nw-{cid}" hidden><label for="n-{cid}">{E(c.get("note", "What should it be instead?"))}</label>'
                 f'<textarea id="n-{cid}" rows="2"></textarea></div><p class="saved" id="sv-{cid}" aria-live="polite"></p></fieldset></article>')
body = ''.join(parts)

SINCE = [
    'The device round (18 December): 44 of 48 Pass. Accept for 18.11, 18.12 and 18.15; Revise for 18.13 and 18.14.',
    'Check 13 failed on the iPhone (card 2). Your comments on check 7 (card 1) and check 16 (card 3), and in the chat, the buttons beside the name (card 4).',
    'Size: cards 1 to 3 about 1 point each, card 4 about 3 (a new unit with its own checks): about 6 in all, so release 18b about 32. Then a short device re-check of the changed units.',
]
NOTICED = [
    'Check 14, left blank with your question: your first picture, the Attack & Damage window with “Your weapons’ own rules”, is what the check expected, so it passes. The other two show the Weapons card’s Katana row and its i window; that card is on screen up to 18.14 and leaves the screen with 18.15.',
    'That Weapons card’s own Notes box cuts its note off too, but from 18.15 that card is not on screen.',
    'In Edit, emptying the Name and pressing Save keeps the old name, with no message. Card 1 does not change that.',
    'Each “After” is drawn in the test browser only. Nothing is built until you answer.',
]


def swap(t, a, b):
    assert t.count(a) == 1, (a[:60], t.count(a))
    return t.replace(a, b)


tpl = (HERE / 'board-template.html').read_text(encoding='utf-8')
tpl = swap(tpl, '<title>Group 3 Reference Text Board</title>', '<title>Phase 18 Release 18b Revisions Board</title>')
tpl = swap(tpl, '/* Release 15b group 3 (B06, B10, B11, B16), 30 November 2026.', '/* Phase 18 (Part H) release 18b revision board, round 1, 18 December 2026. 15b group 3’s template, as step 3.5’s rounds used it.')
tpl = swap(tpl, '.pair.one{grid-template-columns:minmax(0,420px)}', '.pair.one{grid-template-columns:minmax(0,640px)}')
tpl = swap(tpl, 'Choose an answer; <b>Change it</b> opens a box for what you want instead.', 'Choose an answer; <b>Something else</b> opens a box for what you want instead.')
tpl = swap(tpl, '<p class="kicker">Release 15b · Group 3 · Reference text</p>', '<p class="kicker">After Phase 15 · Step 3.5 · Phase 18 · Release 18b · Revisions</p>')
tpl = swap(tpl, '<h1>The Clan &amp; School page, and three fixes in Search</h1>', '<h1>Four changes from release 18b’s device round</h1>')
lede_at = tpl.index('<p class="lede">')
lede_end = tpl.index('</p>', lede_at) + 4
tpl = tpl[:lede_at] + ('<p class="lede">One change per card, from your answers and comments in the checklist and the chat. Each card shows today’s sheet beside the change; '
                       'my recommendation is marked. Nothing is built until you answer.</p>') + tpl[lede_end:]
tpl = swap(tpl, '<h2>Since the audit (31 October)</h2>', '<h2>Where this comes from</h2>')
foot_at = tpl.index('from the live sheet (B18 live)')
foot_end = tpl.index('</p>', foot_at)
tpl = tpl[:foot_at] + ('from release 18b’s build (application sha256 ' + A['build']['sha256'][:8] + '…' + A['build']['sha256'][-6:] + ', preview claude-p18-15) and, for card 2’s first pair, '
                       'its stage with 18.11 to 18.13 only (' + A['stage10']['sha256'][:8] + '…, preview claude-p18-13), in the project’s test browser at 390 × 844 (an iPhone), 768 × 1024 (an iPad held upright) '
                       'and 1440 × 1000 (a laptop), as Kakita Aiko: a Kakita Bushi applied through the sheet’s own pickers, with the Katana and Wakizashi of her outfit and a Yumi added with + Add Weapon. '
                       'The “after” pictures have the change drawn in that browser only.') + tpl[foot_end:]
tpl = swap(tpl, "localStorage.setItem('g3r1-'+id", "localStorage.setItem('p18b-r1-'+id")
tpl = swap(tpl, "localStorage.getItem('g3r1-'+id)", "localStorage.getItem('p18b-r1-'+id)")
tpl = swap(tpl, "board:'15b-g3',round:1,", "board:'p18-18b-revisions',round:1,")
ids = [{'id': c['id'], 'group': c['group'], 'title': c['title']} for c in CARDS]
page = (tpl.replace('{{CARDS}}', body).replace('{{TOTAL}}', str(len(CARDS)))
        .replace('{{SINCE}}', ''.join(f'<li>{E(r)}</li>' for r in SINCE))
        .replace('{{NOTICED}}', ''.join(f'<li>{E(r)}</li>' for r in NOTICED))
        .replace('{{CAPTURED}}', E(A['captured_utc'][:16].replace('T', ' ') + ' UTC'))
        .replace('{{IDS}}', json.dumps(ids, ensure_ascii=False))
        .replace('{{WORDS}}', json.dumps({c['id']: dict(c['options']) for c in CARDS}, ensure_ascii=False)))
assert '{{' not in page
assert len(CARDS) == 4 and count[0] == 14, count
TITLE = '<title>Phase 18 Release 18b Revisions Board</title>'
SEARCH = ('A four-card mock-up board for a character sheet: today’s screens beside four small changes from a device check, '
          'with one answer to pick on each. Reads like a design review or sign-off sheet.')
full = ('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' + TITLE +
        f'<meta name="claude:search" content="{E(SEARCH)}">'
        '<style>:root{padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>'
        '</head><body>' + swap(page, TITLE, '') + '</body></html>\n')
out.write_text(page, encoding='utf-8', newline='\n')
whole = out.with_name(out.stem + '-page.html')
whole.write_text(full, encoding='utf-8', newline='\n')
print(f'{len(CARDS)} cards, {count[0]} pictures; {out} {out.stat().st_size:,} bytes; {whole.name} {whole.stat().st_size:,} bytes')
