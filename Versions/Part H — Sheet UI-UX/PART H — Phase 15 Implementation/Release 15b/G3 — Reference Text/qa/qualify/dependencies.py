"""The dependency check for Release 15b group 3's units (Phase 0's qa/feature-dependencies.py), run from the Phase 0 folder.
Each unit must report every reference inside its own marked blocks (exit 0). The B18 group's dependencies.py with these
units; each unit is searched with the names its own qa/dependencies.log searched and its seam block's name. None of the six
seam block names is part of another block's name (checked across src/ on 4 December 2026, the lesson of the B18 group's
attempt 1).
    cd <Phase 0 folder>; python -B <this file> [unit ...]   (no unit: all six)"""
import subprocess, sys
UNITS = [('B06', 'src/sheet/209.99999999999999999997-feat-school-one-line.js', 'PART H PHASE 15.2.11',
          ['school-one-line-seam', 'sl15-hint', 'sl15-on', 'sl15-own-hint', 'sl15-row', 'sl15-text', 'sl15Hint', 'sl15Info',
           'sl15School']),
         ('B10', 'src/sheet/209.99999999999999999998-feat-old-spell-names.js', 'PART H PHASE 15.2.12', ['old-spell-names-seam', 'fn15-on']),
         ('B11', 'src/sheet/209.99999999999999999999-feat-blackmail-four-people.js', 'PART H PHASE 15.2.13',
          ['blackmail-four-people-seam', 'ib15-on']),
         ('B11.1', 'src/sheet/209.999999999999999999991-feat-counted-requirements.js', 'PART H PHASE 15.2.13.1',
          ['counted-requirements-seam', 'rq15-on']),
         ('B16', 'src/sheet/209.999999999999999999992-feat-page-range-link.js', 'PART H PHASE 15.2.14', ['page-range-link-seam', 'pr15-on']),
         ('B06.1', 'src/sheet/209.999999999999999999993-feat-clan-line-badge-ring.js', 'PART H PHASE 15.2.11.1',
          ['clan-line-badge-ring-seam', 'lr15-on', 'lr15-ring'])]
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
