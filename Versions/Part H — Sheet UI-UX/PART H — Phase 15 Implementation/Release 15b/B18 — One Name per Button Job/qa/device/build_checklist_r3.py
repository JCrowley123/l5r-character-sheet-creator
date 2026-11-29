"""B18 round 3 device round (B18.3, B18.4): writes the owner's checklist page (device-checks-r3.html, published as a private
artifact) and its Markdown mirror (../../DEVICE-CHECKS-ROUND3.md), in the shape of the first device round
(build_checklist.py): one change per card, where to look, what the live sheet shows and what the preview should show,
Pass / Fail / Not run on the iPhone and on the laptop with a note, then Accept / Revise / Remove for each unit. Answers save
in the page's store (db, collection "answers").
    python -B build_checklist_r3.py <preview url> <build sha256>"""
import html, io, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
PREVIEW, BUILD = sys.argv[1], sys.argv[2]
LIVE = 'https://l5r-character-sheet-creator.pages.dev/'
BOARD = 'https://claude.ai/artifact/33HybUMniMLz5BZDX6Cyf6'

# (id, unit, title, where, steps, now, after, optional)
CARDS = [
    ('lucki', 'B18.3', 'Luck has no i',
     'Advantages & Disadvantages, the Luck card, in Play and in Manage.',
     ['Luck’s card shows its pips and Reset, and no i.',
      'Spend a Luck use (roll anything, then “Reroll with Luck”), then tap Reset: the pips fill again.',
      'On the laptop, rest the pointer on Reset: it still shows “Restore Luck to its per-session maximum”.',
      'Kharmic Tie’s and Dark Paragon’s i’s are still there, and still open their windows.'],
     'an i beside Reset', 'no i', False),
    ('unlucky', 'B18.4', 'Unlucky’s rank window looks like the other rank windows',
     'Advantages & Disadvantages in Manage: Unlucky’s Choose… (or Change).',
     ['The window is headed “Choose a Rank”, with “Unlucky — choose how many Ranks.” under it.',
      'The bold “RANK — 2 XP PER RANK” sits over the box, as in Wealthy’s and Perceived Honor’s windows. The note under it says the GM may force a reroll once per session for each Rank, keeping the second result.',
      'Type a Rank and press Confirm: the card shows that Rank, and its XP, as before.'],
     'headed “Unlucky”, “step 1 of 1”, an empty bar', '“Choose a Rank”, the label over the box, a note', False),
    ('imbalance', 'B18.4', 'Elemental Imbalance’s Rank step looks the same',
     'Advantages & Disadvantages in Manage, on a Shugenja: Elemental Imbalance’s Choose…',
     ['The first step is headed “Choose a Rank”, with “Elemental Imbalance — choose how many Ranks.”, the bold label over the box, and no empty bar.',
      'Press Next: the second step (choose the Element) is as before, without the empty bar. Back returns to the Rank with your number kept.'],
     '“Elemental Imbalance”, “step 1 of 2”, an empty bar', '“Choose a Rank”, the label over the box', False),
    ('emptybar', 'B18.4', 'The empty bar is gone from the other Disadvantage windows',
     'Advantages & Disadvantages in Manage: Dependant’s or Antisocial’s Choose… (any Disadvantage window).',
     ['There is no empty bar between the choices and Confirm.',
      'Press Confirm without choosing: the message (such as “Enter a whole number of 1 or greater.”) still appears there.'],
     'an empty bar', 'no bar until there is a message', False),
]
UNITS = [('B18.3', 'B18.3 · Luck without its i', 'the card “Luck has no i”'),
         ('B18.4', 'B18.4 · One look for Rank windows', 'the last three cards')]
PARTS = {'B18.3': ('Round 3', 'B18.3 · Luck without its i'), 'B18.4': ('Round 3', 'B18.4 · One look for Rank windows')}

e = html.escape


