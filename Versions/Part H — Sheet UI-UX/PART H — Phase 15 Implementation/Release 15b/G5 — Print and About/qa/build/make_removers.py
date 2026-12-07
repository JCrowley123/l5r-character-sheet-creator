"""Release 15b group 5: writes each unit's qa/remove-phase.py and qa/test-removal.py from group 4's (B07's remover and
B08.1's removal proof, both for a unit that is one fragment pair and one seam block), changing constants, names and the
docstring only. Predecessors are the stages units.py recorded (stages.json). Asserts nothing of group 4's is left.
   python -X utf8 make_removers.py"""
import json, re
from pathlib import Path
from units import U, R15B, V

HERE = Path(__file__).resolve().parent
REL = V / 'Part H — Sheet UI-UX' / 'PART H — Phase 15 Implementation' / 'Release 15b'
REMOVER = (REL / "B07 — Filters in Search's Bar" / 'qa' / 'remove-phase.py').read_bytes().decode('utf-8')
PROOF = (REL / 'B08.1 — Clans or Families' / 'qa' / 'test-removal.py').read_bytes().decode('utf-8')
STAGES = json.loads((HERE / 'stages.json').read_text(encoding='utf-8'))
B081 = {'id': 'B08.1', 'folder': 'B08.1 — Clans or Families', 'marker': '15.2.17.1',
        'surface': r'(?:CLANS_OR_FAMILIES_ENABLED|CF171|cf171[\w-]*)'}
B08_STAGE = {'sha256': 'c153768b0ae2906ec972adbb1ff658bd2c8cc6e05b56d758f23053fbb4dd2f00', 'bytes': 17879961,
             'about': 'B08 on B19 revision 1 (group 4, as live)'}


def surface(u):
    return r'(?:' + u['switch'] + '|' + u['tag'] + '|' + u['tag'].lower() + r'[\w-]*)'


def sub1(text, old, new):
    assert text.count(old) == 1, (old, text.count(old))
    return text.replace(old, new)


def remover(u, i):
    prev = STAGES[i]
    t = REMOVER
    t = re.sub(r'^"""Surgical removal.*?"""', '"""Surgical removal of Release 15b, unit ' + u['id'] + ' (PART H PHASE ' + u['marker'] + '): '
               + u['note'] + '. Refuses live trees and unsafe paths.\nRemoves this unit\'s two fragments (its switch and its stylesheet), their manifest entries and its one marked seam\n'
               'block, preserving all surrounding bytes. Written for Release 15b group 5 from B07\'s remover (constants only)."""', t, count=1, flags=re.S | re.M)
    t = sub1(t, 'MARKER = "PART H PHASE 15.2.16"', 'MARKER = "PART H PHASE ' + u['marker'] + '"')
    t = sub1(t, 'TAG = "SBF16"', 'TAG = "' + u['tag'] + '"')
    t = sub1(t, "FRAGMENTS = ('src/sheet/209.999999999999999999995-feat-search-bar-filters.js', 'src/css/1162-search-bar-filters.css')",
             "FRAGMENTS = ('" + u['js'] + "', '" + u['css'] + "')")
    t = sub1(t, "SHARED_BLOCKS = {'src/sheet/210-test-seam-and-init.js': ('search-bar-filters-seam',)}",
             "SHARED_BLOCKS = {'src/sheet/210-test-seam-and-init.js': ('" + u['slug'] + "',)}")
    t = sub1(t, r'SURFACE_RE = re.compile(r"(?<![\w+/])(?:SEARCH_BAR_FILTERS_ENABLED|SBF16|sbf16[\w-]*)(?![\w+/])")',
             r'SURFACE_RE = re.compile(r"(?<![\w+/])' + surface(u) + r'(?![\w+/])")')
    t = sub1(t, r'OWN_RE = re.compile(r"\bPART\s+H\s+PHASE\s+15\.2\.16(?![\d.]*\d)", re.I)',
             r'OWN_RE = re.compile(r"\bPART\s+H\s+PHASE\s+' + u['marker'].replace('.', r'\.') + r'(?![\d.]*\d)", re.I)')
    t = sub1(t, "PRE_RELEASE_SHA = '2fc4e158dcc5abd82165240a63ebc2297563663bb63202b84ee2ff06bd7d6a48'   # B19 on group 3 as live",
             "PRE_RELEASE_SHA = '" + prev['sha256'] + "'   # " + (U[i - 1]['id'] if i else 'B08.1 (group 4, as live)'))
    t = sub1(t, 'PRE_RELEASE_BYTES = 17861809', 'PRE_RELEASE_BYTES = ' + str(prev['bytes']))
    for gone in ('SBF16', 'sbf16', '15.2.16', 'search-bar', 'B19'):
        assert gone not in t, gone
    return t


