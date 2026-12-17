"""Step 3.5 after Phase 15 (starting equipment), round 1 board. Step 3's builder and template (15b group 3's, as
steps 2 and 3 used it): one card per change, Now beside After, one answer each. A card's place is either pictures
from cards.cjs or, for a rule question with nothing new on screen, Now and After as words.
Every count the cards quote is asserted against qa/outfit-read/classified.json and cards.json.
    python -X utf8 build_board.py <pictures folder> <out.html>   (writes out.html, the board, and out-page.html, the page published)
"""
import base64
import io
import json
import sys
from html import escape as E
from pathlib import Path

from PIL import Image

HERE = Path(__file__).resolve().parent
pics = Path(sys.argv[1])
out = Path(sys.argv[2])
quality = 80
count = [0]
A = json.loads((HERE / 'cards.json').read_text(encoding='utf-8'))
R = json.loads((HERE.parent / 'outfit-read' / 'classified.json').read_text(encoding='utf-8'))
assert not A.get('wizardFailure') and not A.get('sheetFailure'), 'a capture failed'
assert A['wizardErrors'] == [] and A['sheetErrors'] == [], 'page errors while capturing'


# ---- Counts the cards quote, measured, not typed ----
def schools(form, pattern=None):
    return {r['school'] for r in R['rows'] if r['form'] == form and (pattern is None or pattern.lower() in r['line'].lower())}


CHOICE = {'armour-choice', 'any-weapon', 'any-weapon-or-2-knives', 'any-two-weapons', 'any-of-skill', 'weapon-or', 'item-or'}
ALL = {r['school'] for r in R['rows']}
WITH_CHOICE = {r['school'] for r in R['rows'] if r['form'] in CHOICE}
KNIFE_PLAIN = schools('knife')
KNIFE_OR = schools('weapon-or', 'knife') | schools('any-weapon-or-2-knives')
ASH_RIDE = {r['school'] for r in R['rows'] if r['form'] == 'armour-choice' and ('Ashigaru' in r['types'] or 'Riding' in r['types'])}
MONEY_K = schools('money-koku')
MONEY_Z = schools('money-zeni')
assert (len(ALL), len(WITH_CHOICE), len(ALL - WITH_CHOICE)) == (105, 73, 32), (len(ALL), len(WITH_CHOICE))
assert (len(KNIFE_PLAIN), len(KNIFE_OR), len(ASH_RIDE)) == (20, 6, 11), (len(KNIFE_PLAIN), len(KNIFE_OR), len(ASH_RIDE))
assert (len(MONEY_K), len(MONEY_Z), len(schools('daisho'))) == (82, 22, 36)
assert A['kokuNow'] == '0' and ['10 koku', '1', 'Starting outfit'] in A['itemsNow']
assert A['after']['items'] == ['Sturdy Clothing', 'Traveling Pack'] and A['after']['armour']['worn'] == 0
assert A['wizardOutfitLine'] == 'Light Armor, Sturdy Clothing, Daisho, any 1 weapon, Traveling Pack, 10 koku'


def P(name, cap, kind):
    return ('pic', name, cap, kind)


def T(text, cap, kind):
    return ('text', text, cap, kind)


