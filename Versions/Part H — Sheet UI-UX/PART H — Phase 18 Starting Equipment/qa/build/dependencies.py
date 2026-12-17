"""The dependency check for Phase 18 (Part H), starting equipment (Phase 0's qa/feature-dependencies.py), for each unit: its
fragment, its marker, and the plain names its ROLLBACK.md lists after "Its names:" (prefix patterns such as `ac171-*`
are left to the checker's own declarations). Prints each unit's exit code and every line reported outside its blocks.
From Phase 17's build-stage copy (itself from Phase 16's qa/qualify/dependencies.py); this copy pins nothing.
    python -X utf8 -B dependencies.py"""
from pathlib import Path
import re, subprocess, sys
from units import U, PHASE_DIR, P0
sys.stdout.reconfigure(encoding='utf-8')
for u in U:
    text = (PHASE_DIR / u['folder'] / 'ROLLBACK.md').read_text(encoding='utf-8')
    line = re.search(r'Its names: (.+)', text).group(1)
    also = []
    for name in re.findall(r'`([^`]+)`', line):
        name = name.lstrip('#.')
        if '*' in name or ' ' in name or not re.fullmatch(r'[A-Za-z0-9_-]+', name) or name in also: continue
        also.append(name)
    args = [sys.executable, '-B', 'qa/feature-dependencies.py', u['js'], 'PART H PHASE ' + u['id']] + (['--also'] + also if also else [])
    r = subprocess.run(args, capture_output=True, text=True, encoding='utf-8', errors='replace', cwd=P0)
    nots = [re.sub(r'\s+', ' ', l.strip()) for l in r.stdout.splitlines() if l.lstrip().startswith('>>NOT')]
    print('== ' + u['id'] + ' exit ' + str(r.returncode) + ', ' + str(len(nots)) + ' line(s) outside its blocks (names: ' + ', '.join(also) + ')', flush=True)
    for l in nots: print('   ' + l[:240])
    if r.returncode not in (0, 1): print(r.stdout[-800:], r.stderr[-800:])
