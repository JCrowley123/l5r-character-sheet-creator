"""Step 3 after Phase 15 (the Combat tab: actions and wounds) board, round 1, 11 December 2026.
   python -X utf8 build_board.py <pictures folder> <out.html> [--quality 76]
The pictures and cards.json come from cards.cjs. Same template and rules as step 2's board: one change per card, Now
beside After, one answer each, the recommendation first; the combat audit's questions 4, 8 and 9 are cards in the part
they belong to. Every number the words quote is read from cards.json, and the ones that carry a card are asserted."""
import base64, html, io, json, pathlib, sys
from PIL import Image

HERE = pathlib.Path(__file__).resolve().parent
args = sys.argv[1:]
quality = 76
if '--quality' in args:
    i = args.index('--quality'); quality = int(args[i + 1]); del args[i:i + 2]
pics, out = pathlib.Path(args[0]), pathlib.Path(args[1])
A = json.loads((pics / 'cards.json').read_text(encoding='utf-8'))
assert not A['errors'], A['errors']
# The live sheet: Phase 16 live on main 6777ad8a (records d8a579c1).
assert A['source_sha256'] == '3d01ae23de51464317c8c7412496b9afa35b4d3ba2c056f0a31cb757a110fdc5', A['source_sha256']
M = A['measured']
V = M['miru']
E = lambda s: html.escape(str(s), quote=True)
count = [0]

# ---- Values the words quote ----
W = {r['name']: r for r in V['rows']}
assert (W['Katana']['atk'], W['Katana']['dmg'], W['Katana']['hand']) == ('6k3', '6k2', 'main'), W['Katana']
assert (W['Wakizashi']['atk'], W['Wakizashi']['dmg'], W['Wakizashi']['hand']) == ('6k3', '5k2', 'off'), W['Wakizashi']
assert (W['Yumi']['atk'], W['Yumi']['dmg']) == ('2k2', '4k2'), W['Yumi']
assert V['tn'] == '22' and V['armorTN'] == '5' and V['red'] == '3' and V['armorName'] == 'Light Armor'
assert V['page'] == {'scroll': 1509, 'client': 598} and V['listPage']['scroll'] == 1926 and V['listPage']['firstAttackTop'] < V['page']['client'], V['listPage']
MV = V['move']
assert MV == {'water': 2, 'simple': 20, 'free': 10, 'max': 40}, MV
assert M['bowPrompt'][2].startswith('BOTH WEAPONS'), M['bowPrompt']
assert M['fullAttackAlert'].startswith('The Full Attack Stance cannot be used to deliver ranged attacks.'), M['fullAttackAlert']
TOT = M['result']['totalRead']
assert TOT and M['result']['notation'] == '6k3' and M['preview']['sub'].startswith('Katana'), M['result']
T, H = M['take'], M['heal']
assert (T['before'], T['rolled'], T['red'], T['dealt'], T['after'], T['nowLevel'], T['afterLevel']) == (12, 12, 3, 9, 21, 'Nicked', 'Hurt'), T
assert H == {'stamina': 3, 'insight': 1, 'night': 7}, H
LV = M['wounds']['levels']
assert [l['name'] for l in LV] == ['Healthy', 'Nicked', 'Grazed', 'Hurt', 'Injured', 'Crippled', 'Down', 'Out'] and M['wounds']['max'] == 38
R = M['rest']
assert (R['heals'], R['taken'], R['after'], R['fromLevel'], R['toLevel'], R['voidRing']) == (5, 16, 11, 'Grazed', 'Nicked', 3), R
assert M['headerLayout']['sameRow'] and M['headerLayout']['inside'], M['headerLayout']
assert M['beforeReload'] == {'round': '3', 'stance': 'Defense', 'active': '1'}, M['beforeReload']
assert M['afterReload'] == {'round': '1', 'stance': 'Attack', 'active': '0'} and M['savedHasFight'] is False and M['savedWounds'] == '21', (M['afterReload'], M['savedHasFight'])
assert M['kata']['name'] == 'Striking as Void' and M['kiho']['name'] == 'Air Fist'
assert [s['name'] for s in M['kuni']['spells']] == ['Sense', 'Commune', 'Summon']
FA = M['fullAttackAlert'].split('\n')[0]

