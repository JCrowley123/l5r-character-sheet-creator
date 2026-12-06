"""Release 15b group 4, the check-8 fix card (B19), 6 December 2026.
   python -X utf8 build_board.py <pictures folder> <out.html> [--quality 76]
Group 4's board template (../mockup/board-template.html: one column of cards, one change per card, Now beside After,
one answer each) with this card's words; pictures from cards.cjs embedded as WebP (phone at most 640 px wide; laptop
cropped to Search's column and at most 1200 px). Answers save in the board's `answers` collection, one document per
card id and `NOTE`."""
import base64, html, io, json, pathlib, sys
from PIL import Image

HERE = pathlib.Path(__file__).resolve().parent
args = sys.argv[1:]
quality = 76
if '--quality' in args:
    i = args.index('--quality'); quality = int(args[i + 1]); del args[i:i + 2]
src, out = pathlib.Path(args[0]), pathlib.Path(args[1])
R = json.loads((src / 'cards.json').read_text(encoding='utf-8'))
assert not R['errors'], R['errors']
M = R['measured']
E = lambda s: html.escape(str(s), quote=True)
count = [0]

# The pages pictured.
assert R['pages']['now']['sha256'].startswith('8968c117'), R['pages']['now']
# Values the words quote, checked against what the pictures measured.
c1n, c1a = M['c1phone_now']['after'], M['c1phone_scroll']['after']
assert c1n['text'] == c1a['text'] == 'fire' and c1n['count'] == c1a['count'] == '12 matches'
assert c1n['scrollTop'] == c1n['max'] and not c1n['countInView'], c1n
assert ['Seppun Shugenja', 'Tengoku’s Fist [Monk]', 'The Order of Rebirth [Monk]'] == [r for r in c1n['shownRows'] if r in ('Seppun Shugenja', 'Tengoku’s Fist [Monk]', 'The Order of Rebirth [Monk]')], c1n['shownRows']
assert c1a['scrollTop'] == 0 and c1a['countInView'] and c1a['shownRows'][0] == 'Agasha Shugenja', c1a
l1n, l1a = M['c1laptop_now']['after'], M['c1laptop_scroll']['after']
assert l1n['scrollTop'] == l1n['max'] > 0 and l1a['scrollTop'] == 0 and l1a['countInView'], (l1n, l1a)
c2n, c2a = M['c2laptop_now'], M['c2laptop_focus']
assert c2n['box'] == 'f' and c2n['text'] == 'f' and c2n['count'] == '105 matches' and not c2n['boxFocused'], c2n
assert c2a['box'] == 'fire' and c2a['text'] == 'fire' and c2a['count'] == '12 matches' and c2a['boxFocused'] and c2a['scrollTop'] == 0, c2a
assert M['c2kakita']['box'] == 'fire' and M['c2kakita']['scrollTop'] == M['c2kakita']['max'] > 0, M['c2kakita']
c3n, c3a = M['c3phone_now'], M['c3phone_focus']
assert c3n['chosen'] == c3a['chosen'] == 'Kenjutsu' and c3n['onList']['filtersButton'] == c3a['onList']['filtersButton'] == 'Filters · 1'
assert c3n['after']['count'] == '4 matches' and c3n['after']['filtersButton'] == 'Filters', c3n['after']
assert c3a['after']['count'] == '2 matches' and c3a['after']['filtersButton'] == 'Filters · 1' and c3a['after']['shownRows'] == ['Ninja-to', 'Parangu'], c3a['after']
for k in ('c3yari_now', 'c3yari_focus'):
    assert M[k]['onList']['count'] == 'No matches.' and M[k]['onList']['filtersButton'] == 'Filters · 1', M[k]
assert M['c3yari_now']['fromEntry']['count'] == '2 matches' and M['c3yari_focus']['fromEntry']['count'] == 'No matches.'

