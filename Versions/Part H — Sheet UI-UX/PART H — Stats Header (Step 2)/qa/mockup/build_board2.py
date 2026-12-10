"""Step 2 after Phase 15 (the stats header) board, round 2, 10 December 2026.
   python -X utf8 build_board2.py <round 1 pictures> <round 2 pictures> <out.html> [--quality 76]
The owner answered round 1 the same day (every card as recommended except Rest, which goes in the header as a button)
and asked for two more things: a header that looks like part of the sheet rather than a strip added to it (D&D Beyond's
character header as the reference), and a picture of the character, a person outline until one is chosen. Same
template and rules as round 1 (build_board.py): one change per card, round 1's approved header as Now, the
recommendation first; every number quoted is asserted against cards.json and cards2.json."""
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
assert A['source_sha256'] == B['source_sha256'] == '33ac9cd3b2fbc80e8df1d87564e907c103faa6e14b603611bea31f803f2110ea'
M1, M2 = A['measured'], B['measured']
P1, P2, L1, L2 = M1['phone'], M2['phone'], M1['laptop'], M2['laptop']
E = lambda s: html.escape(str(s), quote=True)
count = [0]

# ---- Values the words quote ----
assert P1['now']['topbar'] == 99 and P1['now']['page']['h'] == 641 and P1['after']['topbar'] == 101 and P1['fight']['topbar'] == 120
assert P2['look']['topbar'] == P2['pic']['topbar'] == 142 and P2['look']['page']['h'] == 598, P2['look']
assert P2['fight']['topbar'] == 169 and P2['fight']['page']['h'] == 571, P2['fight']
assert L1['after']['topbar'] == 81 and L2['look']['topbar'] == L2['pic']['topbar'] == 85 and L2['fight']['topbar'] == 112 and L1['fight']['topbar'] == 100
for dev in (P2, L2):
    for k in ('look', 'pic', 'fight'):
        assert not dev[k]['hscroll'] and all(c['fits'] for c in dev[k]['cells']) and len(dev[k]['cells']) == 5 and dev[k]['rest'], dev[k]
assert P2['pic']['pic'] == {'x': 12, 'y': 111, 'w': 54, 'h': 54} and L2['pic']['pic']['w'] == 46
assert P2['names'] == [{'name': 'Kuni Tetsuya', 'cut': False}, {'name': 'Bayushi Kachiko', 'cut': False}, {'name': 'Hida Yakamo no Kazuhiro', 'cut': True}]
assert M2['track'][0] == 'wound-seg sev-ok current' and len(M2['track']) == 8
assert M2['fight'] == {'round': '2', 'stance': 'Attack'} and P2['statsFight']['level'] == 'Nicked' and P2['statsFight']['score'] == '21'

CARDS = [
    dict(id='r2phone', part='The header’s look', group='Look',
         title='On a phone, the header looks like part of the sheet',
         where='The top of every page on a phone (pictured: Clan & School).',
         lines=[
             'From your note on round 1: the boxed tiles looked added on, not part of the sheet. D&D Beyond’s character header was your reference.',
             'After, the boxes go. Each stat uses the sheet’s own small capitals for its label and a thin line between stats, like the header’s own line under your name.',
             'Armor TN sits in an ink shield. Void shows the Void card’s own dots. Wounds has a small copy of the Combat page’s wound track, with your current Wound Rank filled in.',
             'Rest, as you chose on round 1, is a button beside the stats, drawn like Manage.',
             f'It takes two lines instead of one: the header is {P2["look"]["topbar"]} px (round 1: {P1["after"]["topbar"]} px; today: {P1["now"]["topbar"]} px), so the page keeps {P2["look"]["page"]["h"]} of its {P1["now"]["page"]["h"]} px.',
             'Tapping a stat still takes you to its card (round 1, card 3).'],
         options=[('approve', 'Approve'), ('change', 'Change it'), ('keep', 'Keep round 1’s look')], rec='approve',
         places=[('Phone', 'phone', [('r1:header-phone-after', 'Now (round 1)', 'now'), ('r2:r2-look-phone', 'After', 'after')])]),
    dict(id='r2laptop', part=None, group='Look',
         title='On a laptop, the same look in the name row',
         where='The top of every page on a laptop or tablet.',
         lines=[
             'The same change as card 1, on one line: Wounds with its track, Armor TN in its shield, Initiative, Void with its dots, Spell slots, then Rest.',
             f'The header is {L2["look"]["topbar"]} px (round 1 and today: {L1["after"]["topbar"]} px).'],
         options=[('approve', 'Approve'), ('change', 'Change it'), ('keep', 'Keep round 1’s look')], rec='approve',
         places=[('Laptop', 'laptop', [('r1:header-laptop-after', 'Now (round 1)', 'now'), ('r2:r2-look-laptop', 'After', 'after')])]),
    dict(id='r2pic', part='A picture of your character', group='Picture',
         title='A picture of your character, a person outline until you choose one',
         where='The header on every page: on a phone left of the stats, on a laptop left of your name.',
         lines=[
             'From your note on round 1, with D&D Beyond’s portrait as the reference.',
             'Until you choose a picture it shows a person outline, framed in the seal’s brown.',
             'In Manage, tap it to choose a picture from your phone or computer, or to remove it. It is saved with the character, made small so saves stay small, and goes with Export JSON.',
             f'It adds no height: on a phone it sits beside the two lines of stats ({P2["pic"]["pic"]["w"]} px square); on a laptop it sits before your name.',
             'It adds about 10 points to step 2 (my estimate): choosing, shrinking and saving the picture, plus its checks.',
             'Or later, as a step of its own: the header is built without it and gains it then.'],
         options=[('approve', 'Approve, in step 2'), ('later', 'Later, as its own step'), ('change', 'Change it'), ('out', 'Leave it out')], rec='approve',
         places=[('Phone', 'phone', [('r2:r2-look-phone', 'Without', 'now'), ('r2:r2-pic-phone', 'With the picture', 'after')]),
                 ('Laptop', 'laptop', [('r2:r2-pic-laptop', 'With the picture', 'after')])]),
    dict(id='r2fight', part='Everything together', group='Together',
         title='In a fight, with cards 1 to 3',
         where='The header on every page while Combat active is ticked (pictured: Skills, Round 2, Attack stance, 12 Wounds, Initiative Score 21).',
         lines=[
             'The fight line you approved on round 1 (card 5), under the new look.',
             f'On a phone the header is {P2["fight"]["topbar"]} px while the fight lasts (round 1: {P1["fight"]["topbar"]} px), so the page keeps {P2["fight"]["page"]["h"]} of its {P1["now"]["page"]["h"]} px. On a laptop it is {L2["fight"]["topbar"]} px (round 1: {L1["fight"]["topbar"]} px).',
             'Wounds shows Nicked in red, with the track’s second part filled.'],
         options=[('approve', 'Approve'), ('change', 'Change it')], rec='approve',
         places=[('Phone', 'phone', [('r1:fight-phone-after', 'Now (round 1)', 'now'), ('r2:r2-fight-phone', 'After', 'after')]),
                 ('Laptop', 'laptop', [('r1:fight-laptop-after', 'Now (round 1)', 'now'), ('r2:r2-fight-laptop', 'After', 'after')])]),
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
    'Round 1 (10 December): you approved the phone and laptop header, tapping a stat to reach its card, Quick Access going, the fight line, both Combat page i changes, and (1) on questions 2 and 7. Rest goes in the header as a button, not in the ⋯ menu.',
    'Question 7’s three conditional bonuses (Ox Bushi mounted, Ujina with two knives, Yotsu in Round 1) wait for step 6, as the card said, since your answer carried no note.',
    'Your note the same day: the header looked added on rather than part of the sheet (D&D Beyond’s character header as the reference), and a picture of the character, a person outline until one is chosen, perhaps later.',
]
NOTICED = [
    'The Characters screen shows each character’s Clan mon. Whether it should show the picture instead is a question for later; not proposed.',
    'The person outline is drawn for this board. If you approve card 3, the built one follows the sheet’s ink style the same way.',
]