def proof(u, i):
    prev_unit = U[i - 1] if i else B081
    prev_stage, before = STAGES[i], (STAGES[i - 1] if i else B08_STAGE)
    before_about = (U[i - 2]['id'] if i >= 2 else 'B08.1 (group 4, as live)') if i else B08_STAGE['about']
    pid, uid = prev_unit['id'], u['id']
    t = PROOF
    t = sub1(t, 'Removal proof for Release 15b, unit B08.1,', 'Removal proof for Release 15b, unit ' + uid + ',')
    t = sub1(t, "Written for Release 15b B08.1 from B08's test-removal.py (constants and check names only): B08.1 does not depend on its\npredecessor (B08), so B08's remover must run with B08.1 kept.",
             "Written for Release 15b " + uid + " (group 5) from B08.1's test-removal.py (constants and check names only): " + uid
             + " does not\ndepend on its predecessor (" + pid + "), so " + pid + "'s remover must run with " + uid + " kept.")
    t = sub1(t, 'THIS_RELEASE = "PART H — Phase 15 Implementation/Release 15b/B08.1 — Clans or Families"',
             'THIS_RELEASE = "' + R15B + '/' + u['folder'] + '"')
    t = re.sub(r"^PREDECESSOR_SHA = .*$", "PREDECESSOR_SHA = '" + prev_stage['sha256'] + "'   # " + (pid if i else 'B08.1 (group 4, as live)'), t, count=1, flags=re.M)
    t = re.sub(r"^PREDECESSOR_BYTES = .*$", 'PREDECESSOR_BYTES = ' + str(prev_stage['bytes']), t, count=1, flags=re.M)
    t = re.sub(r"^BEFORE_PREDECESSOR_SHA = .*$", "BEFORE_PREDECESSOR_SHA = '" + before['sha256'] + "'   # " + before_about, t, count=1, flags=re.M)
    t = re.sub(r"^BEFORE_PREDECESSOR_BYTES = .*$", 'BEFORE_PREDECESSOR_BYTES = ' + str(before['bytes']), t, count=1, flags=re.M)
    t = sub1(t, "BEGIN = '// PART H PHASE 15.2.17.1 BEGIN clans-or-families-seam'", "BEGIN = '// PART H PHASE " + u['marker'] + " BEGIN " + u['slug'] + "'")
    t = sub1(t, 'PREDECESSOR_REMOVER = Q.parent.parent / "B08 — More Filters" / \'qa\' / \'remove-phase.py\'',
             'PREDECESSOR_REMOVER = Q.parent.parent / "' + prev_unit['folder'] + '" / \'qa\' / \'remove-phase.py\'')
    t = sub1(t, r'PREDECESSOR_SURFACE = re.compile(r"(?<![\w+/])(?:MORE_FILTERS_ENABLED|MF17|mf17[\w-]*)(?![\w+/])")',
             r'PREDECESSOR_SURFACE = re.compile(r"(?<![\w+/])' + (prev_unit['surface'] if not i else surface(prev_unit)) + r'(?![\w+/])")')
    t = sub1(t, r'PREDECESSOR_MARKER = re.compile(r"PART H PHASE 15\.2\.17(?![\d.]*\d)")',
             r'PREDECESSOR_MARKER = re.compile(r"PART H PHASE ' + prev_unit['marker'].replace('.', r'\.') + r'(?![\d.]*\d)")')
    t = sub1(t, "    return 'PART H PHASE 15.2.17.1 ' in text and 'CLANS_OR_FAMILIES_ENABLED' in text and 'CF171.install()' in text",
             "    return 'PART H PHASE " + u['marker'] + " ' in text and '" + u['switch'] + "' in text and '" + u['tag'] + ".install()' in text")
    t = sub1(t, "check('B08-ALONE-REMOVES-WITH-B08.1-KEPT'", "check('" + pid + "-ALONE-REMOVES-WITH-" + uid + "-KEPT'")
    t = sub1(t, "check('B08-ALONE-REBUILD-VERIFIES'", "check('" + pid + "-ALONE-REBUILD-VERIFIES'")
    t = sub1(t, "'kept the B08-removed build at '", "'kept the " + pid + "-removed build at '")
    t = sub1(t, "check('THEN-B08-REMOVES'", "check('THEN-" + pid + "-REMOVES'")
    t = sub1(t, "check('THEN-B08-REBUILDS-ITS-PREDECESSOR-EXACTLY'", "check('THEN-" + pid + "-REBUILDS-ITS-PREDECESSOR-EXACTLY'")
    t = sub1(t, "check('B08.1-REMOVES-AFTER-LATER-RELEASES (", "check('" + uid + "-REMOVES-AFTER-LATER-RELEASES (")
    t = sub1(t, "check('B08.1-ALONE-REBUILDS-PREDECESSOR-EXACTLY'", "check('" + uid + "-ALONE-REBUILDS-PREDECESSOR-EXACTLY'")
    left = [m.group(0) for m in re.finditer(r'B08(?:\.1)?\b|15\.2\.17|CF171|cf171|MF17|clans-or-families', t.replace("from B08.1's test-removal.py", '').replace('# B08.1 (group 4, as live)', ''))]
    if i:
        assert not left, left
    return t


if __name__ == '__main__':
    for i, u in enumerate(U):
        q = REL / u['folder'] / 'qa'
        (q / 'remove-phase.py').write_bytes(remover(u, i).encode('utf-8'))
        (q / 'test-removal.py').write_bytes(proof(u, i).encode('utf-8'))
        print('wrote', u['folder'])
