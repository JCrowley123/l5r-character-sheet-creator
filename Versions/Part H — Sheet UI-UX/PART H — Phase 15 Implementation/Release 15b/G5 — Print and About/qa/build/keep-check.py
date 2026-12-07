"""Release 15b group 5 build: card 8's promise ("b12keep"), checked on two real prints of the dense character.
   python -X utf8 keep-check.py <before.pdf> <after.pdf>
Prints the page counts, how much each print is shrunk (the width of the heading "Techniques, Kata & Spells", as the
board measured it), and the words that print in one and not the other. Exit 1 if a word is lost that the approved cards
do not remove, or a word is gained other than a table's repeated column headings. Reads the PDFs only."""
import json, re, sys
from collections import Counter
import pypdfium2 as pdfium

before, after = sys.argv[1:3]
WORD = r"[\w’'+−\-/()]+"


def pages(name):
    d = pdfium.PdfDocument(name)
    return [d[i].get_textpage().get_text_range() for i in range(len(d))]


def heading_width(name, text='Techniques, Kata & Spells'):
    d = pdfium.PdfDocument(name)
    for i in range(len(d)):
        tp = d[i].get_textpage(); hit = tp.search(text).get_next()
        if hit:
            first, n = hit
            return round(tp.get_charbox(first + n - 1)[2] - tp.get_charbox(first)[0], 2)


# What the approved cards take off the paper (the board's own list, build_board.py): the six instructions, the Roll
# heading, every button's words, the two empty panels' titles. The PDF splits "1.5" at the point and "right-click" at
# the line break.
HINTS = ['Click a filled circle to spend a Void Point. Click (or right-click) a blank circle to get it back.',
         'Purchase the Multiple Schools Advantage to enable this.', 'Roll Initiative, or type the total you rolled.',
         'Custom weapon — rolls whatever you type in the Attack and Damage boxes.',
         'Void card: “For a Technique or Advantage” takes 2 points at once; tap a blank pip to give both back.',
         'Where the sheet spends the Void Point itself (Dark Paragon, your Ancestor’s gifts), it takes both. Use the button for a Technique.']
REMOVED = ' '.join(HINTS) + ' ROLL RESIST LORD MOON (TN 20) ADD 1.5 KOKU ALREADY ADDED CAST CAST CAST Stance Void I I I'
# Two more the build adds to the board's list: in Manage mode the Advantages' "Choose…" and "Change" buttons (card 2: no
# button prints; the board printed in Play, where they are not shown), and the footer (card 10).
MANAGE_BUTTONS = 'CHOOSE CHOOSE CHOOSE CHANGE CHANGE'
FOOTER = 'Saved locally to this character sheet tool — use Export JSON for a backup copy you can keep outside the browser. Part E · Monks & Kiho · build 2026-09-05 06:58'
allowed_lost = Counter(re.findall(WORD, (REMOVED + ' ' + MANAGE_BUTTONS + ' ' + FOOTER).replace('1.5', '1 5').replace('right-click', 'right click')))
# A table that now runs over two pages repeats its column headings there (Equipment's on the board; Skills' too where the
# page breaks fall differently).
allowed_gained = Counter(re.findall(WORD, 'ITEM QTY NOTES SKILL TRAIT RANK EMPHASES SCHOOL XP'))
b, a = pages(before), pages(after)
bw, aw = Counter(re.findall(WORD, ' '.join(b))), Counter(re.findall(WORD, ' '.join(a)))
lost, gained = bw - aw, aw - bw
out = {'pages': {'before': len(b), 'after': len(a)},
       'headingWidth': {'before': heading_width(before), 'after': heading_width(after)},
       'lost': dict(lost), 'gained': dict(gained),
       'lostNotOnCards': dict(lost - allowed_lost), 'gainedOtherThanHeadings': dict(gained - allowed_gained)}
out['shrink'] = round(out['headingWidth']['before'] / out['headingWidth']['after'], 3) if out['headingWidth']['after'] else None
print(json.dumps(out, ensure_ascii=False, indent=1))
sys.exit(0 if not out['lostNotOnCards'] and not out['gainedOtherThanHeadings'] else 1)
