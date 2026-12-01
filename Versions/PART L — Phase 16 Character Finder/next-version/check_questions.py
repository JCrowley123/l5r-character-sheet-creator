"""On-paper check of the draft questions against today's ratings (no simulation, nothing changed):
for each question and each of its answers, which School in the question's family gains the most points, and so which
Schools the question can single out. Run from this folder:  python -X utf8 -I check_questions.py"""
import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'prototype')); sys.path.insert(0, HERE)
from finder import SCHOOLS, contribution
from questions_draft import QDRAFT

GREAT = {'Crab', 'Crane', 'Dragon', 'Lion', 'Phoenix', 'Scorpion', 'Unicorn', 'Mantis'}
def clan_kind(s):
    c = s['clan']
    return 'great' if c in GREAT else 'imperial' if c == 'Imperial' else 'brotherhood' if c == 'Brotherhood of Shinsei' else 'spider' if c == 'Spider' else 'minor'
def points(s, e):
    return contribution(s, 'draft', {k: v for k, v in e.items() if k != 'clan'}) + e.get('clan', {}).get(clan_kind(s), 0)

U = {}
for s in SCHOOLS: U.setdefault(s['name'], s)          # Toritaka Bushi appears twice; one is enough
def has(s, *labels): return bool(set(labels) & set(s['primary'] + s['secondary']))
FAMILY = {
 'duellists': lambda s: has(s, 'duelist') or s['name'].startswith('Mirumoto Taoist'),
 'courtiers and schemers': lambda s: bool(set(s['primary']) & {'diplomat', 'schemer', 'investigator', 'merchant'}) and not s['roles'] & {'Shugenja', 'Monk'},
 'front-line fighters': lambda s: bool(set(s['primary']) & {'frontline', 'all-out', 'commander', 'bodyguard'}) and 'Monk' not in s['roles'],
 'scouts and hunters': lambda s: (has(s, 'monster-hunter', 'beast') and 'Shugenja' not in s['roles']) or s['name'] in ('Tsuruchi Bounty Hunter [Bushi]', 'Daidoji Scout [Bushi]'),
 'horsemen': lambda s: has(s, 'cavalry'),
 'spies and ninja': lambda s: has(s, 'stealth') and 'Shugenja' not in s['roles'],
 'shugenja': lambda s: 'Shugenja' in s['roles'],
 'monks': lambda s: 'Monk' in s['roles'],
 'any': lambda s: True,
}
_bare = lambda n: n.split(' [')[0].replace('The ', '').replace(' School (Heroes of Rokugan)', '')
_count = {}
for _s in U.values(): _count[_bare(_s['name'])] = _count.get(_bare(_s['name']), 0) + 1
def short(n):
    """Display name; two Schools sharing one (the Spider's and the Snake's Chuda Shugenja) also show their Clan."""
    b = _bare(n)
    return '%s (%s)' % (b, U[n]['clan']) if _count[b] > 1 else b
report = {}
for qid, (text, answers, fam) in QDRAFT.items():
    members = [s for s in U.values() if FAMILY[fam](s)]
    single, rows = set(), []
    for label, e in answers:
        if not e: continue
        pts = sorted(((points(s, e), s['name']) for s in members), reverse=True)
        top = pts[0][0]
        leaders = [n for p, n in pts if p == top and p > 0]
        if len(leaders) == 1: single.add(leaders[0])
        rows.append({'answer': label, 'leaders': [short(n) for n in leaders], 'top': round(top, 1)})
    report[qid] = {'question': text, 'family': fam, 'size': len(members), 'rows': rows,
                   'single_out': sorted(short(n) for n in single),
                   'never_led': sorted(short(s['name']) for s in members if s['name'] not in single and not any(short(s['name']) in r['leaders'] for r in rows))}
for qid, r in report.items():
    print('\n## %s  [%s, %d Schools]  %s' % (qid, r['family'], r['size'], r['question']))
    for row in r['rows']: print('   %-58s -> %s (%s)' % (row['answer'][:58], ', '.join(row['leaders'][:6]) + (' +%d' % (len(row['leaders']) - 6) if len(row['leaders']) > 6 else ''), row['top']))
    print('   singles out %d: %s' % (len(r['single_out']), ', '.join(r['single_out'])))
    if r['family'] != 'any': print('   never ahead: %s' % ', '.join(r['never_led']))
    else: print('   splits all 105 into: %s' % ', '.join('%s %d' % (k, sum(1 for s in U.values() if clan_kind(s) == k)) for k in ['great', 'minor', 'imperial', 'brotherhood', 'spider']))
json.dump(report, open(os.path.join(HERE, 'check-report.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
fams = {}
for r in report.values():
    if r['family'] != 'any': fams.setdefault(r['family'], [set(), r['size']])[0].update(r['single_out'])
print("\nSchools a family's questions can single out, together:")
for f, (names, size) in fams.items(): print('   %-24s %d of %d' % (f, len(names), size))
