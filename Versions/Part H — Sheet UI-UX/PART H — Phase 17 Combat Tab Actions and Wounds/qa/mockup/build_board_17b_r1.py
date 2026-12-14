"""Phase 17 (Part H) release 17b revision board, round 1, 14 December 2026.
   python -X utf8 build_board_17b_r1.py <pictures> <out.html> [--quality 76]
The owner's 17b device round (14 December): 31 of 32 checks passed; check 32 failed on both devices; Accept 17.11, Revise
17.12, 17.13 and 17.14, with comments, and a note outside the checks: move the wound log into the Wounds window. One
change per card, Now beside After (the owner's rule for boards), pictures from cards-17b-r1.cjs on the 17b build
(7e069ceb). Template: 17a's board (15b group 3's), with its own answers collection. Nothing is built until the owner
answers. Copied from build_board_r1.py; only the cards and the words change."""
import base64, html, io, json, pathlib, sys
from PIL import Image

HERE = pathlib.Path(__file__).resolve().parent
args = sys.argv[1:]
quality = 76
if '--quality' in args:
    i = args.index('--quality'); quality = int(args[i + 1]); del args[i:i + 2]
pics, out = pathlib.Path(args[0]), pathlib.Path(args[1])
A = json.loads((pics / 'cards-17b-r1.json').read_text(encoding='utf-8'))
assert not A['errors'], A['errors']
assert A['source_sha256'].startswith('7e069ceb'), A['source_sha256']
M = A['measured']
E = lambda s: html.escape(str(s), quote=True)
count = [0]
# What the cards claim, checked against the measurements before anything is drawn.
assert len(M['logNow']) == 2 and M['logNow'][0].startswith('Round 1 · took 2'), M['logNow']
for k in ('logTab', 'adjTab'):
    t = M[k]
    assert t['oneRow'] and [x['t'] for x in t['tabs']] == ['Take damage', 'Heal', 'Log'] and all(x['fits'] and x['h'] == 40 for x in t['tabs']), t
    assert t['undo'] and not t['sideways'], t
assert M['logTab']['rows'] == [r.replace(' UNDO', ' UNDO') for r in M['logNow']]
assert M['adjTab']['stepper'] is True
assert M['sectionNowH'] > M['sectionAfter1H'] > M['sectionAfter2H'], (M['sectionNowH'], M['sectionAfter1H'], M['sectionAfter2H'])
slots = {x['k']: x for x in M['restNow']}
assert slots['SPELL SLOTS']['v'] == 'Air 0 → 2 · the rest are full', slots
assert {x['k']: x for x in M['restAfter3']}['SPELL SLOTS']['v'] == 'Air 0 of 2 left → 2 of 2 · the others are already full'
assert slots['VOID POINTS']['v'] == '2 → 3 of 3' and M['voidAfterText'] == '2 of 3 left → 3 of 3'
assert M['twoCharacters'] and M['wizardClosed']
assert M['kenjiFight']['round'] == '3' and M['kenjiFight']['stance'] == 'Defense' and M['kenjiFight']['active'] == '1'
assert M['kuniNow']['name'].startswith('P17 Kuni') and M['kuniNow']['round'] == '3' and M['kuniNow']['active'] == '1' and M['kuniNow']['stance'] == 'Defense', M['kuniNow']
assert M['kuniAfter']['round'] == '1' and M['kuniAfter']['active'] == '0' and M['kuniAfter']['stance'] == 'Attack' and M['kuniAfterShown']['label'] == 'Round 1'
assert M['kenjiBack']['round'] == '3' and (M['kenjiBack']['banner'] or '').startswith('Your fight was kept')
H0, H1, H2 = M['sectionNowH'], M['sectionAfter1H'], M['sectionAfter2H']