AP = [('approve', 'Approve'), ('change', 'Change it')]
CARDS = [
    # ---------------- Part 1 ----------------
    dict(id='wiz-step', part='The creation wizard', group='The wizard',
         title='The wizard gets an Outfit step: its choices, and where everything else went',
         where='Creation wizard, a new step after the School is applied',
         places=[('Kakita Aiko, a Kakita Bushi (phone)', [P('n1-wizard-school', 'Now: the School step', 'now'), P('a1-wizard-outfit', 'After: the Outfit step', 'after')])],
         lines=['Now the outfit is one line of text on the School step, and Apply School puts every piece of it into Belongings.',
                'After, the Outfit step asks only what the outfit lets you choose (the Kakita’s “any 1 weapon”), in the same box as a Skill choice, with Leave for later. Under it, what the outfit already put on your sheet, by where it went.',
                f'{len(WITH_CHOICE)} of the {len(ALL)} Schools have something to choose: 54 one thing, 18 two (mostly armour and a weapon), the Moto Bushi three.'],
         options=AP, rec='approve'),
    dict(id='wiz-who', part='', group='The wizard · a question',
         title='Which Schools see the Outfit step',
         where='Creation wizard',
         places=[('A School with nothing to choose (the Kuni Shugenja)', [T('No outfit step. Robes, Wakizashi, Knife, Scroll Satchel, Traveling Pack and 3 koku go in without a word.', 'Only Schools with a choice', 'now'),
                                                                          T('The Outfit step says “Nothing to choose” and lists where each line went: Wakizashi and Tanto in Weapons you own, 3 in Koku, the rest in Belongings. Next goes on.', 'Every School (recommended)', 'after')])],
         lines=[f'Every School: one step for everyone, and the step shows where things went, which is new. Against: one more Next for the {len(ALL - WITH_CHOICE)} Schools with nothing to choose.',
                f'Only the {len(WITH_CHOICE)} Schools with a choice: one step fewer for the others, as the Spells step shows only for a Shugenja. Against: where the outfit went is then seen only on the Equipment page.'],
         options=[('every', 'Every School'), ('choice', 'Only Schools with a choice'), ('change', 'Something else')], rec='every',
         note='What should it be?'),
    dict(id='wiz-where', part='', group='The wizard · a question',
         title='Where the Outfit step sits',
         where='Creation wizard: Name, Clan, Family, School, Rings & Traits, Skills, Advantages & Disadvantages, (Spells, Kiho), Review',
         places=[('The order of the steps', [T('School → Outfit → Rings & Traits → Skills → Advantages & Disadvantages → Review', 'Straight after School', 'now'),
                                             T('School → Rings & Traits → Skills → Advantages & Disadvantages → (Spells, Kiho) → Outfit → Review', 'Just before Review (recommended)', 'after')])],
         lines=['Just before Review: the weapon you choose can follow the Skills you took, and an Ascetic or Daikoku chosen under Disadvantages is already known (cards 18 and 19). Against: the outfit comes some steps after the School it belongs to.',
                'Straight after School: beside the School it comes from. Against: chosen before your Skills and Disadvantages.'],
         options=[('review', 'Just before Review'), ('school', 'Straight after School'), ('change', 'Something else')], rec='review',
         note='Where should it go?'),
    dict(id='wiz-later', part='', group='The wizard',
         title='A choice left for later: the check on Identity names it, and Manage has Choose outfit',
         where='Identity, the character check (Manage mode)',
         places=[('Kakita Aiko (phone, Manage)', [P('n4-check-skill', 'Now: an open Skill choice', 'now'), P('a4-check-outfit', 'After: an open outfit choice', 'after')])],
         lines=['As for Skills and starting spells today (Phase 11.2.5): the check names what is still to choose, and in Manage its button opens the same picker in a window. Next in the wizard asks once before leaving a choice open, as Skills do.',
                'In Play the line is there without the button.'],
         options=AP, rec='approve'),
    # ---------------- Part 2 ----------------
    dict(id='go-owned', part='Where the outfit goes', group='Where it goes',
         title='Weapons go into Weapons you own and armour into Armour you own, not Belongings',
         where='Equipment page',
         places=[('Belongings', [P('n5-items', 'Now: the armour, the Daisho and “any 1 weapon” are lines here', 'now'), P('a5-items', 'After: Belongings keeps the clothes and the pack', 'after')]),
                 ('Weapons you own and Armour you own', [P('n5-owned', 'Now: nothing owned', 'now'), P('a5-owned', 'After', 'after')])],
         lines=['This is the owner’s note 1 from release 17a: armour in Belongings is not armour you own, so the sheet never wears it.',
                'Clothing, the Traveling Pack, satchels, tools and mounts stay in Belongings, noted “Starting outfit”, as today. Applying another School still takes the old outfit back, now from all four places.'],
         options=AP, rec='approve'),
    dict(id='go-equip', part='', group='Where it goes · a question',
         title='What the outfit puts in your hands and on your body',
         where='Equipment, the Equipped card (what the Combat page uses)',
         places=[('Kakita Aiko (phone)', [P('n6-equipped', 'Now: empty hands, no armour', 'now'), P('a6-equipped', 'After (recommended): Katana in the main hand, armour worn', 'after')])],
         lines=['Armour worn, and the outfit’s first weapon (a Daisho’s Katana) in the main hand: a new character can fight from the Combat page at once; change it on Equipped.',
                'Armour worn, weapons owned only: Phase 17.5’s rule for any weapon you add (you equip it yourself). Against: the Combat page has no weapon until you do.',
                'Nothing equipped or worn: the most hands-off. Against: two things to set before a first fight, and the Armor TN leaves out armour you plainly wear.',
                'Phase 17.7 already wears armour added while none is worn; the first two options keep that.'],
         options=[('first', 'Armour worn, first weapon in hand'), ('armour', 'Armour worn, weapons owned only'), ('none', 'Nothing equipped'), ('change', 'Something else')], rec='first',
         note='What should it be?'),
    dict(id='go-daisho', part='', group='Where it goes',
         title='A Daisho gives a Katana and a Wakizashi',
         where='Equipment, Weapons you own',
         places=[('Kakita Aiko (phone)', [P('n7-items', 'Now: “Daisho”, a line in Belongings', 'now'), P('a7-owned', 'After', 'after')])],
         lines=[f'{len(schools("daisho"))} Schools’ outfits have a Daisho (two write it “daisho”).'],
         options=AP, rec='approve'),
    dict(id='go-money', part='', group='Where it goes',
         title='The outfit’s koku goes into Koku, and a temple’s 2 zeni into Zeni',
         where='Equipment, the money boxes',
         places=[('Belongings', [P('n8-items', 'Now: “10 koku”, a line in Belongings', 'now'), T('No koku line: the money is in Koku.', 'After', 'after')]),
                 ('Money', [P('n8-money', 'Now: Koku 0', 'now'), P('a8-money', 'After: Koku 10', 'after')])],
         lines=[f'{len(MONEY_K)} Schools give koku (1 to 10); all {len(MONEY_Z)} Brotherhood temples give 2 zeni.',
                'It is added to what is there, and remembered, as Wealthy’s koku is: applying another School takes it back (never below 0).'],
         options=AP, rec='approve'),
    # ---------------- Part 3 ----------------
    dict(id='rd-knife', part='Reading the outfit’s words', group='Reading the words · a question',
         title='“Knife” becomes a Tanto',
         where=f'{len(KNIFE_PLAIN)} Schools’ outfits, and {len(KNIFE_OR)} more as “or Knife” or “2 Knives”',
         places=[('The Kuni Shugenja’s Knife', [T('“Knife”, a line in Belongings. The sheet has no weapon called Knife: its Knives are Aiguchi, Jitte, Kama, Sai and Tanto.', 'Now', 'now'),
                                               T('Tanto, in Weapons you own (Knives, Small).', 'After (recommended)', 'after')])],
         lines=['Tanto: the samurai’s knife; the book’s daisho stand holds “daisho and tanto” (Core p.205).',
                'Aiguchi: the other plain knife. Against: a less familiar name.',
                f'Choose among the five each time: true to “a knife”. Against: one more choice for {len(KNIFE_PLAIN) + len(KNIFE_OR)} Schools, most of them courtiers and shugenja.'],
         options=[('tanto', 'Tanto'), ('aiguchi', 'Aiguchi'), ('choose', 'Choose each time'), ('change', 'Something else')], rec='tanto',
         note='What should it be?'),
    dict(id='rd-bow', part='', group='Reading the words · a question',
         title='“Bow” becomes a Yumi, and “20 arrows” are counted',
         where='Hiruma, Daidoji Scout, Shosuro Infiltrator, Shinjo, Usagi, Tsuruchi Archer and Bounty Hunter',
         places=[('The Tsuruchi Archer’s “Bow and 20 arrows”', [T('One line in Belongings. The sheet has Yumi, Han-kyu and Dai-kyu.', 'Now', 'now'),
                                                              T('Yumi in Weapons you own, and “Arrow — Willow Leaf” × 20 in Belongings, which starts the sheet’s arrow count (Feature 6, Part C).', 'After (recommended)', 'after')])],
         lines=['Yumi with counted arrows: the book calls the Yumi “the basic bow” (Core p.200) and the Willow Leaf the standard arrow (p.199).',
                'Yumi, arrows left out: the bow fires uncounted, as today for a bow with no arrows. Against: the outfit’s 20 arrows are lost.',
                'Choose among the three bows each time. Against: one more choice; the Dai-kyu is a mounted archer’s bow.'],
         options=[('yumi', 'Yumi, arrows counted'), ('noarrows', 'Yumi, no arrows'), ('choose', 'Choose the bow'), ('change', 'Something else')], rec='yumi',
         note='What should it be?'),
    dict(id='rd-count', part='', group='Reading the words · a question',
         title='Counts and pairs: “ten nage-yari”, “6 Shuriken or Tsubute”, “2 Knives”, “pair of jo”',
         where='Lion Elite Spearmen, Goju Ninja, Doji Magistrate, Yoritomo Bushi and every Brotherhood temple',
         places=[('The Lion Elite Spearmen’s “ten nage-yari”', [T('One line in Belongings.', 'Now', 'now'),
                                                               T('One Nage-yari in Weapons you own, its Notes reading “10 carried”. A pair (2 Knives, a pair of jo) is two weapons, so both hands can hold one.', 'After (recommended)', 'after')])],
         lines=['One weapon with the count in Notes; pairs as two: the list stays short, and a pair can be held in both hands. Against: the sheet does not count thrown weapons down.',
                'One weapon per piece: ten Nage-yari rows. Against: a long list for one School.',
                'One weapon, count dropped: simplest. Against: the outfit’s number is lost.'],
         options=[('notes', 'Count in Notes, pairs as two'), ('rows', 'One row per piece'), ('drop', 'One weapon, no count'), ('change', 'Something else')], rec='notes',
         note='What should it be?'),
    dict(id='rd-missing', part='', group='Reading the words · a question',
         title='A weapon the sheet does not have: the Lion Elite Spearmen’s “spear (magari-yari)”',
         where='Lion Elite Spearmen (The Great Clans), the one such line',
         places=[('“spear (magari-yari)”', [T('A line in Belongings.', 'Now', 'now'),
                                            T('Magari-yari in Weapons you own, with the Yari’s numbers (Spears, Large).', 'After (recommended)', 'after')])],
         lines=['A Yari named Magari-yari: the outfit calls it a spear, and the Yari is the book’s spear. Against: no book read gives the magari-yari numbers of its own.',
                'A weapon by name only (Spears), its dice typed by you, as the Weapons card’s custom weapon does. Against: you look up and type its numbers.',
                'Left in Belongings. Against: the one weapon of the outfit that never reaches Combat.'],
         options=[('yari', 'As a Yari'), ('custom', 'Name only, dice typed'), ('items', 'Left in Belongings'), ('change', 'Something else')], rec='yari',
         note='What should it be?'),
    dict(id='rd-any', part='', group='Reading the words · a question',
         title='What “any 1 weapon” offers',
         where='31 outfits (30 Schools, the Moto Bushi as “any one weapon”), and “any 2 weapons” (Mantis Brawler), “two other weapons” (Yotsu)',
         places=[('The weapon picker', [T('Nothing to choose: “any 1 weapon” is a line in Belongings.', 'Now', 'now'),
                                        T('Every weapon in + Add Weapon’s list, by Skill, then “Something else…” to name one the list lacks. Unarmed is left out.', 'After (recommended)', 'after')])],
         lines=['Every weapon plus Something else: the book says any; “Something else…” is the shape you chose for resistances (question 9).',
                'Only the weapons of Skills you have: a shorter list. Against: the book does not limit it, and a new character may want a weapon to learn.',
                'The list without Something else: simpler. Against: a weapon from a book the sheet lacks cannot be chosen.',
                'Narrower lines offer only their kind: “Heavy Weapon or Polearm” lists Heavy Weapons and Polearms, “any Spear” the Spears; “any 1 weapon (or 2 Knives)” adds “Two Knives”.'],
         options=[('all', 'Every weapon, and Something else'), ('skills', 'Only my Skills’ weapons'), ('list', 'Every weapon, no Something else'), ('change', 'Something else')], rec='all',
         note='What should it be?'),
    dict(id='rd-armour', part='', group='Reading the words · a question',
         title='Ashigaru and Riding armour become armour types, with the book’s numbers',
         where=f'{len(ASH_RIDE)} Schools offer one (“Ashigaru or Light Armor”, “Riding or Heavy Armor”, “Light or Riding Armor”)',
         places=[('Armour you own', [T('Light and Heavy are types; anything else is Other, with numbers you type.', 'Now', 'now'),
                                     T('Ashigaru: +3 Armor TN, Reduction 1. Riding: +4 Armor TN, Reduction 4, counts as heavy armour, Agility and Reflexes rolls TN +5 (Core p.198).', 'After (recommended)', 'after')])],
         lines=['Two new types: the sheet applies them as it does Light and Heavy. Riding’s +12 on horseback and its lifted TN rule wait for mounted combat (FT-54); on foot the book’s numbers are these.',
                'Other armour, those numbers typed in for you: smaller. Against: no TN rule for Riding armour.',
                'Other with no numbers: you type them. Against: remember, not remind.'],
         options=[('types', 'Two new types'), ('other', 'Other, numbers filled in'), ('typed', 'Other, typed by me'), ('change', 'Something else')], rec='types',
         note='What should it be?'),
    # ---------------- Part 4 ----------------
    dict(id='old-sort', part='Characters made before this', group='Older characters · a question',
         title='An older character: the check offers to sort the outfit, and nothing moves until you say',
         where='Identity, the character check (Manage), for a character whose outfit is still lines in Belongings',
         places=[('A Kakita made today (phone)', [P('n5-items', 'Now: armour and Daisho as lines; nothing owned', 'now'), P('a15-sort-window', 'After: “Sort my outfit”, from the check', 'after')])],
         lines=['The check says “Your starting outfit is in Belongings as plain lines” with a Sort my outfit button. Each line shows where it would go, ticked. A weapon already in Weapons you own is shown as already there, not added twice. Koku asks Add, or Already in my Koku, as Zakyo Toshi Citizen does.',
                'Sorted automatically when the save opens, with Undo: nothing to do. Against: a save changes without a word, and koku you already counted could be counted twice.',
                'Left as they are: nothing changes. Against: the owner’s note 1 stays for every older character.'],
         options=[('sort', 'Offer to sort, from the check'), ('auto', 'Sort automatically on opening'), ('leave', 'Leave older characters'), ('change', 'Something else')], rec='sort',
         note='What should it be?'),
    # ---------------- Part 5 ----------------
    dict(id='oth-stolen', part='Other rules that touch the outfit', group='Other rules · a question',
         title='Stolen Identity’s outfit is sorted the same way',
         where='The Stolen Identity Advantage (Strongholds p.92), which adds another School’s outfit',
         places=[('Confirming a Stolen Identity as a Hida Bushi', [T('Its outfit, without koku, goes into Belongings as lines (“Stolen Identity outfit”).', 'Now', 'now'),
                                                                   T('Its weapons and armour go to what you own; its choices are open lines in the same check, with Choose outfit. Removing the Advantage takes them back.', 'After (recommended)', 'after')])],
         lines=['The same way: one rule for every outfit, as Phase 15 asks. Against: a little more to build.',
                'Left in Belongings: nothing to build. Against: the same missed-armour problem, for this Advantage.'],
         options=[('same', 'Sorted the same way'), ('leave', 'Left in Belongings'), ('change', 'Something else')], rec='same',
         note='What should it be?'),
    dict(id='oth-survivor', part='', group='Other rules · a question',
         title='Ruined City Survivor marks outfit lines Missing wherever they went',
         where='The Ruined City Survivor Disadvantage (Strongholds p.92): two outfit items and the outfit’s koku are lost',
         places=[('Choosing the two lost items', [T('A choice from the Belongings lines; the “10 koku” line is set to 0.', 'Now', 'now'),
                                                  T('A choice from every outfit line, wherever it went: a lost weapon or armour leaves what you own, the koku comes off Koku. Removing the entry puts it all back.', 'After (recommended)', 'after')])],
         lines=['Wherever they went: the rule as written. Against: a little more to build.',
                'Belongings lines only, koku off Koku: smaller. Against: a lost Katana could not be chosen.',
                'Without one or the other this entry breaks: its koku line no longer exists once the koku goes into Koku.'],
         options=[('all', 'Every outfit line'), ('items', 'Belongings lines only'), ('change', 'Something else')], rec='all',
         note='What should it be?'),
    dict(id='oth-ascetic', part='', group='Other rules · a question',
         title='Ascetic: the outfit’s koku and Traveling Pack are left out',
         where='The Ascetic Disadvantage (Core p.156): the outfit is only weapons, armour, clothing and tools of the trade',
         places=[('A Kakita Bushi with Ascetic', [T('The whole outfit, koku included, as for anyone.', 'Now', 'now'),
                                                  T('No 10 koku and no Traveling Pack. Chosen later, Ascetic offers once to take them back.', 'After (recommended)', 'after')])],
         lines=['Koku and Pack left out: the two lines the rule plainly excludes; every other line in the 105 outfits is a weapon, armour, clothing or a tool of a trade (a Calligraphy Set, a Scroll Satchel, paper wards).',
                'A reminder on the Ascetic row only: smaller. Against: remember, not remind.',
                'No change.'],
         options=[('apply', 'Leave koku and Pack out'), ('remind', 'A reminder only'), ('none', 'No change'), ('change', 'Something else')], rec='apply',
         note='What should it be?'),
    dict(id='oth-daikoku', part='', group='Other rules · a question',
         title='The curse of Daikoku takes one koku off the outfit’s',
         where='Seven Fortunes Curse, Daikoku: “one koku less” in the starting outfit',
         places=[('Daikoku’s row', [T('“Starting outfit: one koku less — adjust when you record it. This sheet does not change your koku.”', 'Now', 'now'),
                                    T('The outfit puts one koku less into Koku. Chosen later, the row offers once to take one off (a receipt, as Wealthy keeps).', 'After (recommended)', 'after')])],
         lines=['Applied: the reminder could not be automatic before because the sheet held no starting koku (Feature 4.5.11’s own note); this phase gives it one.',
                'The reminder stays as today: nothing to build. Against: remember, not remind.'],
         options=[('apply', 'Take the koku off'), ('remind', 'Keep the reminder'), ('change', 'Something else')], rec='apply',
         note='What should it be?'),
]


