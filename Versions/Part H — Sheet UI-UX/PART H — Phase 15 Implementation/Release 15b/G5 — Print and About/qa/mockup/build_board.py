"""Release 15b group 5 board (B12 the browser print, B13 the colophon), 7 December 2026.
   python -X utf8 build_board.py <pictures folder> <out.html> [--quality 76]
Group 3's approved template, as group 4 used it (one column of cards, one change per card, Now beside After, one
answer each), with group 5's words. Pictures come from cards.cjs and make_pictures.py and are embedded as WebP (phone
at most 640 px wide; laptop and paper 1200 px). Answers save in the board's `answers` collection, one document per card
id and `NOTE`."""
import base64, html, io, json, pathlib, re, sys
from collections import Counter
from PIL import Image

HERE = pathlib.Path(__file__).resolve().parent
args = sys.argv[1:]
quality = 76
if '--quality' in args:
    i = args.index('--quality'); quality = int(args[i + 1]); del args[i:i + 2]
src, out = pathlib.Path(args[0]), pathlib.Path(args[1])
R = json.loads((src / 'cards.json').read_text(encoding='utf-8'))
PX = json.loads((src / 'pictures.json').read_text(encoding='utf-8'))
assert not R['errors'], R['errors']
M = R['measured']; NOW = M['now']; ALL = M['allAfter']
E = lambda s: html.escape(str(s), quote=True)
count = [0]

# ---- Values the words quote, checked against what the pictures measured ----
pages = PX['counts']
assert pages['now.pdf'] == 8 and PX['phoneSameAsLaptop'], (pages['now.pdf'], PX['phoneSameAsLaptop'])
assert pages['b12rings-rings-after.pdf'] == 9 and pages['b12flow-after.pdf'] == 7 and pages['b12keep-after.pdf'] == 7
assert all(pages[f'b12{c}-after.pdf'] == 8 for c in ('controls-lordmoon', 'roll-skills', 'hints-void', 'adv', 'empty-combat'))
assert NOW['docW'] == 703 and NOW['earth']['right'] == 763 and NOW['rings']['right'] == 688, (NOW['earth'], NOW['rings'])
assert M['ringsAfter']['ringCards'] == [128] * 5 and M['ringsAfter']['earth']['right'] == 688
scale = PX['printScale']; assert scale['ratio'] == 0.935 and scale['allAfter'] == scale['ringsAfter'], scale
assert len(NOW['buttons']) == 14 and NOW['badgeHints'] == 2 and M['controlsAfter']['buttons'] == [] and M['controlsAfter']['badgeHints'] == 0
assert [s['text'] for s in NOW['selects']] == ['— No Ancestor —', 'Cipher', 'Control', '— choose —']
assert NOW['roll'] == {'visible': 7, 'cells': 6, 'withText': 0, 'tableW': 673} and M['rollAfter']['roll']['visible'] == 0
HINTS = NOW['hints']; assert len(HINTS) == 6 and M['hintsAfter']['hints'] == []
ADV_GAP = NOW['advTop'] - NOW['disadvTop']; assert ADV_GAP == 911 and M['advAfter']['advTop'] == M['advAfter']['disadvTop']
assert NOW['stanceVoid'] == ['Stance', 'Void'] and M['emptyAfter']['stanceVoid'] == [None, None]
assert all(s['breakInside'] == 'avoid-page' for s in NOW['sections']) and len(NOW['sections']) == 10
assert PX['inkBottom']['now.pdf'][0] == 0.27
assert ALL['buttons'] == [] and ALL['hints'] == [] and ALL['roll']['visible'] == 0 and ALL['stanceVoid'] == [None, None]
assert ALL['advTop'] == ALL['disadvTop'] and ALL['pips'] == NOW['pips'] == 31
# The keep card's promise: every word that prints today and not with every change at once belongs to something the
# cards remove (make_pictures.py's own word rule). Only the repeated column headings of a table split over two pages
# are new.
REMOVED = ' '.join(HINTS) + ' ROLL RESIST LORD MOON (TN 20) ADD 1.5 KOKU ALREADY ADDED CAST CAST CAST Stance Void I I I'
# (The PDF's text splits "1.5" at the point and "right-click" where the line breaks.)
removed_words = Counter(re.findall(r"[\w’'+−\-/()]+", REMOVED.replace('1.5', '1 5').replace('right-click', 'right click')))
assert not Counter(PX['onlyNow']) - removed_words, Counter(PX['onlyNow']) - removed_words
assert PX['onlyAfter'] == {'NOTES': 1, 'ITEM': 1, 'QTY': 1}, PX['onlyAfter']
for dev in ('phone', 'laptop'):
    assert M[dev + 'Menu'] == {'now': ['Print', 'Export JSON', 'History'], 'after': ['Print', 'Export JSON', 'History', 'About']}
