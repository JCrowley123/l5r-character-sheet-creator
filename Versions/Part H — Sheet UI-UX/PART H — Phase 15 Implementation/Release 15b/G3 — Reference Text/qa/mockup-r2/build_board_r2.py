"""Release 15b group 3, round 2 board (the owner's device-round comments; 2 December 2026).
   python -X utf8 build_board_r2.py <pictures folder> <out.html> [--quality 76]
Reads <pictures>/cards.json and the pictures cards-r2.cjs wrote, and round 1's board-template.html (the approved look),
with round 2's words put in by exact replacement. Pictures are embedded as WebP (Pillow): phone pictures at most 640 px
wide, laptop pictures 1200 px. Answers save in the board's `answers` collection under each card's id and `NOTE`.
Every value read from the sheet is escaped."""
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
APPROVE = [('approve', 'Approve'), ('change', 'Change it'), ('keep', 'Keep as now')]


def place(card, name):
    return next(p for p in R['cards'][card]['places'] if p['name'].startswith(name))


clan = place('b06clan', 'Manage, on a laptop')
drop = clan['now']['clan'] - clan['now']['family']
assert clan['after']['clan'] == clan['after']['family'] == clan['after']['school'], clan['after']
ring_now = place('b06ring', 'Manage, on a phone')['now']
assert all(b['char'] == 'ⓘ' and b['transform'] == 'uppercase' for b in ring_now), ring_now
ring_after = place('b06ring', 'Manage, on a phone')['after']
assert all(b['height'] == 30 for b in ring_now + ring_after)
lst = place('s14nav', 'The Schools list, scrolled down, on a phone')
ent = place('s14nav', 'A long entry')
bar = lst['after']['barHeight']
P = R['wide']['panels']
app = P['appBarHeight']; screen = P['screen']
grids = [g for g in R['wide']['grids'] if g['section'] != 'cfsSection']
other = {p['tab']: p for p in P['panels']}
assert len(grids) == 1 and grids[0]['tab'] == 'Identity', grids

