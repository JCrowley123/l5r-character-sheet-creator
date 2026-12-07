"""The dependency check for Release 15b group 5's units (Phase 0's qa/feature-dependencies.py), run from the Phase 0 folder.
Every unit must report every reference inside its own marked blocks (exit 0), as each unit's qa/dependencies.log recorded
at build time. Each unit is searched with the names its own qa/dependencies.log searched. Group 4's dependencies.py with
these units (7 December 2026); no unit of this group declares a dependent inside the group.
    cd <Phase 0 folder>; python -B <this file> [unit ...]   (no unit: all nine)"""
import re, subprocess, sys
sys.stdout.reconfigure(encoding='utf-8')
UNITS = [
         ('B12', 'src/sheet/209.999999999999999999998-feat-print-rings-fit.js', 'PART H PHASE 15.2.18',
          ['rf18-on'], None),
         ('B12.1', 'src/sheet/209.9999999999999999999981-feat-print-no-controls.js', 'PART H PHASE 15.2.19',
          ['pc19-on'], None),
         ('B12.2', 'src/sheet/209.9999999999999999999982-feat-print-no-roll-column.js', 'PART H PHASE 15.2.20',
          ['rc20-on'], None),
         ('B12.3', 'src/sheet/209.9999999999999999999983-feat-print-no-screen-hints.js', 'PART H PHASE 15.2.21',
          ['si21-on', 'si21-hint'], None),
         ('B12.4', 'src/sheet/209.9999999999999999999984-feat-print-advantages-top.js', 'PART H PHASE 15.2.22',
          ['at22-on'], None),
         ('B12.5', 'src/sheet/209.9999999999999999999985-feat-print-sections-run-on.js', 'PART H PHASE 15.2.23',
          ['ro23-on'], None),
         ('B12.6', 'src/sheet/209.9999999999999999999986-feat-print-no-empty-panels.js', 'PART H PHASE 15.2.24',
          ['ep24-on'], None),
         ('B13', 'src/sheet/209.9999999999999999999987-feat-no-footer.js', 'PART H PHASE 15.2.25',
          ['ft25-on'], None),
         ('B13.1', 'src/sheet/209.9999999999999999999988-feat-no-tab-bar-mon.js', 'PART H PHASE 15.2.26',
          ['tm26-on'], None)]
wanted = sys.argv[1:] or [u[0] for u in UNITS]
failed = run = 0
for unit, fragment, marker, also, declared in UNITS:
    if unit not in wanted:
        continue
    run += 1
    r = subprocess.run([sys.executable, '-B', 'qa/feature-dependencies.py', fragment, marker, '--also', *also], capture_output=True, text=True, encoding='utf-8')
    ok = r.returncode == 0
    print('== ' + unit + ' ' + marker + ' exit ' + str(r.returncode) + '\n' + r.stdout[-1500:] + r.stderr[-500:], flush=True)
    failed += not ok
print('DEPENDENCIES ' + ('PASSED' if not failed else 'FAILED') + ': ' + str(run - failed) + '/' + str(run))
sys.exit(1 if failed else 0)
