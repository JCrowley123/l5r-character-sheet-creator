"""Release 15b group 4: harness checks on the combinations that removal-matrix.py reached and that were never built as stages
(the owner's removability double-check, 5 December 2026).
    python -B combo-checks.py --builds=<folder written by removal-matrix.py --builds=...>
For each build in builds.json: each kept unit's own harness, which must pass its pinned count (expected-checks.json), and the
group's light set (touched.py: the suite harnesses that touch Search's page, plus Release 15a A03's page-wide layout harness)
through light-run.cjs, where every harness must pass in full with the count it had on the group's build (qa/light-g4.out).
One browser job at a time. Light checks only: not a qualification run, and no pinned count changes."""
import json, re, shutil, subprocess, sys, tempfile
from pathlib import Path

QA = Path(__file__).resolve().parent
V = next(d for d in QA.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file())
F = V / 'Part F — Cross-Platform Delivery'
R15B = QA.parent.parent
OWN = {'B19': R15B / "B19 — Search's Bar at the Top/qa/search-bar-harness.js",
       'B07': R15B / "B07 — Filters in Search's Bar/qa/filters-bar-harness.js",
       'B08': R15B / 'B08 — More Filters/qa/more-filters-harness.js',
       'B08.1': R15B / 'B08.1 — Clans or Families/qa/clans-families-harness.js'}
PRELOADS = ['--require', str(V / 'PART K — Phase 14.2 Kata and Kiho References/qa/navigation-budget.cjs'),
            '--require', str(F / 'PART F — Phase 0.6.2 Splash Screen/qa/splash-fast.cjs')]
NODE = shutil.which('node') or r'C:\Program Files\nodejs\node.exe'
BUILDS = next((Path(a.split('=', 1)[1]) for a in sys.argv if a.startswith('--builds=')), None)
LINE = re.compile(r'^(OK|FAIL)\s+(\d+)/(\d+)\s+(.+?)\s+\(\d+ s\)$', re.M)


def main():
    if not BUILDS or not (BUILDS / 'builds.json').is_file():
        sys.exit('pass --builds=<folder written by removal-matrix.py>')
    group = {m.group(4): int(m.group(3)) for m in LINE.finditer((QA / 'light-g4.out').read_text(encoding='utf-8'))}
    pattern = subprocess.run([sys.executable, '-X', 'utf8', str(QA / 'touched.py')], capture_output=True, text=True,
                             encoding='utf-8', check=True).stdout.splitlines()[0]
    report, ok = [], True
    for build in json.loads((BUILDS / 'builds.json').read_text(encoding='utf-8')):
        sheet = (BUILDS / build['file']).resolve()
        print(f'== keep {" + ".join(build["kept"]) or "none"} (removed {" + ".join(build["removed"])}; page {build["page_sha256"][:12]})',
              flush=True)
        entry = {'build': build, 'own': {}, 'light': {}}
        for unit in build['kept']:
            harness = OWN[unit]
            total = len(json.loads((harness.parent / 'expected-checks.json').read_text(encoding='utf-8'))['checks'])
            run = subprocess.run([NODE, *PRELOADS, str(harness), str(sheet)], cwd=str(harness.parent), capture_output=True,
                                 text=True, encoding='utf-8', errors='replace', timeout=1800)
            found = re.findall(r'(\d+)/(\d+) checks passed', run.stdout)
            got = found[-1] if found else ('0', '?')
            passed = run.returncode == 0 and got == (str(total), str(total))
            entry['own'][unit] = {'passed': int(got[0]), 'total': total, 'ok': passed}
            ok &= passed
            print(f'{"OK  " if passed else "FAIL"} {got[0]}/{total}  {unit} own harness', flush=True)
            if not passed:
                print('\n'.join([l for l in (run.stdout + run.stderr).splitlines() if 'FAIL' in l or 'Error' in l][:12]), flush=True)
        with tempfile.TemporaryDirectory(prefix='l5r-15b-g4-combo-') as tmp:
            run = subprocess.run([NODE, str(QA / 'light-run.cjs'), str(sheet), pattern, tmp], cwd=str(QA), capture_output=True,
                                 text=True, encoding='utf-8', errors='replace', timeout=7200)
        rows = {m.group(4): (m.group(1) == 'OK', int(m.group(2)), int(m.group(3))) for m in LINE.finditer(run.stdout)}
        for harness, total in group.items():
            good, p, t = rows.get(harness, (False, 0, 0))
            same = good and p == t == total
            entry['light'][harness] = {'passed': p, 'total': t, 'group_total': total, 'ok': same}
            ok &= same
            if not same:
                print(f'FAIL {p}/{t} (group build: {total})  {harness}', flush=True)
        light_ok = sum(1 for r in entry['light'].values() if r['ok'])
        print(f'light set {light_ok}/{len(group)} harnesses, {sum(r["passed"] for r in entry["light"].values())}/'
              f'{sum(group.values())} checks', flush=True)
        report.append(entry)
    print('COMBINATIONS ' + ('PASSED' if ok else 'FAILED') + f': {len(report)} builds', flush=True)
    (QA / 'combo-checks.json').write_bytes((json.dumps({'passed': ok, 'builds': report}, indent=2) + '\n').encode('utf-8'))
    return 0 if ok else 1


if __name__ == '__main__':
    sys.exit(main())