CARDS = [
 {'part': 'The Clan & School page (B06, revision)', 'id': 'b06clan', 'group': 'B06 revision',
  'title': 'In Manage, the Clan picker lines up with Family and School',
  'where': 'Sheet → Clan & School, on a laptop, in Manage: the three pickers under the heading.',
  'lines': [f'Today, on a laptop in Manage, the Clan picker sits {drop} px lower than Family and School. The three share a row that lines its cells up at their bottom edge, and Family and School each have an Apply button under them; Clan has none.',
            'After, the row lines up at the top: the three labels and the three pickers sit level, and the Apply buttons stay under Family and School.',
            'In Play the Apply buttons are hidden, so the three already line up (pictured); nothing changes there. On a phone the pickers sit one under the other, so nothing moves.',
            'The same job elsewhere: one other row on the sheet starts at uneven heights, on Identity, where the two-line label “School Rank (auto, from Insight)” makes its cell taller. There the bottom alignment is what keeps the boxes level under labels of different lengths, so it stays.',
            'Round 1 recorded this as noticed, not proposed. You asked for it on the device round (1 December).']},
 {'part': None, 'id': 'b06ring', 'group': 'B06 revision',
  'title': 'The Affinity and Deficiency badges end in the agreed ring i',
  'where': 'Sheet → Clan & School: the Affinity and Deficiency badges under the School line, in Manage and in Play.',
  'lines': ['Today each badge ends in a circled-letter character, ⓘ (a small i). The badge’s words are set in capitals, so it is drawn as a circled capital I, Ⓘ, small and faded. It is the badge’s own character, written into the badge (050-kiho-rules.js), not one of the sheet’s i buttons.',
            'After, each badge ends in the agreed ring i: a ring in the badge’s own colour with an upright lower-case serif i, the look A04 gave every i. It is sized to the badge (18 px), so the badges stay 30 px tall; the School line’s i above them is the full 28 px ring (pictured for comparison).',
            'A tap anywhere on a badge does what it does now: it opens the Affinity or Deficiency window.',
            'Read aloud: today the character is part of each badge’s name; after, the ring is drawn, not written, so the badge is read “Affinity Earth” or “Deficiency Air”.',
            'The same job elsewhere: none left. These two badges are the only places the sheet still draws a circled-letter i (every page, in Manage and in Play, checked on a phone). Every other i is already the ring (A04, B18).']},
 {'part': 'Search (a new unit)', 'id': 's14nav', 'group': 'New unit',
  'title': 'Search keeps Back, the search box and Home in a bar at the top',
  'where': 'Search, on a phone and a laptop: a category’s list (Schools) and an entry (Bayushi Courtier).',
  'options': [('approve', 'Approve: the bar always in view in Search'), ('hide', 'Approve, but hide the bar while scrolling down'), ('change', 'Change it'), ('keep', 'Keep as now')],
  'lines': [f'Today, once you scroll, nothing in Search takes you back: the search box, “‹ All categories” and an entry’s “‹ Back” all scroll away with the page. On a phone the Schools list is {lst["now"]["height"]:,} px long (more than six screens) and Bayushi Courtier’s entry {ent["now"]["height"]:,} px.',
            'After, one bar stays at the top of Search while it scrolls: “‹ Back”, the search box, and “Home”.',
            '“‹ Back” goes one step up: from an entry to the list you came from, at the place you left it (as now), and from a category to all categories. “Home” goes to Search’s start: all categories, the box cleared. The Sheet, Characters and Library stay one tap away in the bar above, as now.',
            'One control for each job: the page’s own “‹ All categories” and the entry’s “‹ Back” move into the bar. On Search’s start there is nothing to go back to, so the bar holds the search box alone, as today.',
            'In an entry the search box shows too (today it hides there): typing in it leaves the entry for the results.',
            f'On a phone the bar is {bar} px tall and sits under the sheet’s {app} px app bar, so {app + bar} px of the {screen} px screen stay put while Search scrolls (today {app} px). Your rule of 5 November is no permanent bars on a phone; this one shows only in Search, where you asked for it. If it feels heavy, the second answer hides it while you scroll down and brings it back as soon as you scroll up.',
            f'The same job elsewhere: the Characters and Library panels fit on one screen today ({other["Characters"]["height"]} px and {other["Library"]["height"]} px on a phone, with no saved characters or books in the test browser). A long list of characters or books could take the same bar later.']},
]
SINCE = ['<b>Your device round, 1 December:</b> all 25 checks passed on iPhone Safari and Laptop Edge (50/50). B06 Revise; B10, B11, B11.1 and B16 Accept. Your three comments are the three cards below (recorded word for word in DEVICE-CHECKS.md).',
         '<b>A correction.</b> On the device round I said the badges’ i came from Phase 4.54 (Part I). It does not: it is a character written into each badge, drawn in capitals (the second card).',
         'The pictures are the build you checked: all five units of group 3 on top of B18 as live, the same page as the B16 preview.']
NOTICED = ['Nothing new.']


def img(name, alt, laptop=False):
    im = Image.open(src / name).convert('RGB')
    cap = 1200 if laptop else 640
    if im.width > cap: im = im.resize((cap, round(im.height * cap / im.width)), Image.LANCZOS)
    buf = io.BytesIO(); im.save(buf, 'WEBP', quality=quality, method=6); count[0] += 1
    return (f'<img src="data:image/webp;base64,{base64.b64encode(buf.getvalue()).decode("ascii")}" width="{im.width}" '
            f'height="{im.height}" alt="{E(alt)}" loading="lazy">')


def answer(card):
    opts = card.get('options', APPROVE); rec = card.get('rec', 'approve'); cid = card['id']
    btns = ''.join(f'<label class="opt"><input type="radio" name="r-{cid}" id="r-{cid}-{v}" value="{v}"><span>{E(t)}'
                   f'{"<small>Recommended</small>" if v == rec else ""}</span></label>' for v, t in opts)
    return (f'<fieldset class="answer" id="d-{cid}"><legend>Your answer</legend><div class="opts">{btns}</div>'
            f'<div class="notewrap" id="nw-{cid}" hidden><label for="n-{cid}">What should it be instead?</label>'
            f'<textarea id="n-{cid}" rows="2"></textarea></div><p class="saved" id="sv-{cid}" aria-live="polite"></p></fieldset>')