CARDS = [
    # ---------------- Part 1: the action list ----------------
    dict(id='list', part='The action list', group='Actions',
         title='Everything you can do in a fight, in one list on the Combat page',
         where='The Combat page (pictured: Mirumoto Kenji, a Mirumoto Bushi made for this board through the sheet’s own pickers, with a Katana, a Wakizashi and a Yumi).',
         lines=[
             'Today your weapons sit in a closed Weapons card, the Void spends in the Void card, and the round counter at the foot of the Void card.',
             'After, an Actions card comes second, under Armor & TN. Its top line holds In a fight, the round, Next Round and Reset, moved from the Void card.',
             '“This turn: 1 Complex action, or 2 Simple, and any Free actions”, with an i that explains the three kinds in our own words.',
             'Complex: each weapon you have equipped (card 7), with its Attack and Damage dice as today, then Use a Skill. Simple: draw or put away a weapon, and Guard as a reminder. Free: the Void card’s own spend buttons, as they are today, then drawing a small weapon or dropping something.',
             f'The first Attack button is on the first screen ({V["listPage"]["firstAttackTop"]} px down the page); today it is inside the closed Weapons card. The page grows from {V["page"]["scroll"]:,} to {V["listPage"]["scroll"]:,} px, because the weapons are no longer folded away.',
             'Stance and Wounds follow. Changing a weapon’s name, Skill or notes moves to the Equipment page (card 6).'],
         options=[('approve', 'Approve'), ('change', 'Change it'), ('keep', 'Keep today’s cards')], rec='approve',
         places=[('Phone, first screen', 'phone', [('now-combat-top', 'Now', 'now'), ('after-list-top', 'After', 'after')]),
                 ('Phone, the whole page', 'phone', [('now-combat-tall', 'Now', 'now'), ('after-list-tall', 'After', 'after')])]),
    dict(id='chips', part=None, group='Actions',
         title='No filter buttons above the list',
         where='The top of the Actions card.',
         lines=[
             'The 4 November design had four buttons above the list: All, Complex, Simple and Free.',
             'I recommend leaving them out. The list already has a heading for each kind, and the buttons would be one more bar on a phone, which you asked us to avoid.',
             'If you want them, they would look like the right-hand picture.'],
         options=[('out', 'Leave them out'), ('add', 'Add the buttons'), ('change', 'Change it')], rec='out',
         places=[('Phone', 'phone', [('after-list-top', 'Card 1, without them', 'now'), ('after-chips-top', 'With the buttons', 'after')])]),
    dict(id='spells', part=None, group='Actions',
         title='A caster’s spells in the list, each with a Cast button',
         where='The Actions card, for a Shugenja (pictured: the dense test character, a Kuni Shugenja).',
         lines=[
             'Each spell is a Complex action. Cast opens today’s casting, with the same slot and Ring questions.',
             'A caster with many spells sees the ones marked Memorised here, then “All spells ›” for the rest, so the list stays short.',
             'The test caster knows only Sense, Commune and Summon, which every Shugenja has. Its weapon row is left out of this picture to keep it short.',
             'Spells stay on their own pages (Techniques and Spell Slots) as today.'],
         options=[('approve', 'Approve'), ('change', 'Change it'), ('keep', 'Keep spells off Combat')], rec='approve',
         places=[('Phone', 'phone', [('now-shug-top', 'Now', 'now'), ('after-shug', 'After', 'after')])]),
    dict(id='techs', part=None, group='Actions',
         title='Kata and Kiho in the list, under their own kind of action',
         where='The Actions card, for a character who knows a Kata or a Kiho.',
         lines=[
             f'A Kata is a Simple action. Pictured: {M["kata"]["name"]} with Activate, which marks it as your active Kata and shows its text. One at a time.',
             f'A Kiho is used with a Void Point as a Free action, or with a Meditation roll (TN 15 as a Complex action, TN 30 as a Simple one), as the sheet’s own Kiho rules say. Pictured: {M["kiho"]["name"]} with Use.',
             'What a Kata or Kiho does to your rolls comes with step 6 (School Techniques, Kata and Kiho as modifiers). Until then the row reminds you.',
             f'Neither test character knows one: {M["kata"]["name"]} and {M["kiho"]["name"]} are added from the sheet’s own library for these pictures. Both stay on the Techniques page as today.'],
         options=[('approve', 'Approve'), ('change', 'Change it'), ('out', 'Leave them out of the list')], rec='approve',
         places=[('A Kata, in Simple actions', 'phone', [('now-move', 'Card 1', 'now'), ('after-kata', 'After', 'after')]),
                 ('A Kiho, in Free actions', 'phone', [('after-kiho', 'After', 'after')])]),
    dict(id='move', part=None, group='Question 9',
         title='Question 9: Move in the list, with your distances',
         where='Simple and Free actions.',
         lines=[
             'The book calls Move Actions optional (Core p.86). Today the sheet has no movement at all.',
             f'Recommended: a Free Move of {MV["free"]} ft (Water {MV["water"]} × 5) and a Simple Move of {MV["simple"]} ft (Water × 10), at most {MV["max"]} ft a Round. Lame, Small or Blind are applied to the distances when you have them.',
             'No map and no terrain: the sheet only tells you how far.',
             'Or leave movement out, as today.'],
         options=[('show', 'Show Move with distances'), ('out', 'Leave movement out'), ('change', 'Change it')], rec='show',
         places=[('Phone', 'phone', [('now-move', 'Card 1', 'now'), ('after-move', 'After', 'after')])]),
    # ---------------- Part 2: what you own and what you equip ----------------
    dict(id='owned', part='What you own and what you equip', group='Equipment',
         title='The Equipment page shows what you own and what you have equipped',
         where='The Equipment page.',
         lines=[
             'Today weapons live on the Combat page, and your armour is a name and two numbers in Armor & TN, plus a line in your equipment list.',
             'After, the Equipment page starts with Equipped: Main hand, Off hand and Worn, each with Change.',
             'Then Weapons you own, each with Equip or Unequip, and Armour you own, with Take off. + Add Weapon and + Add Armour sit under them.',
             'Only what is equipped appears on Combat. Pictured, the Yumi is owned but not equipped, so it would leave the action list until you equip it (cards 1 and 11 show it as if equipped).',
             'Your other belongings and money stay below, as today.'],
         options=[('approve', 'Approve'), ('change', 'Change it'), ('keep', 'Keep today’s')], rec='approve',
         places=[('Phone', 'phone', [('now-equipment', 'Now', 'now'), ('after-equipment', 'After', 'after')])]),
    dict(id='hands', part=None, group='Equipment',
         title='Main hand and off hand come from what you equip, not from a Hand box on each weapon',
         where='Equipment’s Equipped slots; today, each weapon’s Hand box on the Combat page.',
         lines=[
             'Today each weapon has its own Hand box, so two weapons can claim the same hand. A Yumi in the main hand with a Wakizashi in the off hand is offered “Both weapons”.',
             'After, the two hand slots decide it: what is in Main hand and Off hand is what you hold, and dual-wielding (Way of the Dragon included) follows from them.',
             'A bow takes both hands, so equipping it empties the off hand.',
             'Attacking works as today: with two weapons equipped, the sheet asks which hand.'],
         options=[('approve', 'Approve'), ('change', 'Change it'), ('keep', 'Keep the Hand boxes')], rec='approve',
         places=[('The hand', 'phone', [('now-hand', 'Now', 'now'), ('after-hand', 'After', 'after')]),
                 ('Today, attacking with the Yumi', 'phone', [('now-bow-prompt', 'Now', 'now')])]),
    dict(id='armour', part=None, group='Question 8',
         title='Question 8: armour you wear has a type, so the sheet applies it',
         where='Equipment’s Armour you own; Armor & TN on Combat.',
         lines=[
             'Today armour is a name and two numbers you type (Armor TN bonus and Reduction), and nothing on the sheet uses Reduction yet.',
             'Recommended: armour becomes an item with a type. Light: +5 Armor TN, Reduction 3, and TN +5 on Athletics and Stealth. Heavy: +10, Reduction 5, and TN +5 on Agility and Reflexes Skill rolls. The sheet applies all three. Other lets you type the numbers for unusual armour.',
             'Or keep the two typed numbers, and use Reduction only in Take damage (card 12).'],
         options=[('item', 'Armour as an item with a type'), ('typed', 'Keep the typed numbers'), ('change', 'Change it')], rec='item',
         places=[('Phone', 'phone', [('now-armor', 'Now', 'now'), ('after-armor', 'After', 'after')])]),
    # ---------------- Part 3: attacks ----------------
    dict(id='raises', part='Attacks', group='Attacks',
         title='Raises and manoeuvres are chosen in the roll window, before the attack roll',
         where='The roll window (“Before you roll”) for any weapon attack.',
         lines=[
             'Today the sheet has no Raises: a Knockdown or a Called Shot is something you add up in your head.',
             f'After, a Raises list sits in the roll window: Knockdown, Feint, Called Shot (limb 1, hand or foot 2, head 3, eye 4), Increased Damage, Disarm and Extra Attack, each with its cost. You can call as many Raises as your Void Ring ({V["rings"]["void"]}), as the book says.',
             'Ones you cannot afford are greyed with the reason. Guard is not a Raise: it is a Simple action in the list (card 1).',
             'The Raises are kept with the attack, so the result (card 10) and later the duel (FT-53) can use them. Free Raises from Techniques come with step 6.'],
         options=[('approve', 'Approve'), ('change', 'Change it')], rec='approve',
         places=[('Phone', 'phone', [('now-preview', 'Now', 'now'), ('after-preview', 'After', 'after')])]),
    dict(id='hit', part=None, group='Attacks',
         title='The attack result shows your total with the Raises taken off, then Hit or Miss',
         where='The result window after an attack (pictured: the Katana, 2 Raises called for Knockdown).',
         lines=[
             f'Today the result shows what you rolled ({TOT}) and you take any Raises off yourself.',
             f'After, the big number already has them off: {TOT - 10}, with “{TOT} rolled, −10 for 2 Raises (Knockdown)” under it. Wound penalties are in the total already, as today.',
             'Then “What did the GM say?”: Hit rolls the weapon’s damage and reminds you of the manoeuvre; Miss closes. The sheet never decides a hit itself, because only the GM knows the target’s Armor TN.'],
         options=[('approve', 'Approve'), ('change', 'Change it')], rec='approve',
         places=[('Phone', 'phone', [('now-result', 'Now', 'now'), ('after-result', 'After', 'after')])]),
    dict(id='ranged', part=None, group='Attacks',
         title='A bow in the list shows its arrows, and Full Attack greys it before you tap',
         where='The Actions card’s Complex actions.',
         lines=[
             'The bow’s row names the arrow type and how many are left (Willow Leaf and 20, as an example). The range is asked when you attack, as today.',
             f'Today, in Full Attack stance, the sheet asks which hand and then says: “{FA}”',
             'After, the row is greyed in Full Attack with the reason on it, so you know before you tap.'],
         options=[('approve', 'Approve'), ('change', 'Change it')], rec='approve',
         places=[('The bow’s row', 'phone', [('after-list-top', 'Card 1', 'now'), ('after-ranged', 'After', 'after')]),
                 ('In Full Attack stance', 'phone', [('now-ranged-fa', 'Now', 'now'), ('after-ranged-fa', 'After', 'after')])]),
    # ---------------- Part 4: wounds ----------------
    dict(id='take', part='Wounds', group='Wounds',
         title='Take damage: type the damage, and the sheet takes off Reduction and offers Void',
         where='A Wounds window with Take damage and Heal, opened from Wounds in the header or from the Wounds section.',
         lines=[
             'Today you work it out yourself and move the wound slider, or use the Void card’s Damage announced box for the 10 fewer.',
             f'After: type the damage rolled ({T["rolled"]}). The sheet takes off your armour’s Reduction ({T["red"]}) and shows {T["dealt"]} Wounds. Tick Spend a Void Point for 10 fewer.',
             f'The wound track shows where you are and where this takes you: {T["before"]} now ({T["nowLevel"]}) to {T["after"]} ({T["afterLevel"]}), with each level’s TN penalty from the sheet’s own track.',
             'If the hit would kill you and you have Great Destiny or Dark Fate, its Use is offered there.'],
         options=[('approve', 'Approve'), ('change', 'Change it')], rec='approve',
         places=[('Today', 'phone', [('now-void-damage', 'Now: the Void card', 'now'), ('now-wounds', 'Now: Wounds', 'now')]),
                 ('After', 'phone', [('after-take', 'After', 'after')])]),
    dict(id='heal', part=None, group='Wounds',
         title='Heal: type how much, with a night’s rest one tap away',
         where='The Wounds window’s Heal tab.',
         lines=[
             'Today healing is the − button or the slider.',
             'After: type the healing (Medicine, a spell, a potion) and press Heal.',
             f'A night’s rest is shown with what it would heal ({H["night"]}: 2 × Stamina {H["stamina"]} + Insight Rank {H["insight"]}), with a link to Rest (card 16), which also brings back Void Points and spell slots.'],
         options=[('approve', 'Approve'), ('change', 'Change it')], rec='approve',
         places=[('Phone', 'phone', [('now-wounds', 'Now', 'now'), ('after-heal', 'After', 'after')])]),
    dict(id='log', part=None, group='Wounds',
         title='A wound log, with Undo for the latest entry',
         where='The Wounds section on Combat.',
         lines=[
             'Today each change to your wounds is a slider move, with nothing to undo.',
             'After, Take damage and Heal buttons replace the slider, and each change is a line: the round, what was taken and how it was worked out, and the Wound Rank it left you at.',
             'Undo takes back the latest entry only. Adjust total (a link) opens today’s −, slider and + for a correction, and that is logged too.'],
         options=[('approve', 'Approve'), ('change', 'Change it')], rec='approve',
         places=[('Phone', 'phone', [('now-wounds', 'Now', 'now'), ('after-log', 'After', 'after')])]),
    dict(id='logclear', part=None, group='Question 4',
         title='Question 4, part 2: when the wound log clears itself',
         where='The wound log (card 14).',
         lines=[
             'Recommended: the log runs from your first Wound until you are back to none, and clears itself then. Undo always covers the latest entry.',
             'Or it clears when a fight ends (In a fight unticked).',
             'Or it clears only when you press a Clear button.'],
         options=[('healed', 'When you are back to no Wounds'), ('fight', 'When the fight ends'), ('button', 'Only with a Clear button'), ('change', 'Change it')], rec='healed',
         places=[('Phone', 'phone', [('after-log', 'As card 14', 'after')])]),
    # ---------------- Part 5: Rest, and keeping the fight ----------------
    dict(id='rest', part='Rest, and keeping the fight', group='Rest',
         title='Rest is a button in the header, and its window shows what a rest brings back',
         where='The header on every page (your choice on step 2’s board); the Rest window.',
         lines=[
             'On a phone it sits at the end of the second row, beside Void. On a laptop it comes after the stats.',
             'A night’s rest (8 hours) heals 2 × Stamina + Insight Rank Wounds, brings your Void Points back to full, and gives back each used spell slot. The window lists each change before anything happens.',
             f'Pictured for the test caster after an example day (16 Wounds, all {R["voidRing"]} Void Points and three slots used): it heals {R["heals"]} ({R["fromLevel"]} to {R["toLevel"]}), Void 0 to {R["voidRing"]}, Water 1 to 3 and Fire 2 to 3.',
             'Uses that reset each session (Luck, for example) keep their own Reset buttons; Rest leaves them alone. You can undo a rest straight afterwards.',
             'With Touch of the Spirit Realms (Yume-do), a Short rest of 4 hours brings back Void Points only. The test caster does not have it; that tab is drawn for the picture.'],
         options=[('approve', 'Approve'), ('change', 'Change it')], rec='approve',
         places=[('Phone header', 'phone', [('now-header', 'Now', 'now'), ('after-header', 'After', 'after')]),
                 ('Laptop header', 'laptop', [('now-header-laptop', 'Now', 'now'), ('after-header-laptop', 'After', 'after')]),
                 ('The Rest window', 'phone', [('after-rest', 'A night', 'after'), ('after-rest-short', 'Short (Yume-do)', 'after')])]),
    dict(id='restfight', part=None, group='Question 4',
         title='Question 4, part 1: Rest during a fight',
         where='The header’s Rest button while In a fight is ticked.',
         lines=[
             'Recommended: Rest is greyed while a fight is on, and tapping it says why. The book’s rest is a night’s sleep, and Void Points come back after rest, not in the middle of a fight.',
             'Or it is allowed after a confirm (“You are in a fight. Rest anyway?”).'],
         options=[('grey', 'Greyed out in a fight'), ('confirm', 'Allowed after a confirm'), ('change', 'Change it')], rec='grey',
         places=[('Phone', 'phone', [('now-header-fight', 'Now', 'now'), ('after-header-fight', 'After', 'after')])]),
    dict(id='kept', part=None, group='Rest',
         title='Your fight is kept if the app closes or the page reloads',
         where='The Combat page.',
         lines=[
             f'Today a save keeps your wounds ({M["savedWounds"]} here) but not the fight: Round {M["beforeReload"]["round"]} in {M["beforeReload"]["stance"]} stance comes back as Round {M["afterReload"]["round"]}, {M["afterReload"]["stance"]} stance, not in a fight, and the Void you spent this Round is forgotten.',
             'After, the fight is saved with the character, with the wound log and any Raises called. It carries on where it was, with a line saying it was kept (✕ closes the line).'],
         options=[('approve', 'Approve'), ('change', 'Change it')], rec='approve',
         places=[('Phone', 'phone', [('now-reload', 'Now, after opening the save', 'now'), ('after-reload', 'After', 'after')])]),
]
assert len(CARDS) == 18 and len({c['id'] for c in CARDS}) == 18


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
    'Step 2 (the stats header, Phase 16) went live on 11 December. On its board you chose Rest as a button in the header (round 1, card 6); it is built in this step (cards 16 and 17).',
    'The combat audit (9 December) left three questions for this step: 4 (Rest during a fight, and clearing the wound log), 8 (armour) and 9 (Move Actions). They are cards 17 and 15, 8 and 5, each with my recommendation first.',
    'The Combat tab plan and its mock-ups (4 November) are the starting point; this board draws them in the live sheet’s own materials.',
]
NOTICED = [
    'The 4 November attack mock-up offered a Void Point for +1k1 on damage. The book says Void cannot be spent on damage rolls (Core p.78), so it is not carried over.',
    'Raises on Skill rolls and spells, not only attacks, are not in this step: the Raises list is for weapon attacks.',
    'Stance limits on actions, turn order, Center Stance and conditions such as Dazed are step 4.',
    'Grappling and mounted combat stay with FT-54. Falling damage (1k1 per 10 ft) could be a line in Take damage later; not proposed.',
    'The work order puts the reload and the manoeuvre picker in step 4; this step’s brief and your 10 December duel design put them here, so they are cards 9 and 18.',
]


