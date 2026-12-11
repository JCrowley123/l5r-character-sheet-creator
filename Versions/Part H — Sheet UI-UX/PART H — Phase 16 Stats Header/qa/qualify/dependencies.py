"""The dependency check for Phase 16 (Part H), the stats header (Phase 0's qa/feature-dependencies.py), run from the
Phase 0 folder for each of the ten units: its fragment, its marker, and the names its ROLLBACK.md lists (taken from
qa/build/records.py, which writes those files; prefix patterns such as `sh161-*` are left to the checker's own
declarations). Each unit's exit code and every line reported outside its blocks must equal the pins in
dependencies-pins.json, written by the one trial (--discover) before the chain, as B19.1 pinned its build's report.
    cd <Phase 0 folder>; python -B <this file> [--discover]"""
from pathlib import Path
import importlib.util, json, re, subprocess, sys
sys.stdout.reconfigure(encoding='utf-8')
Q = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('records16', Q.parent / 'build' / 'records.py')
records = importlib.util.module_from_spec(spec); spec.loader.exec_module(records)
FRAGMENTS = {'16.1': 'stats-header', '16.2': 'stat-tap', '16.3': 'quick-access-goes', '16.4': 'fight-line', '16.5': 'combat-i-end',
             '16.6': 'one-stance-i', '16.7': 'initiative-without-wounds', '16.8': 'initiative-bonuses', '16.10': 'save-in-menu',
             '16.9': 'character-picture'}
DISCOVER = '--discover' in sys.argv
PINS = Q / 'dependencies-pins.json'
pins = {} if DISCOVER else json.loads(PINS.read_bytes().decode('utf-8'))
got, ok = {}, True
for unit, slug in FRAGMENTS.items():
    frag = [p for p in Path('src/sheet').glob('209.*-feat-' + slug + '.js')]
    assert len(frag) == 1, (unit, frag)
    also = []
    for name in re.findall(r'`([^`]+)`', records.R[unit]['names']):
        name = name.lstrip('#.')
        if '*' in name or ' ' in name or not re.fullmatch(r'[A-Za-z0-9_-]+', name): continue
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
