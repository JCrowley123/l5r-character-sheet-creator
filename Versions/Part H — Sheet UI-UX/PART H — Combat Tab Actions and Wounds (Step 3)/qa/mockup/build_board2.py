"""Step 3 after Phase 15 (the Combat tab) board, round 2, 12 December 2026.
   python -X utf8 build_board2.py <round 1 pictures> <round 2 pictures> <out.html> [--quality 76]
The owner answered round 1's 18 cards on 12 December: every card approved or answered as recommended, with two notes.
Question 4 part 2: the wound log also keeps no more than its 10 latest entries (recorded, no picture needed). Card 16:
the Rest button needs an icon, D&D Beyond's line-art campfire as the reference. This round is that one card; pictures
from cards2.cjs, round 1's header as Now. Same template and rules as round 1 (build_board.py)."""
import base64, html, io, json, pathlib, sys
from PIL import Image

HERE = pathlib.Path(__file__).resolve().parent
args = sys.argv[1:]
quality = 76
if '--quality' in args:
    i = args.index('--quality'); quality = int(args[i + 1]); del args[i:i + 2]
r1, r2, out = pathlib.Path(args[0]), pathlib.Path(args[1]), pathlib.Path(args[2])
A = json.loads((r1 / 'cards.json').read_text(encoding='utf-8'))
B = json.loads((r2 / 'cards2.json').read_text(encoding='utf-8'))
assert not A['errors'] and not B['errors'], (A['errors'], B['errors'])
assert A['source_sha256'] == B['source_sha256'] == '3d01ae23de51464317c8c7412496b9afa35b4d3ba2c056f0a31cb757a110fdc5'
M2 = B['measured']
E = lambda s: html.escape(str(s), quote=True)
count = [0]
P = M2['phone']
assert P['sameRowAsVoid'] and P['right'] <= P['vw'] and P['icon'] == 18 and P['iconColor'] == P['color'], P
assert M2['phoneFight']['sameRowAsVoid'] and M2['laptop']['w'] == P['w'], M2

CARDS = [
    dict(id='r2rest', part='The Rest button', group='Rest',
         title='The Rest button carries a small campfire, drawn in the sheet’s ink',
         where='The header on every page, and the Rest window’s title.',
         lines=[
             'From your note on round 1’s card 16, which you approved: an icon on the Rest button, like D&D Beyond’s line-art campfire.',
             'Our own drawing: a flame over two crossed logs, in the same ink and line weight as the Armor TN shield, before the word Rest.',
             f'The button is {P["w"]} px wide with it; on a phone it still fits at the end of the second row, beside Void.',
             'Greyed in a fight (your answer to question 4, part 1), the icon greys with it. The Rest window’s title carries the same campfire.'],
         options=[('approve', 'Approve'), ('change', 'Change it'), ('none', 'No icon after all')], rec='approve',
         places=[('Phone', 'phone', [('r1:after-header', 'Round 1', 'now'), ('r2:r2-rest-phone', 'Round 2', 'after')]),
                 ('Phone, in a fight', 'phone', [('r1:after-header-fight', 'Round 1', 'now'), ('r2:r2-rest-phone-fight', 'Round 2', 'after')]),
                 ('Laptop', 'laptop', [('r2:r2-rest-laptop', 'Round 2', 'after')]),
                 ('The Rest window', 'phone', [('r2:r2-rest-window', 'Round 2', 'after')])]),
]


def img(name, alt, wide=False):
    folder, base = name.split(':')
    im = Image.open((r1 if folder == 'r1' else r2) / (base + '.png')).convert('RGB')
    cap = 1200 if wide else 640
    if im.width > cap: im = im.resize((cap, round(im.height * cap / im.width)), Image.LANCZOS)
    buf = io.BytesIO(); im.save(buf, 'WEBP', quality=quality, method=6); count[0] += 1
    return (f'<img src="data:image/webp;base64,{base64.b64encode(buf.getvalue()).decode("ascii")}" width="{im.width}" '
            f'height="{im.height}" alt="{E(alt)}" loading="lazy">'), im.size


parts = []
for n, c in enumerate(CARDS, 1):
    cid = c['id']
    if c['part']: parts.append(f'<h2 class="part"><span>Part</span>{E(c["part"])}</h2>')
    parts.append(f'<article class="card" id="{cid}"><p class="count">Card {n} of {len(CARDS)} · {E(c["group"])}</p>'
                 f'<h2>{E(c["title"])}</h2><p class="where"><b>Where:</b> {E(c["where"])}</p>')
    for pname, dev, figs in c['places']:
        wide = dev == 'laptop'
        made = [(img(f, pname + ': ' + cap, wide), cap, k) for f, cap, k in figs]
        flat = any(w > 1.9 * h for (_, (w, h)), _, _ in made)
        cls = (' one' + (' full' if wide else '')) if len(figs) == 1 else (' stack' if flat else '')
        parts.append(f'<div class="place"><p class="pname">{E(pname)}</p><div class="pair{cls}">' +
                     ''.join(f'<figure><figcaption class="{k}">{E(cap)}</figcaption>{tag}</figure>' for (tag, _), cap, k in made) +
                     '</div></div>')
    parts.append('<ul class="lines">' + ''.join(f'<li>{E(l)}</li>' for l in c['lines']) + '</ul>')
    btns = ''.join(f'<label class="opt"><input type="radio" name="r-{cid}" id="r-{cid}-{v}" value="{v}"><span>{E(t)}'
                   f'{"<small>Recommended</small>" if v == c["rec"] else ""}</span></label>' for v, t in c['options'])
    parts.append(f'<fieldset class="answer" id="d-{cid}"><legend>Your answer</legend><div class="opts">{btns}</div>'
                 f'<div class="notewrap" id="nw-{cid}" hidden><label for="n-{cid}">{E(c.get("note", "What should it be instead?"))}</label>'
                 f'<textarea id="n-{cid}" rows="2"></textarea></div><p class="saved" id="sv-{cid}" aria-live="polite"></p></fieldset></article>')
