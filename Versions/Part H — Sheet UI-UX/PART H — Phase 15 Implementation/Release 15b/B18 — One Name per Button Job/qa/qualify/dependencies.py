"""The dependency check for Release 15b B18 group's units (Phase 0's qa/feature-dependencies.py), run from the Phase 0 folder.
Each unit must report every reference inside its own marked blocks (exit 0). Group 2's dependencies.py with these units; each
unit is searched with its seam block's name and the names its own dependencies.log searched.
    cd <Phase 0 folder>; python -B <this file> [unit ...]   (no unit: all five)"""
import subprocess, sys
# B18 is not searched with its seam block's name: "button-names-seam" is also part of B01's live block name,
# "check-button-names-seam", so the checker would attribute B01's block to B18 (attempt 1, 29 November 2026). B18's block
# is still found through BN15, on its own line.
UNITS = [('B18', 'src/sheet/209.99999999999999999992-feat-button-names.js', 'PART H PHASE 15.2.10',
          ['bn15-i', 'bn15-on', 'bn15-plain', 'bn15Name', 'bn15Title', 'bn15WordCancel', 'bn15WordClose',
           'bn15WordInfo', 'bn15WordWindow', 'bn15Words']),
         ('B18.1', 'src/sheet/209.99999999999999999993-feat-reset-size.js', 'PART H PHASE 15.2.10.1', ['reset-size-seam', 'rs15-on']),
         ('B18.2', 'src/sheet/209.99999999999999999994-feat-info-row-end.js', 'PART H PHASE 15.2.10.2', ['info-row-end-seam', 'ie15-on']),
         ('B18.3', 'src/sheet/209.99999999999999999995-feat-luck-without-i.js', 'PART H PHASE 15.2.10.3', ['luck-without-i-seam']),
         ('B18.4', 'src/sheet/209.99999999999999999996-feat-rank-windows.js', 'PART H PHASE 15.2.10.4',
          ['rank-windows-seam', 'rw15-on', 'rw15-rank-label', 'rw15-rank-input'])]
wanted = sys.argv[1:] or [u[0] for u in UNITS]
failed = run = 0
for unit, fragment, marker, also in UNITS:
    if unit not in wanted:
        continue
    run += 1
    r = subprocess.run([sys.executable, '-B', 'qa/feature-dependencies.py', fragment, marker, '--also', *also], capture_output=True, text=True, encoding='utf-8')
    print('== ' + unit + ' ' + marker + ' exit ' + str(r.returncode) + '\n' + r.stdout[-1500:] + r.stderr[-500:], flush=True)
    failed += r.returncode != 0
print('DEPENDENCIES ' + ('PASSED' if not failed else 'FAILED') + ': ' + str(run - failed) + '/' + str(run))
sys.exit(1 if failed else 0)