PM = M['phoneMon']; LM = M['laptopMon']
assert [m['tab'] for m in PM] == ['Clan & School', 'Identity', 'Adv & Disadv'] and all(m['w'] == 28 and m['opacity'] == '0.55' for m in PM + LM)
idm = PM[1]; assert idm['activeX'] <= idm['x'] and idm['x'] + idm['w'] <= idm['activeX'] + idm['activeW'], idm  # under the Identity tab
assert PM[2]['x'] < 10, PM[2]

WHERE_HINT = ['The Void Ring', 'Identity, under Schools', 'Combat, under the Initiative Score', 'Combat, under a custom weapon',
              'Seven Fortunes’ Curse (Hotei)', 'Seven Fortunes’ Curse (Hotei)']
hint_rows = list(zip(WHERE_HINT, HINTS))
assert hint_rows[0][1].startswith('Click a filled circle') and hint_rows[1][1].startswith('Purchase the Multiple Schools')
assert hint_rows[2][1].startswith('Roll Initiative') and hint_rows[3][1].startswith('Custom weapon')
assert hint_rows[4][1].startswith('Void card') and hint_rows[5][1].startswith('Where the sheet spends')

pct = round(scale['ratio'] * 100, 1)
CARDS = [
    dict(id='b12rings', part='On paper (B12)', group='B12',
         title='The Rings row fits the page',
         where='The sheet printed from the ⋯ menu’s Print, on A4: Rings & Traits. A phone prints the same pages as a laptop (measured).',
         lines=[
             'From your note FT-35 (the printed Earth card runs past the Rings & Traits box) and the audit’s B12, which says to fix this first.',
             f'Today each Ring card is as wide as its contents. On the dense test character the row needs {NOW["earth"]["right"]} px on a page {NOW["docW"]} px wide: Earth runs past the box and is cut off at the edge of the paper (pictured: its right side is missing).',
             f'The browser also prints every page smaller to make room: today’s whole print comes out at {pct}% of full size (the same heading measured with and without this change).',
             f'After, the five cards share the row equally ({M["ringsAfter"]["ringCards"][0]} px each) and sit inside the box. Trait names stay whole (“AWARENESS”, “INTELLIGENCE”) and every value is unchanged. The print is back at full size.',
             f'Full size takes more paper: with this change alone the print is {pages["b12rings-rings-after.pdf"]} pages instead of {pages["now.pdf"]}. With every paper change on this board it is {pages["b12keep-after.pdf"]} (card 8).'],
         options=[('approve', 'Approve'), ('change', 'Change it'), ('out', 'Leave it out')], rec='approve'),
    dict(id='b12controls', part=None, group='B12',
         title='Buttons and picker arrows leave the paper',
         where='The printed sheet: Advantages, Disadvantages, spells and a Disadvantage’s choice.',
         lines=[
             'From B12: buttons print today and look like part of the character.',
             f'Today {len(NOW["buttons"])} buttons print on the dense character: the Advantages’ i’s, Zakyo Toshi Citizen’s “Add 1.5 koku” and “Already added”, “Resist Lord Moon (TN 20)”, each spell’s “Cast” and “?”, Hotei’s i (an empty box on paper) and the weapon’s 👁. The Affinity and Deficiency badges print their i too.',
             'After, none of them print. What they stand beside still prints: “Needs a choice”, the koku line and “Not recorded yet”, the full-moon box, each spell’s “Memorised” box, and the Affinity and Deficiency badges themselves.',
             'A picker prints as its value, without its arrow (an Emphasis, for example). One not yet chosen prints as an empty line to write on: Missing Limb’s “— choose —” (pictured) and the Ancestor’s “— No Ancestor —”.',
             'Kept on purpose: the Void Point and spell-slot circles, so you can keep track in pencil.'],
         options=[('approve', 'Approve'), ('change', 'Change it'), ('out', 'Leave it out')], rec='approve'),
    dict(id='b12roll', part=None, group='B12',
         title='The Skills table drops its empty Roll column',
         where='The printed sheet: Skills.',
         lines=[
             f'From B12. On screen each Skill’s Roll column holds its d10. The d10 does not print, so on paper the column is a heading over {NOW["roll"]["cells"]} empty cells.',
             'After, the column is gone and the other columns share its width. Nothing else in the table changes.'],
         options=[('approve', 'Approve'), ('change', 'Change it'), ('out', 'Leave it out')], rec='approve'),
    dict(id='b12hints', part=None, group='B12',
         title='Instructions for the screen leave the paper',
         where='The printed sheet: the six places in the table (three pictured).',
         lines=[
             f'From B12. Today {len(HINTS)} sentences print that only say how to use the screen (table).',
             'After, they stay on screen and leave the paper. Rules text stays: Hotei’s own line, “a Technique or Advantage that needs a Void Point to activate needs two”, still prints, and so does each Ring’s “Ring = lower of its two traits (auto)”.'],
         table=(['Where', 'The sentence'], hint_rows),
         options=[('approve', 'Approve'), ('change', 'Change it'), ('out', 'Leave it out')], rec='approve'),
    dict(id='b12adv', part=None, group='B12',
         title='Advantages start at the top of the page, beside Disadvantages',
         where='The printed sheet: the page where Advantages & Disadvantages starts.',
         lines=[
             'From B12 and Release 15a’s A03, which sent its print note here on 19 November (Advantages started lower than Disadvantages on paper).',
             f'Today, on the dense character, Advantages start {ADV_GAP} px below Disadvantages: the left column is empty down to the last third of the page (pictured).',
             'After, both columns start at the top, side by side. Every entry is unchanged.'],
         options=[('approve', 'Approve'), ('change', 'Change it'), ('out', 'Leave it out')], rec='approve'),
    dict(id='b12flow', part=None, group='B12',
         title='Sections run on from page to page',
         where='The whole printed sheet, page by page.',
         lines=[
             'From B12 (“avoid unnecessary forced page breaks”) and your note FT-30 (the page count).',
             f'Today each of the {len(NOW["sections"])} sections is kept on one page. A section that does not fit moves to the next page whole and leaves a gap behind it: page 1 holds only Clan, Family & School, about a quarter of the page.',
             'After, a section carries on to the next page where it needs to. Never split: one entry (an Advantage, a spell, a Skill or an Equipment row), a Ring card, the Honour, Glory, Status and Taint boxes, a Combat panel, a field and its label. A heading never ends a page on its own, and a table that runs on repeats its column headings.',
             f'With this change alone the print is {pages["b12flow-after.pdf"]} pages instead of {pages["now.pdf"]}.'],
         options=[('approve', 'Approve'), ('change', 'Change it'), ('out', 'Leave it out')], rec='approve'),
    dict(id='b12empty', part=None, group='B12',
         title='Empty Stance and Void panels leave the paper',
         where='The printed sheet: Combat.',
         lines=[
             'From B12 (“suppress truly empty panels”). On screen Combat’s Stance and Void panels hold buttons; buttons do not print, so on paper they are two empty boxes with a title.',
             'After, they are left off the paper. Everything else in Combat stays. Only a panel with nothing in it to print goes.'],
         options=[('approve', 'Approve'), ('change', 'Change it'), ('out', 'Leave it out')], rec='approve'),
    dict(id='b12keep', part=None, group='B12',
         title=f'Cards 1 to 7 together: {pages["b12keep-after.pdf"]} pages, nothing of the character lost',
         where='The whole printed sheet, page by page.',
         lines=[
             f'The whole print with every paper change on this board: {pages["b12keep-after.pdf"]} pages instead of {pages["now.pdf"]}, at full size.',
             'Checked word by word against today’s print: the only words that no longer print are the buttons, the six instructions, the Roll heading and the two empty panels’ titles. Every name, number, rank, note and choice still prints.',
             'B12 sets no page target (“complete readable output wins”) and keeps Export to PDF’s template and its continuation pages as they are; nothing on this board touches them.',
             'If you leave a card out above, this print changes with it; this answer is about the result as a whole.'],
         options=[('approve', 'Approve'), ('change', 'Change it')], rec='approve'),
    dict(id='b13about', part='About (B13)', group='B13',
         title='About, in the ⋯ menu: version, saving and credits',
         where='The ⋯ menu beside Save, on a phone and a laptop. About is new.',
         lines=[
             'From the audit’s B13 and its ruling Q2 (accepted 1 November): the current version and credits go in About, opened from the menu the sheet already has; no new floating control.',
             'After, the ⋯ menu ends with About, after Print, Export JSON and History. It opens a window like History’s, closed with ✕ or Escape.',
             'It shows: the sheet’s name; its version, with the build read from the app itself so it is always current (pictured: the live build of 7 December); where your characters are saved and how to keep a copy, which is the footer’s advice brought up to date (card 10); and credits and licences: the fonts and libraries the sheet ships with, each with its licence, and the full notices behind “Show the full licence notices”.',
             'The words are a draft. Say what to add or take out, for example your name as its maker.'],
         options=[('approve', 'Approve'), ('change', 'Change it'), ('out', 'Leave it out')], rec='approve'),
    dict(id='b13footer', part=None, group='B13',
         title='The old footer goes, from the Background page and the paper',
         where='The end of the Background page on a phone and a laptop, and the last printed page.',
         lines=[
             'From B13. The footer still reads “Part E · Monks & Kiho · build 2026-09-05 06:58”: a September build, shown at the end of Background and on the last printed page.',
             'On a phone it sits between the two floating buttons (pictured).',
             'After, it is gone from both. Its advice on Export JSON moves into About (card 9), with a build that is kept current.'],
         options=[('approve', 'Approve'), ('paper', 'Off the paper only'), ('keep', 'Keep the footer')], rec='approve',
         note='What should change instead?'),
    dict(id='b13mon', part=None, group='B13',
         title='The Clan mon leaves the tab bar and heads About',
         where='The tab bar on a phone (three tabs) and a laptop; About.',
         lines=[
             'From your device note on Phase 9, parked for Phase 15: “The colophon at the bottom looks odd sat behind the bar maybe it should sit lower. This looks odd and even sort of breaks when you go to the identity tab.” The audit’s B13 moves it to About.',
             f'Measured today: the mon is drawn over the tab row, {PM[0]["w"]} px at {round(float(PM[0]["opacity"]) * 100)}% strength, and moves with the tabs. On a phone it lands on the tab names: over “Identity” on Clan & School, hidden under the Identity tab when that tab is open (the break you saw; the outline shows where it is), and over the bar’s left edge on Adv & Disadv. On a laptop it sits between Adv & Disadv and Techniques.',
             'After, the tab bar shows only the tabs, and the Clan’s mon heads About (card 9). The mon watermark on the pages stays.'],
         options=[('approve', 'Approve'), ('bar', 'Off the tab bar only'), ('keep', 'Keep it in the tab bar')], rec='approve',
         note='What should change instead?'),
]
assert [c['id'] for c in CARDS] == list(R['cards'].keys()), list(R['cards'].keys())