body = ''.join(parts)

SINCE = [
    'Round 1 (answered 12 December): all 18 cards approved or answered as recommended. Filter buttons left out (card 2). Question 9: Move with distances. Question 8: armour as an item with a type. Question 4, part 1: Rest greyed out in a fight.',
    'Question 4, part 2, with your change: the wound log clears itself when you are back to no Wounds, Undo covers the latest entry, and the log keeps no more than its 10 latest entries.',
    'Card 16 (Rest) approved, with your note that the Rest button needs an icon: this round’s one card.',
]
NOTICED = [
    'The campfire is drawn for this board; the built one is the same drawing, as a small inline picture the sheet carries itself.',
]


def swap(t, a, b):
    assert t.count(a) == 1, (a[:60], t.count(a))
    return t.replace(a, b)


tpl = (HERE / 'board-template.html').read_text(encoding='utf-8')
tpl = swap(tpl, '<title>Group 3 Reference Text Board</title>', '<title>Step 3 Combat Tab Board</title>')
tpl = swap(tpl, '/* Release 15b group 3 (B06, B10, B11, B16), 30 November 2026.', '/* Step 3 after Phase 15 (the Combat tab: actions and wounds), round 2, 12 December 2026. 15b group 3’s template, as step 2 used it.')
tpl = swap(tpl, '.pair.one{grid-template-columns:minmax(0,420px)}', '.pair.one{grid-template-columns:minmax(0,420px)}\n.pair.one.full{grid-template-columns:1fr}')
tpl = swap(tpl, '<p class="kicker">Release 15b · Group 3 · Reference text</p>', '<p class="kicker">After Phase 15 · Step 3 · The Combat tab · Round 2</p>')
tpl = swap(tpl, '<h1>The Clan &amp; School page, and three fixes in Search</h1>', '<h1>A campfire on the Rest button</h1>')
tpl = swap(tpl, '<p class="lede">Four findings from the audit: B06 (the Clan &amp; School page’s repeated text), B10 (“Formerly” tags), B11 (the Instigator’s Blackmail) and B16 (a page range split by its badge). Each card shows today’s sheet beside the change, one change per card. The last two cards ask whether the same change should reach other places. Nothing is built until you answer.</p>',
           '<p class="lede">Round 2, from your note on round 1: one card, the Rest button’s icon. “Round 1” is the button as round 1 drew it. Everything else from round 1 stands. Nothing is built until you answer.</p>')
tpl = swap(tpl, '<h2>Since the audit (31 October)</h2>', '<h2>Since round 1</h2>')
tpl = swap(tpl, 'from the live sheet (B18 live) in the project’s test browser, at 375 × 812 (a phone) and 1440 × 1000 (a laptop). The “after” pictures have the change drawn in that browser only.',
           'from the live sheet (Phase 16 live) in the project’s test browser, at 390 × 844 (a phone) and 1440 × 1000 (a laptop), as two test characters: Mirumoto Kenji (made for this board through the sheet’s own pickers) and the dense test Kuni Shugenja. The “after” pictures have the change drawn in that browser only.')
tpl = swap(tpl, "localStorage.setItem('g3r1-'+id", "localStorage.setItem('s3r2-'+id")
tpl = swap(tpl, "localStorage.getItem('g3r1-'+id)", "localStorage.getItem('s3r2-'+id)")
tpl = swap(tpl, "board:'15b-g3',round:1,", "board:'step3',round:2,")
ids = [{'id': c['id'], 'group': c['group'], 'title': c['title']} for c in CARDS]
page = (tpl.replace('{{CARDS}}', body).replace('{{TOTAL}}', str(len(CARDS)))
        .replace('{{SINCE}}', ''.join(f'<li>{E(r)}</li>' for r in SINCE))
        .replace('{{NOTICED}}', ''.join(f'<li>{E(r)}</li>' for r in NOTICED))
        .replace('{{CAPTURED}}', E(B['captured_utc'][:16].replace('T', ' ') + ' UTC'))
        .replace('{{IDS}}', json.dumps(ids, ensure_ascii=False))
        .replace('{{WORDS}}', json.dumps({c['id']: dict(c['options']) for c in CARDS}, ensure_ascii=False)))
assert '{{' not in page
out.write_text(page, encoding='utf-8', newline='\n')
print(f'{len(CARDS)} cards, {count[0]} pictures; {out} {out.stat().st_size:,} bytes')
TITLE = '<title>Step 3 Combat Tab Board</title>'
SEARCH = ('A mock-up board for a character sheet: cards showing the sheet beside a proposed change to its Combat page, with an '
          'answer to pick on each card. Reads like a design review or sign-off sheet.')
full = ('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' + TITLE +
        f'<meta name="claude:search" content="{E(SEARCH)}">'
        '<style>:root{padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>'
        '</head><body>' + swap(page, TITLE, '') + '</body></html>\n')
pub = out.with_name(out.stem + '-page.html')
pub.write_text(full, encoding='utf-8', newline='\n')
print(f'published form: {pub} {pub.stat().st_size:,} bytes')
