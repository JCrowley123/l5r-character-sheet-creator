"""Phase 16 (Part H), release 16a: the board of the three device-round fixes, 10 December 2026.
   python -X utf8 build_board.py <fixes.cjs out folder> <out.html> [--quality 76]
After the device round (every check passed) the owner made three comments: the Armor TN shield is cramped at two
digits, long names cut with "…" look messy, and the 16.8 "Always on" line is cramped. They asked for a board with
the options before anything is built, including both "shrink to about three-quarters" and "move Save" for names
(their leaning: a blend of the two). Same template and rules as the step 2 boards (one change per card, Now beside
After, one answer each, the recommendation first); every number quoted is asserted against fixes.json."""
import base64, html, io, json, pathlib, sys
from PIL import Image

HERE = pathlib.Path(__file__).resolve().parent
args = sys.argv[1:]
quality = 76
if '--quality' in args:
    i = args.index('--quality'); quality = int(args[i + 1]); del args[i:i + 2]
src, out = pathlib.Path(args[0]), pathlib.Path(args[1])
F = json.loads((src / 'fixes.json').read_text(encoding='utf-8'))
assert not F['errors'], F['errors']
assert F['source_sha256'] == '7c8c1d1e21bc0b3424fd6aaf8929889e4a202c688ee156931e5c5bd5e2576e71', F['source_sha256']
P, L = F['measured']['phone'], F['measured']['laptop']
E = lambda s: html.escape(str(s), quote=True)
count = [0]

# ---- Values the words quote ----
SN, SA = P['shield']['now'], P['shield']['after']
assert SN['topbar'] == SA['topbar'] == 142 and L['shield']['now']['topbar'] == L['shield']['after']['topbar'] == 96
assert all(SN['tn'][v]['shield'] == {'w': 20, 'h': 22} for v in SN['tn'])
assert SA['tn']['7']['shield'] == {'w': 26, 'h': 29} and all(SA['tn'][v]['shield'] == {'w': 33, 'h': 29} for v in ('15', '20', '45'))
assert SN['tn']['15']['room'] == 4.2 and SN['tn']['20']['room'] == 3.3 and min(SA['tn'][v]['room'] for v in SA['tn']) >= 15
N, LET = P['names'], P['letters']
whole = lambda k, n: not N[k][n]['cut']
assert [whole('now', n) for n in N['now']] == [True, True, False, False]
assert [whole('shrink', n) for n in N['shrink']] == [True, True, True, False] and N['shrink']['Kakita Toshimoko']['font'] == 16.92
assert [whole('save', n) for n in N['save']] == [True, True, True, False]
assert all(whole('blend', n) for n in N['blend']) and N['blend']['Hida Yakamo no Kazuhiro']['font'] == 15.42
assert all(whole('wrap', n) for n in N['wrap']) and N['wrap']['Kakita Toshimoko']['topbar'] == 148 and N['wrap']['Bayushi Kachiko']['topbar'] == 142
assert all(whole('ownline', n) and N['ownline'][n]['topbar'] == 168 for n in N['ownline'])
assert all(N[k][n]['topbar'] == 142 for k in ('now', 'shrink', 'save', 'blend') for n in N[k])
assert (LET['now']['width'], LET['now']['full'], LET['now']['small']) == (162, 15, 19)
assert (LET['save']['width'], LET['save']['full'], LET['save']['small']) == (214, 19, 26) and LET['ownline']['full'] == 35
assert L['letters']['now']['full'] == 37 and all(not s['cut'] for s in L['names']['now'].values())
assert P['menu_now'] == ['Print', 'Export JSON', 'History'] and P['menu_blend'] == ['Save', 'Print', 'Export JSON', 'History']
assert F['measured']['firstUse'] == {'before': {'stored': 0, 'characters': None, 'listShown': False}, 'after': {'stored': 0}}
IB, IBL = P['ib'], L['ib']
assert IB['now']['box'] == IBL['now']['box'] == 20 and IB['now']['lineInRow'] and IB['now']['boxValue'] == '4k3 +11'
assert IB['after']['box'] == 270 and IBL['after']['box'] == 231 and not IB['after']['lineInRow'] and P['ibCardOpen'] and L['ibCardOpen']

