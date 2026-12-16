"""Release 17b qualification: the Unlucky check's correction, shown before chain 2 (16 December 2026).

Runs Phase 4.5.7's (Part I) Unlucky harness, as corrected and as it was in chain 1, on the frozen 17b candidate and on
17a as live, at normal speed and at 4x CPU, with History's first look left to chance or forced to each of chain 1's
timings, and with two faults the check must catch. One browser job at a time. Writes results.json and one log per run
beside this script. Usage: python -B verify-correction.py <17a.html>
"""
import hashlib, json, os, re, subprocess, sys, time
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[5]
V = REPO / 'Versions'
HARNESS = V / 'PART I — Phase 4.5.7 Unlucky/qa/disadv-unlucky-harness.js'
OLD = HERE / 'old-isolation-harness.cjs'
CANDIDATE = V / 'Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability/l5r-character-sheet.html'
A17 = Path(sys.argv[1]).resolve()
BUILDS = {'17b': (CANDIDATE, 'bc6fff009a98606b7344d031ab0482c1d742de28fca744156c556c58d168ebdf'),
          '17a': (A17, '6f47ff282c62382950c89243fff644cfb442d25361542b28d997e1746ce9ce3c')}
for name, (f, sha) in BUILDS.items():
    assert hashlib.sha256(f.read_bytes()).hexdigest() == sha, name
NODE = r'C:\Program Files\nodejs\node.exe'
PRE = [str(V / 'PART K — Phase 14.2 Kata and Kiho References/qa/navigation-budget.cjs'),
       str(V / 'Part F — Cross-Platform Delivery/PART F — Phase 0.6.2 Splash Screen/qa/splash-fast.cjs')]
THROTTLE = str(V / 'QA — Cycle 7a Device Follow-up 2026-10-27/qa/cpu-throttle.cjs')
FORCE = str(HERE / 'force-history.cjs')
env = dict(os.environ, NODE_PATH='C:/Users/jcrow/l5r-qa-tools/node_modules',
           PLAYWRIGHT_BROWSERS_PATH='C:/Users/jcrow/l5r-qa-tools/ms-playwright', PYTHONUTF8='1', L5R_CPU_RATE='4')
env.pop('NODE_OPTIONS', None)

# (harness, build, cpu, mode, what the isolation check must do)
RUNS = [(h, b, cpu, m, 'pass') for b in ('17b', '17a') for cpu in (1, 4) for m in ('', 'reset', 'modal') for h in ('new',)]
RUNS += [('old', b, 1, m, 'fail') for b in ('17b', '17a') for m in ('reset', 'modal')]
RUNS += [('new', '17b', 1, 'double-spend', 'fail'), ('old', '17b', 1, 'double-spend', 'misses'),
         ('new', '17b', 1, 'extra-change', 'fail')]

results = []
for i, (h, b, cpu, m, want) in enumerate(RUNS, 1):
    pre = PRE + ([THROTTLE] if cpu == 4 else []) + [FORCE]
    args = [NODE] + sum([['--require', p] for p in pre], []) + [str(HARNESS if h == 'new' else OLD), str(BUILDS[b][0])]
    log = HERE / ('%02d-%s-%s-cpu%d-%s.log' % (i, h, b, cpu, m or 'natural'))
    started = time.time()
    with open(log, 'w', encoding='utf-8', newline='\n') as f:
        r = subprocess.run(args, cwd=str(HARNESS.parent), env=dict(env, L5R_FORCE_HISTORY=m),
                           stdout=f, stderr=subprocess.STDOUT, timeout=1800)
    text = log.read_text(encoding='utf-8')
    total = re.search(r'UNLUCKY457_QA_RESULT=(\{.*\})', text)
    total = json.loads(total.group(1)) if total else None
    iso = re.search(r'^(PASS|FAIL) UNLUCKY457-ISOLATION-01.*$', text, re.M)
    iso_failed = bool(iso and iso.group(1) == 'FAIL') or bool(re.search(r'FAIL UNLUCKY457-ISOLATION-01', text))
    others_failed = (total['failed'] - (1 if iso_failed else 0)) if total else None
    ok = total is not None and ((want == 'pass' and total['failed'] == 0 and total['total'] == 32) or
                                (want == 'fail' and iso_failed) or (want == 'misses' and not iso_failed))
    detail = re.search(r'FAIL UNLUCKY457-ISOLATION-01[^\n]*', text)
    lines = [int(n) for n in re.findall(r'history-lines-before-invoke=(\d+)', text)]
    results.append({'run': i, 'harness': h, 'build': b, 'cpu': cpu, 'mode': m or 'natural', 'want': want,
                    'total': total, 'isolation_failed': iso_failed, 'other_failures': others_failed,
                    'history_lines_before_each_invoke': lines,
                    'forced_looks': len(re.findall(r'L5R-FORCE (first look at reset|look in rank window)', text)),
                    'faults': len(re.findall(r'L5R-FORCE fault:', text)),
                    'isolation_detail': detail.group(0)[:600] if detail else None, 'exit': r.returncode,
                    'seconds': round(time.time() - started, 1), 'as_expected': ok, 'log': log.name})
    print('%02d %-3s %s cpu%d %-12s want %-6s -> %s %s lines-before-invokes=%s' % (i, h, b, cpu, m or 'natural', want,
          'OK' if ok else 'UNEXPECTED', total, lines), flush=True)
(HERE / 'results.json').write_text(json.dumps({'builds': {k: v[1] for k, v in BUILDS.items()}, 'runs': results},
                                              indent=1, ensure_ascii=False) + '\n', encoding='utf-8', newline='\n')
print('VERIFY ' + ('ALL AS EXPECTED' if all(r['as_expected'] for r in results) else 'SOMETHING UNEXPECTED') +
      ' (%d runs)' % len(results))