CARDS = [
    dict(id='b19top', group='B19, from check 8',
         title='Typing in Search’s bar opens the results at their top',
         where='Search’s bar, on a phone and a laptop: a search typed from inside an entry, or from well down a list.',
         lines=[
             'Your check-8 comment: from Kakita Bushi’s entry you searched “fire” and landed at the bottom of the results, at Seppun Shugenja, Tengoku’s Fist and the Order of Rebirth. The phone picture repeats it.',
             'Why: B19’s bar keeps the search box in reach however far down you are, but typing in it never moves the page, so the results open wherever the page already was.',
             'After: whenever the words in the box change, Search goes to its top: the number of matches, then the first result. The bar stays where it is.',
             '“‹ Back” from an entry still returns to the list where you left it (check 5), and Home is unchanged.'],
         options=[('approve', 'Approve'), ('change', 'Change it'), ('keep', 'Keep as now')], rec='approve'),
    dict(id='b19focus', group='B19, found while checking check 8',
         title='Typing in an entry keeps the box: every letter goes in',
         where='Search’s bar, inside an entry, on a laptop.',
         lines=[
             'Found while checking your comment, in the project’s test browser, which is built on the same engine as Edge: in an entry, only the first letter reaches the box. Typing “fire” searched for “f” (105 matches), and “ire” went nowhere.',
             'On your iPhone the whole word went in (your results were for “fire”), so Safari may not do this. On the laptop it would.',
             'Why: inside an entry Search hides its own box, and B19 shows it in the bar. The first letter redraws the page while the entry is still open, which hides the box for a moment, and the browser takes the cursor out of it.',
             'After: the first letter leaves the entry before the page is redrawn, so the cursor stays in the box and every letter goes in.',
             'It leaves the entry the way “‹ Back” does, which returns to the list where you left it; card 1 then takes you to the top of the results. The pictures start from Akodo Bushi, at the top of the list, so that only the letters differ.'],
         options=[('approve', 'Approve'), ('change', 'Change it'), ('keep', 'Keep as now')], rec='approve'),
    dict(id='b19filters', group='B19, the code review’s question',
         title='Typing in an entry keeps the list’s filters',
         where='Search, Weapons, on a phone.',
         lines=[
             'The code review’s question on your checklist (finding 11), which had no answer: typing in the box on a list keeps its filters, but typing in an entry starts the results afresh and clears them.',
             'Pictured: Weapons with Skill Kenjutsu, Katana’s entry, then “blade”. Now, the filter is cleared: 4 matches across every weapon, and the bar’s Filters shows no number. After, Kenjutsu is kept: 2 matches (Ninja-to, Parangu), and the bar reads “Filters · 1”.',
             'A word outside the filter then finds nothing until you clear it (“yari” with Kenjutsu: “No matches.”), the same as typing on the list today. “Filters · 1” and “Clear filters” show why.',
             'This comes with card 2’s way of leaving the entry. If you would rather they clear, the fix clears them, as now. Without card 2, they clear as now.'],
         options=[('keep', 'Keep the filters'), ('clear', 'Clear them, as now'), ('change', 'Change it')], rec='keep'),
]
assert [c['id'] for c in CARDS] == list(R['cards'].keys()), list(R['cards'].keys())


def img(name, alt, laptop=False):
    im = Image.open(src / name).convert('RGB')
    if laptop:  # Search's column (the page is centred in the 1440 px window), with a margin either side
        w = im.width; im = im.crop((round(w * 0.22), 0, round(w * 0.78), im.height))
    cap = 1200 if laptop else 640
    if im.width > cap: im = im.resize((cap, round(im.height * cap / im.width)), Image.LANCZOS)
    buf = io.BytesIO(); im.save(buf, 'WEBP', quality=quality, method=6); count[0] += 1
    return (f'<img src="data:image/webp;base64,{base64.b64encode(buf.getvalue()).decode("ascii")}" width="{im.width}" '
            f'height="{im.height}" alt="{E(alt)}" loading="lazy">')


parts = []
for n, c in enumerate(CARDS, 1):
    cid = c['id']
    parts.append(f'<article class="card" id="{cid}"><p class="count">Card {n} of {len(CARDS)} · {E(c["group"])}</p>'
                 f'<h2>{E(c["title"])}</h2><p class="where"><b>Where:</b> {E(c["where"])}</p>')
    for pl in R['cards'][cid]['places']:
        lap = pl['device'] == 'laptop'; figs = pl['figs']
        parts.append(f'<div class="place"><p class="pname">{E(pl["name"])}</p><div class="pair">' +
                     ''.join(f'<figure><figcaption class="{f["cls"]}">{E(f["cap"])}</figcaption>{img(f["file"], pl["name"] + ": " + f["cap"], lap)}</figure>' for f in figs) +
                     '</div></div>')
    parts.append('<ul class="lines">' + ''.join(f'<li>{E(l)}</li>' for l in c['lines']) + '</ul>')
    btns = ''.join(f'<label class="opt"><input type="radio" name="r-{cid}" id="r-{cid}-{v}" value="{v}"><span>{E(t)}'
                   f'{"<small>Recommended</small>" if v == c["rec"] else ""}</span></label>' for v, t in c['options'])
    parts.append(f'<fieldset class="answer" id="d-{cid}"><legend>Your answer</legend><div class="opts">{btns}</div>'
                 f'<div class="notewrap" id="nw-{cid}" hidden><label for="n-{cid}">{E(c.get("note", "What should it be instead?"))}</label>'
                 f'<textarea id="n-{cid}" rows="2"></textarea></div><p class="saved" id="sv-{cid}" aria-live="polite"></p></fieldset></article>')
