"""Release 15b group 3, round 3 board: Search's bar as revised after the owner's round-2 note (3 December 2026).
   python -X utf8 build_board_r3.py <pictures folder> <out.html> [--quality 76]
One card. Round 1's approved template with round 3's words; pictures embedded as WebP (phone at most 640 px wide,
laptop 1200 px). Answers save in the board's `answers` collection under `s14nav2` and `NOTE`."""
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
places = R['cards']['s14nav2']['places']
pad = places[0]['bar']['panelPadding']; barh = places[0]['bar']['barHeight']
assert pad['top'] == 16 and pad['left'] == 16 and pad['right'] == 16, pad
# The figures for each place: (left label, left file key, right label, right file key); None = one picture only.
LABELS = {
    'Scrolling down': ('After: the bar slides away while you scroll down (as Search is today)', None),
    'Then scrolling up': ('Round 2: a strip above the bar and a margin at each side, where the list shows through', 'After: no gap; the bar runs the full width, right under the tab row'),
    'A long entry': ('Now: near the end of an entry, nothing to go back with', 'After: scrolling up a little brings the bar back'),
    'The top of': ('Now', 'After: at the top of a list the bar is part of the page'),
}
LINES = [
    'Your answer on round 2: you want the bar, hidden while scrolling, and without the gap the list showed through behind it.',
    f'The gap: Search scrolls inside a panel with {int(pad["top"])} px of padding on a phone, and round 2’s bar stopped at that padding. That left a strip above the bar, under the tab row, and a margin at each side, where the list showed as it scrolled past (pictured). After, the bar reaches the panel’s edges: it sits right under the tab row and runs the full width, so nothing shows above or beside it.',
    'While you scroll down, the bar slides away and Search looks as it does today. Scroll up even a little and it comes back, with “‹ Back”, the search box and “Home”.',
    'At the top of a list, or anywhere you stop after scrolling up, the bar stays in view. With a keyboard, the bar also comes back whenever one of its controls has focus, so it is never hidden while in use.',
    'As round 2: “‹ Back” goes one step up (from an entry to the list you came from, at the place you left it; from a category to all categories), and “Home” goes to Search’s start. The page’s own “‹ All categories” and the entry’s “‹ Back” move into the bar. On Search’s start there is nothing to go back to, so the bar holds the search box alone.',
    f'On a laptop the bar’s background runs the panel’s width and its controls stay the width of the page. The bar is {barh} px tall on a phone, shown only in Search, and only while you are not scrolling down.',
]
OPTIONS = [('approve', 'Approve'), ('change', 'Change it'), ('keep', 'No bar (keep Search as now)')]


def img(name, alt, laptop=False):
    im = Image.open(src / name).convert('RGB')
    cap = 1200 if laptop else 640
    if im.width > cap: im = im.resize((cap, round(im.height * cap / im.width)), Image.LANCZOS)
    buf = io.BytesIO(); im.save(buf, 'WEBP', quality=quality, method=6); count[0] += 1
    return (f'<img src="data:image/webp;base64,{base64.b64encode(buf.getvalue()).decode("ascii")}" width="{im.width}" '
            f'height="{im.height}" alt="{E(alt)}" loading="lazy">')


def labels(name):
    return next(v for k, v in LABELS.items() if name.startswith(k))


cid = 's14nav2'
parts = ['<h2 class="part"><span>Part</span>Search (a new unit), revised</h2>',
         f'<article class="card see" id="{cid}"><p class="count">Card 1 of 1 · New unit, revision 1</p>'
         '<h2>Search’s bar hides while you scroll down, comes back when you scroll up, and leaves no gap</h2>'
         '<p class="where"><b>Where:</b> Search, on a phone and a laptop: the Schools list and an entry (Bayushi Courtier).</p>']
for pl in places:
    f = pl['files']; lap = pl['device'] == 'laptop'; left, right = labels(pl['name'])
    if right is None:
        parts.append(f'<div class="place"><p class="pname">{E(pl["name"])}</p><div class="pair one">'
                     f'<figure><figcaption class="after">{E(left)}</figcaption>{img(f["after"], pl["name"], lap)}</figure></div></div>')
    else:
        parts.append(f'<div class="place"><p class="pname">{E(pl["name"])}</p><div class="pair{" stack" if lap else ""}">'
                     f'<figure><figcaption class="now">{E(left)}</figcaption>{img(f["now"], pl["name"] + ", before", lap)}</figure>'
                     f'<figure><figcaption class="after">{E(right)}</figcaption>{img(f["after"], pl["name"] + ", after", lap)}</figure></div></div>')
