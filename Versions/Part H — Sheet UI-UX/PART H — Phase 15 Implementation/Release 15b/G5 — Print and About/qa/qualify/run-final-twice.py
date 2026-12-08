"""Two fresh full QA passes, one after the other, with the display and system held awake for the whole time.
Run 2 starts only if run 1 passed. Each pass is final-qa.py in its own new folder (final-run-<n>); nothing is reused.
Usage: python -B run-final-twice.py <first run number>  (e.g. 1 runs final-run-1 then final-run-2)."""
from pathlib import Path
import ctypes, datetime, hashlib, json, os, subprocess, sys


Q = Path(__file__).resolve().parent
first = int(sys.argv[1])
# Release 15b group 5 (B12 to B12.6, B13, B13.1; behaviour tier): one full qualification, runs 1 and 2, after the chain.
# Group 4's run-final-twice.py, opened only by this candidate's one chain record, which must have passed every stage.
assert first == 1, 'Group 5 has one full qualification: runs 1 and 2 only'
prefix=(Q/'qualified-sha256.txt').read_text().strip()[:8]
qualified = json.loads((Q / ('qualification-'+prefix+'-unchosen.json')).read_bytes())  # the continuation after the kept failure
assert [(s['label'], s['exit']) for s in qualified['stages']] == [('removal-final', 0), ('variants-final', 0), ('dependencies', 0), ('under-load-final', 1)]
# The owner's ruling of 8 December 2026 ("Go with your recommendation"; keystroke-ruling.json): the 4x CPU screen's one
# failure, Phase 14.1's (Part K) F141-UI-KEYSTROKE-UNDER-50MS, is a known failure shared with the live build. The screen
# is accepted only if that is its one failure: 209 of 210 leaves passed, the one failed leaf the facets harness at 43/44,
# exit 1, and its one FAIL line that check.
ruling = json.loads((Q / 'keystroke-ruling.json').read_bytes())
assert ruling['owner'] == 'Go with your recommendation' and ruling['allowed_failure']['id'] == 'F141-UI-KEYSTROKE-UNDER-50MS'
screen = json.loads((Q / ('under-load-final-'+prefix) / 'results.json').read_bytes())
failed = [r for r in screen if not r['passed']]
assert len(screen) == 210 and len(failed) == 1, (len(screen), len(failed))
assert Path(failed[0]['file']).as_posix().endswith('/PART K — Phase 14.1 Search Facets/qa/facets-harness.js')
assert failed[0]['exit'] == 1 and failed[0]['counts'] == [43, 44]
log = next((Q / ('under-load-final-'+prefix)).glob('*-facets-harness.cpu4.log')).read_text(encoding='utf-8')
assert [l.split()[1] for l in log.splitlines() if l.startswith('FAIL ')] == ['F141-UI-KEYSTROKE-UNDER-50MS']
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