def img(name, alt):
    im = Image.open(pics / (name + '.png')).convert('RGB')
    cap = 640
    if im.width > cap:
        im = im.resize((cap, round(im.height * cap / im.width)), Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, 'WEBP', quality=quality, method=6)
    count[0] += 1
    return (f'<img src="data:image/webp;base64,{base64.b64encode(buf.getvalue()).decode("ascii")}" width="{im.width}" '
            f'height="{im.height}" alt="{E(alt)}" loading="lazy">')


parts = []
toc = []
for n, c in enumerate(CARDS, 1):
    cid = c['id']
    if c['part']:
        parts.append(f'<h2 class="part"><span>Part</span>{E(c["part"])}</h2>')
        toc.append(f'<p class="tp">{E(c["part"])}</p>')
    toc.append(f'<li><a href="#{cid}">{E(c["title"])}</a> <span class="ans" id="t-{cid}"></span></li>')
    parts.append(f'<article class="card" id="{cid}"><p class="count">Card {n} of {len(CARDS)} · {E(c["group"])}</p>'
                 f'<h2>{E(c["title"])}</h2><p class="where"><b>Where:</b> {E(c["where"])}</p>')
    for pname, figs in c['places']:
        made = []
        for kind, what, cap, k in figs:
            body = img(what, pname + ': ' + cap) if kind == 'pic' else f'<div class="txt {k}">{E(what)}</div>'
            made.append(f'<figure><figcaption class="{k}">{E(cap)}</figcaption>{body}</figure>')
        parts.append(f'<div class="place"><p class="pname">{E(pname)}</p><div class="pair">' + ''.join(made) + '</div></div>')
    parts.append('<ul class="lines">' + ''.join(f'<li>{E(l)}</li>' for l in c['lines']) + '</ul>')
    btns = ''.join(f'<label class="opt"><input type="radio" name="r-{cid}" id="r-{cid}-{v}" value="{v}"><span>{E(t)}'
                   f'{"<small>Recommended</small>" if v == c["rec"] else ""}</span></label>' for v, t in c['options'])
    parts.append(f'<fieldset class="answer" id="d-{cid}"><legend>Your answer</legend><div class="opts">{btns}</div>'
                 f'<div class="notewrap" id="nw-{cid}" hidden><label for="n-{cid}">{E(c.get("note", "What should it be instead?"))}</label>'
                 f'<textarea id="n-{cid}" rows="2"></textarea></div><p class="saved" id="sv-{cid}" aria-live="polite"></p></fieldset></article>')
