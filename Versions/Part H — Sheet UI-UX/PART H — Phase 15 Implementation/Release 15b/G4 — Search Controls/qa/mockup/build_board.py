"""Release 15b group 4 board (B07, B08 and B19: Search's controls), 5 December 2026.
   python -X utf8 build_board.py <pictures folder> <out.html> [--quality 76]
Group 3's approved template (one column of cards, one change per card, Now beside After, one answer each) with group 4's
words; pictures from cards.cjs embedded as WebP (phone at most 640 px wide, laptop 1200 px). Answers save in the board's
`answers` collection, one document per card id and `NOTE`."""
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
M = R['measured']; P, L = M['phone'], M['laptop']
E = lambda s: html.escape(str(s), quote=True)
count = [0]

# Values the words quote, checked against what the pictures measured.
assert P['b19']['height'] == 61 and P['b07']['height'] == 105, (P['b19'], P['b07'])
assert P['b19']['inputWidth'] == 209 and P['withFilters']['inputWidth'] == 143 and P['withTop']['inputWidth'] == 80
assert L['b19']['inputWidth'] == 594 and L['withFilters']['inputWidth'] == 528
assert M['phone']['clans'] == {'all': 93, 'Clan': 25, 'Family': 68}
assert P['combo']['count'] == '8 entries' and P['comboAfter']['count'] == '8 entries' and P['combo']['clear']
assert P['itemOptions'] == ['Item type: any', 'Arrow (5)', 'Weapon (48)']
for b in ('b07under', 'b19under'):
    assert set(P[b].values()) == {'controls'} and set(L[b].values()) == {'controls'}, b

WEAPONS = {  # the weapons each Skill covers in the sheet (cards.cjs's peek, 5 December), for card 5's table
    'Cannon': 'Cannon', 'Chain Weapons': 'Kusarigama, Kyoketsu-shoge, Manrikigusari', 'Firearms': 'Musket, Pistol',
    'Heavy Weapons': 'Dai Tsuchi, Masakari, Ono, Tetsubo', 'Jiujutsu': 'Unarmed',
    'Kenjutsu': 'Katana, Ninja-to, No-dachi, Parangu, Scimitar, Wakizashi', 'Knives': 'Aiguchi, Jitte, Kama, Sai, Tanto',
    'Kyujutsu': 'Dai-kyu, Han-kyu, Yumi', 'Ninjutsu': 'Blowgun, Nageteppo (Incendiary), Nageteppo (Smoke), Shuriken, Tsubute',
    'Polearms': 'Bisento, Nagamaki, Naginata, Sasumata, Sodegarami', 'Spears': 'Kumade, Lance, Mai Chong, Nage-yari, Yari',
    'Staves': 'Bo, Jo, Machi-kanshisha, Nunchaku, Sang Kauw (Crescent Blade), Sang Kauw (Shield), Tonfa', 'War Fan': 'War Fan (Tessen)'}
now_opts, after_opts = P['skillOptions'][1:], P['skillOptionsAfter'][1:]
assert len(now_opts) == len(after_opts) == len(WEAPONS)
skill_rows = []
for n, a in zip(now_opts, after_opts):
    name = n.rsplit(' (', 1)[0]
    skill_rows.append((name, WEAPONS[name], n, a))
assert sum(1 for r in skill_rows if r[2] != r[3]) == 4

