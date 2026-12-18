"""Step 3.5 (Phase 18, Part H), round 3 board: one card. The owner's answer to round 2's card 4 (an i beside each
weapon), 18 December 2026: "Change it", the i's look cluttered with several weapons; is there an alternative? Round 2's
builder and template, cut to one card: Now (round 2's design) above four alternatives, each After beside its window,
one answer. Every fact the card quotes is asserted against cards.json (measured from the 18a build).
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
assert A['sha'].startswith('451c53e4'), 'not the 18a build'
assert A['start'] == [['Katana', '1'], ['Wakizashi', '0'], ['Naginata', '0']], A['start']
assert A['bLines'] == ['Kenjutsu · Attack 4k3 · Damage 5k2 · Medium', 'Kenjutsu · Attack 4k3 · Damage 4k2 · Medium',
                       'Polearms · Attack 3k3 · Damage 5k2 · Large'], A['bLines']
OWN = A['ownRules']
assert OWN['Katana'][0].startswith('Spend 1 Void Point') and OWN['Wakizashi'] == ['May be thrown up to 20 feet.'] and OWN['Naginata'] == [], OWN
assert A['windows']['Katana'].startswith('Katana — Kenjutsu\nPrinted DR 3k2') and 'ATTACK ROLL — 4k3' in A['windows']['Katana']
assert A['formula'].startswith('Attack = Weapon Skill Rank + Trait, keep Trait.'), A['formula']

LL = {x['name']: x for x in A['longLines']}
assert A['longAdded'] == ['Yumi', 'Kusarigama', 'Masakari', 'Blowgun', 'Lance'], A['longAdded']
assert LL['Yumi']['one'] == 'Kyujutsu · Attack 4k3 · Damage 4k2 (Willow Leaf) · Range 250 ft · Large', LL['Yumi']
assert LL['Blowgun']['two'] == ['Ninjutsu · Medium', 'Attack 3k3 · Damage flat'], LL['Blowgun']
assert LL['Masakari']['one'] == 'Heavy Weapons · Attack 3k3 · Damage 4k3 · Medium' and len(LL) == 9, LL
assert A['longRows'][0].startswith('KatanaMain hand') and A['longRows'][1].startswith('WakizashiOff hand'), A['longRows'][:2]
ALL = json.loads((HERE / 'probe-long.json').read_text(encoding='utf-8'))['all']
LINES = sorted(len(' · '.join([x['skill'], 'Attack ' + x['roll'], 'Damage ' + x['dmg'], x['size']])) for x in ALL)
assert len(ALL) == 48 and LINES[-1] == 48, (len(ALL), LINES[-3:])
RULED = [r for r in A['long'] if r['rules']]
assert len(RULED) == 7, [r['name'] for r in RULED]


def P(name, cap, kind):
    return ('pic', name, cap, kind)


CARDS = [
    dict(id='row-info', part='', group='Each weapon · a question',
         title='Each weapon’s information, without an i on every row',
         where='Equipment, Weapons you own (as round 2 agreed it: one list, + Add Weapon’s window, Edit on each weapon)',
         places=[('Now: round 2’s card 4', [P('now-row-i', 'Now: an i beside each name', 'now'),
                                            P('a-window', 'What each i opens: the weapon’s window, as today', 'now')]),
                 ('A · Tap the weapon’s name', [P('a-name', 'After: no i; a dotted line under each name', 'after'),
                                                P('a-window', 'Tapping Katana opens its window, as today', 'after')]),
                 ('B · Attack and Damage on the row (recommended)', [P('b-facts', 'After: the second line gives Attack and Damage', 'after'),
                                                                     P('b-window', 'The heading’s one i also gives each weapon’s own rule', 'after')]),
                 ('C · Inside Edit', [P('c-rows', 'After: no i; Edit is the way in', 'after'),
                                      P('c-edit-window', 'Edit opens with the weapon’s window above its fields', 'after')]),
                 ('D · All in the heading’s i', [P('d-heading', 'After: no i on the rows; the heading’s i only', 'after'),
                                                 P('d-window', 'It opens every weapon’s window, one after another', 'after')])],
         lines=['Your answer to round 2’s card 4: “the i beside each name looks a bit cluttered when you have multiple weapons with multiple tool tips; is there an alternative?” Each weapon’s window gives its Skill and dice, how Attack and Damage are worked out, and the weapon’s own rule (the Katana’s Void, the Wakizashi’s throw). Card 1 already puts one i on the heading: the Attack & Damage sums, from the Weapons card.',
                'A · Tap the name. For: nothing added to the row, and the whole window as today. Against: a name you can tap is less plain than an i; only the dotted line says so.',
                'B · Attack and Damage on the row’s own second line, and the heading’s i gives each weapon’s own rule under the sums. For: the numbers you play with are on the row with nothing to open, and the card keeps one i. Against: the working (Rank + Agility…) leaves the Equipment page; the roll preview still shows it each time you roll (Phase 4, Part G). A weapon’s rule is in the heading’s list, not beside it.',
                'Why I recommend B: the Attack and Damage you choose a weapon by are on its row, worked out by the sheet, with nothing to open or remember; the card keeps one i, your own rule, which is what takes away the clutter; Armour you own already shows its numbers this way (Armor TN and Reduction on the line under the name, no i on each armour), so the two lists would match; and nothing is lost: the working is in the roll preview each time you roll, and each weapon’s own rule is in the heading’s i.',
                'C · Inside Edit. For: no new control. Against: reading about a weapon means opening its edit form, and the fields start lower down. Edit works in Play too (the Equipment rows are not locked in Play).',
                'D · All in the heading’s i. For: one control and nothing lost. Against: one long window to read through for one weapon, and nothing more on the row.'],
         options=[('name', 'A · Tap the name'), ('facts', 'B · Attack and Damage on the row'), ('edit', 'C · Inside Edit'),
                  ('heading', 'D · All in the heading’s i'), ('change', 'Something else')], rec='facts',
         note='What should it be?'),
    dict(id='row-layout', part='', group='Option B with longer weapons · a question',
         title='If B: Attack and Damage on one line, as Armour you own has, or on two lines',
         where='Equipment, Weapons you own, the line under each weapon’s name',
         places=[('Now: Armour you own already shows its numbers on the line under the name', [P('a1-equipment', 'Now: Armour you own (below the weapons)', 'now')]),
                 ('Nine weapons, iPhone width (390)', [P('bl-one-390', 'One line, as armour (recommended)', 'after'),
                                                       P('bl-two-390', 'Two lines', 'after')]),
                 ('Nine weapons, a smaller Android phone (360)', [P('bl-one-360', 'One line, as armour (recommended)', 'after'),
                                                                   P('bl-two-360', 'Two lines', 'after')]),
                 ('The heading’s i with these nine weapons', [P('bl-window', 'The sums, then seven weapons’ own rules; it scrolls', 'after')])],
         lines=[f'Your question: how B looks with longer, more complex weapons. I measured all {len(ALL)} weapons in the sheet’s list: the longest line is {LINES[-1]} characters (Heavy Weapons and Chain Weapons). Bows add the arrow they are loaded with; the Blowgun has no damage dice (the sheet adds no Trait to it), so its line says “Damage flat” and its rule is in the heading’s i; a weapon of your own can have a long name, which wraps as names do today.',
                'The pictures: Kakita Aiko with nine weapons. Her Katana (main hand) and Wakizashi (off hand), the Naginata, a Yumi, a Kusarigama, a Masakari, a Blowgun, a Lance, and a no-dachi of her own with a long name.',
                'A ranged weapon also shows its range (Wakizashi 20 ft, Yumi 250 ft). Each fact is kept whole, so a line breaks between facts, never inside one.',
                'One line, as Armour you own (recommended). For: the same pattern as the armour list below it, so the page reads one way; a short weapon takes one line. Against: a long weapon wraps, so Attack and Damage are not always in the same place.',
                'Two lines: Skill, size and range, then Attack and Damage. For: Attack and Damage sit in the same place on every weapon. Against: every weapon takes a line more, and it no longer matches the armour list (making armour match would be its own question).',
                'Either way, the heading’s i grows with your weapons: with these nine it gives the sums and seven weapons’ own rules, and on a phone it scrolls (the Blowgun’s and the Lance’s rules are below the fold).'],
         options=[('one', 'One line, as armour'), ('two', 'Two lines'), ('change', 'Something else')], rec='one',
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
        parts.append(f'<div class="place"><p class="pname">{E(pname)}</p><div class="pair' + (' one' if len(made) == 1 else '') + '">' + ''.join(made) + '</div></div>')
    parts.append('<ul class="lines">' + ''.join(f'<li>{E(l)}</li>' for l in c['lines']) + '</ul>')
    btns = ''.join(f'<label class="opt"><input type="radio" name="r-{cid}" id="r-{cid}-{v}" value="{v}"><span>{E(t)}'
                   f'{"<small>Recommended</small>" if v == c["rec"] else ""}</span></label>' for v, t in c['options'])
    parts.append(f'<fieldset class="answer" id="d-{cid}"><legend>Your answer</legend><div class="opts">{btns}</div>'
                 f'<div class="notewrap" id="nw-{cid}" hidden><label for="n-{cid}">{E(c.get("note", "What should it be instead?"))}</label>'
                 f'<textarea id="n-{cid}" rows="2"></textarea></div><p class="saved" id="sv-{cid}" aria-live="polite"></p></fieldset></article>')
body = ''.join(parts)  # one card: no list of cards

SINCE = [
    'Round 2 (answered 17 December): one weapons list; + Add Weapon opens a window with Search and a Skill list; Something else… adds a weapon of your own; Edit on each weapon, as armour has; weapons first, as 18b. Card 4, an i beside each weapon: “Change it”.',
    '18 December: you like B, and asked how it looks with longer, more complex weapons and why I recommend it. Card 2 answers the first (it matters only if you choose B); card 1 now gives the reasons.',
    'So this card replaces round 2’s unit 18.13 (the i on each weapon, about 2 points). Whichever you choose stays about that size (B and D about 3), and 18b stays about 25 points.',
]
NOTICED = [
    'The heading’s i is card 1’s, approved in round 2: the Attack & Damage sums. B and D add to its window; A and C leave it as it is.',
    'With these three weapons B’s line fits on one line; card 2 shows longer ones.',
    'A weapon of your own (card 3) has no library entry, so its window says it rolls what you typed; under B its row shows what you typed.',
    'Armour you own’s rows are not changed by these cards. Its line can break inside a fact on a phone (“Athletics / and Stealth TN +5”); keeping its facts whole would be a separate change.',
    '“Damage flat” is drawn from the sheet’s own words for the Blowgun (“Flat DR — no Trait is added”); the wording can change at build.',
]


def swap(t, a, b):
    assert t.count(a) == 1, (a[:60], t.count(a))
    return t.replace(a, b)


tpl = (HERE / 'board-template.html').read_text(encoding='utf-8')
tpl = swap(tpl, '<title>Group 3 Reference Text Board</title>', '<title>Phase 18 Weapon Information Board</title>')
tpl = swap(tpl, '/* Release 15b group 3 (B06, B10, B11, B16), 30 November 2026.', '/* Step 3.5 (Phase 18, Part H), round 3: each weapon’s information, 18 December 2026. 15b group 3’s template, as rounds 1 and 2 used it.')
tpl = swap(tpl, '.pair.one{grid-template-columns:minmax(0,420px)}',
           '.pair.one{grid-template-columns:minmax(0,420px)}\n.txt{border:1px solid var(--line);border-radius:6px;background:var(--paper);padding:10px 12px;font-size:.92rem}\n.txt.now{border-left:4px solid var(--now)}\n.txt.after{border-left:4px solid var(--after)}')
tpl = swap(tpl, 'Choose an answer; <b>Change it</b> opens a box for what you want instead.', 'Choose an answer; <b>Something else</b> opens a box for what you want instead.')
tpl = swap(tpl, '<p class="kicker">Release 15b · Group 3 · Reference text</p>', '<p class="kicker">After Phase 15 · Step 3.5 · Phase 18 · Round 3</p>')
tpl = swap(tpl, '<h1>The Clan &amp; School page, and three fixes in Search</h1>', '<h1>Each weapon’s information, without an i on every row</h1>')
lede_at = tpl.index('<p class="lede">')
lede_end = tpl.index('</p>', lede_at) + 4
tpl = tpl[:lede_at] + ('<p class="lede">Card 1, from your answer to round 2’s card 4, shows round 2’s design (an i on each weapon) and four alternatives; card 2, from your question on B, shows it with longer weapons. '
                       'My recommendation is marked on each. Nothing is built until you answer.</p>') + tpl[lede_end:]
tpl = swap(tpl, '<h2>Since the audit (31 October)</h2>', '<h2>Where this comes from</h2>')
foot_at = tpl.index('from the live sheet (B18 live)')
foot_end = tpl.index('</p>', foot_at)
tpl = tpl[:foot_at] + ('from release 18a’s build (live since 18 December; application sha256 ' + A['sha'][:8] + '…' + A['sha'][-6:] + ') in the project’s test browser, '
                       'at 390 × 844 (a phone), as Kakita Aiko, a Kakita Bushi applied through the sheet’s own pickers, with the outfit’s weapon chosen '
                       '(Naginata) and the Katana in her main hand, her rows with round 2’s Edit. The “after” pictures have the change drawn in that browser only, with the sheet’s '
                       'own windows and buttons: the weapon window the Weapons card’s i opens today, the info window, and Add armour’s form.') + tpl[foot_end:]
tpl = swap(tpl, "localStorage.setItem('g3r1-'+id", "localStorage.setItem('s35r3-'+id")
tpl = swap(tpl, "localStorage.getItem('g3r1-'+id)", "localStorage.getItem('s35r3-'+id)")
tpl = swap(tpl, "board:'15b-g3',round:1,", "board:'step3.5-weapons',round:3,")
ids = [{'id': c['id'], 'group': c['group'], 'title': c['title']} for c in CARDS]
page = (tpl.replace('{{CARDS}}', body).replace('{{TOTAL}}', str(len(CARDS)))
        .replace('{{SINCE}}', ''.join(f'<li>{E(r)}</li>' for r in SINCE))
        .replace('{{NOTICED}}', ''.join(f'<li>{E(r)}</li>' for r in NOTICED))
        .replace('{{CAPTURED}}', E(A['captured'][:16].replace('T', ' ') + ' UTC'))
        .replace('{{IDS}}', json.dumps(ids, ensure_ascii=False))
        .replace('{{WORDS}}', json.dumps({c['id']: dict(c['options']) for c in CARDS}, ensure_ascii=False)))
assert '{{' not in page
assert len(CARDS) == 2 and len(CARDS[0]['options']) == 5 and len(CARDS[1]['options']) == 3
TITLE = '<title>Phase 18 Weapon Information Board</title>'
SEARCH = ('A one-card mock-up board for a character sheet: today’s weapon rows beside four ways to show each weapon’s information, '
          'with one answer to pick. Reads like a design review or sign-off sheet.')
full = ('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' + TITLE +
        f'<meta name="claude:search" content="{E(SEARCH)}">'
        '<style>:root{padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>'
        '</head><body>' + swap(page, TITLE, '') + '</body></html>\n')
out.write_text(page, encoding='utf-8', newline='\n')
whole = out.with_name(out.stem + '-page.html')
whole.write_text(full, encoding='utf-8', newline='\n')
print(f'{len(CARDS)} cards, {count[0]} pictures; {out} {out.stat().st_size:,} bytes; {whole.name} {whole.stat().st_size:,} bytes')