body = ('<details class="toc"><summary>All 19 cards</summary><ol>' + ''.join(toc) + '</ol></details>' + ''.join(parts))

SINCE = [
    'Your idea (13 December, release 17a’s device round, notes 1 to 6): the wizard offers the outfit’s choices, a choice can wait for the check, outfit lines go where they belong, a Daisho is two swords, and older characters are put right. You placed it as its own phase after Phase 17, with a design round first.',
    f'The outfit read (this round): every School’s outfit read from the live sheet, {len(ALL)} Schools. {len(WITH_CHOICE)} have a choice; the forms are armour choices, “X or Y” weapons, “any 1 weapon”, kinds (“any Spear”), counts (“ten nage-yari”), koku and zeni, and lines the sheet’s lists lack (“Knife”, “Bow”, “magari-yari”, Ashigaru and Riding armour). Written up in the phase’s OUTFIT-READ.md.',
    'Today Apply School puts every piece of the outfit into Belongings as a line, koku included; nothing reaches Weapons you own, Armour you own or Koku. That is why your imported character’s light armour was missed.',
]
NOTICED = [
    'Mounts (Horse, Steed; 10 Schools) stay in Belongings: the sheet has no mount. Mounted combat is FT-54.',
    'The Hiruma Scout has no outfit (Imperial Histories 1 p.147): its Outfit step will say so.',
    '“tools for chosen specialty” (Shiba Artisan) stays a line in Belongings, as written.',
    'The book names the Moto Bushi’s horse “Unicorn riding horse” and the Utaku Battle Maiden’s “Utaku Warhorse” (Core pp.133, 135); the sheet says “Horse”. Not changed here.',
    'Zakyo Toshi Citizen and Wealthy already add koku with a receipt; they work as now, on a Koku that now also holds the outfit’s koku.',
    'Print, Search and the Library show the outfit text as today.',
]