def swap(t, a, b):
    assert t.count(a) == 1, (a[:60], t.count(a))
    return t.replace(a, b)


tpl = (HERE / 'board-template.html').read_text(encoding='utf-8')
tpl = swap(tpl, '<title>Group 3 Reference Text Board</title>', '<title>Step 2 Stats Header Board</title>')
tpl = swap(tpl, '/* Release 15b group 3 (B06, B10, B11, B16), 30 November 2026.', '/* Step 2 after Phase 15 (the stats header), round 2, 10 December 2026. 15b group 3’s template, as groups 4 and 5 used it.')
tpl = swap(tpl, '.pair.one{grid-template-columns:minmax(0,420px)}', '.pair.one{grid-template-columns:minmax(0,420px)}\n.pair.one.full{grid-template-columns:1fr}')
tpl = swap(tpl, '<p class="kicker">Release 15b · Group 3 · Reference text</p>', '<p class="kicker">After Phase 15 · Step 2 · The stats header · Round 2</p>')
tpl = swap(tpl, '<h1>The Clan &amp; School page, and three fixes in Search</h1>', '<h1>A header that belongs to the sheet</h1>')
tpl = swap(tpl, '<p class="lede">Four findings from the audit: B06 (the Clan &amp; School page’s repeated text), B10 (“Formerly” tags), B11 (the Instigator’s Blackmail) and B16 (a page range split by its badge). Each card shows today’s sheet beside the change, one change per card. The last two cards ask whether the same change should reach other places. Nothing is built until you answer.</p>',
           '<p class="lede">Round 2, from your note on round 1: the header’s look (cards 1 and 2), a picture of your character (card 3), and everything together in a fight (card 4). “Now” is round 1’s header as you approved it. Everything else from round 1 stands. Nothing is built until you answer.</p>')
tpl = swap(tpl, '<h2>Since the audit (31 October)</h2>', '<h2>Where this comes from</h2>')
tpl = swap(tpl, 'from the live sheet (B18 live) in the project’s test browser, at 375 × 812 (a phone) and 1440 × 1000 (a laptop). The “after” pictures have the change drawn in that browser only.',
           'from the live sheet (B19.1 live) in the project’s test browser, at 390 × 844 (a phone) and 1440 × 1000 (a laptop), as the dense test character. Round 1’s and round 2’s headers are both drawn in that browser only.')
tpl = swap(tpl, "localStorage.setItem('g3r1-'+id", "localStorage.setItem('s2r2-'+id")
tpl = swap(tpl, "localStorage.getItem('g3r1-'+id)", "localStorage.getItem('s2r2-'+id)")
tpl = swap(tpl, "board:'15b-g3',round:1,", "board:'step2',round:2,")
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
TITLE = '<title>Step 2 Stats Header Board</title>'
SEARCH = ('A mock-up board for a character sheet: cards showing the sheet beside a proposed change to its header, with an '
          'answer to pick on each card. Reads like a design review or sign-off sheet.')
full = ('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' + TITLE +
        f'<meta name="claude:search" content="{E(SEARCH)}">'
        '<style>:root{padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>'
        '</head><body>' + swap(page, TITLE, '') + '</body></html>\n')
pub = out.with_name(out.stem + '-page.html')
pub.write_text(full, encoding='utf-8', newline='\n')
print(f'published form: {pub} {pub.stat().st_size:,} bytes')
