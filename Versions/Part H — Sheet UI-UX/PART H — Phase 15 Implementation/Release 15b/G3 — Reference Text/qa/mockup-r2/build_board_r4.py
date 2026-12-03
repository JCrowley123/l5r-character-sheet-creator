"""Release 15b group 3, round 4 board: the Affinity and Deficiency badges without their i (3 December 2026).
   python -X utf8 build_board_r4.py <pictures folder> <out.html> [--quality 76]
One card. Round 1's approved template with round 4's words; pictures embedded as WebP (phone at most 640 px wide,
laptop 1200 px). Answers save in the board's `answers` collection under `b06noi` and `NOTE`."""
import base64, html, io, json, pathlib, sys
from PIL import Image

HERE = pathlib.Path(__file__).resolve().parent
args = sys.argv[1:]
quality = 76
if '--quality' in args:
    i = args.index('--quality'); quality = int(args[i + 1]); del args[i:i + 2]
src, out = pathlib.Path(args[0]), pathlib.Path(args[1])
R = json.loads((src / 'cards.json').read_text(encoding='utf-8'))
E = lambda s: html.escape(str(s), quote=True)
count = [0]
assert not R['errors'], R['errors']
places = R['cards']['b06noi']['places']
p0 = places[0]
nw = [b['width'] for b in p0['now']['badges']]; aw = [b['width'] for b in p0['after']['badges']]
assert all(b['height'] == 30 for pl in places for k in ('now', 'after') for b in pl[k]['badges'])
assert all(pl['now']['spoken'] == [1, 1] and pl['after']['spoken'] == [1, 1] for pl in places)
assert p0.get('tap') and 'Earth' in p0['tap']
assert {x['id'] for x in R['wide']['iInsideControl']} == {'cfs_affinityBadgeBtn', 'cfs_deficiencyBadgeBtn'}
NOTE = ('I wonder if tapping the affinities badge opens up the same info as the "i" tool tip I wonder what is the point in having '
        'the separate tool tip "i" icon and I wonder if it should just be removed')
LINES = [
    'Your comment on the B06.1 device round, word for word: “' + NOTE + '”',
    'You are right: a tap anywhere on a badge, its ring i included, opens the same window. The i is not a control of its own; it only says the badge can be tapped.',
    'After, each badge is its words alone: “Affinity Earth”, “Deficiency Air”. The whole badge is still the button and opens the same window (checked: a tap on the badge’s words opens the Earth Affinity’s details).',
    f'The badges stay 30 px tall and get narrower: {nw[0]} → {aw[0]} px and {nw[1]} → {aw[1]} px. A screen reader reads them as now, “Affinity Earth” and “Deficiency Air”.',
    'The same job elsewhere: none. These two badges are the only controls on the sheet that are tapped as a whole and also carry an i inside them (every page, in Manage and in Play, checked on a phone). Everywhere else the i is a button of its own at the end of its line.',
    'This replaces the ring i that B06.1 put on the badges. The rest of B06.1 (the Clan picker in line) stays as you approved and checked it.',
]
OPTIONS = [('approve', 'Approve: no i on the badges'), ('change', 'Change it'), ('keep', 'Keep the ring i')]
cid = 'b06noi'


def img(name, alt, laptop=False):
    im = Image.open(src / name).convert('RGB')
    cap = 1200 if laptop else 640
    if im.width > cap: im = im.resize((cap, round(im.height * cap / im.width)), Image.LANCZOS)
    buf = io.BytesIO(); im.save(buf, 'WEBP', quality=quality, method=6); count[0] += 1
    return (f'<img src="data:image/webp;base64,{base64.b64encode(buf.getvalue()).decode("ascii")}" width="{im.width}" '
            f'height="{im.height}" alt="{E(alt)}" loading="lazy">')


TITLE = 'The Affinity and Deficiency badges lose their i; the whole badge still opens its window'
parts = ['<h2 class="part"><span>Part</span>The Clan &amp; School page (B06.1, revised)</h2>',
         f'<article class="card see" id="{cid}"><p class="count">Card 1 of 1 · B06.1, revision 1</p><h2>{E(TITLE)}</h2>'
         '<p class="where"><b>Where:</b> Sheet → Clan &amp; School: the two badges under the School line, in Manage and in Play.</p>']