def swap(t, a, b):
    assert t.count(a) == 1, (a[:60], t.count(a))
    return t.replace(a, b)


tpl = (HERE / 'board-template.html').read_text(encoding='utf-8')
tpl = swap(tpl, '<title>Group 3 Reference Text Board</title>', '<title>Step 3.5 Starting Equipment Board</title>')
tpl = swap(tpl, '/* Release 15b group 3 (B06, B10, B11, B16), 30 November 2026.', '/* Step 3.5 after Phase 15 (starting equipment), round 1, 17 December 2026. 15b group 3’s template, as steps 2 and 3 used it.')
tpl = swap(tpl, '.pair.one{grid-template-columns:minmax(0,420px)}',
           '.pair.one{grid-template-columns:minmax(0,420px)}\n.txt{border:1px solid var(--line);border-radius:6px;background:var(--paper);padding:10px 12px;font-size:.92rem}\n.txt.now{border-left:4px solid var(--now)}\n.txt.after{border-left:4px solid var(--after)}')
tpl = swap(tpl, '<p class="kicker">Release 15b · Group 3 · Reference text</p>', '<p class="kicker">After Phase 15 · Step 3.5 · Starting equipment · Round 1</p>')
tpl = swap(tpl, '<h1>The Clan &amp; School page, and three fixes in Search</h1>', '<h1>Your School’s outfit, chosen in the wizard and put where it belongs</h1>')
lede_at = tpl.index('<p class="lede">')
lede_end = tpl.index('</p>', lede_at) + 4
tpl = tpl[:lede_at] + ('<p class="lede">Nineteen cards in five parts: the wizard, where the outfit goes, reading the outfit’s words, '
                       'characters made before this, and other rules that touch the outfit. Each card shows today’s sheet beside one change; '
                       'fourteen ask a question, my recommendation first; five ask you to approve one change. Nothing is built until you answer.</p>') + tpl[lede_end:]
