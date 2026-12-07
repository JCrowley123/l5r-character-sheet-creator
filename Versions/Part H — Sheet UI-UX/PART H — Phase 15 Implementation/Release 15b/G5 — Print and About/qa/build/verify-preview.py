"""Release 15b group 5 preview checks (B12 to B13.1, on top of group 4 as live), adapted from group 4's verify-preview.py.
    python -B verify-preview.py --url=<preview> --ref=<branch> [--files-only]
Compares the deployed page, service worker, manifest and icons byte for byte with the branch's committed build, then
runs, on the downloaded page, the harness of each unit of the group found in it (by its marker) and the group's light set
(the suite harnesses that touch the print, the footer, the tab bar's mon or the six screen sentences, plus Release 15a A03's page-wide layout harness), through the group's own
light-run.cjs, which gives each the suite's preloads, folder and arguments. Light-check scope: this is not the group's
qualification and not a production check. Feature failures are never retried; only deployment propagation is polled.
One browser job at a time."""
from pathlib import Path
import datetime, hashlib, json, re, shutil, subprocess, sys, tempfile, time, urllib.error, urllib.request

QA = Path(__file__).resolve().parent
V = next(d for d in QA.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file())
F = V / 'Part F — Cross-Platform Delivery'
SOURCE = F / 'PART F — Phase 0 Source Reorganization for Maintainability/l5r-character-sheet.html'
PWA = F / 'PART F — Phase 0.6 Installable Web App'
URL = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--url=')), None)
REF = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--ref=')), 'HEAD')
FILES_ONLY = '--files-only' in sys.argv
if not URL or not URL.endswith('.l5r-character-sheet-creator.pages.dev/') or URL == 'https://l5r-character-sheet-creator.pages.dev/':
    sys.exit('PREFLIGHT: pass --url=https://<branch-alias>.l5r-character-sheet-creator.pages.dev/ (a preview, never production)')
PREVIEW = re.sub(r'^https?://|\.l5r-character-sheet-creator\.pages\.dev/?$', '', URL).strip('/')
OUT = QA / 'hosted-preview' / PREVIEW
NODE = shutil.which('node') or r'C:\Program Files\nodejs\node.exe'
R15B = QA.parent.parent.parent
UNITS = [('B12', 'PART H PHASE 15.2.18', R15B / 'B12 — The Rings Row Fits the Page/qa/rings-fit-harness.js'),
         ('B12.1', 'PART H PHASE 15.2.19', R15B / 'B12.1 — No Buttons on Paper/qa/no-buttons-harness.js'),
         ('B12.2', 'PART H PHASE 15.2.20', R15B / 'B12.2 — No Roll Column on Paper/qa/no-roll-column-harness.js'),
         ('B12.3', 'PART H PHASE 15.2.21', R15B / 'B12.3 — Screen Instructions Stay on Screen/qa/screen-hints-harness.js'),
         ('B12.4', 'PART H PHASE 15.2.22', R15B / 'B12.4 — Advantages Beside Disadvantages/qa/advantages-top-harness.js'),
         ('B12.5', 'PART H PHASE 15.2.23', R15B / 'B12.5 — Sections Run On/qa/sections-run-on-harness.js'),
         ('B12.6', 'PART H PHASE 15.2.24', R15B / 'B12.6 — No Empty Panels on Paper/qa/no-empty-panels-harness.js'),
         ('B13', 'PART H PHASE 15.2.25', R15B / 'B13 — The Footer Goes/qa/no-footer-harness.js'),
         ('B13.1', 'PART H PHASE 15.2.26', R15B / 'B13.1 — The Mon Leaves the Tab Bar/qa/no-tab-bar-mon-harness.js')]
# Each unit's count is read from its own pinned list (a revision that changes the pins cannot leave a stale number).
def pinned(h):
    data = json.load(open(h.parent / 'expected-checks.json', encoding='utf-8'))
    return len(data['checks'] if isinstance(data, dict) else data)
UNITS = [(u, m, h, pinned(h)) for u, m, h in UNITS]
# The light set and its counts as the group's own build gave them (qa/light-g5.out).
LIGHT = [(m.group(3), int(m.group(2))) for m in re.finditer(r'^OK\s+(\d+)/(\d+)\s+(.+?)\s+\(\d+ s\)$',
         (QA.parent / 'light-g5.out').read_text(encoding='utf-8'), re.M)]
RUNNER = QA / 'light-run.cjs'


def count_of(out):
    found = re.findall(r'(\d+)/(\d+) checks passed', out)
    found += re.findall(r'"passed":\s*(\d+),\s*"total":\s*(\d+)', out)
    found += [(p, t) for t, p in re.findall(r'"total":\s*(\d+),\s*"passed":\s*(\d+)', out)]
    return found[-1] if found else None


def committed(path):
    return subprocess.check_output(['git', 'show', REF + ':' + path.relative_to(V.parent).as_posix()], cwd=V.parent)


def download(name):
    request = urllib.request.Request(URL + name + ('&' if '?' in name else '?') + 'g5=' + str(int(time.time())),
                                     headers={'Cache-Control': 'no-cache', 'User-Agent': 'release verification'})
    with urllib.request.urlopen(request, timeout=45) as response:
        return response.read()