APPROVE = [('approve', 'Approve'), ('change', 'Change it'), ('keep', 'Keep as now')]
CARDS = [
    dict(id='r1712log', part='Your Revise answers', group='17.12 The wound log',
         title='The wound log moves into the Wounds window, as a third tab: Log',
         where='Combat, the Wounds section; and the Wounds window (Take damage, Heal).',
         lines=['Your note: the log on the Combat page adds too much noise; keep it, but inside the Wounds window.',
                'After: the window has three tabs, Take damage, Heal and Log. Log lists the lines newest first, with Undo on the latest, as now, and keeps the 10 latest.',
                f'The Combat page keeps the track and the Take damage and Heal buttons; Adjust total is card 2. Measured on Kenji with two lines: the Wounds section goes from {H0} to {H1} px high ({H2} px with card 2).',
                'To see the log: Take damage, Heal or Wounds in the header, then Log. Undoing a mistake takes one tap more than now.',
                'Weighed, not recommended: a Log button on Combat beside Take damage and Heal (one tap to the log, but a third button brings some of the noise back).',
                'Weighed, not recommended: the log under Take damage and Heal in the window, no tab (you see the latest line straight after a hit, but the window grows by up to 10 lines and scrolls on a phone).'],
         options=[('tab', 'A Log tab in the Wounds window'), ('button', 'A Log button on Combat'), ('under', 'Under Take damage and Heal, no tab'), ('change', 'Something else'), ('keep', 'Keep it on Combat')], rec='tab',
         note='Where should it go instead?',
         places=[('The Combat page, two Wounds logged', 'phone', [('c1-now', 'Now', 'now'), ('c1-after-combat', 'After', 'after')]),
                 ('The Wounds window', 'phone', [('c1-after-window', 'After: the Log tab', 'after')])]),
    dict(id='r1712adjust', part='', group='17.12 The wound log',
         title='Adjust total moves with the log, to the foot of the Log tab',
         where='Combat, the Wounds section’s “Adjust total”.',
         lines=['Adjust total opens the sheet’s own −, slider, number box and + to correct your total; Done writes it to the log as one line, as now.',
                'After: it sits at the foot of the Log tab, under “Correct the total”, so all that changes the record is in one place, and the Combat page shows only the track, Take damage and Heal.',
                'Weighed: keep it on Combat (one tap to correct, nothing else changes, but a lone link stays under the two buttons).',
                'If the log goes somewhere other than a Log tab (card 1), Adjust total goes with it.'],
         options=[('move', 'Move it into the Log tab'), ('keep', 'Keep it on Combat'), ('change', 'Something else')], rec='move',
         places=[('The Combat page', 'phone', [('c2-now', 'Now: Adjust total open', 'now'), ('c2-after-combat', 'After', 'after')]),
                 ('The Wounds window', 'phone', [('c2-after-window', 'After: the Log tab, correcting', 'after')])]),
    dict(id='r1713slots', part='', group='17.13 Rest',
         title='The Rest window’s spell slot line says what its numbers count',
         where='Rest, the “Spell slots” line (the Kuni, as in your screenshot).',
         lines=['Your comment on check 25: “Air 0 → 2” read as the spells going up by 2, and it was not clear.',
                'The numbers are slots left: none of your 2 Air slots left now, both after the rest. After: “Air 0 of 2 left → 2 of 2”.',
                '“The rest are full” becomes “the others are already full”: in a window called Rest, “the rest” reads two ways.',
                'Measured: still one line at your iPhone’s width.',
                'Weighed: “Air: 2 slots back” (shorter, but it no longer shows how many were left).'],
         options=[('approve', 'Approve'), ('back', 'Use “Air: 2 slots back”'), ('change', 'Change it'), ('keep', 'Keep as now')], rec='approve',
         places=[('The Kuni’s Rest window, both Air slots used', 'phone', [('c3-now', 'Now', 'now'), ('c3-after', 'After', 'after')])]),
    dict(id='r1713void', part='', group='17.13 Rest',
         title='The Void Points line above it reads the same way',
         where='Rest, the “Void Points” line.',
         lines=['One way of saying it for one job: the Void Points line changes to match card 3.',
                'Now “2 → 3 of 3”; after “2 of 3 left → 3 of 3”.',
                'It follows card 3: if the spell slot line stays as it is, this stays too.'],
         options=APPROVE, rec='approve',
         places=[('The same window, one Void Point spent', 'phone', [('c4-now', 'Now', 'now'), ('c4-after', 'After', 'after')])]),
    dict(id='r1714own', part='', group='17.14 The fight kept',
         title='Each character keeps its own fight: opening one never brings in another’s',
         where='Characters, opening a character; Combat, the Actions card’s top line.',
         lines=['Your comment on check 32: the Shugenja opened at Round 3, from Kenji’s fight.',
                'Found: the live sheet already carries In a fight, the Round, the stance and the Round’s Void across when you open another character. 17b makes it stick: the other character’s next save keeps that fight, and “Your fight was kept” then shows for it.',
                'After: opening a character (from Characters, by Import, or New) puts its own kept fight on screen, or none: out of a fight, Round 1, Attack, nothing spent this Round. Kenji’s fight stays kept with Kenji (third picture).',
                'Wounds and the wound log were never carried over: they are each character’s own.',
                'Recommended: build it into 17.14’s loading step. If 17.14 were ever removed, the live sheet’s old carry-over would come back.',
                'Weighed: its own small bugfix (holds even without 17.14, one more piece to keep in step); or ask first (“Kenji is in a fight: keep it and open …?”), an extra question every time, with the fix still needed behind it.'],
         options=[('in1714', 'Fix it in 17.14'), ('bugfix', 'Fix it as its own bugfix'), ('ask', 'Ask first, then fix'), ('change', 'Something else')], rec='in1714',
         note='How should it work instead?',
         places=[('The Kuni, opened after Kenji’s fight (Round 3)', 'phone', [('c5-now', 'Now', 'now'), ('c5-after', 'After', 'after')]),
                 ('Kenji, opened again', 'phone', [('c5-kenji', 'Now and after: his fight kept', 'now')])]),
]

