"""Step 2 after Phase 15 (the stats header) board, 10 December 2026.
   python -X utf8 build_board.py <pictures folder> <out.html> [--quality 76]
15b group 3's approved template, as groups 4 and 5 used it (one column of cards, one change per card, Now beside After,
one answer each, recommendation first), with step 2's words. Pictures come from cards.cjs and are embedded as WebP
(phone at most 640 px wide; laptop 1200 px). Every number the words quote is asserted against cards.json first. Answers
save in the board's `answers` collection, one document per card id and `NOTE`."""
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
M = R['measured']; PH = M['phone']; LP = M['laptop']
E = lambda s: html.escape(str(s), quote=True)
count = [0]

# ---- Values the words quote, checked against what the pictures measured ----
assert R['source_sha256'] == '33ac9cd3b2fbc80e8df1d87564e907c103faa6e14b603611bea31f803f2110ea', R['source_sha256']
assert PH['now']['topbar'] == 99 and PH['now']['page']['h'] == 641, PH['now']
assert PH['after']['topbar'] == 101 and PH['after']['page']['h'] == 639, PH['after']
assert [t['stat'] for t in PH['after']['tiles']] == ['Void', 'Wounds', 'Armor TN', 'Initiative', 'Spell slots']
assert all(t['fits'] and t['h'] == 40 for t in PH['after']['tiles']), PH['after']['tiles']
NAMES = {n['name']: n['cut'] for n in PH['names']}
assert NAMES == {'Kuni Tetsuya': False, 'Bayushi Kachiko': False, 'Phase 15 dense audit': True, 'Hida Yakamo no Kazuhiro': True}, NAMES
assert PH['fight']['topbar'] == 120 and PH['fight']['page']['h'] == 620, PH['fight']
assert LP['now']['topbar'] == 81 and LP['after']['topbar'] == 81 and LP['now']['page']['h'] == LP['after']['page']['h'] == 825
assert LP['fight']['topbar'] == 100, LP['fight']
assert LP['after']['tiles'][-1]['x'] + LP['after']['tiles'][-1]['w'] < LP['after']['save'], LP['after']
assert PH['stanceNow'] == 482 and PH['stanceAfter'] == 404
assert M['menuNow'] == ['Print', 'Export JSON', 'History'] and M['menuAfter'] == ['Rest…', 'Print', 'Export JSON', 'History']
S = M['stats']
assert S['void'] == [3, 3] and S['slots'] == [16, 16] and S['level'] == 'Healthy' and S['armor'] == '7' and S['init'] == '3k2' and S['score'] == ''
assert M['fight'] == {'round': '2', 'stance': 'Attack', 'active': '1'}, M['fight']
assert M['statsFight']['level'] == 'Nicked' and M['statsFight']['score'] == '21'
assert M['statsHurt']['woundsLine'].startswith('Hurt — TN of all rolls +10 — 20 of 38')
assert 'Wound Penalty\n-10 to total — Hurt' in M['initPreviewNow']['text'] and 'Roll 3k2' in M['initPreviewNow']['text']
assert 'Wound Penalty' not in M['initPreviewAfter']['text'] and '-10' not in M['initPreviewAfter']['text']
B = M['bayushi']
assert B['school'] == 'Bayushi Bushi' and B['init'] == '3k2' and B['after'] == '4k3' and '+1k1 to Initiative Rolls' in B['techText'], B

