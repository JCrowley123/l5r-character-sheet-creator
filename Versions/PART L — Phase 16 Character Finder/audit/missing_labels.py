"""Labels a School may be missing, like Usagi Bushi's "monster hunter" (nothing is changed on disk).
Two sources, both our own words: (1) the book step's evidence notes (book-evidence.json), scanned with the
rubric's patterns for labels the School does not have; (2) the app's own evidence (Techniques, description,
Skills), scored as rater.py does, for labels scoring 1-3 (below the rater's "suggest" mark of 4).
Labels the book step or the six rules already decided for that School are left out.
Usage, from this folder: python -X utf8 -I missing_labels.py .   (written 1 December 2026; every hit needs a hand check)"""
import sys, os, re, json
AUD = sys.argv[1]
sys.path.insert(0, AUD); sys.path.insert(0, os.path.join(AUD, '..', 'prototype'))
import rater
from rubric import LABELS
from finder import SCHOOLS

cur = {}
for s in SCHOOLS: cur[s['name']] = s
book = {e['name']: e['answers'] for e in json.load(open(os.path.join(AUD, 'book-evidence.json'), encoding='utf-8'))}
app = {e['name']: e for e in rater.EVID}
LABEL_IN_Q = re.compile(r'"([a-z-]+)"')
NAMES = {'front line': 'frontline'}

def decided(name, label):
    for a in book.get(name, []):
        m = LABEL_IN_Q.search(a['question'])
        if m and m.group(1) == label: return True
    return False

rows = []
for name, s in cur.items():
    has = set(s['primary']) | set(s['secondary'])
    clans = [s['clan']]
    ev = app.get(name)
    for label, (definition, skill_pats, text_pats) in LABELS.items():
        if label in has or decided(name, label): continue
        if label in rater.CASTER_ONLY and 'Shugenja' not in s['roles']: continue
        bk = []
        for a in book.get(name, []):
            txt = rater.clean(a['evidence'])
            for p in text_pats:
                m = re.search(p, txt, re.I)
                if m: bk.append((a['page'], txt)); break
        sc, where = (rater.label_evidence(ev, label, clans) if ev else (0, []))
        if bk or sc >= 2:
            rows.append((len(bk) > 0, sc, name, label, where, bk))
rows.sort(key=lambda r: (not r[0], -r[1], r[2]))
for has_book, sc, name, label, where, bk in rows:
    print('%s %-34s %-15s app %d %s' % ('BOOK' if has_book else 'app ', name[:34], label, sc, ', '.join(where)))
    for page, txt in bk[:2]: print('        [%s] %s' % (page, txt[:230]))
print(len(rows), 'candidates;', sum(1 for r in rows if r[0]), 'with a book note')
