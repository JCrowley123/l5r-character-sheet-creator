"""Phase 17 (Part H) release 17a revision board, round 1, 13 December 2026.
   python -X utf8 build_board_r1.py <pictures> <out.html> [--quality 76]
The owner's device round (13 December): all 56 checks passed; Revise on 17.1, 17.3, 17.5, 17.7 and 17.8, with comments,
and notes outside the checks on starting equipment. One change per card, Now beside After (the owner's rule for boards),
pictures from cards-r1.cjs on the 17a build (eb33f007). Template: step 3's board (15b group 3's), with its own answers
collection. Nothing is built until the owner answers."""
import base64, html, io, json, pathlib, sys
from PIL import Image

HERE = pathlib.Path(__file__).resolve().parent
args = sys.argv[1:]
quality = 76
if '--quality' in args:
    i = args.index('--quality'); quality = int(args[i + 1]); del args[i:i + 2]
pics, out = pathlib.Path(args[0]), pathlib.Path(args[1])
A = json.loads((pics / 'cards-r1.json').read_text(encoding='utf-8'))
assert not A['errors'], A['errors']
assert A['source_sha256'].startswith('eb33f007'), A['source_sha256']
M = A['measured']
E = lambda s: html.escape(str(s), quote=True)
count = [0]
# What the cards claim, checked against the measurements before anything is drawn.
for w in (390, 375, 360):
    assert not M[f'top{w}now']['oneRow'] or w > 390, w
    assert M[f'top{w}after']['oneRow'] and M[f'top{w}round10']['oneRow'] and M[f'top{w}after']['nextH'] == 28, (w, M[f'top{w}after'])
assert not M['top390now']['oneRow']
assert M['medNowTab'] == 'Skills' and M['medTrait'] == 'Void' and 'Unskilled' in M['medPreview'], M['medPreview']
assert M['newNow'] == {'name': 'Tanto', 'on': True, 'hand': 'Main hand'} and M['newAfter'] == {'on': False}
assert M['hands']['full'] and 'Both hands are full' in M['hands']['lines'] and 'WORN' not in M['hands']['lines'], M['hands']
assert M['skills']['trained'] and M['skills']['untrainedGroups'] >= 5
assert M['removeFits'] and M['weaponAfterH'][2] == M['weaponNowH'][2], (M['weaponNowH'], M['weaponAfterH'])
assert all(x['color'] == x['bg'] for x in M['pickedNow']) and all(x['color'] != x['bg'] for x in M['pickedAfter'])
assert M['stanceLook'] and M['pickedAfter'][0]['color'] == M['stanceLook']['name']
assert M['previewOpened'] and ' 19 left' in M['arrowAfterCancel'] and ' 20 left' in M['arrowAfter'] and M['quiverAfterCancel'] == 19
assert M['items'] == ['Light Armor', 'Sturdy Clothing', 'Daisho', 'any 1 weapon', 'Traveling Pack', '10 koku'], M['items']
assert 'No armour yet' in M['kakitaArmour'] and 'No weapons yet' in M['kakitaWeapons']