body = ''.join(parts)

SINCE = [
    'Your device round (5 December): all 36 checks passed on each device, and you accepted all four units: B19, B07, B08 and B08.1.',
    'Your comment on check 8 is card 1. Checking it found card 2. Card 3 is the code review’s question that went with check 8.',
    'Your removability double-check passed the same night: each unit can still come out on its own.',
    'All three are B19’s. If you approve any, they are built as a B19 revision on its own branch, with a short device check, before group 4 is qualified. Nothing is built until you answer.',
]


def swap(t, a, b):
    assert t.count(a) == 1, (a[:60], t.count(a))
    return t.replace(a, b)


tpl = (HERE.parent / 'mockup' / 'board-template.html').read_text(encoding='utf-8')
tpl = swap(tpl, '<title>Group 3 Reference Text Board</title>', '<title>Group 4 Check 8 Fixes</title>')
tpl = swap(tpl, '/* Release 15b group 3 (B06, B10, B11, B16), 30 November 2026.', '/* Release 15b group 4, the check-8 fixes to B19, 6 December 2026. Group 3’s template.')
tpl = swap(tpl, '<p class="kicker">Release 15b · Group 3 · Reference text</p>', '<p class="kicker">Release 15b · Group 4 · Check 8</p>')
tpl = swap(tpl, '<h1>The Clan &amp; School page, and three fixes in Search</h1>', '<h1>Three changes to typing in Search’s bar (B19)</h1>')
tpl = swap(tpl, '<p class="lede">Four findings from the audit: B06 (the Clan &amp; School page’s repeated text), B10 (“Formerly” tags), B11 (the Instigator’s Blackmail) and B16 (a page range split by its badge). Each card shows today’s sheet beside the change, one change per card. The last two cards ask whether the same change should reach other places. Nothing is built until you answer.</p>',
           '<p class="lede">Your comment on check 8 found a fault in B19, Search’s bar, and checking it found a second. Cards 1 and 2 fix them; card 3 asks the code review’s question about filters, which the second fix decides. Each card shows today’s sheet beside the change, one change per card. Nothing is built until you answer.</p>')
tpl = swap(tpl, '<h2>Since the audit (31 October)</h2>', '<h2>Where this comes from</h2>')
tpl = swap(tpl, '<div class="end done">\n  <h2>Noticed, not proposed</h2>\n  <ul>{{NOTICED}}</ul>\n</div>\n', '')
tpl = swap(tpl, 'from the live sheet (B18 live) in the project’s test browser', 'from group 4’s build (all four units, as on your previews) in the project’s test browser')
tpl = swap(tpl, 'The “after” pictures have the change drawn in that browser only.', 'Each “after” is that build with only that card’s change, on a scratch copy; nothing is built.')
tpl = swap(tpl, "localStorage.setItem('g3r1-'+id", "localStorage.setItem('g4f1-'+id")
tpl = swap(tpl, "localStorage.getItem('g3r1-'+id)", "localStorage.getItem('g4f1-'+id)")
tpl = swap(tpl, "board:'15b-g3',round:1,", "board:'15b-g4-check8',round:1,")
ids = [{'id': c['id'], 'group': c['group'], 'title': c['title']} for c in CARDS]
page = (tpl.replace('{{CARDS}}', body).replace('{{TOTAL}}', str(len(CARDS)))
        .replace('{{SINCE}}', ''.join(f'<li>{E(r)}</li>' for r in SINCE))
        .replace('{{CAPTURED}}', E(R['captured_utc'][:16].replace('T', ' ') + ' UTC'))
        .replace('{{IDS}}', json.dumps(ids, ensure_ascii=False))
        .replace('{{WORDS}}', json.dumps({c['id']: dict(c['options']) for c in CARDS}, ensure_ascii=False)))
assert '{{' not in page
out.write_text(page, encoding='utf-8', newline='\n')
print(f'{len(CARDS)} cards, {count[0]} pictures; {out} {out.stat().st_size:,} bytes')