def card(i, c):
    cid, unit, title, where, steps, now, after, optional = c
    radios = ''
    for dev, devname in (('iphone', 'iPhone'), ('laptop', 'Laptop')):
        opts = ''.join('<label class="opt"><input type="radio" name="r-%s-%s" value="%s" id="r-%s-%s-%s"> %s</label>' % (cid, dev, v, cid, dev, v, w)
                       for v, w in (('pass', 'Pass'), ('fail', 'Fail'), ('notrun', 'Not run')))
        radios += '<div class="dev"><span class="devname">%s</span><div class="opts">%s</div></div>' % (devname, opts)
    return ('<article class="card" id="c-%s"><p class="count">%d of %d · %s%s</p><h2>%s</h2>'
            '<p class="where"><b>Where:</b> %s</p><ul class="lines">%s</ul>'
            '<p class="was"><span class="k now">Live</span> %s <span class="arrow">→</span> <span class="k after">Preview</span> <b>%s</b></p>'
            '<fieldset class="answer" id="d-%s"><legend>Your check <span class="t" id="t-%s"></span></legend>%s'
            '<div class="notewrap"><label for="n-%s">Note (optional)</label><textarea id="n-%s" rows="1"></textarea></div>'
            '<p class="saved" id="sv-%s"></p></fieldset></article>') % (
        cid, i + 1, len(CARDS), e(unit), ' · optional' if optional else '', e(title), e(where),
        ''.join('<li>%s</li>' % e(s) for s in steps), e(now), e(after), cid, cid, radios, cid, cid, cid)


def cards_html():
    out, last = [], None
    for i, c in enumerate(CARDS):
        if c[1] != last:
            kick, name = PARTS[c[1]]
            out.append('<h2 class="part"><span>%s</span>%s</h2>' % (e(kick), e(name)))
            last = c[1]
        out.append(card(i, c))
    return '\n'.join(out)


def unit_card(u):
    uid, name, covers = u
    opts = ''.join('<label class="opt"><input type="radio" name="u-%s" value="%s" id="u-%s-%s"> %s</label>' % (uid, v, uid, v, w)
                   for v, w in (('accept', 'Accept'), ('revise', 'Revise'), ('remove', 'Remove')))
    return ('<div class="unit" id="c-unit-%s"><p class="uname">%s</p><p class="meta">Covers %s.</p><div class="opts">%s</div>'
            '<div class="notewrap"><label for="n-unit-%s">What to change (optional)</label><textarea id="n-unit-%s" rows="1"></textarea></div>'
            '<p class="saved" id="sv-unit-%s"></p></div>') % (uid, e(name), e(covers), opts, uid, uid, uid)


tmpl = io.open(os.path.join(HERE, 'checklist-template-r3.html'), encoding='utf-8').read()
page = (tmpl.replace('{{PREVIEW}}', e(PREVIEW)).replace('{{LIVE}}', e(LIVE)).replace('{{BOARD}}', e(BOARD)).replace('{{BUILD}}', e(BUILD[:8] + '…' + BUILD[-4:]))
        .replace('{{TOTAL}}', str(len(CARDS))).replace('{{CARDS}}', cards_html())
        .replace('{{UNITS}}', '\n'.join(unit_card(u) for u in UNITS))
        .replace('{{IDS}}', json.dumps([{'id': c[0], 'unit': c[1], 'title': c[2]} for c in CARDS], ensure_ascii=False).replace('<', '\\u003c'))
        .replace('{{UNITIDS}}', json.dumps([{'id': u[0], 'title': u[1]} for u in UNITS], ensure_ascii=False).replace('<', '\\u003c')))
assert '{{' not in page
io.open(os.path.join(HERE, 'device-checks-r3.html'), 'w', encoding='utf-8', newline='\n').write(page)

md = ['# B18 group · round 3 device checks (B18.3, B18.4)', '', 'Written by Claude on 29 November 2026. **Nothing is live.**', '',
      '- **The owner’s checklist** is a private artifact (link in [HANDOVER.md](HANDOVER.md)): one card per change; Pass / Fail / Not run on the iPhone and on the laptop, a note; Accept / Revise / Remove for each unit. Answers save on the page (collection `answers`).',
      '- **This file** mirrors its checks. The owner’s results are recorded here, verbatim, when they come.', '',
      '| Site | What it has |', '|---|---|',
      '| %s | Group 2 as live, plus B18, B18.1, B18.2, B18.3 and B18.4 (application `%s`) |' % (PREVIEW, BUILD), '| %s | Live, to compare with |' % LIVE, '']
for i, c in enumerate(CARDS):
    cid, unit, title, where, steps, now, after, optional = c
    md += ['## %d. %s · %s%s' % (i + 1, unit, title, ' (optional)' if optional else ''), '', '**Where:** ' + where, '']
    md += ['%d. %s' % (k + 1, s) for k, s in enumerate(steps)]
    md += ['', 'Live: %s → preview: **%s**' % (now, after), '']
md += ['## The units', '']
md += ['- **%s** (%s): Accept / Revise / Remove.' % (n, cov) for _, n, cov in UNITS]
io.open(os.path.join(HERE, '..', '..', 'DEVICE-CHECKS-ROUND3.md'), 'w', encoding='utf-8', newline='\n').write('\n'.join(md) + '\n')
print('wrote', len(CARDS), 'cards')