def main():
    head = committed(PWA / 'src/head-pwa.html').decode('utf-8').rstrip('\n') + '\n'
    expected = committed(SOURCE).decode('utf-8').replace('</head>', head + '</head>', 1).encode('utf-8')
    for attempt in range(21):           # only deployment propagation is polled; the bytes themselves are never retried
        try:
            actual = download('')
        except urllib.error.HTTPError as e:     # a branch's first deploy: its address answers 404 until the build is out
            if e.code != 404:
                raise
            print('waiting for the deploy: 404 (no deployment at this address yet)', flush=True)
            actual = b''
            time.sleep(30)
            continue
        if actual == expected:
            break
        print('waiting for the deploy:', hashlib.sha256(actual).hexdigest()[:12], len(actual), flush=True)
        time.sleep(30)
    else:
        print('DEPLOYMENT NOT CURRENT: expected', hashlib.sha256(expected).hexdigest(), len(expected))
        return 2
    digest = hashlib.sha256(expected)
    names = ['manifest.webmanifest'] + ['icons/' + p.name for p in sorted((PWA / 'icons').glob('*.png'))]
    for name in names:
        digest.update(name.encode('utf-8'))
        digest.update(committed(PWA / ('src' if name == 'manifest.webmanifest' else '') / name))
    sw_id = digest.hexdigest()[:16]
    sw = download('sw.js')
    if sw != committed(PWA / 'src/sw.js').replace(b'__BUILD_ID__', sw_id.encode('ascii')):
        print('DEPLOYED SERVICE WORKER DIFFERS from build', sw_id)
        return 3
    results, lines = {}, ['Preview page matches the committed build byte for byte.', 'Service worker matches build ' + sw_id + '.']
    text = actual.decode('utf-8', 'replace')
    present = [(u, h, n) for u, marker, h, n in UNITS if re.search(re.escape(marker) + r'(?![\d.]*\d)', text)]
    expect = (len(present) + len(LIGHT), sum(n for _, _, n in present) + sum(n for _, n in LIGHT))
    with tempfile.TemporaryDirectory(prefix='l5r-15b-g4-preview-') as tmp:
        site = Path(tmp).resolve() / 'site'
        (site / 'icons').mkdir(parents=True)
        (site / 'index.html').write_bytes(actual)
        (site / 'sw.js').write_bytes(sw)
        for name in names:
            data = download(name)
            if data != committed(PWA / ('src' if name == 'manifest.webmanifest' else '') / name):
                raise RuntimeError('Deployed asset differs: ' + name)
            (site / name).write_bytes(data)
        sheet = site / 'index.html'
        fast = ['--require', str(V / 'PART K — Phase 14.2 Kata and Kiho References/qa/navigation-budget.cjs'),
                '--require', str(F / 'PART F — Phase 0.6.2 Splash Screen/qa/splash-fast.cjs')]
        if not FILES_ONLY:
            for _, harness, total in present:
                print('Checking deployed files:', harness.name, flush=True)
                run = subprocess.run([NODE, *fast, str(harness), str(sheet)], cwd=str(harness.parent), capture_output=True, text=True,
                                     encoding='utf-8', errors='replace', timeout=1200)
                label = harness.parent.parent.name + '/' + harness.name
                lines.append('== ' + label + '\n' + run.stdout + run.stderr)
                counts = count_of(run.stdout)
                results[label] = {'counts': counts, 'expected': total, 'passed': run.returncode == 0 and counts == (str(total), str(total))}
            print('Checking deployed files: the light set (' + str(len(LIGHT)) + ' harnesses)', flush=True)
            pattern = '/Versions/(' + '|'.join(re.escape(p) for p, _ in LIGHT) + ')$'
            logs = Path(tmp).resolve() / 'light'
            run = subprocess.run([NODE, str(RUNNER), str(sheet), pattern, str(logs)], cwd=str(QA), capture_output=True, text=True,
                                 encoding='utf-8', errors='replace', timeout=7200)
            lines.append('== light set\n' + run.stdout + run.stderr)
            got = {m.group(4): (m.group(2), m.group(3), m.group(1) == 'OK') for m in
                   re.finditer(r'^(OK|FAIL)\s+(\d+)/(\d+)\s+(.+?)\s+\(\d+ s\)$', run.stdout, re.M)}
            for path, total in LIGHT:
                p, t, ok = got.get(path, (None, None, False))
                results[path] = {'counts': (p, t) if p else None, 'expected': total, 'passed': ok and (p, t) == (str(total), str(total))}
    passed = (FILES_ONLY and not results) or (len(results) == expect[0] and all(r['passed'] for r in results.values()))
    report = {'commit': subprocess.check_output(['git', 'rev-parse', REF], cwd=V.parent, text=True).strip(), 'ref': REF, 'url': URL,
              'checked_utc': datetime.datetime.now(datetime.timezone.utc).isoformat(),
              'source_sha256': hashlib.sha256(committed(SOURCE)).hexdigest(), 'page_sha256': hashlib.sha256(actual).hexdigest(), 'page_bytes': len(actual),
              'service_worker_build': sw_id, 'units': [u for u, _, _ in present], 'expected': {'harnesses': expect[0], 'checks': expect[1]},
              'harnesses': results, 'files_only': FILES_ONLY, 'passed': passed}
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / ('files-only.json' if FILES_ONLY else 'preview-verification.json')).write_bytes((json.dumps(report, indent=2) + '\n').encode('utf-8'))
    (OUT / 'preview-qa.log').write_bytes(('\n'.join(lines).rstrip() + '\n').encode('utf-8'))
    for label, r in results.items():
        print(('PASS ' if r['passed'] else 'FAIL ') + label + ' ' + '/'.join(r['counts'] or ['?']))
    done = sum(int(r['counts'][0]) for r in results.values() if r['counts'])
    print('units in the page:', ', '.join(report['units']) or 'none', '| page', report['page_sha256'][:12], report['page_bytes'], '| source', report['source_sha256'][:12])
    print('PREVIEW ' + ('MATCHES: all seven files (files only)' if FILES_ONLY and passed else f'PASSED: {done}/{expect[1]} on the deployed files' if passed else 'FAILED'))
    return 0 if passed else 1


if __name__ == '__main__':
    sys.exit(main())
