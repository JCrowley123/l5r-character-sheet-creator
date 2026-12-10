"""Phase 16 (Part H): writes each unit's qa/remove-phase.py from Release 15b B13's remover (a unit that is one fragment
pair and one seam block), changing its constants and docstring only. Asserts nothing of B13's is left.
   python -X utf8 make_removers.py"""
import json, re
from pathlib import Path
from units import U, V, BASE, PHASE_DIR

HERE = Path(__file__).resolve().parent
TEMPLATE = (V / 'Part H — Sheet UI-UX' / 'PART H — Phase 15 Implementation' / 'Release 15b' / 'B13 — The Footer Goes' / 'qa' / 'remove-phase.py').read_bytes().decode('utf-8')


def sub1(text, old, new):
    assert text.count(old) == 1, (old, text.count(old))
    return text.replace(old, new)


def remover(u, i):
    t = TEMPLATE
    files = tuple(f for f in (u['js'], u['css']) if f)
    doc = ('"""Surgical removal of Phase 16 (Part H), unit ' + u['id'] + ' (PART H PHASE ' + u['id'] + '): ' + u['note'] +
           '. Refuses live trees and unsafe paths.\nRemoves this unit\'s fragment' + ('s' if len(files) > 1 else '') +
           ', their manifest entries and its one marked seam\nblock, preserving all surrounding bytes. Written for Phase 16 from '
           'Release 15b B13\'s remover (constants only)."""')
    t = re.sub(r'^"""Surgical removal.*?"""', lambda m: doc, t, count=1, flags=re.S | re.M)
    t = sub1(t, 'MARKER = "PART H PHASE 15.2.25"', 'MARKER = "PART H PHASE ' + u['id'] + '"')
    t = sub1(t, 'TAG = "FT25"', 'TAG = "' + u['tag'] + '"')
    t = sub1(t, "FRAGMENTS = ('src/sheet/209.9999999999999999999987-feat-no-footer.js', 'src/css/1172-no-footer.css')",
             'FRAGMENTS = (' + ', '.join("'" + f + "'" for f in files) + (',)' if len(files) == 1 else ')'))
    t = sub1(t, "SHARED_BLOCKS = {'src/sheet/210-test-seam-and-init.js': ('no-footer-seam',)}",
             "SHARED_BLOCKS = {'src/sheet/210-test-seam-and-init.js': ('" + u['slug'] + "',)}")
    t = sub1(t, r'SURFACE_RE = re.compile(r"(?<![\w+/])(?:FOOTER_REMOVED_ENABLED|FT25|ft25[\w-]*)(?![\w+/])")',
             r'SURFACE_RE = re.compile(r"(?<![\w+/])(?:' + u['switch'] + '|' + u['tag'] + '|' + u['tag'].lower() + r'[\w-]*)(?![\w+/])")')
    t = sub1(t, r'OWN_RE = re.compile(r"\bPART\s+H\s+PHASE\s+15\.2\.25(?![\d.]*\d)", re.I)',
             r'OWN_RE = re.compile(r"\bPART\s+H\s+PHASE\s+' + u['id'].replace('.', r'\.') + r'(?![\d.]*\d)", re.I)')
    prev = U[i - 1]['id'] if i else BASE['after']
    t = re.sub(r"^PRE_RELEASE_SHA = '[0-9a-f]{64}'   # B12\.6$", "PRE_RELEASE_SHA = '" + '0' * 64 + "'   # placeholder only: replaced by the rebuild's own digest (predecessor: " + prev + ")", t, count=1, flags=re.M)
    t = re.sub(r'^PRE_RELEASE_BYTES = \d+$', 'PRE_RELEASE_BYTES = 0   # not used', t, count=1, flags=re.M)
    for gone in ('FT25', 'ft25', '15.2.25', 'no-footer', 'B12.6', 'BUGFIX ', 'Release 15b group'):
        assert gone not in t or gone == 'BUGFIX ' and 'BUGFIX(?:' in t, gone
    return t


for i, u in enumerate(U):
    d = PHASE_DIR / u['folder'] / 'qa'
    if not (V.parent / 'Versions' / 'Part F — Cross-Platform Delivery' / 'PART F — Phase 0 Source Reorganization for Maintainability' / u['js']).is_file():
        continue
    d.mkdir(parents=True, exist_ok=True)
    (d / 'remove-phase.py').write_bytes(remover(u, i).encode('utf-8'))
    print('wrote', u['id'])