APPROVE = [('approve', 'Approve'), ('change', 'Change it'), ('keep', 'Keep as now')]
CARDS = [
    dict(id='hdrphone', part='The header', group='Header',
         title='On a phone, your key stats sit under your name on every page',
         where='The top of every page on a phone (pictured: Clan & School, on the dense test character).',
         lines=[
             'From your note on 5 November (A02: key stats always on view, like D&D Beyond) and the Combat tab mock-ups of 4 November, which put the stats in the name row’s space and retired Quick Access.',
             'Today your name has a line to itself, with Save, ⋯, Manage and the seal on a second line under it.',
             'After, the name and its buttons share one line, and five small tiles sit under them: Void, Wounds, Armor TN, Initiative, and Spell slots (only for a character who casts spells).',
             f'The header grows by {PH["after"]["topbar"] - PH["now"]["topbar"]} px ({PH["now"]["topbar"]} → {PH["after"]["topbar"]} px), so the page keeps {PH["after"]["page"]["h"]} of its {PH["now"]["page"]["h"]} px.',
             'A long name ends in “…” to make room for the buttons: “Kuni Tetsuya” and “Bayushi Kachiko” fit; “Phase 15 dense audit” (pictured) and “Hida Yakamo no Kazuhiro” are shortened. The full name stays on Identity.',
             'Wounds shows your level (Healthy, Nicked, Hurt…), in red once you are hurt. Initiative shows your Initiative Score once you have one, and your dice (3k2) until then. Spell slots counts every slot left, the shared Bonus ones included (16 / 16 here).'],
         options=APPROVE, rec='approve',
         places=[('Phone', 'phone', [('header-phone-now', 'Now', 'now'), ('header-phone-after', 'After', 'after')])]),
    dict(id='hdrlaptop', part=None, group='Header',
         title='On a laptop, the same tiles fill the name row’s empty middle',
         where='The top of every page on a laptop or tablet.',
         lines=[
             'Today the name row is mostly empty space between your name and Save.',
             f'After, the five tiles sit in that space. The header stays {LP["now"]["topbar"]} px tall, so nothing on the page moves down.'],
         options=APPROVE, rec='approve',
         places=[('Laptop', 'laptop', [('header-laptop-now', 'Now', 'now'), ('header-laptop-after', 'After', 'after')])]),
    dict(id='tap', part=None, group='Header',
         title='Tap a stat to go to its card',
         where='The header’s tiles, on every page.',
         lines=[
             'Void opens Rings & Traits at the Void card. Wounds opens Combat at Wounds (pictured). Armor TN and Initiative open Combat at Armor & TN, already opened. Spell slots opens the Spell Slots page.',
             'The tiles only show and take you there. Spending Void, taking wounds and rolling stay on their own cards, as today.'],
         options=APPROVE, rec='approve',
         places=[('Phone: the Wounds tile tapped on another page', 'phone', [('tap-phone-after', 'After: the Combat page, opened at Wounds', 'after')])]),
    dict(id='quick', part=None, group='Header',
         title='Quick Access goes: the header shows the same',
         where='The round button at the bottom left of every page.',
         lines=[
             'From the 4 November mock-ups: once the stats are always on view, the floating Quick Access is no longer needed.',
             'Today it opens a panel with Void, Spell Slots by Element, Wounds, Armor TN and Initiative. Nothing in it can be changed there.',
             'After, the button goes and the dice stays at the bottom right. Spell slots by Element and the wound line (“TN of all rolls +3”) stay on their own pages, one tap away. Armor & TN on the Combat page keeps its own i.',
             'It is also one of the two floating buttons, so the corners are clearer.'],
         options=APPROVE, rec='approve',
         places=[('Phone', 'phone', [('quick-phone-now', 'Now: Quick Access open', 'now'), ('quick-phone-after', 'After', 'after')])]),
    dict(id='fight', part=None, group='Header',
         title='In a fight, the header adds the Round and your Stance',
         where='The header on every page, while Combat active is ticked (Combat page, Spend a Void Point).',
         lines=[
             'This is the Combat tab’s status header (“Combat status, stays on screen” in the 4 November mock-ups): one header for the whole sheet, rather than a second one on the Combat page.',
             f'After, one line under the tiles: “In a fight · Round {M["fight"]["round"]} · {M["fight"]["stance"]} stance”. The Initiative tile shows your score ({M["statsFight"]["score"]} here) and Wounds your level ({M["statsFight"]["level"]}).',
             f'While the fight lasts, the phone header is {PH["fight"]["topbar"]} px (the page keeps {PH["fight"]["page"]["h"]} of {PH["now"]["page"]["h"]} px); untick Combat active and it is back to {PH["after"]["topbar"]}. On a laptop it is {LP["fight"]["topbar"]} px.',
             'Step 4 (the Combat tab’s rounds and conditions) adds to this line, for example a condition such as Dazed.'],
         options=[('approve', 'Approve'), ('combat', 'Only on the Combat page'), ('change', 'Change it'), ('keep', 'Leave it out')], rec='approve',
         places=[('Phone, the Skills page during a fight', 'phone', [('fight-phone-now', 'Now', 'now'), ('fight-phone-after', 'After', 'after')]),
                 ('Laptop, during a fight', 'laptop', [('fight-laptop-after', 'After', 'after')])]),
    dict(id='rest', part=None, group='Header',
         title='Rest’s place: first in the ⋯ menu',
         where='The ⋯ beside Save, on every page.',
         lines=[
             'Your 5 November note gave Rest (the floating strip’s, which you turned down) a new home with the stats header. Rest is not in the sheet yet; the Combat tab builds it, and the work order still has “Rest in combat” to rule on then.',
             'Recommended: “Rest…” first in the ⋯ menu. It is on every page and takes no room.',
             'The other way: a Rest button in the header, on the name line. It is quicker to reach, but on a phone the name gets less room (it already shortens at about 160 px).',
             'Nothing about what Rest does is decided here.'],
         options=[('approve', 'Approve'), ('button', 'A Rest button in the header'), ('change', 'Change it')], rec='approve',
         places=[('Phone, the ⋯ menu open', 'phone', [('rest-phone-now', 'Now', 'now'), ('rest-phone-after', 'After', 'after')])]),
    dict(id='combati', part='The Combat page’s i’s', group='Combat i’s',
         title='Armor & TN’s and Weapons’ i move to the right end of their headings',
         where='The Combat page: Armor & TN and Weapons.',
         lines=[
             'From your 23 November note on the Combat page’s information buttons. B18 (live 29 November) already gave them the sheet’s ink-ring i; what is left is where they sit.',
             'B18.2 put every i at the right end of its row. These two still sit just after their heading.',
             'After, they sit at the right end, as on every other card. What they open is unchanged.'],
         options=APPROVE, rec='approve',
         places=[('Phone', 'phone', [('combati-phone-now', 'Now', 'now'), ('combati-phone-after', 'After', 'after')])]),
    dict(id='stance', part=None, group='Combat i’s',
         title='Stance: one i on its heading, instead of five under the tiles',
         where='The Combat page: Stance.',
         lines=[
             'Today each of the five stances has its own i, in a row of its own under its tile. On a phone the Center i sits under the Quick Access button.',
             'After, one i at the right end of the Stance heading. It opens one window with all five stances, the one you are in marked.',
             f'The card is {PH["stanceNow"] - PH["stanceAfter"]} px shorter on a phone ({PH["stanceNow"]} → {PH["stanceAfter"]} px). Tapping a tile still chooses that stance.',
             'The other way: each i inside its tile’s top-right corner. That keeps one i per stance, with no extra rows, but puts two buttons in one tile.'],
         options=[('approve', 'Approve'), ('corner', 'An i in each tile’s corner'), ('change', 'Change it'), ('keep', 'Keep as now')], rec='approve',
         places=[('Phone', 'phone', [('stance-phone-now', 'Now', 'now'), ('stance-phone-after', 'After', 'after')])]),
    dict(id='q2', part='The audit’s two questions for this step', group='Question 2',
         title='Should wounds lower your Initiative roll?',
         where='The Combat page: the d10 beside Initiative (pictured: a character at Hurt, 20 of 38 Wounds).',
         lines=[
             'From the combat rules read and audit (9 December), row I02.',
             'In the book, wound penalties raise the TN of your rolls. An Initiative roll has no TN, so wounds never change it (Core Rulebook pp.81–82).',
             'Your house rule takes the same amount off the total instead, and today the sheet applies that to Initiative too: at Hurt, −10. The sheet’s other TN entries (Lost Love, Soft-Hearted, Missing Limb and the rest) already leave Initiative alone.',
             'So a wounded character who starts a new fight gets a lower Initiative than the book gives.',
             '(1) Leave Initiative alone, as the book does (pictured as After). (2) Keep taking wound penalties off Initiative, as today.'],
         options=[('one', '(1) Leave Initiative alone'), ('two', '(2) Keep taking wound penalties off'), ('change', 'Something else')], rec='one',
         note='What should happen instead?',
         places=[('Phone, Roll Initiative', 'phone', [('q2-phone-now', 'Now', 'now'), ('q2-phone-after', 'After, with (1)', 'after')])]),
    dict(id='q7', part=None, group='Question 7',
         title='Should the header count what changes Initiative?',
         where='The Combat page’s Initiative, and the header’s Initiative tile (pictured: a new Bayushi Bushi, made with the sheet’s own Clan, Family and School).',
         lines=[
             'From the audit, rows I11 to I14. Some Schools, Advantages, masteries, weapons, Kata and Kiho change Initiative. The sheet shows their text but adds none of them.',
             f'For example, the Bayushi Bushi’s Rank 1 Technique gives +1k1 to Initiative rolls. Today the sheet shows {B["init"]}; with (1) it shows {B["after"]}, with a line saying why.',
             '(1) The header and the Initiative roll add the ones the sheet can see and that are always on (table). Choices you make in play (the Utaku Battle Maiden’s Rank 2, Suzume, Morito, Badger, and some Kata and Kiho) wait for step 6, Techniques as modifiers.',
             '(2) Everything waits for step 6.',
             'Three more have a condition and are not in (1): the Ox Bushi’s Rank 1 (mounted), Ujina (two knives) and Yotsu (Round 1). They would wait for step 6 too, unless your note says otherwise.'],
         table=(['What', 'Who has it', 'What it adds'], [
             ('Kakita Bushi, Rank 1', 'that School', 'twice your Iaijutsu to the roll'),
             ('Bayushi Bushi, Rank 1', 'that School', '+1k1 to the roll'),
             ('Tsuruchi Archer, Rank 1', 'that School', '+3 to the Score'),
             ('Inner Gift: Foresight', 'that Advantage', '+1k0 to the roll'),
             ('Battle mastery, Rank 5', 'Battle at Rank 5', 'your Battle Rank to the Score'),
             ('Hiruma Scout', 'that School', 'your Stealth to the roll, unless surprised'),
             ('Utaku Mounted Infantry', 'that School', '+1k0 to the roll'),
             ('Polearms mastery, Rank 3', 'Polearms at Rank 3, with a polearm in hand', '+5 in Round 1'),
             ('Swift weapons', 'a Swift weapon in hand', '+5'),
             ('Striking as Void', 'that Kata, while active', 'Void in place of Reflexes'),
         ]),
         options=[('one', '(1) Add the always-on ones now'), ('two', '(2) Everything waits for step 6'), ('change', 'Something else')], rec='one',
         note='What should happen instead?',
         places=[('Phone, Combat: Initiative', 'phone', [('q7-phone-now', 'Now', 'now'), ('q7-phone-after', 'After, with (1)', 'after')]),
                 ('Phone, the header', 'phone', [('q7-phone-header', 'After, with (1)', 'after')])]),
]