CARDS = [
    dict(id='b07b19', part='Search’s bar (B07 and B19)', group='B07 and B19',
         title='B19’s bar is B07’s answer: one bar at the top of Search',
         where='Search, on a phone and a laptop: the Schools list, and an entry (Bayushi Courtier).',
         lines=[
             'B07 (the audit, 31 October, from your notes FT-17 and FT-18) asked for a small region that stays at the top of a result list: “‹ All categories” with the category, the search box, the list’s filters behind a “Filters” button, and “↑ Top”. It also asked to keep the list’s place and the focus when an entry closes, and to add no second navigation bar.',
             'B19 is the bar you approved on 3 December from your own device-round note: “‹ Back”, the search box and “Home”, right under the tab row and the full width of Search. It slides away while you scroll down, comes back when you scroll up, and works inside an entry too. It is built on its own branch and paused on your word (“Not yet”).',
             'They do the same job, and B19 already does most of B07’s: the box is in reach, “‹ Back” leaves a long list without scrolling, the list’s place and the focus come back when an entry closes (as today), and it belongs to Search, not a second bar. What B07 has and B19 does not: “Filters” and “↑ Top”. Cards 2 and 3 show each one added to B19’s bar, with an answer of its own.',
             f'On a phone, B07’s region is {P["b07"]["height"]} px tall and stays while you scroll; B19’s bar is {P["b19"]["height"]} px and is out of the way while you scroll down (your concern of 5 November about bars that never go away on a phone).',
             'What each answer means. B19’s bar: B07 is answered by B19, which is finished in this group with whatever cards 2 and 3 add (its one open Search Focus check settled first). B07 as audited: B19 is set aside and B07’s region is built instead (lists only, always shown, no Home). Keep them apart: B19 goes ahead as approved, on its own, and B07 waits as a separate unit (on a phone the two would sit one above the other). Building anything still waits for your word.'],
         options=[('b19', 'B19’s bar is B07’s answer'), ('b07', 'B07 as audited instead'), ('apart', 'Keep them apart'), ('change', 'Something else')],
         rec='b19', note='What should it be instead?'),
    dict(id='b07filters', part=None, group='B07 into B19',
         title='Search’s bar gets a Filters button that opens the list’s filters',
         where='Search, on a phone and a laptop: deep in the Weapons list.',
         lines=[
             'From B07. Today, and with B19 as approved, a list’s filters stay at its top, so changing one deep in a long list means scrolling all the way back up.',
             'After, in a list that has filters, the bar holds “Filters” between the box and “Home”. Tapping it opens that list’s own filters under the bar, the same ones with the same counts; tapping it again closes them. A filter chosen there works exactly as at the top of the list.',
             'In an entry and on Search’s start there are no filters, so the bar stays as approved there.',
             f'On a phone the search box gets narrower, {P["b19"]["inputWidth"]} → {P["withFilters"]["inputWidth"]} px, so its hint “Search Weapons” is cut short until you type. On a laptop {L["b19"]["inputWidth"]} → {L["withFilters"]["inputWidth"]} px.'],
         options=[('approve', 'Approve'), ('change', 'Change it'), ('out', 'Leave it out')], rec='approve'),
    dict(id='b07top', part=None, group='B07 into B19',
         title='Search’s bar gets “↑ Top”, back to the top of the list',
         where='Search, on a phone: deep in the Weapons list, with Filters in the bar (card 2).',
         lines=[
             'From B07; your note of 9 October (FT-17) asked for a way back to the top.',
             f'With “↑ Top” as well, a phone leaves the search box {P["withTop"]["inputWidth"]} px: about five letters (pictured).',
             'What it adds is small: B19’s “‹ Back” and “Home” already take you out of a long list without scrolling (your reason for asking for the bar), the bar comes back as soon as you scroll up, and with card 2 the filters are in the bar too.',
             'Recommended: leave it out. If you want it, say where it should go.'],
         options=[('out', 'Leave it out'), ('approve', 'Add it'), ('change', 'Change it')], rec='out'),
    dict(id='b08cost', part='Search’s filters (B08)', group='B08',
         title='Cost moves into “More filters”',
         where='Search, on a phone and a laptop: Advantages (Cost), Disadvantages (Value) and Ancestors (Cost).',
         lines=[
             'From your note of 10 October (FT-25): the Cost filter for Advantages and Disadvantages may be unnecessary. B08 keeps it, out of the way.',
             'After, the list shows its main filter and a “More filters ▾” button in Cost’s place. Tapping it shows Cost under them, unchanged: the same options and counts. Tapping again hides it.',
             'The same in Disadvantages, where the filter is called Value, and in Ancestors: the only other lists with a cost filter.',
             'The top of the list stays the same height; nothing else moves.'],
         options=[('approve', 'Approve'), ('change', 'Change it'), ('keep', 'Keep Cost in view')], rec='approve'),
    dict(id='b08skill', part=None, group='B08',
         title='Weapons’ Skill filter names the kind of weapon',
         where='Search, Weapons, on a phone (pictured with Kenjutsu chosen).',
         lines=[
             'From your note of 10 October (FT-26): the weapons filter could name kinds (sword, polearm, bow), and the Skill filter already groups them. B08 makes Skill the filter for the kind of weapon.',
             'After, the four Skills whose names do not say the kind add it: Kenjutsu — swords, Kyujutsu — bows, Jiujutsu — unarmed, Ninjutsu — thrown weapons, blowguns. Each kind is taken from the weapons that Skill covers in the sheet (table). The other nine name it already.',
             'On a phone a chosen Skill with its kind is cut short in the box (“Kenjutsu — sw…”, pictured); the list you choose from shows it in full, and so does a laptop.',
             'Arrows have no Skill; they are found with Item type (card 6).'],
         table=(['Skill', 'Its weapons in the sheet', 'Now', 'After'], skill_rows),
         options=[('approve', 'Approve'), ('change', 'Change it'), ('keep', 'Keep Skill’s names as they are')], rec='approve'),
    dict(id='b08item', part=None, group='B08',
         title='Weapon or Arrow becomes “Item type”, in More filters',
         where='Search, Weapons, on a phone and a laptop.',
         lines=[
             'From FT-26 and B08. Today Weapons shows Skill and Type side by side, and Type only says Weapon (48) or Arrow (5).',
             'After, Skill stays in view. Type moves into More filters and is named “Item type”, so it is not taken for the kind of weapon. Its options stay as they are: Arrow (5), Weapon (48).',
             'More filters works as on card 4.'],
         options=[('approve', 'Approve'), ('change', 'Change it'), ('keep', 'Keep Type in view')], rec='approve'),
    dict(id='b08clans', part=None, group='B08',
         title='Clans & Families can show All, Clans or Families',
         where='Search, Clans & Families, on a phone and a laptop.',
         lines=[
             f'From your note of 10 October (FT-27): the list mixes {M["phone"]["clans"]["Clan"]} Clans and {M["phone"]["clans"]["Family"]} Families.',
             f'After, three buttons sit above the Clan filter: All ({M["phone"]["clans"]["all"]}), Clans ({M["phone"]["clans"]["Clan"]}), Families ({M["phone"]["clans"]["Family"]}). The list opens on All; one tap shows only that kind. The Clan filter still narrows it: Families with Crab gives the Crab families.',
             'The numbers on the buttons follow the Clan filter, as the filters’ own counts do.'],
         options=[('approve', 'Approve'), ('change', 'Change it'), ('keep', 'Keep the list mixed')], rec='approve'),
    dict(id='b08keep', part=None, group='B08',
         title='Filters still combine, count and clear as they do today',
         where='Search, Advantages, on a phone: Social, costing 3 points.',
         lines=[
             f'B08 asks that nothing the filters do today is lost. Pictured: Social with 3 points gives {P["combo"]["count"]} before and after.',
             'Filters still combine; each option still shows how many entries it would leave; “Clear filters” still clears every filter, those inside More filters too.',
             'A filter that is on inside More filters shows on its button (“More filters · 1”), so a closed More filters never hides a filter that is narrowing the list. With card 2, the bar’s Filters would show the same number.'],
         options=[('approve', 'Approve'), ('change', 'Change it')], rec='approve'),
]
assert [c['id'] for c in CARDS] == list(R['cards'].keys()), list(R['cards'].keys())


