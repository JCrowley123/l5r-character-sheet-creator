"""The dependency check for Phase 18 (Part H), starting equipment, release 18b with revision 1 (Phase 0's
qa/feature-dependencies.py), run from the Phase 0 folder for each of the six 18b units (release 18a's copy, unchanged but for
these words and the release filter): its fragment, its marker, and the plain names its ROLLBACK.md lists after
"Its names:" (prefix patterns such as `ac171-*` are left to the checker's own declarations). Each unit's exit code and
every line reported outside its blocks must equal the pins in dependencies-pins.json, written by the one trial
(--discover) before the chain, as Phases 16 and 17 pinned their reports.
    cd <Phase 0 folder>; python -B <this file> [--discover]"""
from pathlib import Path
import importlib.util, json, re, subprocess, sys
sys.stdout.reconfigure(encoding='utf-8')
Q = Path(__file__).resolve().parent
sys.path.insert(0, str(Q.parent / 'build'))
from units import U, PHASE_DIR
DISCOVER = '--discover' in sys.argv
PINS = Q / 'dependencies-pins.json'
pins = {} if DISCOVER else json.loads(PINS.read_bytes().decode('utf-8'))
got, ok = {}, True
for u in [u for u in U if u['release'] == '18b']:
    unit = u['id']
    frag = [Path(u['js'])]
    assert frag[0].is_file(), (unit, frag)
    line = re.search(r'Its names: (.+)', (PHASE_DIR / u['folder'] / 'ROLLBACK.md').read_text(encoding='utf-8')).group(1)
    also = []
    for name in re.findall(r'`([^`]+)`', line):
        name = name.lstrip('#.')
        if '*' in name or ' ' in name or not re.fullmatch(r'[A-Za-z0-9_-]+', name) or name in also: continue
        also.append(name)
    args = [sys.executable, '-B', 'qa/feature-dependencies.py', frag[0].as_posix(), 'PART H PHASE ' + unit] + (['--also'] + also if also else [])
    r = subprocess.run(args, capture_output=True, text=True, encoding='utf-8')
    nots = [re.sub(r'\s+', ' ', l.strip()) for l in r.stdout.splitlines() if l.lstrip().startswith('>>NOT')]
    got[unit] = {'exit': r.returncode, 'outside': nots, 'also': also}
    print('== ' + unit + ' exit ' + str(r.returncode) + ', ' + str(len(nots)) + ' line(s) outside its blocks', flush=True)
    for l in nots: print('   ' + l)
    if not DISCOVER:
        same = pins.get(unit) == got[unit]
        ok = ok and same
        print('   ' + ('MATCHES ITS PIN' if same else 'DIFFERS FROM ITS PIN: ' + json.dumps(pins.get(unit), ensure_ascii=False)), flush=True)
if DISCOVER:
    PINS.write_bytes((json.dumps(got, indent=2, ensure_ascii=False) + '\n').encode('utf-8'))
    print('Pins written.')
    sys.exit(0)
print('DEPENDENCIES ' + ('PASSED: every unit matches its pin' if ok else 'FAILED'))
sys.exit(0 if ok else 1)
