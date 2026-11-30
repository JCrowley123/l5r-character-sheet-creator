"""Release 15b group 3 board (B06, B10, B11, B16; 30 November 2026).
   python -X utf8 build_board.py <pictures folder> <out.html> [--quality 76]
Reads <pictures>/cards.json and the pictures cards.cjs wrote, and board-template.html beside this file, and writes one
HTML page with the pictures embedded as WebP (Pillow). Phone pictures are scaled to 640 px wide at most, laptop
pictures to 1200 px (they are shown one above the other). Answers save in the board's `answers` collection under each
card's id and `NOTE`. Every value read from the sheet is escaped."""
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


def h(card, name, key='height'):
    pl = next(p for p in R['cards'][card]['places'] if p['name'] == name)
    return pl


m_hint = h('b06hint', 'Manage, on a phone'); p_hint = h('b06hint', 'Play, on a phone')
m_sch = h('b06school', 'Manage, on a phone'); p_sch = h('b06school', 'Play, on a phone')
B16 = R['wide']['b16']; WIDE = R['wide']['b11']
assert all(w['found'] for w in WIDE), [w['name'] for w in WIDE if not w['found']]
cats = B16['byCategory']

CARDS = [
 {'part': 'The Clan & School page (B06)', 'id': 'b06hint', 'group': 'B06',
  'title': 'The page’s instructions become one line, shown only in Manage',
  'where': 'Sheet → Clan & School: the italic lines under the heading.',
  'lines': ['Today the same two sentences show in Manage and in Play (four lines on a phone).',
            'After, in Manage: “' + m_hint['after']['text'] + '” (two lines on a phone).',
            'After, in Play: no instructions. Play shows your Clan, Family and School, and there is nothing to apply.',
            'The second sentence goes because it is out of date. “Technique names are listed for reference only; check your rulebook …” was written before every School Technique had its text on the sheet. Gaze Into Shadow’s text is on the Techniques page and in Search.',
            'The question Apply asks (“Replace your School, …? Replace / Cancel”) and the status line after Apply stay word for word. No warning sits in these lines.',
            f'The card on a phone: Manage {m_hint["now"]["section"]} → {m_hint["after"]["section"]} px tall, Play {p_hint["now"]["section"]} → {p_hint["after"]["section"]} px.']},
 {'part': None, 'id': 'b06school', 'group': 'B06',
  'title': 'The School’s details move behind an i at the end of its line',
  'where': 'Sheet → Clan & School: the paragraph under the School, in Manage and in Play.',
  'options': [('approve', 'Approve'), ('skills', 'Keep Skills and Outfit showing in Manage'), ('change', 'Change it'), ('keep', 'Keep as now')],
  'lines': [f'Today the paragraph is {m_sch["now"]["height"]} px tall on a phone: Benefit, Honor, Skills, Outfit, “Techniques (names only)”, and the School’s own description with its page.',
            'After, the line keeps the School’s name, its Benefit and its Honor. Its i, at the right end of the line (where B18.2 puts every i), opens the sheet’s information window with the rest, word for word, and the School’s page.',
            'In Manage the line still follows the School you have picked before you press Apply, as the paragraph does today.',
            'Play information stays in view: your Clan, Family and School, and the Affinity and Deficiency badges you need when casting. The starting Skills and Outfit are what Apply gave at creation; they are on the Skills and Equipment pages.',
            'One i for the School. The Affinity and Deficiency badges keep their own windows, and the Ancestor section below keeps its i, as today.',
            f'Read aloud as “{m_sch["after"]["spoken"]}”. The paragraph on a phone: {m_sch["now"]["height"]} → {m_sch["after"]["height"]} px. With the first card too, the whole card on a phone: Manage {m_hint["now"]["section"]} → {m_sch["after"]["section"]} px, Play {p_hint["now"]["section"]} → {p_sch["after"]["section"]} px.',
            'The audit asked Play to keep a “useful Technique link”. There is no Technique link on this page today, and none is added: the Technique’s text is on the Techniques page.']},
 {'part': 'Search (B10, B11, B16)', 'id': 'b10', 'group': 'B10',
  'title': '“Formerly …” goes from Search; the old names still find the spell',
  'where': 'Search → the two spells that took their printed names: Fill with Emptiness (Core p.196) and Enticing Dance of the Flame (Core p.182).',
  'lines': ['After, the “Formerly …” tag goes from the result and from the entry.',
            'Typing an old name still finds the spell, as in these pictures: the old name stays as a hidden search word.',
            'Saved characters keep the name they stored, and their scrolls still count. Nothing about saves changes.',
            'The same job elsewhere: none. These two are the only entries that show an old name (1,559 Search entries checked).']},
 {'part': None, 'id': 'b11', 'group': 'B11',
  'title': 'Search says the Scorpion Instigator needs Blackmail on 4 different people',
  'where': 'Search → Scorpion Instigator (Advanced School): its Requirements.',
  'lines': ['Today Search says “Blackmail (Advantage)”. The School picker counts different people: until four are recorded it says “Blackmail on 4 different people (n recorded)” (your ruling R17, 23 October).',
            'After, Search uses the picker’s words: “Blackmail on 4 different people (Advantage)”.',
            'Checked in the book on 30 November: Core p.249 asks for Blackmail on at least four different people, and Core p.146 buys one Blackmail per person. The entry keeps its citation, Core Rulebook pp.249–250.',
            'Who can join does not change, and the four-people tick box that R17 removed does not come back. The Dark Secret line under “Also required” stays.']},
 {'part': None, 'id': 'b16', 'group': 'B16',
  'title': 'The whole page range is one link, with the Library badge after it',
  'where': 'Search → any entry whose citation is a page range, such as the Scorpion Instigator.',
  'lines': ['Today the link stops at the first page, so the badge splits the range: “pp.249 · not in Library · -250”. On a phone a long book name can leave “-153” on a line of its own.',
            'After, the whole range is the link, and the badge follows it.',
            'A tap does what it does today: it opens the book at the first page, or offers to add the book. The window it opens is the same before and after.',
            'Read aloud: “Core Rulebook pp.249, not in your Library” becomes “Core Rulebook pp.249-250, not in your Library”.',
            f'The same job elsewhere: all {B16["citations"]} page-range citations in Search follow by themselves ({cats.get("paths", 0)} Alternate Paths, {cats.get("advanced", 0)} Advanced Schools, {cats.get("ancestors", 0)} Ancestors, {cats.get("techniques", 0)} Techniques). Search is the only place the sheet links citations.',
            'Each range stays as its entry writes it (some with a hyphen, some with a dash).']},
 {'part': 'The same job elsewhere', 'id': 'b06wide', 'group': 'B06, sheet-wide',
  'title': 'Other pages show their Manage instructions in Play too',
  'where': 'Skills, Advantages & Disadvantages, Identity, and Rings & Traits: the italic lines under each heading.',
  'options': [('later', 'A unit of its own, after this group'), ('now', 'Add it to this group'), ('keep', 'Keep as now')], 'rec': 'later',
  'lines': ['The same job as the Clan & School lines: instructions for building the character, shown in Play, where the controls they describe are locked. For example “Pick a skill from the dropdown …”, “Pick from the reference library …”, “adjust freely …”, and the Skills page’s “Add from skill list” label.',
            'Some of these lines also carry play information (“Roll = Skill Rank + Trait Rank, Keep = Trait Rank”, the Emphasis ladder, Insight’s breakpoints), so each needs its own wording, not just hiding.',
            'Recommended: a unit of its own after this group, with its own board, so group 3 stays small. Nothing on these pages changes in group 3.',
            'Measured on a phone, in Play: Skills 99 px and 50 px, Advantages & Disadvantages 83 px, Identity 87 px and 70 px, Rings & Traits 33 px.']},
 {'part': None, 'id': 'b11wide', 'group': 'B11, sheet-wide (B11.1)',
  'title': 'Search names what the picker counts for 13 more Advanced Schools and 10 Paths',
  'where': 'Search → Advanced Schools and Alternate Paths: the Requirements row.',
  'options': [('unit', 'Approve, as its own unit (B11.1)'), ('later', 'Later, on its own board'), ('keep', 'Keep as now')], 'rec': 'unit',
  'table': True,
  'lines': ['The Instigator is not alone. For each entry in the table, the picker checks a requirement that Search’s Requirements leave out, so a player preparing for it sees less than it asks.',
            'After, Search adds the picker’s own words to Requirements, as in the table. Where Search has no Requirements row today (6 of the Paths), the row appears. Who can join does not change.',
            'Recommended as its own unit, B11.1, built after B11, so either can be taken out alone.',
            'The words are the sheet’s own checks, read on 30 November; each entry keeps the citation it has.']},
]
SINCE = ['<b>B06 is still there.</b> Since 31 October the Ancestor section (with its own i) sits under it, and every School Technique now has its text, which makes the instructions’ second sentence out of date. The “School technique” tags (AE3) are on the Techniques page, not here, and do not change.',
         '<b>B10, B11 and B16 are as the audit saw them.</b> B16 reaches 46 citations, not one; the same gap as B11 reaches 23 more Schools and Paths (the last card).',
         'B18 (one name per button) did not touch the text these cards change. B18.2 decides where the new i sits: at the right end of its line.']