# Paper crops are shown at one scale: a full A4 width (1192 px in make_pictures.py's pictures) fills a card.
PAPER = 0.7


def img(name, alt, wide=False, paper_crop=False):
    im = Image.open(src / name).convert('RGB')
    style = f' style="max-width:{round(im.width * PAPER)}px"' if paper_crop else ''
    cap = 1200 if wide else 640
    if im.width > cap: im = im.resize((cap, round(im.height * cap / im.width)), Image.LANCZOS)
    buf = io.BytesIO(); im.save(buf, 'WEBP', quality=quality, method=6); count[0] += 1
    return (f'<img src="data:image/webp;base64,{base64.b64encode(buf.getvalue()).decode("ascii")}" width="{im.width}" '
            f'height="{im.height}" alt="{E(alt)}" loading="lazy"{style}>')


parts = []
for n, c in enumerate(CARDS, 1):
    cid = c['id']
    if c['part']: parts.append(f'<h2 class="part"><span>Part</span>{E(c["part"])}</h2>')
    parts.append(f'<article class="card" id="{cid}"><p class="count">Card {n} of {len(CARDS)} · {E(c["group"])}</p>'
                 f'<h2>{E(c["title"])}</h2><p class="where"><b>Where:</b> {E(c["where"])}</p>')
    for pl in R['cards'][cid]['places']:
        dev = pl['device']; figs = pl['figs']; wide = dev in ('laptop', 'paper')
        shape = [Image.open(src / f['file']).size for f in figs]
        crop = dev == 'paper' and figs[0].get('crop') == 'frame'  # a part of a page (not a whole page or the page-by-page sheet)
        # One above the other: very wide screen pictures (the laptop footer, a strip of the tab bar), and parts of a page
        # too wide to sit side by side at the paper scale. A phone's pictures always sit side by side.
        flat = (any(w * PAPER > 400 for w, h in shape) if crop else any(w > 1.9 * h for w, h in shape))
        cls = (' one' + (' full' if wide else '')) if len(figs) == 1 else (' stack' if flat and dev != 'phone' else '')
        parts.append(f'<div class="place"><p class="pname">{E(pl["name"])}</p><div class="pair{cls}">' +
                     ''.join(f'<figure><figcaption class="{f["cls"]}">{E(f["cap"])}</figcaption>{img(f["file"], pl["name"] + ": " + f["cap"], wide, crop)}</figure>' for f in figs) +
                     '</div></div>')
    parts.append('<ul class="lines">' + ''.join(f'<li>{E(l)}</li>' for l in c['lines']) + '</ul>')
    if c.get('table'):
        head, rows = c['table']
        parts.append('<div class="tbl"><table><thead><tr>' + ''.join(f'<th>{E(h)}</th>' for h in head) + '</tr></thead><tbody>' +
                     ''.join('<tr>' + ''.join(f'<td>{E(x)}</td>' for x in r) + '</tr>' for r in rows) + '</tbody></table></div>')
    btns = ''.join(f'<label class="opt"><input type="radio" name="r-{cid}" id="r-{cid}-{v}" value="{v}"><span>{E(t)}'
                   f'{"<small>Recommended</small>" if v == c["rec"] else ""}</span></label>' for v, t in c['options'])
    parts.append(f'<fieldset class="answer" id="d-{cid}"><legend>Your answer</legend><div class="opts">{btns}</div>'
                 f'<div class="notewrap" id="nw-{cid}" hidden><label for="n-{cid}">{E(c.get("note", "What should it be instead?"))}</label>'
                 f'<textarea id="n-{cid}" rows="2"></textarea></div><p class="saved" id="sv-{cid}" aria-live="polite"></p></fieldset></article>')
