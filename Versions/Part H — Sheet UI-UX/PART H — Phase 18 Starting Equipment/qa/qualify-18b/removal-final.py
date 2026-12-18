"""Phase 18 (Part H), starting equipment, release 18b (with revision 1): the removal stage of the qualification chain. Runs
the phase's own qa/build/chain.py (a scratch copy of the Phase 0 tree; the thirteen units removed newest first with each
unit's own remove-phase.py, rebuilt and recorded after each: the six 18b units off is stage 7, 18a as live, 451c53e4, and all
thirteen off must be 17b as live, bc6fff00, byte for byte), then
requires stages.json, which chain.py rewrites from that run, to be byte for byte the one the device round and the stage
checks used. The live tree is never touched.
    python -B removal-final.py     (run from qa/build)"""
from pathlib import Path
import hashlib, subprocess, sys
sys.stdout.reconfigure(encoding='utf-8')
B = Path(__file__).resolve().parent.parent / 'build'
STAGES = B / 'stages.json'
before = STAGES.read_bytes()
r = subprocess.run([sys.executable, '-B', str(B / 'chain.py')], cwd=str(B), capture_output=True, text=True, encoding='utf-8')
print(r.stdout + r.stderr, end='')
after = STAGES.read_bytes()
same = after == before
print('stages.json ' + ('unchanged' if same else 'CHANGED') + ' (' + hashlib.sha256(after).hexdigest()[:12] + ')')
if not same:
    STAGES.write_bytes(before)
    (B / 'stages-removal-final-differs.json').write_bytes(after)
ok = r.returncode == 0 and 'BYTE-IDENTICAL to Phase 17 (release 17b) as live' in r.stdout and same
print('REMOVAL ' + ('PASSED' if ok else 'FAILED'))
sys.exit(0 if ok else 1)