parts.append('<ul class="lines">' + ''.join(f'<li>{E(l)}</li>' for l in LINES) + '</ul>')
btns = ''.join(f'<label class="opt"><input type="radio" name="r-{cid}" id="r-{cid}-{v}" value="{v}"><span>{E(t)}'
               f'{"<small>Recommended</small>" if v == "approve" else ""}</span></label>' for v, t in OPTIONS)
parts.append(f'<fieldset class="answer" id="d-{cid}"><legend>Your answer</legend><div class="opts">{btns}</div>'
             f'<div class="notewrap" id="nw-{cid}" hidden><label for="n-{cid}">What should it be instead?</label>'
             f'<textarea id="n-{cid}" rows="2"></textarea></div><p class="saved" id="sv-{cid}" aria-live="polite"></p></fieldset></article>')
body = ''.join(parts)
SINCE = ['<b>Your round-2 answers, 3 December:</b> the Clan picker lining up and the badges’ ring i were approved, and are being built as B06’s revision. For Search’s bar you chose “Change it”: you want it, hidden while scrolling, with no gap the list shows through. This card is that change.']


def swap(t, a, b):
    assert t.count(a) == 1, (a[:60], t.count(a))
    return t.replace(a, b)


tpl = (HERE.parent / 'mockup' / 'board-template.html').read_text(encoding='utf-8')
tpl = swap(tpl, '<title>Group 3 Reference Text Board</title>', '<title>Group 3 Round 3 Board</title>')
tpl = swap(tpl, '/* Release 15b group 3 (B06, B10, B11, B16), 30 November 2026.', '/* Release 15b group 3, round 3 (Search’s bar, revised), 3 December 2026.')
tpl = swap(tpl, '<p class="kicker">Release 15b · Group 3 · Reference text</p>', '<p class="kicker">Release 15b · Group 3 · Round 3</p>')
tpl = swap(tpl, '<h1>The Clan &amp; School page, and three fixes in Search</h1>', '<h1>Search’s bar, revised</h1>')
tpl = swap(tpl, '<p class="lede">Four findings from the audit: B06 (the Clan &amp; School page’s repeated text), B10 (“Formerly” tags), B11 (the Instigator’s Blackmail) and B16 (a page range split by its badge). Each card shows today’s sheet beside the change, one change per card. The last two cards ask whether the same change should reach other places. Nothing is built until you answer.</p>',
           '<p class="lede">One card: Search’s bar with the change you asked for on round 2. It hides while you scroll down, comes back when you scroll up, and no longer leaves a gap the list shows through. Nothing is built until you answer.</p>')
tpl = swap(tpl, '<h2>Since the audit (31 October)</h2>', '<h2>Since round 2</h2>')
tpl = swap(tpl, 'from the live sheet (B18 live) in the project’s test browser', 'from the build you checked (group 3 on top of B18 as live; the B16 preview’s page) in the project’s test browser')
tpl = swap(tpl, "localStorage.setItem('g3r1-'+id", "localStorage.setItem('g3r3-'+id")
tpl = swap(tpl, "localStorage.getItem('g3r1-'+id)", "localStorage.getItem('g3r3-'+id)")
tpl = swap(tpl, "board:'15b-g3',round:1,", "board:'15b-g3',round:3,")
tpl = swap(tpl, '<div class="end done">\n  <h2>Noticed, not proposed</h2>\n  <ul>{{NOTICED}}</ul>\n</div>\n', '')
cards = [{'id': cid, 'group': 'New unit, revision 1', 'title': 'Search’s bar hides while you scroll down, comes back when you scroll up, and leaves no gap'}]
page = (tpl.replace('{{CARDS}}', body).replace('{{TOTAL}}', '1')
        .replace('{{SINCE}}', ''.join(f'<li>{r}</li>' for r in SINCE))
        .replace('{{CAPTURED}}', E(R['captured_utc'][:16].replace('T', ' ') + ' UTC'))
        .replace('{{IDS}}', json.dumps(cards, ensure_ascii=False))
        .replace('{{WORDS}}', json.dumps({cid: dict(OPTIONS)}, ensure_ascii=False)))
assert '{{' not in page
out.write_text(page, encoding='utf-8', newline='\n')
print(f'1 card, {count[0]} pictures; {out} {out.stat().st_size:,} bytes')