body = ''.join(parts)

SINCE = [
    'Your notes FT-30 (the page count of a printed character, left for Phase 15 in October) and FT-35 (the printed Earth card runs past the Rings &amp; Traits box).',
    'Your device note on Phase 9’s tab-bar colophon, parked for Phase 15.',
    'The audit (31 October) answered them as B12 (a complete, compact print) and B13 (move and update the colophon). Its rulings were accepted as recommended on 1 November, Q2 among them: the colophon moves to About.',
    'Release 15a sent two notes here on 19 November: A03’s print note to B12 and the colophon’s mon over the tab bar to B13.',
    'Group 5 of the work order you approved on 20 November: screen and paper only, nothing in the rules.',
]
NOTICED = [
    'On paper, Clan, Family &amp; School prints only its badges and the Ancestor: its pickers are left off on purpose (Identity prints the Clan, Family and School). Not changed.',
    'The print was measured in the project’s test browser (a phone’s and a laptop’s window print the same 8 pages). Printing from Safari on an iPhone was not measured; that is for the device round.',
    'Nothing in the sheet or its print says who owns Legend of the Five Rings. Not proposed; card 9’s note can ask for it.',
]


def swap(t, a, b):
    assert t.count(a) == 1, (a[:60], t.count(a))
    return t.replace(a, b)