NAMES = ('Kakita Toshimoko', 'Hida Yakamo no Kazuhiro')
CARDS = [
    dict(id='shield', part='Your three comments', group='16.1 header',
         title='The Armor TN shield is bigger, and wider when the number has two digits',
         where='The header’s Armor TN, on every page (pictured on a phone with 7, 15, 20 and 45, and on a laptop).',
         lines=[
             'From your round: the number reads well in single digits but looks cramped in double digits.',
             f'Today the shield is {SN["tn"]["15"]["shield"]["w"]} × {SN["tn"]["15"]["shield"]["h"]} px whatever the number, so two digits leave only {SN["tn"]["20"]["room"]} to {SN["tn"]["15"]["room"]} px of room beside them (measured).',
             f'After, it is {SA["tn"]["7"]["shield"]["w"]} × {SA["tn"]["7"]["shield"]["h"]} px for one digit and {SA["tn"]["15"]["shield"]["w"]} px wide for two, so every number has about 15 px of room. The outline keeps the same thin line.',
             f'The header keeps its height: {SA["topbar"]} px on a phone and {L["shield"]["after"]["topbar"]} px on a laptop (measured), as today.'],
         options=[('approve', 'Approve'), ('change', 'Change it'), ('keep', 'Keep it as it is')], rec='approve',
         places=[('Phone', 'phone', [('strip:now', 'Now', 'now'), ('strip:after', 'After', 'after')]),
                 ('Laptop', 'laptop', [('crop:shield-now-laptop', 'Now', 'now'), ('crop:shield-after-laptop', 'After', 'after')])]),
    dict(id='names', part=None, group='16.1 header',
         title='Long names fit in the header on a phone',
         where=f'Your name at the top of every page on a phone (pictured: “{NAMES[0]}” and “{NAMES[1]}”). On a laptop the name already has room for about {L["letters"]["now"]["full"]} letters, so nothing changes there.',
         lines=[
             f'From your round: names cut short with “…” look messy and cramped. Today a name has {LET["now"]["width"]} px beside the four buttons: about {LET["now"]["full"]} letters (measured with ordinary names). “Bayushi Kachiko” fits; “{NAMES[0]}” is cut.',
             f'A. Shrink to fit: a name that does not fit gets smaller, step by step, down to three-quarters of its size, and is only cut after that: about {LET["now"]["small"]} letters. “{NAMES[0]}” fits; “{NAMES[1]}” is still cut. Short names look exactly as now.',
             f'B. Save into the ⋯ menu: the name gets {LET["save"]["width"]} px, about {LET["save"]["full"]} letters at full size. “{NAMES[0]}” fits; “{NAMES[1]}” is still cut. Card 3 shows what moving Save involves.',
             f'C. Both, your leaning and my recommendation: about {LET["save"]["small"]} letters before anything is cut. All four names tried fit, “{NAMES[1]}” at {round(N["blend"][NAMES[1]]["font"] / 17.92 * 100)}% of the size. The header stays {N["blend"][NAMES[1]]["topbar"]} px.',
             f'D. Two lines: a long name goes onto a second line at full size; the header grows from 142 to {N["wrap"][NAMES[0]]["topbar"]} px, only for names that need it.',
             f'E. Its own line: the name gets the whole width (about {LET["ownline"]["full"]} letters), but every character’s header grows from 142 to {N["ownline"][NAMES[0]]["topbar"]} px.'],
         options=[('both', 'C. Both: shrink and move Save'), ('shrink', 'A. Shrink only'), ('save', 'B. Move Save only'), ('wrap', 'D. Two lines'),
                  ('ownline', 'E. Its own line'), ('change', 'Change it')], rec='both',
         places=[('Phone', 'phone', [('names:now', 'Now', 'now'), ('names:shrink', 'A. Shrink to fit', 'after'), ('names:save', 'B. Save into ⋯', 'after'),
                                     ('names:blend', 'C. Both (recommended)', 'after'), ('names:wrap', 'D. Two lines', 'after'), ('names:ownline', 'E. Its own line', 'after')])]),
    dict(id='save', part=None, group='Save',
         title='Save moves to the top of the ⋯ menu, and a first blank sheet saves itself',
         where='The header on every page, phone and laptop. This applies only if card 2’s answer moves Save (C or B).',
         lines=[
             'Save becomes the first item in the ⋯ menu, on phones and laptops alike (one place for one job). It still saves at once, as today.',
             'Most of the time you will not need it: a character with a save already saves itself about a second after each change, and again when you switch away from the app or close it (Phase 11 (Part K)).',
             'The one gap: a new player with no characters starts on a blank sheet, and nothing on it is kept until they press Save. Measured: a name typed on the blank sheet, 3 seconds later nothing stored. With Save tucked away, that first character could be lost.',
             'Closing it (recommended): the blank sheet starts saving itself at its first change, like every other character, and appears in your Characters list (“Unnamed Character” until it has a name).',
             'Or: with no characters, the app opens on Create New Character, which saves from the start. The blank sheet stays reachable from the Sheet tab, so this closes the gap less surely.',
             'Seeing that it saved: the 記 seal gives its stamp whenever the sheet saves itself. Today it stamps only when you press Save.',
             'What it changes: Save has been in the header since Phase 12.8 (Part K), your choice of 30 September; this revises it. Six earlier test files press or measure Save on screen (Phase 11’s and 12.8’s (Part K), B18’s, A08’s and two bugfixes’) and would get declared changes, as would 16.1’s own.'],
         options=[('approve', 'Approve: a blank sheet saves itself'), ('wizard', 'Approve, but open Create New Character instead'), ('change', 'Change it'), ('keep', 'Keep Save in the header')], rec='approve',
         places=[('Phone', 'phone', [('menu-now-phone', 'Now: the ⋯ menu', 'now'), ('menu-blend-phone', 'After', 'after')]),
                 ('Laptop', 'laptop', [('menu-now-laptop', 'Now: the ⋯ menu', 'now'), ('menu-blend-laptop', 'After', 'after')])]),
    dict(id='ib168', part=None, group='16.8 Initiative',
         title='The “Always on” line moves under the Initiative row, one bonus per line',
         where='Combat page, Armor & TN card, Initiative (pictured: the Kakita Bushi test character, Iaijutsu 3, Polearms 3, a Nagamaki, in Round 1).',
         lines=[
             f'From your round: it looks cramped and messy. The cause is my mistake in 16.8: the line was put inside the row with the Initiative box and its die, which squeezed the box to {IB["now"]["box"]} px, the empty square in your screenshot. On a phone the roll ({IB["now"]["boxValue"]}) cannot be seen at all.',
             f'After, the box gets its width back ({IB["after"]["box"]} px on a phone, {IBL["after"]["box"]} px on a laptop) and the line sits under the row: a small “Always on” label, then one bonus per line in shorter words, its amount in bold, its page kept.',
             'A new check makes sure the box keeps its width whenever the line shows.',
             'The Combat tab rework (step 3) redesigns this card, so this fixes the fault and stops there.'],
         options=[('approve', 'Approve'), ('change', 'Change it')], rec='approve',
         places=[('Phone', 'phone', [('ib-now-phone', 'Now', 'now'), ('ib-after-phone', 'After', 'after')]),
                 ('Laptop', 'laptop', [('ib-now-laptop', 'Now', 'now'), ('ib-after-laptop', 'After', 'after')])]),
]


