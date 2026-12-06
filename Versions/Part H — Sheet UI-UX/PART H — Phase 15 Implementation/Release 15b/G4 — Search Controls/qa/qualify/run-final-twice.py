"""Two fresh full QA passes, one after the other, with the display and system held awake for the whole time.
Run 2 starts only if run 1 passed. Each pass is final-qa.py in its own new folder (final-run-<n>); nothing is reused.
Usage: python -B run-final-twice.py <first run number>  (e.g. 1 runs final-run-1 then final-run-2)."""
from pathlib import Path
import ctypes, datetime, hashlib, json, os, subprocess, sys


Q = Path(__file__).resolve().parent
first = int(sys.argv[1])
# Release 15b group 4 (B19 revision 1, B07, B08, B08.1; behaviour tier): one full qualification, runs 1 and 2, after the chain.
# G6's run-final-twice.py (Release 15a) with this group's comment.
assert first == 1, 'Group 4 has one full qualification: runs 1 and 2 only'
prefix=(Q/'qualified-sha256.txt').read_text().strip()[:8]
# 6 December 2026: the first chain stopped at the 4x CPU screen (200/201) and is kept. The first correction of B18.2's
# IE-OTHERS-STAY-PHONE (a wait) failed its scoped proof 2/6 and is kept and withdrawn; its continuation was never run. After the
# owner-approved second correction (each i read against its own carousel page), continue-after-others-stay-page.py recorded
# the qualification separately (G5's precedent, Release 15a). Only that record opens the full passes, and the kept failure,
# the proof and B18.2's harness must still be exactly as it recorded them.
assert not (Q / ('qualification-'+prefix+'-others-stay-wait.json')).exists(), 'The withdrawn continuation must never open the full passes'
qualified = json.loads((Q / ('qualification-'+prefix+'-others-stay-page.json')).read_bytes())  # separate, truthful continuation
assert qualified.get('passed') is True and all(s['exit'] == 0 for s in qualified['stages'])
assert [s['label'] for s in qualified['stages']] == ['removal-final', 'variants-final', 'dependencies', 'under-load-others-stay-proof']
assert qualified['stages'][3]['original_failure_preserved'] is True
original = json.loads((Q / qualified['original_failed_chain']).read_bytes())
assert original['passed'] is False and [s['exit'] for s in original['stages']] == [0, 0, 0, 1]
assert hashlib.sha256((Q / qualified['original_failed_chain']).read_bytes()).hexdigest() == qualified['original_failed_chain_sha256']
proof_path = Q / 'others-stay-page-validation/summary.json'
assert hashlib.sha256(proof_path.read_bytes()).hexdigest() == qualified['proof_sha256']
assert json.loads(proof_path.read_bytes()) == qualified['proof']
b182 = Q.parent.parent.parent / 'B18.2 — The i at the End of Its Row/qa'
for name, key in [('info-row-end-harness.js', 'new_harness_sha256'), ('expected-checks.json', 'expected_checks_sha256')]:
    assert hashlib.sha256((b182 / name).read_bytes()).hexdigest() == qualified['page_change'][key], 'B18.2 input changed after the scoped proof'
source = next(d for d in Q.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file()) / 'Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability/l5r-character-sheet.html'
assert qualified['sha256'] == (Q / 'qualified-sha256.txt').read_text().strip() == hashlib.sha256(source.read_bytes()).hexdigest()
power = (ctypes.c_byte * 12)()
assert ctypes.windll.kernel32.GetSystemPowerStatus(ctypes.byref(power)) and power[0] == 1, 'Mains power required'
lock = Q / 'full-launched.txt'
with lock.open('x', encoding='utf-8') as marker:
    marker.write(datetime.datetime.now(datetime.timezone.utc).isoformat() + '\n')
os.environ['NODE_PATH'] = 'C:/Users/jcrow/l5r-qa-tools/node_modules'
os.environ['PYTHONUTF8'] = '1'
os.environ['PLAYWRIGHT_BROWSERS_PATH'] = 'C:/Users/jcrow/l5r-qa-tools/ms-playwright'
os.environ.pop('NODE_OPTIONS', None)  # The QA-tools Chromium; preloads are leaf-only.
assert ctypes.windll.kernel32.SetThreadExecutionState(0x80000003)  # continuous, system and display required
try:
    for run in (first, first + 1):
        assert ctypes.windll.kernel32.GetSystemPowerStatus(ctypes.byref(power)) and power[0] == 1, 'Mains power required'
        print(datetime.datetime.now(datetime.timezone.utc).isoformat() + ' start run ' + str(run), flush=True)
        args = [sys.executable, '-B', str(Q / 'final-qa.py'), '--run=' + str(run)]
        code = subprocess.call(args)
        print(datetime.datetime.now(datetime.timezone.utc).isoformat() + ' run ' + str(run) + ' exit ' + str(code), flush=True)
        if code:
            sys.exit(code)
finally:
    ctypes.windll.kernel32.SetThreadExecutionState(0x80000000)