def img(name, alt, wide=False):
    im = Image.open(src / (name + '.png')).convert('RGB')
    cap = 1200 if wide else 640
    if im.width > cap: im = im.resize((cap, round(im.height * cap / im.width)), Image.LANCZOS)
    buf = io.BytesIO(); im.save(buf, 'WEBP', quality=quality, method=6); count[0] += 1
    return (f'<img src="data:image/webp;base64,{base64.b64encode(buf.getvalue()).decode("ascii")}" width="{im.width}" '
            f'height="{im.height}" alt="{E(alt)}" loading="lazy">')


parts = []
for n, c in enumerate(CARDS, 1):
    cid = c['id']
    if c['part']: parts.append(f'<h2 class="part"><span>Part</span>{E(c["part"])}</h2>')
    parts.append(f'<article class="card" id="{cid}"><p class="count">Card {n} of {len(CARDS)} · {E(c["group"])}</p>'
                 f'<h2>{E(c["title"])}</h2><p class="where"><b>Where:</b> {E(c["where"])}</p>')
    for pname, dev, figs in c['places']:
        wide = dev == 'laptop'
        shape = [Image.open(src / (f + '.png')).size for f, _, _ in figs]
        flat = any(w > 1.9 * h for w, h in shape)
        cls = (' one' + (' full' if wide else '')) if len(figs) == 1 else (' stack' if flat else '')
        parts.append(f'<div class="place"><p class="pname">{E(pname)}</p><div class="pair{cls}">' +
                     ''.join(f'<figure><figcaption class="{k}">{E(cap)}</figcaption>{img(f, pname + ": " + cap, wide)}</figure>' for f, cap, k in figs) +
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
    'Your note on 5 November (A02): key stats always on view, and a new home for the floating strip’s Rest. Parked for after Phase 15.',
    'The Combat tab mock-ups (4 November): a combat status header that stays on screen, and a note to fold the stats into the name row and retire Quick Access.',
    'Your note on 23 November: the Combat page’s i’s did not match the sheet’s ink ring. B18 matched them on 29 November; where they sit is left for this step.',
    'The work order you agreed on 9 December: step 2, the stats header designed with the Combat tab’s status header, about 35 points. The combat rules audit (9 December) gave it questions 2 and 7.',
]
NOTICED = [
    'Armor & TN and Weapons are closed when the Combat page opens in Play, so the Initiative and attack buttons start hidden. Tapping a header tile opens Armor & TN; whether they should start open is for the Combat tab (step 3).',
    'The Quick Access wound line says “TN of all rolls +3” while the roll preview says “−3 to total”: two wordings for one penalty. Quick Access goes with card 4; the wording is for the Combat tab.',
    'The Bayushi Bushi’s Rank 1 Technique also gives +5 Armor TN against an opponent with lower Initiative. The sheet cannot see the opponent, so it is not proposed here.',
    'The stance window’s text reads close to the book’s wording. Checking it is for the Combat tab.',
]


