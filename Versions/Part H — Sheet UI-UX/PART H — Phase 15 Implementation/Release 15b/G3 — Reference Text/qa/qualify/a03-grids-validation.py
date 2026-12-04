"""Scoped proof of the corrected OTHER-GRIDS-UNCHANGED check in Release 15a A03's compact-skills-harness.js (4 December
2026, Claude; G5's a08-wait-validation.py as the model). Runs the corrected harness once on every build its result depends
on, with the suite's two preloads, and on two altered copies of the candidate where the check must still fail:
  candidate        the frozen group 3 build (598a70f0), B06.1 present           37/37
  without-b06-1    the candidate with B06.1 removed: B16's build (7df755ec)     37/37
  retained         the candidate with the group removed: the B18 group (92dbe653) 37/37
  neg-other-grid   the candidate, every other grid forced to the top             OTHER-GRIDS-UNCHANGED fails
  neg-row-at-end   the candidate, B06.1's row forced back to the bottom          OTHER-GRIDS-UNCHANGED fails
Scratch trees and pages only; the live tree is checked unchanged. Usage: python -B a03-grids-validation.py"""
from pathlib import Path
import datetime, hashlib, importlib.util, json, os, re, shutil, subprocess, sys, tempfile
sys.stdout.reconfigure(encoding='utf-8')
Q = Path(__file__).resolve().parent
V = next(d for d in Q.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file())
F = V / 'Part F — Cross-Platform Delivery'
LIVE = F / 'PART F — Phase 0 Source Reorganization for Maintainability'
R15B = Q.parent.parent.parent
HARNESS = R15B.parent / 'Release 15a/A03 — Top-Aligned Columns and Compact Skill Cards/qa/compact-skills-harness.js'
NODE = os.environ.get('L5R_NODE', r'C:\Program Files\nodejs\node.exe')
PRELOADS = ['--require', str(V / 'PART K — Phase 14.2 Kata and Kiho References/qa/navigation-budget.cjs'),
            '--require', str(F / 'PART F — Phase 0.6.2 Splash Screen/qa/splash-fast.cjs')]
FROZEN = (Q / 'qualified-sha256.txt').read_text().strip()
WITHOUT_B061 = '7df755ec1c389abbc337ccc2d3e19468b060741b95edfdc79a8d8033d480ee56'
RETAINED = '92dbe6531e6c386f197380a71bcfe3664c562b145970ee4edbd9bb28af713e82'
NEG = {'neg-other-grid': 'html body .car-page .grid:not(#cfsSection > .grid){align-items:start!important}',
       'neg-row-at-end': 'html body.lr15-on #cfsSection > .grid{align-items:end!important}'}
OUT = Q / 'a03-grids-validation'
OUT.mkdir(exist_ok=False)
spec = importlib.util.spec_from_file_location('removal_chain', V / 'QA — Removal Chain Registry/removal_chain.py')
chain = importlib.util.module_from_spec(spec); sys.modules['removal_chain'] = chain; spec.loader.exec_module(chain)
sha = lambda b: hashlib.sha256(b).hexdigest()
live_before = sha((LIVE / 'l5r-character-sheet.html').read_bytes())
assert live_before == FROZEN, 'the live tree is not the frozen candidate'
results, record = [], {'started_utc': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'harness_sha256': sha(HARNESS.read_bytes()),
                       'candidate_sha256': FROZEN, 'cases': []}


def built(work, remove):
    tree = Path(work) / 'phase0'
    shutil.copytree(LIVE, tree, ignore=shutil.ignore_patterns('__pycache__', 'dist'))
    remove(tree)
    b = subprocess.run([sys.executable, str(tree / 'build/recombine.py'), '--verify'], capture_output=True, text=True, encoding='utf-8')
    assert b.returncode == 0 and 'BYTE-IDENTICAL' in b.stdout, b.stdout[-400:]
    return (tree / 'l5r-character-sheet.html').read_bytes()


def run(name, page_bytes, want_sha, expect_pass):
    with tempfile.TemporaryDirectory(prefix='l5r-15b-g3-a03-') as folder:
        page = Path(folder) / 'index.html'
        page.write_bytes(page_bytes)
        r = subprocess.run([NODE, *PRELOADS, str(HARNESS), str(page)], cwd=str(HARNESS.parent), capture_output=True, text=True,
                           encoding='utf-8', errors='replace', timeout=2400)
    out = r.stdout + r.stderr
    (OUT / (name + '.log')).write_bytes(out.replace('\r\n', '\n').encode('utf-8'))
    count = re.findall(r'(\d+)/(\d+) checks passed', out)
    fails = re.findall(r'^FAIL (\S+)', out, re.M)
    if expect_pass:
        ok = r.returncode == 0 and count[-1:] == [('37', '37')] and not fails
    else:
        ok = r.returncode != 0 and 'OTHER-GRIDS-UNCHANGED' in fails and bool(count) and count[-1][1] == '37'
    case = {'name': name, 'page_sha256': sha(page_bytes), 'expected_sha256': want_sha, 'expect': '37/37' if expect_pass else 'OTHER-GRIDS-UNCHANGED fails',
            'count': '/'.join(count[-1]) if count else None, 'fails': fails, 'exit': r.returncode, 'ok': ok}
    if want_sha:
        case['ok'] = ok = ok and sha(page_bytes) == want_sha
    record['cases'].append(case)
    results.append(ok)
    print(('PASS ' if ok else 'FAIL ') + name + ' ' + str(case['count']) + (' fails ' + ','.join(fails) if fails else ''), flush=True)


candidate = (LIVE / 'l5r-character-sheet.html').read_bytes()
run('candidate', candidate, FROZEN, True)
with tempfile.TemporaryDirectory(prefix='l5r-15b-g3-a03-') as work:
    page = built(work, lambda tree: subprocess.run([sys.executable, '-B', str(R15B / "B06.1 — The Clan Picker in Line and the Badges' Ring i/qa/remove-phase.py"), str(tree)], check=True, capture_output=True))
run('without-b06-1', page, WITHOUT_B061, True)
with tempfile.TemporaryDirectory(prefix='l5r-15b-g3-a03-') as work:
    page = built(work, lambda tree: chain.strip_later(tree, after='PART H — Phase 15 Implementation/Release 15b/B18.4 — One Look for Rank Windows'))
run('retained', page, RETAINED, True)
for name, rule in NEG.items():
    text = candidate.decode('utf-8')
    i = text.index('</head>')
    run(name, (text[:i] + '<style id="a03-grids-negative">' + rule + '</style>' + text[i:]).encode('utf-8'), None, False)
assert sha((LIVE / 'l5r-character-sheet.html').read_bytes()) == live_before
record.update(passed=all(results), finished_utc=datetime.datetime.now(datetime.timezone.utc).isoformat())
(OUT / 'results.json').write_bytes((json.dumps(record, indent=2) + '\n').encode('utf-8'))
print(f'{sum(results)}/{len(results)} cases as expected')
sys.exit(0 if all(results) else 1)