def img(name, alt, laptop=False):
    im = Image.open(src / name).convert('RGB')
    cap = 1200 if laptop else 640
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
    for pl in R['cards'][cid]['places']:
        lap = pl['device'] == 'laptop'; figs = pl['figs']
        cls = {1: ' one', 3: ' three'}.get(len(figs), '') + (' stack' if lap and len(figs) > 1 else '')
        parts.append(f'<div class="place"><p class="pname">{E(pl["name"])}</p><div class="pair{cls}">' +
                     ''.join(f'<figure><figcaption class="{f["cls"]}">{E(f["cap"])}</figcaption>{img(f["file"], pl["name"] + ": " + f["cap"], lap)}</figure>' for f in figs) +
                     '</div></div>')
    parts.append('<ul class="lines">' + ''.join(f'<li>{E(l)}</li>' for l in c['lines']) + '</ul>')
    if c.get('table'):
        head, rows = c['table']
        parts.append('<div class="tbl"><table><thead><tr>' + ''.join(f'<th>{E(h)}</th>' for h in head) + '</tr></thead><tbody>' +
                     ''.join('<tr>' + f'<td>{E(r[0])}</td><td>{E(r[1])}</td><td>{E(r[2])}</td>' +
                             f'<td class="{"af" if r[3] != r[2] else ""}">{E(r[3])}</td></tr>' for r in rows) + '</tbody></table></div>')
    btns = ''.join(f'<label class="opt"><input type="radio" name="r-{cid}" id="r-{cid}-{v}" value="{v}"><span>{E(t)}'
                   f'{"<small>Recommended</small>" if v == c["rec"] else ""}</span></label>' for v, t in c['options'])
    parts.append(f'<fieldset class="answer" id="d-{cid}"><legend>Your answer</legend><div class="opts">{btns}</div>'
                 f'<div class="notewrap" id="nw-{cid}" hidden><label for="n-{cid}">{E(c.get("note", "What should it be instead?"))}</label>'
                 f'<textarea id="n-{cid}" rows="2"></textarea></div><p class="saved" id="sv-{cid}" aria-live="polite"></p></fieldset></article>')
body = ''.join(parts)