def card_html(card, n, total):
    cid = card['id']
    parts = []
    if card.get('part'): parts.append(f'<h2 class="part"><span>Part</span>{E(card["part"])}</h2>')
    parts.append(f'<article class="card see" id="{cid}"><p class="count">Card {n} of {total} · {E(card["group"])}</p><h2>{E(card["title"])}</h2>'
                 f'<p class="where"><b>Where:</b> {E(card["where"])}</p>')
    for pl in R['cards'][cid]['places']:
        f = pl['files']; lap = pl.get('device') == 'laptop'
        if 'now' in f and 'after' in f:
            parts.append(f'<div class="place"><p class="pname">{E(pl["name"])}</p><div class="pair{" stack" if lap else ""}">'
                         f'<figure><figcaption class="now">Now</figcaption>{img(f["now"], pl["name"] + ", now", lap)}</figure>'
                         f'<figure><figcaption class="after">After</figcaption>{img(f["after"], pl["name"] + ", after", lap)}</figure></div></div>')
        else:
            parts.append(f'<div class="place"><p class="pname">{E(pl["name"])}</p><div class="pair one">'
                         f'<figure><figcaption>Today (no change on this card)</figcaption>{img(f["now"], pl["name"], lap)}</figure></div></div>')
    parts.append('<ul class="lines">' + ''.join(f'<li>{E(l)}</li>' for l in card['lines']) + '</ul>')
    parts.append(answer(card) + '</article>')
    return ''.join(parts)


def swap(t, a, b, n=1):
    assert t.count(a) == n, (a[:60], t.count(a))
    return t.replace(a, b)


assert not R['errors'], R['errors']
total = len(CARDS)
body = ''.join(card_html(c, n, total) for n, c in enumerate(CARDS, 1))
words = {c['id']: dict(c.get('options', APPROVE)) for c in CARDS}
tpl = (HERE.parent / 'mockup' / 'board-template.html').read_text(encoding='utf-8')
tpl = swap(tpl, '<title>Group 3 Reference Text Board</title>', '<title>Group 3 Round 2 Board</title>')
tpl = swap(tpl, '/* Release 15b group 3 (B06, B10, B11, B16), 30 November 2026.', '/* Release 15b group 3, round 2 (the owner’s device-round comments), 2 December 2026.')
tpl = swap(tpl, '<p class="kicker">Release 15b · Group 3 · Reference text</p>', '<p class="kicker">Release 15b · Group 3 · Round 2</p>')
tpl = swap(tpl, '<h1>The Clan &amp; School page, and three fixes in Search</h1>', '<h1>Three changes from your device round</h1>')
tpl = swap(tpl, '<p class="lede">Four findings from the audit: B06 (the Clan &amp; School page’s repeated text), B10 (“Formerly” tags), B11 (the Instigator’s Blackmail) and B16 (a page range split by its badge). Each card shows today’s sheet beside the change, one change per card. The last two cards ask whether the same change should reach other places. Nothing is built until you answer.</p>',
           '<p class="lede">Your device round passed all 50 checks; you marked B06 Revise and left three comments. Two are B06’s revision (the Clan picker’s line-up, the badges’ i) and one is a new unit for Search (a bar at the top). Each card shows the build you checked beside one change. Nothing is built until you answer.</p>')
tpl = swap(tpl, '<h2>Since the audit (31 October)</h2>', '<h2>Since round 1</h2>')
tpl = swap(tpl, 'from the live sheet (B18 live) in the project’s test browser', 'from the build you checked (group 3 on top of B18 as live; the B16 preview’s page) in the project’s test browser')
tpl = swap(tpl, "localStorage.setItem('g3r1-'+id", "localStorage.setItem('g3r2-'+id")
tpl = swap(tpl, "localStorage.getItem('g3r1-'+id)", "localStorage.getItem('g3r2-'+id)")
tpl = swap(tpl, "board:'15b-g3',round:1,", "board:'15b-g3',round:2,")
page = (tpl.replace('{{CARDS}}', body).replace('{{TOTAL}}', str(total))
        .replace('{{SINCE}}', ''.join(f'<li>{r}</li>' for r in SINCE))
        .replace('{{NOTICED}}', ''.join(f'<li>{E(r)}</li>' for r in NOTICED))
        .replace('{{CAPTURED}}', E(R['captured_utc'][:16].replace('T', ' ') + ' UTC'))
        .replace('{{IDS}}', json.dumps([{'id': c['id'], 'group': c['group'], 'title': c['title']} for c in CARDS], ensure_ascii=False))
        .replace('{{WORDS}}', json.dumps(words, ensure_ascii=False)))
assert '{{' not in page
out.write_text(page, encoding='utf-8', newline='\n')
print(f'{total} cards, {count[0]} pictures; {out} {out.stat().st_size:,} bytes; capture errors {len(R["errors"])}')