NOTICED = ['On a laptop in Manage, the Clan picker sits lower than Family and School (it has no Apply button under it). Visible in the laptop pictures of the second card. Recorded for a later layout pass.',
           'In Play the Skills page still shows the “Add from skill list” label, though its picker is hidden. Part of the “same job elsewhere” card.']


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


def table():
    rows = ''.join(f'<tr><td>{E(w["name"])}<br><span class="meta">{"Advanced School" if w["category"] == "advanced" else "Alternate Path"} · {E(w["source"])}</span></td>'
                   f'<td>{E(w["requirementsNow"]) or "<span class=meta>(no Requirements row)</span>"}</td><td class="af">{E(w["adds"])}</td></tr>' for w in WIDE)
    return ('<div class="tbl"><table><thead><tr><th>Entry</th><th>Search’s Requirements today</th><th>Search adds (the picker’s words)</th></tr></thead>'
            f'<tbody>{rows}</tbody></table></div>')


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
            only = 'after' if 'after' in f else 'now'
            cap = 'After' if only == 'after' else 'Today (no change shown on this card)'
            parts.append(f'<div class="place"><p class="pname">{E(pl["name"])}</p><div class="pair one">'
                         f'<figure><figcaption class="{only if only == "after" else ""}">{cap}</figcaption>{img(f[only], pl["name"])}</figure></div></div>')
    parts.append('<ul class="lines">' + ''.join(f'<li>{E(l)}</li>' for l in card['lines']) + '</ul>')
    if card.get('table'): parts.append(table())
    parts.append(answer(card) + '</article>')
    return ''.join(parts)


assert not R['errors'], R['errors']
total = len(CARDS)
body = ''.join(card_html(c, n, total) for n, c in enumerate(CARDS, 1))
words = {c['id']: dict(c.get('options', APPROVE)) for c in CARDS}
tpl = (HERE / 'board-template.html').read_text(encoding='utf-8')
page = (tpl.replace('{{CARDS}}', body).replace('{{TOTAL}}', str(total))
        .replace('{{SINCE}}', ''.join(f'<li>{r}</li>' for r in SINCE))
        .replace('{{NOTICED}}', ''.join(f'<li>{E(r)}</li>' for r in NOTICED))
        .replace('{{CAPTURED}}', E(R['captured_utc'][:16].replace('T', ' ') + ' UTC'))
        .replace('{{IDS}}', json.dumps([{'id': c['id'], 'group': c['group'], 'title': c['title']} for c in CARDS], ensure_ascii=False))
        .replace('{{WORDS}}', json.dumps(words, ensure_ascii=False)))
assert '{{' not in page
out.write_text(page, encoding='utf-8', newline='\n')
print(f'{total} cards, {count[0]} pictures; {out} {out.stat().st_size:,} bytes; capture errors {len(R["errors"])}')
