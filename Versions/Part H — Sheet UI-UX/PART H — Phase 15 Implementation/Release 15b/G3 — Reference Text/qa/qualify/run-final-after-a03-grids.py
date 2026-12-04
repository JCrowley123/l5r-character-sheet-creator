"""Full QA pass run 2 for Release 15b group 3, after run 1 failed on one check of Release 15a A03's harness and that check
was corrected (a03-grids-change.json, proved in a03-grids-validation/, recorded by continue-after-a03-grids.py). Requires
that continuation record. final-qa.py in its own new folder (final-run-2), with the display and system held awake; nothing
is reused, and a failed pass is kept and investigated, never re-run. run-final-once.py with these lines changed.
Usage: python -B run-final-after-a03-grids.py"""
from pathlib import Path
import ctypes, datetime, hashlib, json, os, subprocess, sys


Q = Path(__file__).resolve().parent
prefix = (Q / 'qualified-sha256.txt').read_text().strip()[:8]
qualified = json.loads((Q / ('qualification-' + prefix + '.json')).read_bytes())
continued = json.loads((Q / ('qualification-' + prefix + '-a03-grids.json')).read_bytes())
assert continued.get('passed') is True and continued['sha256'] == qualified['sha256']
assert (Q / 'full-launched.txt').exists() and not (Q / 'final-run-2').exists()
assert qualified.get('passed') is True and all(s['exit'] == 0 for s in qualified['stages'])
assert [s['label'] for s in qualified['stages']] == ['removal-final', 'dependencies']
source = next(d for d in Q.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file()) / 'Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability/l5r-character-sheet.html'
assert qualified['sha256'] == (Q / 'qualified-sha256.txt').read_text().strip() == hashlib.sha256(source.read_bytes()).hexdigest()
power = (ctypes.c_byte * 12)()
assert ctypes.windll.kernel32.GetSystemPowerStatus(ctypes.byref(power)) and power[0] == 1, 'Mains power required'
lock = Q / 'full-launched-2.txt'
with lock.open('x', encoding='utf-8') as marker:
    marker.write(datetime.datetime.now(datetime.timezone.utc).isoformat() + '\n')
os.environ['NODE_PATH'] = 'C:/Users/jcrow/l5r-qa-tools/node_modules'
os.environ['PYTHONUTF8'] = '1'
os.environ['PLAYWRIGHT_BROWSERS_PATH'] = 'C:/Users/jcrow/l5r-qa-tools/ms-playwright'
os.environ.pop('NODE_OPTIONS', None)  # Preloads are leaf-only.
assert ctypes.windll.kernel32.SetThreadExecutionState(0x80000003)  # continuous, system and display required
try:
    assert ctypes.windll.kernel32.GetSystemPowerStatus(ctypes.byref(power)) and power[0] == 1, 'Mains power required'
    print(datetime.datetime.now(datetime.timezone.utc).isoformat() + ' start run 2', flush=True)
    code = subprocess.call([sys.executable, '-B', str(Q / 'final-qa.py'), '--run=2'])
    print(datetime.datetime.now(datetime.timezone.utc).isoformat() + ' run 2 exit ' + str(code), flush=True)
    sys.exit(code)
finally:
    ctypes.windll.kernel32.SetThreadExecutionState(0x80000000)