SINCE = [
    'Your notes of 9 October: FT-17, a way back to the top of Search, or its search bar and navigation kept at the top; FT-18, Search always within reach.',
    'Your notes of 10 October: FT-25, the Cost filter may be unnecessary; FT-26, weapons could be filtered by kind; FT-27, Clans and Families are mixed in one list.',
    'The audit (31 October) answered them as B07 and B08: group 4 of the work order you approved on 20 November.',
    'On 1 December your device-round note asked for a bar in Search with the search box, Back and Home. You approved it on 3 December as B19 (hidden while scrolling down, no gap round it). It is built on its own branch and paused on your word (“Not yet”). B19 and B07 answer the same need, so card 1 settles that first.',
]
NOTICED = [
    'The Cost and Value options say “1 points” where “1 point” is meant (Advantages, Disadvantages, Ancestors).',
    'The Schools list’s Clan filter says “Crab Clan”; Ancestors’ and Clans &amp; Families’ say “Crab”.',
]


def swap(t, a, b):
    assert t.count(a) == 1, (a[:60], t.count(a))
    return t.replace(a, b)


tpl = (HERE / 'board-template.html').read_text(encoding='utf-8')
tpl = swap(tpl, '<title>Group 3 Reference Text Board</title>', '<title>Group 4 Search Board</title>')
tpl = swap(tpl, '/* Release 15b group 3 (B06, B10, B11, B16), 30 November 2026.', '/* Release 15b group 4 (B07, B08 and B19: Search’s controls), 5 December 2026. Group 3’s template.')
tpl = swap(tpl, 'figcaption.after{color:var(--after)}', 'figcaption.after{color:var(--after)}\nfigcaption.alt{color:var(--gold)}\n.pair.three{grid-template-columns:1fr 1fr 1fr}')
tpl = swap(tpl, '@media (max-width:640px){.pair{grid-template-columns:1fr}', '@media (max-width:640px){.pair,.pair.three{grid-template-columns:1fr}')
tpl = swap(tpl, '<p class="kicker">Release 15b · Group 3 · Reference text</p>', '<p class="kicker">Release 15b · Group 4 · Search</p>')
tpl = swap(tpl, '<h1>The Clan &amp; School page, and three fixes in Search</h1>', '<h1>Search’s bar and Search’s filters</h1>')
tpl = swap(tpl, '<p class="lede">Four findings from the audit: B06 (the Clan &amp; School page’s repeated text), B10 (“Formerly” tags), B11 (the Instigator’s Blackmail) and B16 (a page range split by its badge). Each card shows today’s sheet beside the change, one change per card. The last two cards ask whether the same change should reach other places. Nothing is built until you answer.</p>',
           '<p class="lede">Two findings from the audit, B07 (keeping Search’s controls in reach while you scroll) and B08 (clearer filters), and B19, the bar you approved for Search on 3 December. B07 and B19 do the same job, so card 1 settles them first; after that, one change per card. Nothing is built until you answer.</p>')
tpl = swap(tpl, '<h2>Since the audit (31 October)</h2>', '<h2>Where this comes from</h2>')
tpl = swap(tpl, 'from the live sheet (B18 live) in the project’s test browser', 'from the live sheet (group 3 live) in the project’s test browser')
tpl = swap(tpl, 'The “after” pictures have the change drawn in that browser only.', 'B07, B19 and the “after” pictures are drawn in that browser only.')
tpl = swap(tpl, "localStorage.setItem('g3r1-'+id", "localStorage.setItem('g4r1-'+id")
tpl = swap(tpl, "localStorage.getItem('g3r1-'+id)", "localStorage.getItem('g4r1-'+id)")
tpl = swap(tpl, "board:'15b-g3',round:1,", "board:'15b-g4',round:1,")
ids = [{'id': c['id'], 'group': c['group'], 'title': c['title']} for c in CARDS]
page = (tpl.replace('{{CARDS}}', body).replace('{{TOTAL}}', str(len(CARDS)))
        .replace('{{SINCE}}', ''.join(f'<li>{E(r)}</li>' for r in SINCE))
        .replace('{{NOTICED}}', ''.join(f'<li>{r}</li>' for r in NOTICED))
        .replace('{{CAPTURED}}', E(R['captured_utc'][:16].replace('T', ' ') + ' UTC'))
        .replace('{{IDS}}', json.dumps(ids, ensure_ascii=False))
        .replace('{{WORDS}}', json.dumps({c['id']: dict(c['options']) for c in CARDS}, ensure_ascii=False)))
assert '{{' not in page
out.write_text(page, encoding='utf-8', newline='\n')
print(f'{len(CARDS)} cards, {count[0]} pictures; {out} {out.stat().st_size:,} bytes')