def img(name, alt, wide=False):
    im = Image.open(pics / (name + '.png')).convert('RGB')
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
    'Device round, 14 December: 31 of 32 checks passed on the iPhone and the laptop; check 32 failed on both. You accepted 17.11 and asked for changes to 17.12, 17.13 and 17.14.',
    'Your note outside the checks: move the wound log off the Combat page, into the Wounds window (cards 1 and 2).',
]
NOTICED = [
    'Moving the log changes 17.12, and adds to 17.11 a small hook that lets a later unit add a tab to the Wounds window (17.11 alone keeps its two tabs). Rest’s lines in the log, and 17.14’s kept log, work as now.',
    'Check 32’s carry-over is older than 17b: the live sheet does it on screen. Card 5 stops it, and asks where the fix lives.',
    'Nothing is built until you answer. The revisions are then built and checked, and the changed units come back to you for a device re-check.',
]


def swap(t, a, b):
    assert t.count(a) == 1, (a[:60], t.count(a))
    return t.replace(a, b)


tpl = (HERE / 'board-template.html').read_text(encoding='utf-8')
tpl = swap(tpl, '<title>Group 3 Reference Text Board</title>', '<title>Phase 17 Release 17b Revisions Board</title>')
tpl = swap(tpl, '/* Release 15b group 3 (B06, B10, B11, B16), 30 November 2026.', '/* Phase 17 (Part H) release 17b revisions, round 1, 14 December 2026. 15b group 3’s template, as 17a’s board used it.')
tpl = swap(tpl, '.pair.one{grid-template-columns:minmax(0,420px)}', '.pair.one{grid-template-columns:minmax(0,420px)}\n.pair.one.full{grid-template-columns:1fr}')
tpl = swap(tpl, '<p class="kicker">Release 15b · Group 3 · Reference text</p>', '<p class="kicker">Phase 17 · Release 17b · Revisions · Round 1</p>')
tpl = swap(tpl, '<h1>The Clan &amp; School page, and three fixes in Search</h1>', '<h1>Your device-round comments, one change per card</h1>')
tpl = swap(tpl, '<p class="lede">Four findings from the audit: B06 (the Clan &amp; School page’s repeated text), B10 (“Formerly” tags), B11 (the Instigator’s Blackmail) and B16 (a page range split by its badge). Each card shows today’s sheet beside the change, one change per card. The last two cards ask whether the same change should reach other places. Nothing is built until you answer.</p>',
           '<p class="lede">The changes you asked for on 17.12, 17.13 and 17.14, and your note on the wound log. “Now” is the 17b build as you checked it; “After” is the change, drawn in the test browser. One change per card. Nothing is built until you answer.</p>')
tpl = swap(tpl, '<h2>Since the audit (31 October)</h2>', '<h2>Since the device round</h2>')
tpl = swap(tpl, 'from the live sheet (B18 live) in the project’s test browser, at 375 × 812 (a phone) and 1440 × 1000 (a laptop). The “after” pictures have the change drawn in that browser only.',
           'from the 17b build (the one in your device round) in the project’s test browser, at 390 × 844 (a phone, your iPhone’s width), with the device round’s test characters. The “after” pictures have the change drawn in that browser only.')
tpl = swap(tpl, "localStorage.setItem('g3r1-'+id", "localStorage.setItem('p17br1-'+id")
tpl = swap(tpl, "localStorage.getItem('g3r1-'+id)", "localStorage.getItem('p17br1-'+id)")
tpl = swap(tpl, "board:'15b-g3',round:1,", "board:'p17-17b',round:1,")
ids = [{'id': c['id'], 'group': c['group'], 'title': c['title']} for c in CARDS]
page = (tpl.replace('{{CARDS}}', body).replace('{{TOTAL}}', str(len(CARDS)))
        .replace('{{SINCE}}', ''.join(f'<li>{E(r)}</li>' for r in SINCE))
        .replace('{{NOTICED}}', ''.join(f'<li>{E(r)}</li>' for r in NOTICED))
        .replace('{{CAPTURED}}', E(A['captured_utc'][:16].replace('T', ' ') + ' UTC'))
        .replace('{{IDS}}', json.dumps(ids, ensure_ascii=False))
        .replace('{{WORDS}}', json.dumps({c['id']: dict(c['options']) for c in CARDS}, ensure_ascii=False)))
assert '{{' not in page
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(page, encoding='utf-8', newline='\n')
print(f'{len(CARDS)} cards, {count[0]} pictures; {out} {out.stat().st_size:,} bytes')
TITLE = '<title>Phase 17 Release 17b Revisions Board</title>'
SEARCH = ('A mock-up board for a character sheet: cards showing the sheet beside a proposed change to its Combat page and '
          'its Wounds and Rest windows, with an answer to pick on each card. Reads like a design review or sign-off sheet.')
full = ('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' + TITLE +
        f'<meta name="claude:search" content="{E(SEARCH)}">'
        '<style>:root{padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>'
        '</head><body>' + swap(page, TITLE, '') + '</body></html>\n')
pub = out.with_name(out.stem + '-page.html')
pub.write_text(full, encoding='utf-8', newline='\n')
print(f'published form: {pub} {pub.stat().st_size:,} bytes')