APPROVE = [('approve', 'Approve'), ('change', 'Change it'), ('keep', 'Keep as now')]
CARDS = [
    dict(id='r171top', part='Your Revise answers', group='17.1 The Actions card',
         title='The top line fits one row on a phone: Next Round and Reset get smaller on narrow screens',
         where='Combat, the Actions card’s top line.',
         lines=['Your comment on check 2: on the iPhone, Reset dropped to a second line.',
                'The two buttons now size themselves to the screen: smaller on a phone, as they are now on a laptop.',
                'Measured: one row at 390 px (your iPhone), 375 and 360, and still one row at “Round 10”.',
                'They keep their height (28 px), so they are as easy to tap.'],
         options=APPROVE, rec='approve',
         places=[('Your iPhone’s width', 'phone', [('c1-now-390', 'Now', 'now'), ('c1-after-390', 'After', 'after')]),
                 ('A smaller phone', 'phone', [('c1-now-375', 'Now', 'now'), ('c1-after-375', 'After', 'after')])]),
    dict(id='r173med', part='', group='17.3 Kata and Kiho',
         title='Roll Meditation opens the roll window, even without the Meditation Skill',
         where='Combat, a Kiho’s window (Soul of the Four Winds, on the Kuni).',
         lines=['Your comment on check 18: it should open a roll window, not the Skills page.',
                'With Meditation on the character it already opens that Skill’s roll. Without it, it went to Skills.',
                'After: it rolls Meditation untrained, as the Skills page’s Untrained Skills list does (Void rolled and kept, 10s not rolled again). You stay on Combat.',
                'The TN stays on the Kiho’s window: 15 for a Complex action, 30 for a Simple one.'],
         options=APPROVE, rec='approve',
         places=[('The Kiho’s window', 'phone', [('c2-kiho-window', 'Now and after', 'now')]),
                 ('After pressing Roll Meditation', 'phone', [('c2-now-skills', 'Now: the Skills page', 'now'), ('c2-after-roll', 'After: the roll window', 'after')])]),
    dict(id='r175new', part='', group='17.5 Owned and equipped',
         title='A weapon you add is owned only: you equip it yourself',
         where='Equipment, + Add Weapon.',
         lines=['Your comment on check 26.',
                'Now (with 17.6) a new weapon goes into a free main hand. After: it always joins Weapons you own with Equip, and your hands stay as they were.',
                'Shown: the Katana put away, then a Tanto added.'],
         options=APPROVE, rec='approve',
         places=[('Equipment, after adding a Tanto', 'phone', [('c3-now', 'Now', 'now'), ('c3-after', 'After', 'after')])]),
    dict(id='r175hands', part='', group='17.5 Owned and equipped',
         title='Hands › opens a Hands window on Combat, instead of going to Equipment',
         where='Combat, “Draw or put away a weapon”.',
         lines=['Your comment on check 27: in a fight, stay on Combat.',
                'The window shows what is in each hand, with Put away, and your other weapons, with Draw.',
                'With both hands full, Draw is greyed: “Both hands are full: put one away first”, as you asked.',
                'Put away and Draw are Equipment’s Unequip and Equip, so the two pages always agree.'],
         options=APPROVE, rec='approve',
         places=[('The button', 'phone', [('c4-now-row', 'Now and after', 'now')]),
                 ('Pressing Hands ›', 'phone', [('c4-now-goes', 'Now: Equipment opens', 'now'), ('c4-after-window', 'After: a window over Combat', 'after')])]),
    dict(id='r171skills', part='', group='17.1 The Actions card',
         title='Skills › opens a Skills window on Combat, instead of going to the Skills page',
         where='Combat, “Use a Skill”.',
         lines=['Your comment on check 27: the same for Skills.',
                'Your Skills first, each with its dice: press one and its roll window opens.',
                'Then every untrained Skill, as the Skills page’s Untrained Skills list shows them: rolled on the Trait alone, 10s not rolled again, no Raises.',
                'The window scrolls; the picture shows its first screen.'],
         options=APPROVE, rec='approve',
         places=[('The button', 'phone', [('c5-now-row', 'Now and after', 'now')]),
                 ('Pressing Skills ›', 'phone', [('c5-now-goes', 'Now: the Skills page', 'now'), ('c5-after-window', 'After: a window over Combat', 'after')])]),
    dict(id='r177remove', part='', group='17.7 Armour with a type',
         title='Each armour row gets a Remove button, for armour you sold or lost',
         where='Equipment, Armour you own.',
         lines=['Your comment on check 35.',
                'Remove is there today, but only inside Edit’s window, so it was easy to miss.',
                'After: Remove on the row, asking first. Removing the armour you wear also takes it off.',
                'With three buttons, they sit on a line under the name, so the name and its numbers keep the full width.'],
         options=APPROVE, rec='approve',
         places=[('Armour you own', 'phone', [('c6-now', 'Now', 'now'), ('c6-after', 'After', 'after')])]),
    dict(id='r175remove', part='', group='17.5 Owned and equipped',
         title='Weapons you own gets the same Remove button',
         where='Equipment, Weapons you own.',
         lines=['One job, one look: if armour rows get Remove, weapon rows should too.',
                'Today a weapon is removed with the ✕ in the Weapons card, further down the page.',
                'After: Remove on each row as well, asking first. It takes the weapon out of the Weapons card too, as the ✕ does.',
                'Remove fits beside Equip or Unequip on a phone.'],
         options=APPROVE, rec='approve',
         places=[('Weapons you own', 'phone', [('c7-now', 'Now', 'now'), ('c7-after', 'After', 'after')])]),
    dict(id='r178picked', part='', group='17.8 Raises before the roll',
         title='A picked Raise looks like the picked stance, instead of solid black',
         where='A weapon attack’s roll window, the Raises.',
         lines=['Your comment on check 40: a picked Raise turns solid black, and its name disappears (black on black, as your screenshots show).',
                'After: the look of the picked stance on Combat: a coloured outline, a light tint, and the name in bold. Its colour follows your Clan, as the stance does.',
                'Shown: Called Shot “Limb” with Increased Damage “+1k0”, both picked.'],
         options=APPROVE, rec='approve',
         places=[('The roll window', 'phone', [('c8-now', 'Now', 'now'), ('c8-after', 'After', 'after')]),
                 ('The look it copies', 'phone', [('c8-stance', 'The picked stance, on Combat', 'now')])]),
    dict(id='r1710arrow', part='', group='17.10 Ranged in the list',
         title='Cancel in the roll window gives the arrow back',
         where='Combat, a bow’s Attack.',
         lines=['Your comment on check 54 (17.10 itself you accepted).',
                'This is older than Phase 17: the live app does it too. The arrow is spent as soon as you pick it, before the roll window, and nothing gives it back.',
                'After: Cancel puts it back in the quiver. Rolling still spends it, hit or miss.'],
         options=[('approve', 'Fix it with these revisions'), ('later', 'Fix it later, on its own'), ('keep', 'Keep as now')], rec='approve',
         places=[('The Yumi’s row, after Cancel', 'phone', [('c9-now', 'Now: 19 left', 'now'), ('c9-after', 'After: 20 left', 'after')])]),
    dict(id='startgear', part='Starting equipment', group='Your notes outside the checks',
         title='Where should starting equipment go in the plan?',
         where='Your notes 1 to 6. A question about the plan: nothing is drawn yet.',
         lines=['What you asked for: the wizard offers the outfit’s choices (a Kakita’s “any 1 weapon”). A choice can be left open; Identity’s check then names it, to put right in Manage mode. Armour, koku and weapons land in their own places, and a Daisho gives a Katana and a Wakizashi.',
                'Why your older character’s armour was missed: Apply School has always put the whole outfit into Items as plain lines (shown: a new Kakita Bushi), and the new armour list reads only the Armor & TN boxes. This work puts older characters right too.',
                'It needs its own design round first, with every School’s outfit line read for its choices.',
                'Its own phase, straight after Phase 17: 17b (designed and agreed) is not held up. Step 4 (turn order and conditions) moves back by one.',
                'Before 17b: older characters are put right sooner, but 17b waits for a new design round.',
                'Later, after the agreed steps: nothing else moves, but the outfit stays plain text until then.'],
         options=[('after17', 'Its own phase, after Phase 17'), ('before17b', 'Before 17b'), ('later', 'Later, after the agreed steps'), ('change', 'Something else')], rec='after17',
         note='Where should it go instead?',
         places=[('A new Kakita Bushi, after Apply School: Items', 'laptop', [('c10-items-laptop', 'Now', 'now')]),
                 ('The same character: Equipped, Weapons you own, Armour you own', 'phone', [('c10-cards', 'Now', 'now')])]),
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
    'Device round, 13 December: all 56 checks passed on the iPhone and the laptop. You accepted 17.2, 17.4, 17.6, 17.9 and 17.10, and asked for changes to 17.1, 17.3, 17.5, 17.7 and 17.8. Cards 1 to 8 are those changes, one per card.',
    'Your rules question on check 40: two kinds of Raise on one attack are allowed. The Core Rulebook (p.79) limits only how many Raises one roll carries: no more than your Void Ring. The manoeuvre pages (pp.85–87) never make one exclusive, and nine books searched say nothing against it. So it stays as built, and has no card.',
]
NOTICED = [
    'Card 9’s arrow is older than Phase 17, so it has its own answer: fix it with these revisions, or on its own later.',
    'The Hands and Skills windows are made from the sheet’s own parts: the Equipment page’s lines and the Untrained Skills list.',
    'Card 10 changes only the plan. Nothing is built for starting equipment until its own design round.',
]