tpl = (HERE / 'board-template.html').read_text(encoding='utf-8')
tpl = swap(tpl, '<title>Group 3 Reference Text Board</title>', '<title>Group 5 Print and About Board</title>')
tpl = swap(tpl, '/* Release 15b group 3 (B06, B10, B11, B16), 30 November 2026.', '/* Release 15b group 5 (B12 the browser print, B13 the colophon), 7 December 2026. Group 3’s template, as group 4 used it.')
tpl = swap(tpl, '.pair.one{grid-template-columns:minmax(0,420px)}', '.pair.one{grid-template-columns:minmax(0,420px)}\n.pair.one.full{grid-template-columns:1fr}')
tpl = swap(tpl, '<p class="kicker">Release 15b · Group 3 · Reference text</p>', '<p class="kicker">Release 15b · Group 5 · Print and About</p>')
tpl = swap(tpl, '<h1>The Clan &amp; School page, and three fixes in Search</h1>', '<h1>The printed sheet, and About</h1>')
tpl = swap(tpl, '<p class="lede">Four findings from the audit: B06 (the Clan &amp; School page’s repeated text), B10 (“Formerly” tags), B11 (the Instigator’s Blackmail) and B16 (a page range split by its badge). Each card shows today’s sheet beside the change, one change per card. The last two cards ask whether the same change should reach other places. Nothing is built until you answer.</p>',
           '<p class="lede">Two findings from the audit: B12, a complete and compact print (cards 1 to 8), and B13, the colophon: the old footer and the Clan mon in the tab bar, with About to take their place (cards 9 to 11). Each card shows today’s sheet beside the change, one change per card; card 8 shows the paper changes together. Nothing is built until you answer.</p>')