def picture(name):
    kind, _, base = name.partition(':')
    if kind == 'strip':  # Card 1: the four Armor TN crops side by side.
        ims = [Image.open(src / f'shield-{base}-{v}.png').convert('RGB') for v in (7, 15, 20, 45)]
        c = Image.new('RGB', (sum(i.width for i in ims) + 12 * 3, max(i.height for i in ims)), (255, 255, 255)); x = 0
        for i in ims: c.paste(i, (x, 0)); x += i.width + 12
        return c
    if kind == 'crop':  # Laptop header: the stats only (the name and buttons are unchanged by card 1).
        return Image.open(src / f'{base}.png').convert('RGB').crop((1040, 0, 1960, 192))
    if kind == 'names':  # Card 2: the two names, one above the other.
        ims = [Image.open(src / f'name-{base}-{i}.png').convert('RGB') for i in (2, 3)]
        c = Image.new('RGB', (max(i.width for i in ims), sum(i.height for i in ims) + 12), (255, 255, 255)); y = 0
        for i in ims: c.paste(i, (0, y)); y += i.height + 12
        return c
    return Image.open(src / f'{name}.png').convert('RGB')


def img(name, alt, wide=False):
    im = picture(name)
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
    'Your device round of release 16a (16.1 to 16.8), 10 December: every check passed as described.',
    'Your three comments: the Armor TN shield looks cramped at two digits (card 1); long names cut with “…” look messy and cramped (cards 2 and 3); the 16.8 “Always on” line looks cramped and messy (card 4).',
    'Your leaning on names: a blend of shrinking to about three-quarters and moving Save into the ⋯ menu, aiming for a sheet that is as easy and natural to use as possible.',
]
NOTICED = [
    'Your screenshot’s “Initiative Score: 36, 31 before bonuses, Polearms mastery +5” was checked: nothing is counted twice. The score is the roll’s total; “31 before bonuses” is that total less the Polearms +5, which lasts for Round 1 only. The Kakita +6 is part of the roll itself, so it is not listed there. The wording is left for the Combat tab rework.',
    'In Play the ⋯ menu holds Print, Export JSON and History on a phone (Save As a copy joins them in Manage). Save would join them at the top.',
]