def swap(t, a, b):
    assert t.count(a) == 1, (a[:60], t.count(a))
    return t.replace(a, b)


tpl = (HERE / 'board-template.html').read_text(encoding='utf-8')
tpl = swap(tpl, '<title>Group 3 Reference Text Board</title>', '<title>Phase 17 Release 17a Revisions Board</title>')
tpl = swap(tpl, '/* Release 15b group 3 (B06, B10, B11, B16), 30 November 2026.', '/* Phase 17 (Part H) release 17a revisions, round 1, 13 December 2026. 15b group 3’s template, as step 3 used it.')
tpl = swap(tpl, '.pair.one{grid-template-columns:minmax(0,420px)}', '.pair.one{grid-template-columns:minmax(0,420px)}\n.pair.one.full{grid-template-columns:1fr}')
tpl = swap(tpl, '<p class="kicker">Release 15b · Group 3 · Reference text</p>', '<p class="kicker">Phase 17 · Release 17a · Revisions · Round 1</p>')
tpl = swap(tpl, '<h1>The Clan &amp; School page, and three fixes in Search</h1>', '<h1>Your device-round comments, one change per card</h1>')
tpl = swap(tpl, '<p class="lede">Four findings from the audit: B06 (the Clan &amp; School page’s repeated text), B10 (“Formerly” tags), B11 (the Instigator’s Blackmail) and B16 (a page range split by its badge). Each card shows today’s sheet beside the change, one change per card. The last two cards ask whether the same change should reach other places. Nothing is built until you answer.</p>',
           '<p class="lede">The changes you asked for on 17.1, 17.3, 17.5, 17.7 and 17.8, the arrow from check 54, and one question about starting equipment. “Now” is the 17a build as you checked it; “After” is the change, drawn in the test browser. Nothing is built until you answer.</p>')