def swap(t, a, b):
    assert t.count(a) == 1, (a[:60], t.count(a))
    return t.replace(a, b)


tpl = (HERE / 'board-template.html').read_text(encoding='utf-8')
tpl = swap(tpl, '<title>Group 3 Reference Text Board</title>', '<title>Step 3 Combat Tab Board</title>')
tpl = swap(tpl, '/* Release 15b group 3 (B06, B10, B11, B16), 30 November 2026.', '/* Step 3 after Phase 15 (the Combat tab: actions and wounds), round 1, 11 December 2026. 15b group 3’s template, as step 2 used it.')
tpl = swap(tpl, '.pair.one{grid-template-columns:minmax(0,420px)}', '.pair.one{grid-template-columns:minmax(0,420px)}\n.pair.one.full{grid-template-columns:1fr}')
tpl = swap(tpl, '<p class="kicker">Release 15b · Group 3 · Reference text</p>', '<p class="kicker">After Phase 15 · Step 3 · The Combat tab · Round 1</p>')
tpl = swap(tpl, '<h1>The Clan &amp; School page, and three fixes in Search</h1>', '<h1>Actions and wounds on the Combat page</h1>')
tpl = swap(tpl, '<p class="lede">Four findings from the audit: B06 (the Clan &amp; School page’s repeated text), B10 (“Formerly” tags), B11 (the Instigator’s Blackmail) and B16 (a page range split by its badge). Each card shows today’s sheet beside the change, one change per card. The last two cards ask whether the same change should reach other places. Nothing is built until you answer.</p>',
           '<p class="lede">Eighteen cards in five parts: the action list, what you own and equip, attacks, wounds, and Rest. Each card shows today’s sheet beside one change. Four cards ask the combat audit’s questions 4, 8 and 9, my recommendation first. Nothing is built until you answer.</p>')
