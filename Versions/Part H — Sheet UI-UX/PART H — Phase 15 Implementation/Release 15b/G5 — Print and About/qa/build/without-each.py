"""Release 15b group 5: for each unit, the group's build with only that unit taken out (by its own remover, on a scratch
copy of the Phase 0 tree, the other eight kept), then that unit's harness on it: the unit's own checks must fail and the
guards (no errors, screen unchanged) pass. Writes <unit>/qa/without-unit.log and without-each.json.
   python -X utf8 without-each.py <scratch folder>"""
import hashlib, json, os, shutil, subprocess, sys, tempfile
from pathlib import Path
from units import U, P0, V

HARNESS = {'RF18': 'rings-fit-harness.js', 'PC19': 'no-buttons-harness.js', 'RC20': 'no-roll-column-harness.js',
           'SI21': 'screen-hints-harness.js', 'AT22': 'advantages-top-harness.js', 'RO23': 'sections-run-on-harness.js',
           'EP24': 'no-empty-panels-harness.js', 'FT25': 'no-footer-harness.js', 'TM26': 'no-tab-bar-mon-harness.js'}
out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
env = dict(os.environ, NODE_PATH='C:/Users/jcrow/l5r-qa-tools/node_modules', PLAYWRIGHT_BROWSERS_PATH='C:/Users/jcrow/l5r-qa-tools/ms-playwright', PYTHONUTF8='1')
env.pop('NODE_OPTIONS', None)
R = {}
for u in U:
    q = V / 'Part H — Sheet UI-UX' / 'PART H — Phase 15 Implementation' / 'Release 15b' / u['folder'] / 'qa'
    with tempfile.TemporaryDirectory(prefix='l5r-g5-without-') as folder:
        tree = Path(folder) / 'phase0'
        shutil.copytree(P0, tree, ignore=shutil.ignore_patterns('__pycache__', 'dist'))
        r = subprocess.run([sys.executable, '-B', str(q / 'remove-phase.py'), str(tree)], capture_output=True, text=True, encoding='utf-8')
        assert r.returncode == 0, r.stderr
        b = subprocess.run([sys.executable, str(tree / 'build/recombine.py'), '--verify'], capture_output=True, text=True, encoding='utf-8')
        assert b.returncode == 0 and 'BYTE-IDENTICAL' in b.stdout, b.stdout + b.stderr
        sheet = out / f"without-{u['id']}.html"
        shutil.copyfile(tree / 'l5r-character-sheet.html', sheet)
    data = sheet.read_bytes()
    h = subprocess.run(['node', HARNESS[u['tag']], str(sheet)], cwd=q, capture_output=True, text=True, encoding='utf-8', env=env)
    log = f"# {u['id']} harness on the group build with {u['id']} alone removed: sha256 {hashlib.sha256(data).hexdigest()}, {len(data)} bytes\n" + h.stdout + h.stderr
    (q / 'without-unit.log').write_bytes(log.replace('\r\n', '\n').encode('utf-8'))
    fails = [l[5:].split(' ')[0] for l in h.stdout.splitlines() if l.startswith('FAIL ')]
    R[u['id']] = {'sha256': hashlib.sha256(data).hexdigest(), 'bytes': len(data), 'summary': h.stdout.strip().splitlines()[-1], 'failed': fails}
    print(u['id'], R[u['id']]['summary'], fails, flush=True)
(Path(__file__).parent / 'without-each.json').write_bytes((json.dumps(R, indent=1) + '\n').encode('utf-8'))
