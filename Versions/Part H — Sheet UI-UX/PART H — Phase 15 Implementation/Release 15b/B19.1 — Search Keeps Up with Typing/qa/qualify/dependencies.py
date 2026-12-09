"""The dependency check for Release 15b B19.1 (Phase 0's qa/feature-dependencies.py), run from the Phase 0 folder, with
the names B19.1's own qa/dependencies.log searched. Every reference must sit inside B19.1's own blocks, except the six
hand-back END lines, which the checker reads as the host fragment's because each line hands ownership back to it
(the A17 precedent; B19.1's README, "Dependencies"). The check therefore requires exit 1 with exactly those six lines
reported and nothing else, the same report the build recorded.
    cd <Phase 0 folder>; python -B <this file>"""
import re, subprocess, sys
sys.stdout.reconfigure(encoding='utf-8')
FRAGMENT = 'src/sheet/209.9999999999999999999989-feat-search-keeps-pace.js'
MARKER = 'PART H PHASE 15.2.15.1'
ALSO = ['drewList151', 'f151', 'leave151', 'v151', 'keeps-pace-check', 'keeps-pace-drawn', 'keeps-pace-list',
        'keeps-pace-measure', 'keeps-pace-plan', 'keeps-pace-seam', 'keeps-pace-top']
HAND_BACKS = {'keeps-pace-list': 'PART K PHASE 14', 'keeps-pace-drawn': 'PART K PHASE 14.1', 'keeps-pace-plan': 'PART K PHASE 14.1',
              'keeps-pace-check': 'PART K PHASE 14.1', 'keeps-pace-top': 'PART H PHASE 15.2.15', 'keeps-pace-measure': 'PART H PHASE 15.2.15'}
r = subprocess.run([sys.executable, '-B', 'qa/feature-dependencies.py', FRAGMENT, MARKER, '--also', *ALSO], capture_output=True, text=True, encoding='utf-8')
print(r.stdout + r.stderr + 'exit ' + str(r.returncode), flush=True)
nots = [l for l in r.stdout.splitlines() if l.lstrip().startswith('>>NOT')]
found = {}
for line in nots:
    m = re.search(r'\[(PART [A-Z] PHASE [\d.]+) \+0\]\s+// END KP151 (keeps-pace-[a-z]+) // (PART [A-Z] PHASE [\d.]+) \(continued\)$', line)
    if m and m.group(1) == m.group(3) and m.group(2) not in found:
        found[m.group(2)] = m.group(1)
    else:
        found['UNEXPECTED: ' + line.strip()] = None
ok = r.returncode == 1 and found == HAND_BACKS and len(nots) == 6 and '6 reference(s) NOT owned by ' + MARKER in r.stdout
print('DEPENDENCIES ' + ('PASSED' if ok else 'FAILED') + ': ' + str(len(nots)) + ' lines outside the blocks, ' +
      ('exactly the six hand-back END lines' if ok else 'not exactly the six hand-back END lines: ' + repr(found)))
sys.exit(0 if ok else 1)