tpl = swap(tpl, '<h2>Since the audit (31 October)</h2>', '<h2>Where this comes from</h2>')
tpl = swap(tpl, 'from the live sheet (B18 live) in the project’s test browser, at 375 × 812 (a phone) and 1440 × 1000 (a laptop). The “after” pictures have the change drawn in that browser only.',
           'from the live sheet (Phase 16 live) in the project’s test browser, at 390 × 844 (a phone) and 1440 × 1000 (a laptop), as two test characters: Mirumoto Kenji (made for this board through the sheet’s own pickers) and the dense test Kuni Shugenja. The “after” pictures have the change drawn in that browser only.')
tpl = swap(tpl, "localStorage.setItem('g3r1-'+id", "localStorage.setItem('s3r1-'+id")
tpl = swap(tpl, "localStorage.getItem('g3r1-'+id)", "localStorage.getItem('s3r1-'+id)")
tpl = swap(tpl, "board:'15b-g3',round:1,", "board:'step3',round:1,")
ids = [{'id': c['id'], 'group': c['group'], 'title': c['title']} for c in CARDS]
page = (tpl.replace('{{CARDS}}', body).replace('{{TOTAL}}', str(len(CARDS)))
        .replace('{{SINCE}}', ''.join(f'<li>{E(r)}</li>' for r in SINCE))
        .replace('{{NOTICED}}', ''.join(f'<li>{E(r)}</li>' for r in NOTICED))
        .replace('{{CAPTURED}}', E(A['captured_utc'][:16].replace('T', ' ') + ' UTC'))
        .replace('{{IDS}}', json.dumps(ids, ensure_ascii=False))
        .replace('{{WORDS}}', json.dumps({c['id']: dict(c['options']) for c in CARDS}, ensure_ascii=False)))
assert '{{' not in page
out.write_text(page, encoding='utf-8', newline='\n')
print(f'{len(CARDS)} cards, {count[0]} pictures; {out} {out.stat().st_size:,} bytes')
TITLE = '<title>Step 3 Combat Tab Board</title>'
SEARCH = ('A mock-up board for a character sheet: cards showing the sheet beside a proposed change to its Combat page, with an '
          'answer to pick on each card. Reads like a design review or sign-off sheet.')
full = ('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' + TITLE +
        f'<meta name="claude:search" content="{E(SEARCH)}">'
        '<style>:root{padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>'
        '</head><body>' + swap(page, TITLE, '') + '</body></html>\n')
pub = out.with_name(out.stem + '-page.html')
pub.write_text(full, encoding='utf-8', newline='\n')
print(f'published form: {pub} {pub.stat().st_size:,} bytes')