for pl in places:
    f = pl['files']; lap = pl['device'] == 'laptop'
    parts.append(f'<div class="place"><p class="pname">{E(pl["name"])}</p><div class="pair{" stack" if lap else ""}">'
                 f'<figure><figcaption class="now">Now (B06.1): each badge ends in the ring i</figcaption>{img(f["now"], pl["name"] + ", now", lap)}</figure>'
                 f'<figure><figcaption class="after">After: no i; the badge is its words alone</figcaption>{img(f["after"], pl["name"] + ", after", lap)}</figure></div></div>')
parts.append('<ul class="lines">' + ''.join(f'<li>{E(l)}</li>' for l in LINES) + '</ul>')
btns = ''.join(f'<label class="opt"><input type="radio" name="r-{cid}" id="r-{cid}-{v}" value="{v}"><span>{E(t)}'
               f'{"<small>Recommended</small>" if v == "approve" else ""}</span></label>' for v, t in OPTIONS)
parts.append(f'<fieldset class="answer" id="d-{cid}"><legend>Your answer</legend><div class="opts">{btns}</div>'
             f'<div class="notewrap" id="nw-{cid}" hidden><label for="n-{cid}">What should it be instead?</label>'
             f'<textarea id="n-{cid}" rows="2"></textarea></div><p class="saved" id="sv-{cid}" aria-live="polite"></p></fieldset></article>')
body = ''.join(parts)
SINCE = ['<b>Your B06.1 device round, 3 December:</b> checks 1–7 passed on both devices; you marked Revise and asked whether the badges’ i should go. This card is that change.']


def swap(t, a, b):
    assert t.count(a) == 1, (a[:60], t.count(a))
    return t.replace(a, b)


tpl = (HERE.parent / 'mockup' / 'board-template.html').read_text(encoding='utf-8')
tpl = swap(tpl, '<title>Group 3 Reference Text Board</title>', '<title>Group 3 Round 4 Board</title>')
tpl = swap(tpl, '/* Release 15b group 3 (B06, B10, B11, B16), 30 November 2026.', '/* Release 15b group 3, round 4 (the badges without their i), 3 December 2026.')
tpl = swap(tpl, '<p class="kicker">Release 15b · Group 3 · Reference text</p>', '<p class="kicker">Release 15b · Group 3 · Round 4</p>')
tpl = swap(tpl, '<h1>The Clan &amp; School page, and three fixes in Search</h1>', '<h1>The badges without their i</h1>')
tpl = swap(tpl, '<p class="lede">Four findings from the audit: B06 (the Clan &amp; School page’s repeated text), B10 (“Formerly” tags), B11 (the Instigator’s Blackmail) and B16 (a page range split by its badge). Each card shows today’s sheet beside the change, one change per card. The last two cards ask whether the same change should reach other places. Nothing is built until you answer.</p>',
           '<p class="lede">One card: the Affinity and Deficiency badges without their i, as you asked on the B06.1 device round. Nothing is built until you answer.</p>')
tpl = swap(tpl, '<h2>Since the audit (31 October)</h2>', '<h2>Since round 3</h2>')
tpl = swap(tpl, 'from the live sheet (B18 live) in the project’s test browser', 'from the build you checked (B06.1; the B06.1 preview’s page) in the project’s test browser')
tpl = swap(tpl, "localStorage.setItem('g3r1-'+id", "localStorage.setItem('g3r4-'+id")
tpl = swap(tpl, "localStorage.getItem('g3r1-'+id)", "localStorage.getItem('g3r4-'+id)")
tpl = swap(tpl, "board:'15b-g3',round:1,", "board:'15b-g3',round:4,")
tpl = swap(tpl, '<div class="end done">\n  <h2>Noticed, not proposed</h2>\n  <ul>{{NOTICED}}</ul>\n</div>\n', '')
cards = [{'id': cid, 'group': 'B06.1, revision 1', 'title': TITLE}]
page = (tpl.replace('{{CARDS}}', body).replace('{{TOTAL}}', '1')
        .replace('{{SINCE}}', ''.join(f'<li>{r}</li>' for r in SINCE))
        .replace('{{CAPTURED}}', E(R['captured_utc'][:16].replace('T', ' ') + ' UTC'))
        .replace('{{IDS}}', json.dumps(cards, ensure_ascii=False))
        .replace('{{WORDS}}', json.dumps({cid: dict(OPTIONS)}, ensure_ascii=False)))
assert '{{' not in page
out.write_text(page, encoding='utf-8', newline='\n')
print(f'1 card, {count[0]} pictures; {out} {out.stat().st_size:,} bytes')