tpl = swap(tpl, '<h2>Since the audit (31 October)</h2>', '<h2>Where this comes from</h2>')
foot_at = tpl.index('from the live sheet (B18 live)')
foot_end = tpl.index('</p>', foot_at)
tpl = tpl[:foot_at] + ('from the live sheet (step 3.4 live, application sha256 ' + A['sha'][:8] + '…' + A['sha'][-6:] + ') in the project’s test browser, '
                       'at 390 × 844 (a phone), as Kakita Aiko, a Kakita Bushi made for this board through the wizard and through the sheet’s own '
                       'pickers. The “after” pictures have the change drawn in that browser only, with the sheet’s own controls and cards. '
                       'Cards with words in place of pictures ask about a rule, with nothing new on screen.') + tpl[foot_end:]
tpl = swap(tpl, "localStorage.setItem('g3r1-'+id", "localStorage.setItem('s35r1-'+id")
tpl = swap(tpl, "localStorage.getItem('g3r1-'+id)", "localStorage.getItem('s35r1-'+id)")
tpl = swap(tpl, "board:'15b-g3',round:1,", "board:'step3.5',round:1,")
ids = [{'id': c['id'], 'group': c['group'], 'title': c['title']} for c in CARDS]
page = (tpl.replace('{{CARDS}}', body).replace('{{TOTAL}}', str(len(CARDS)))
        .replace('{{SINCE}}', ''.join(f'<li>{E(r)}</li>' for r in SINCE))
        .replace('{{NOTICED}}', ''.join(f'<li>{E(r)}</li>' for r in NOTICED))
        .replace('{{CAPTURED}}', E(A['captured'][:16].replace('T', ' ') + ' UTC'))
        .replace('{{IDS}}', json.dumps(ids, ensure_ascii=False))
        .replace('{{WORDS}}', json.dumps({c['id']: dict(c['options']) for c in CARDS}, ensure_ascii=False)))
assert '{{' not in page
assert len(CARDS) == 19 and sum(1 for c in CARDS if c['options'] is not AP) == 14
TITLE = '<title>Step 3.5 Starting Equipment Board</title>'
SEARCH = ('A mock-up board for a character sheet: cards showing the sheet beside a proposed change to how a starting outfit '
          'is chosen and stored, with an answer to pick on each card. Reads like a design review or sign-off sheet.')
full = ('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' + TITLE +
        f'<meta name="claude:search" content="{E(SEARCH)}">'
        '<style>:root{padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>'
        '</head><body>' + swap(page, TITLE, '') + '</body></html>\n')
out.write_text(page, encoding='utf-8', newline='\n')
whole = out.with_name(out.stem + '-page.html')
whole.write_text(full, encoding='utf-8', newline='\n')
print(f'{len(CARDS)} cards, {count[0]} pictures; {out} {out.stat().st_size:,} bytes; {whole.name} {whole.stat().st_size:,} bytes')
