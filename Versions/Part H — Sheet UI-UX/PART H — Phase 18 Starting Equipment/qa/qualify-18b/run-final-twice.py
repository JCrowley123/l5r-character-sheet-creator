"""Two fresh full QA passes, one after the other, with the display and system held awake for the whole time.
Run 2 starts only if run 1 passed. Each pass is final-qa.py in its own new folder (final-run-<n>); nothing is reused.
Usage: python -B run-final-twice.py <first run number>  (e.g. 1 runs final-run-1 then final-run-2)."""
from pathlib import Path
import ctypes, datetime, hashlib, json, os, subprocess, sys


Q = Path(__file__).resolve().parent
first = int(sys.argv[1])
# Phase 18 (Part H), starting equipment, release 18b (with revision 1): one full qualification, runs 1 and 2, after the chain. Release 18a's run-final-twice.py,
# opened only by this candidate's one chain record, which must have passed every stage, the 4x CPU screen included.
# Each chain's records carry its number as well as the build's prefix, and each chain has its own lock, from chain 1.
# Chain 1 stopped at the 4x CPU screen before any full pass (no lock, no final-run folder); so did chain 2 (the computer
# in standby). Chain 3 (owner's word, 19 December 2026) runs final-run-1 and final-run-2 with its own lock.
chain = (Q / 'qualified-chain.txt').read_text().strip()
assert (chain, first) == ('3', 1), 'Release 18b chain 3: runs 1 and 2 only'
tag = (Q / 'qualified-sha256.txt').read_text().strip()[:8] + '-chain' + chain
qualified = json.loads((Q / ('qualification-' + tag + '.json')).read_bytes())
assert qualified.get('passed') is True
assert [(s['label'], s['exit']) for s in qualified['stages']] == [('removal-final', 0), ('chain-final', 0), ('variants-final', 0), ('dependencies', 0), ('under-load-final', 0)]
screen = json.loads((Q / ('under-load-final-' + tag) / 'results.json').read_bytes())
assert screen and all(r['passed'] for r in screen), 'every leaf of the 4x CPU screen must have passed'
source = next(d for d in Q.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file()) / 'Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability/l5r-character-sheet.html'
assert qualified['sha256'] == (Q / 'qualified-sha256.txt').read_text().strip() == hashlib.sha256(source.read_bytes()).hexdigest()
power = (ctypes.c_byte * 12)()
assert ctypes.windll.kernel32.GetSystemPowerStatus(ctypes.byref(power)) and power[0] == 1, 'Mains power required'
lock = Q / ('full-launched-' + tag + '.txt')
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