tpl = swap(tpl, '<h2>Since the audit (31 October)</h2>', '<h2>Where this comes from</h2>')
tpl = swap(tpl, 'from the live sheet (B18 live) in the project’s test browser, at 375 × 812 (a phone) and 1440 × 1000 (a laptop). The “after” pictures have the change drawn in that browser only.',
           'from the live sheet (group 4 live) in the project’s test browser, at 390 × 844 (a phone) and 1440 × 1000 (a laptop); paper is that browser’s print to A4, as the dense test character. The “after” pictures, About included, are drawn in that browser only.')
tpl = swap(tpl, "localStorage.setItem('g3r1-'+id", "localStorage.setItem('g5r1-'+id")
tpl = swap(tpl, "localStorage.getItem('g3r1-'+id)", "localStorage.getItem('g5r1-'+id)")
tpl = swap(tpl, "board:'15b-g3',round:1,", "board:'15b-g5',round:1,")
ids = [{'id': c['id'], 'group': c['group'], 'title': c['title']} for c in CARDS]
page = (tpl.replace('{{CARDS}}', body).replace('{{TOTAL}}', str(len(CARDS)))
        .replace('{{SINCE}}', ''.join(f'<li>{r}</li>' for r in SINCE))
        .replace('{{NOTICED}}', ''.join(f'<li>{r}</li>' for r in NOTICED))
        .replace('{{CAPTURED}}', E(R['captured_utc'][:16].replace('T', ' ') + ' UTC'))
        .replace('{{IDS}}', json.dumps(ids, ensure_ascii=False))
        .replace('{{WORDS}}', json.dumps({c['id']: dict(c['options']) for c in CARDS}, ensure_ascii=False)))
assert '{{' not in page
out.write_text(page, encoding='utf-8', newline='\n')
print(f'{len(CARDS)} cards, {count[0]} pictures; {out} {out.stat().st_size:,} bytes')