def swap(t, a, b):
    assert t.count(a) == 1, (a[:60], t.count(a))
    return t.replace(a, b)


tpl = (HERE / 'board-template.html').read_text(encoding='utf-8')
tpl = swap(tpl, '<title>Group 3 Reference Text Board</title>', '<title>Phase 16 Device Round Fixes Board</title>')
tpl = swap(tpl, '/* Release 15b group 3 (B06, B10, B11, B16), 30 November 2026.', '/* Phase 16 (Part H), release 16a device-round fixes, 10 December 2026. 15b group 3’s template, as the step 2 boards used it.')
tpl = swap(tpl, '.pair.one{grid-template-columns:minmax(0,420px)}', '.pair.one{grid-template-columns:minmax(0,420px)}\n.pair.one.full{grid-template-columns:1fr}')
tpl = swap(tpl, '<p class="kicker">Release 15b · Group 3 · Reference text</p>', '<p class="kicker">Phase 16 · Release 16a · After your device round</p>')
tpl = swap(tpl, '<h1>The Clan &amp; School page, and three fixes in Search</h1>', '<h1>Three fixes from your device round</h1>')
tpl = swap(tpl, '<p class="lede">Four findings from the audit: B06 (the Clan &amp; School page’s repeated text), B10 (“Formerly” tags), B11 (the Instigator’s Blackmail) and B16 (a page range split by its badge). Each card shows today’s sheet beside the change, one change per card. The last two cards ask whether the same change should reach other places. Nothing is built until you answer.</p>',
           '<p class="lede">Your three comments after the device round: the Armor TN shield (card 1), long names (card 2, with the options side by side, and card 3, what moving Save involves), and the cramped 16.8 line (card 4). “Now” is release 16a as you checked it. Nothing is built until you answer.</p>')
tpl = swap(tpl, '<h2>Since the audit (31 October)</h2>', '<h2>Where this comes from</h2>')
tpl = swap(tpl, 'from the live sheet (B18 live) in the project’s test browser, at 375 × 812 (a phone) and 1440 × 1000 (a laptop). The “after” pictures have the change drawn in that browser only.',
           'from the release 16a build (16.1 to 16.8, not live) in the project’s test browser, at 390 × 844 (a phone) and 1440 × 1000 (a laptop), as the dense test character (cards 1 to 3) and the Kakita Bushi test character (card 4). The “after” pictures have the change drawn in that browser only.')
tpl = swap(tpl, "localStorage.setItem('g3r1-'+id", "localStorage.setItem('p16f-'+id")
tpl = swap(tpl, "localStorage.getItem('g3r1-'+id)", "localStorage.getItem('p16f-'+id)")
tpl = swap(tpl, "board:'15b-g3',round:1,", "board:'p16-fixes',round:1,")
ids = [{'id': c['id'], 'group': c['group'], 'title': c['title']} for c in CARDS]
page = (tpl.replace('{{CARDS}}', body).replace('{{TOTAL}}', str(len(CARDS)))
        .replace('{{SINCE}}', ''.join(f'<li>{E(r)}</li>' for r in SINCE))
        .replace('{{NOTICED}}', ''.join(f'<li>{E(r)}</li>' for r in NOTICED))
        .replace('{{CAPTURED}}', E(F['captured_utc'][:16].replace('T', ' ') + ' UTC'))
        .replace('{{IDS}}', json.dumps(ids, ensure_ascii=False))
        .replace('{{WORDS}}', json.dumps({c['id']: dict(c['options']) for c in CARDS}, ensure_ascii=False)))
assert '{{' not in page
out.write_text(page, encoding='utf-8', newline='\n')
print(f'{len(CARDS)} cards, {count[0]} pictures; {out} {out.stat().st_size:,} bytes')
TITLE = '<title>Phase 16 Device Round Fixes Board</title>'
SEARCH = ('A mock-up board for a character sheet: cards showing the sheet beside proposed fixes to its header and its '
          'Initiative line, with an answer to pick on each card. Reads like a design review or sign-off sheet.')
full = ('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' + TITLE +
        f'<meta name="claude:search" content="{E(SEARCH)}">'
        '<style>:root{padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>'
        '</head><body>' + swap(page, TITLE, '') + '</body></html>\n')
pub = out.with_name(out.stem + '-page.html')
pub.write_text(full, encoding='utf-8', newline='\n')
print(f'published form: {pub} {pub.stat().st_size:,} bytes')