def swap(t, a, b):
    assert t.count(a) == 1, (a[:60], t.count(a))
    return t.replace(a, b)


tpl = (HERE / 'board-template.html').read_text(encoding='utf-8')
tpl = swap(tpl, '<title>Group 3 Reference Text Board</title>', '<title>Step 2 Stats Header Board</title>')
tpl = swap(tpl, '/* Release 15b group 3 (B06, B10, B11, B16), 30 November 2026.', '/* Step 2 after Phase 15 (the stats header), 10 December 2026. 15b group 3’s template, as groups 4 and 5 used it.')
tpl = swap(tpl, '.pair.one{grid-template-columns:minmax(0,420px)}', '.pair.one{grid-template-columns:minmax(0,420px)}\n.pair.one.full{grid-template-columns:1fr}')
tpl = swap(tpl, '<p class="kicker">Release 15b · Group 3 · Reference text</p>', '<p class="kicker">After Phase 15 · Step 2 · The stats header</p>')
tpl = swap(tpl, '<h1>The Clan &amp; School page, and three fixes in Search</h1>', '<h1>Your key stats on every page</h1>')
tpl = swap(tpl, '<p class="lede">Four findings from the audit: B06 (the Clan &amp; School page’s repeated text), B10 (“Formerly” tags), B11 (the Instigator’s Blackmail) and B16 (a page range split by its badge). Each card shows today’s sheet beside the change, one change per card. The last two cards ask whether the same change should reach other places. Nothing is built until you answer.</p>',
           '<p class="lede">Step 2 of the order you agreed on 9 December: a header with your key stats on every page, which is also the Combat tab’s status header (cards 1 to 6), the Combat page’s i’s (cards 7 and 8), and the combat audit’s two questions on Initiative (cards 9 and 10). Each card shows today’s sheet beside the change, one change per card, the recommendation first. Nothing is built until you answer.</p>')
