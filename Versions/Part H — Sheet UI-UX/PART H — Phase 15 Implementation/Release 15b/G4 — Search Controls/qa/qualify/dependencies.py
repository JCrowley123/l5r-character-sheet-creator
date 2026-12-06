"""The dependency check for Release 15b group 4's units (Phase 0's qa/feature-dependencies.py), run from the Phase 0 folder.
B07, B08 and B08.1 must each report every reference inside its own marked blocks (exit 0). B19 has the group's one declared
dependency: B07 (PART H PHASE 15.2.16) uses B19's bar and its body.sb15-on, declared in both units' ROLLBACK.md, so B19
must exit 1 with every reference outside its own blocks attributed to B07's marker and to nothing else (as recorded in
B19's qa/rev1-dependencies.log). Each unit is searched with the names its own qa/dependencies.log searched and its seam
block's name; none of the four seam block names is part of another block's name (checked across src/ on 6 December 2026).
Group 3's dependencies.py with these units and B19's declared exit.
    cd <Phase 0 folder>; python -B <this file> [unit ...]   (no unit: all four)"""
import re, subprocess, sys
sys.stdout.reconfigure(encoding='utf-8')
UNITS = [('B19', 'src/sheet/209.999999999999999999994-feat-search-bar.js', 'PART H PHASE 15.2.15',
          ['search-bar-seam', 'sb15-away', 'sb15-bar', 'sb15-btn', 'sb15-instant', 'sb15-moved', 'sb15-on', 'sb15Bar'],
          'PART H PHASE 15.2.16'),
         ('B07', 'src/sheet/209.999999999999999999995-feat-search-bar-filters.js', 'PART H PHASE 15.2.16',
          ['search-bar-filters-seam', 'sbf16-drop', 'sbf16-filters', 'sbf16-open', 'sbf16Drop', 'sbf16Filters'], None),
         ('B08', 'src/sheet/209.999999999999999999996-feat-more-filters.js', 'PART H PHASE 15.2.17',
          ['more-filters-seam', 'data-mf17', 'mf17-arrow', 'mf17-box', 'mf17-more', 'mf17-on', 'mf17-text', 'mf17Box', 'mf17More'], None),
         ('B08.1', 'src/sheet/209.999999999999999999997-feat-clans-or-families.js', 'PART H PHASE 15.2.17.1',
          ['clans-or-families-seam', 'cf171-kind', 'cf171-seg', 'cf171Seg', 'data-cf171'], None)]
wanted = sys.argv[1:] or [u[0] for u in UNITS]
failed = run = 0
for unit, fragment, marker, also, declared in UNITS:
    if unit not in wanted:
        continue
    run += 1
    r = subprocess.run([sys.executable, '-B', 'qa/feature-dependencies.py', fragment, marker, '--also', *also], capture_output=True, text=True, encoding='utf-8')
    out = r.stdout + r.stderr
    if declared is None:
        ok = r.returncode == 0
    else:
        outside = [m.group(1) for line in out.splitlines() if '>>NOT' in line for m in [re.search(r'\[(PART H PHASE [\d.]+) \+\d+\]', line)] if m]
        listed = re.findall(r'^\s+src\S+:\d+\s+\((PART H PHASE [\d.]+) \+\d+\)', out, re.M)
        nots = sum('>>NOT' in line for line in out.splitlines())
        ok = (r.returncode == 1 and nots > 0 and len(outside) == nots and set(outside) == {declared} and
              bool(listed) and set(listed) == {declared})
        print('== ' + unit + ' declared dependent ' + declared + ': ' + str(nots) + ' references outside, owners ' +
              str(sorted(set(outside) | set(listed))), flush=True)
    print('== ' + unit + ' ' + marker + ' exit ' + str(r.returncode) + (' (as declared)' if declared and ok else '') + '\n' +
          r.stdout[-1500:] + r.stderr[-500:], flush=True)
    failed += not ok
print('DEPENDENCIES ' + ('PASSED' if not failed else 'FAILED') + ': ' + str(run - failed) + '/' + str(run))
sys.exit(1 if failed else 0)