tpl = swap(tpl, '<h2>Since the audit (31 October)</h2>', '<h2>Since the device round</h2>')
tpl = swap(tpl, 'from the live sheet (B18 live) in the project’s test browser, at 375 × 812 (a phone) and 1440 × 1000 (a laptop). The “after” pictures have the change drawn in that browser only.',
           'from the 17a build (the one in your device round) in the project’s test browser, at 390 × 844 (a phone, your iPhone’s width), 375 × 844 and 1440 × 1000 (a laptop), with the device round’s two test characters and a new Kakita Bushi. The “after” pictures have the change drawn in that browser only.')
tpl = swap(tpl, "localStorage.setItem('g3r1-'+id", "localStorage.setItem('p17r1-'+id")
tpl = swap(tpl, "localStorage.getItem('g3r1-'+id)", "localStorage.getItem('p17r1-'+id)")
tpl = swap(tpl, "board:'15b-g3',round:1,", "board:'p17-17a',round:1,")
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
TITLE = '<title>Phase 17 Release 17a Revisions Board</title>'
SEARCH = ('A mock-up board for a character sheet: cards showing the sheet beside a proposed change to its Combat and '
          'Equipment pages, with an answer to pick on each card. Reads like a design review or sign-off sheet.')
full = ('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' + TITLE +
        f'<meta name="claude:search" content="{E(SEARCH)}">'
        '<style>:root{padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>'
        '</head><body>' + swap(page, TITLE, '') + '</body></html>\n')
pub = out.with_name(out.stem + '-page.html')
pub.write_text(full, encoding='utf-8', newline='\n')
print(f'published form: {pub} {pub.stat().st_size:,} bytes')