tpl = swap(tpl, '<h2>Since the audit (31 October)</h2>', '<h2>Where this comes from</h2>')
tpl = swap(tpl, 'from the live sheet (B18 live) in the project’s test browser, at 375 × 812 (a phone) and 1440 × 1000 (a laptop). The “after” pictures have the change drawn in that browser only.',
           'from the live sheet (B19.1 live) in the project’s test browser, at 390 × 844 (a phone) and 1440 × 1000 (a laptop), as the dense test character unless a card says otherwise. The “after” pictures have the change drawn in that browser only.')
tpl = swap(tpl, "localStorage.setItem('g3r1-'+id", "localStorage.setItem('s2r1-'+id")
tpl = swap(tpl, "localStorage.getItem('g3r1-'+id)", "localStorage.getItem('s2r1-'+id)")
tpl = swap(tpl, "board:'15b-g3',round:1,", "board:'step2',round:1,")
ids = [{'id': c['id'], 'group': c['group'], 'title': c['title']} for c in CARDS]
page = (tpl.replace('{{CARDS}}', body).replace('{{TOTAL}}', str(len(CARDS)))
        .replace('{{SINCE}}', ''.join(f'<li>{E(r)}</li>' for r in SINCE))
        .replace('{{NOTICED}}', ''.join(f'<li>{E(r)}</li>' for r in NOTICED))
        .replace('{{CAPTURED}}', E(R['captured_utc'][:16].replace('T', ' ') + ' UTC'))
        .replace('{{IDS}}', json.dumps(ids, ensure_ascii=False))
        .replace('{{WORDS}}', json.dumps({c['id']: dict(c['options']) for c in CARDS}, ensure_ascii=False)))
assert '{{' not in page
out.write_text(page, encoding='utf-8', newline='\n')
print(f'{len(CARDS)} cards, {count[0]} pictures; {out} {out.stat().st_size:,} bytes')
# The page as published: the artifact skeleton check-board.cjs opens it in (a charset, a viewport with viewport-fit=cover,
# the safe-area padding and a small reset), with the title and a search description in the head.
TITLE = '<title>Step 2 Stats Header Board</title>'
SEARCH = ('A mock-up board for a character sheet: ten cards, each showing the sheet today beside one proposed change to its '
          'header and Combat page, with an answer to pick on each card. Reads like a design review or sign-off sheet.')
full = ('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' + TITLE +
        f'<meta name="claude:search" content="{E(SEARCH)}">'
        '<style>:root{padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>'
        '</head><body>' + swap(page, TITLE, '') + '</body></html>\n')
pub = out.with_name(out.stem + '-page.html')
pub.write_text(full, encoding='utf-8', newline='\n')
print(f'published form: {pub} {pub.stat().st_size:,} bytes')
