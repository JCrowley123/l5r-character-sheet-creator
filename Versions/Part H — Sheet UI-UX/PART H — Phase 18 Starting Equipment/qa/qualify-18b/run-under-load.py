"""Phase 18 (Part H), starting equipment, release 18b (with revision 1): the six units' own harnesses, every suite leaf
18a's screen picked (its seven units and three older wizard harnesses by name), the seven older harnesses 18b made
conditional (by name), plus any leaf naming a Phase 18 unit's object or classes, each as the suite invokes it, with every page's CPU
throttled (L5R_CPU_RATE, default 4). Leaves come from candidate-list.json (flat-suite-runner.js --list). Fresh folder
only; a failure is kept and investigated, never re-run. Uses the QA-tools Chromium (no NODE_OPTIONS shim).
Usage: python -B run-under-load.py <folder name> [cpu rate] [--count]   Release 18a's run-under-load.py with this release's
constants (18 December 2026). No failure is allowed."""
from pathlib import Path
import ctypes, json, os, re, subprocess, sys, time

Q = Path(__file__).resolve().parent
V = next(d for d in Q.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file())
RATE = sys.argv[2] if len(sys.argv) > 2 and not sys.argv[2].startswith('--') else '4'
OWN = ('add-weapon-window-harness.cjs', 'own-weapon-harness.cjs', 'weapon-facts-harness.cjs', 'edit-weapon-harness.cjs',
       'one-weapon-list-harness.cjs', 'buttons-beside-harness.cjs')
# Phase 16 and Phase 17 have shared harness cores: keep all twenty-four by name (17b's four now among them), and the three
# older wizard harnesses 18a made conditional on 18.4; 18a's seven units; the seven older harnesses 18b made conditional:
# 16.5's, 17.5's and 17.7's are among Phase 16's and 17's named below, so only B12.3's, B18's, A20's and Printed Weapon
# Columns' are added. Chain 1 (18 December 2026) also wrote 17.5's and 17.7's here, so those two names appeared twice and
# the check below counted 38 against 40; the repeats were taken out for chain 2 on the owner's word.
EARLIER = ('outfit-reader-harness.cjs', 'more-armour-types-harness.cjs', 'outfit-placed-harness.cjs', 'wizard-outfit-harness.cjs',
           'outfit-choices-harness.cjs', 'sort-outfit-harness.cjs', 'survivor-outfit-harness.cjs',
           'screen-hints-harness.js', 'button-names-harness.js',
           'skill-trait-choice-harness.js', 'printed-weapon-columns-harness.js',
           'wounds-window-harness.cjs', 'wound-log-harness.cjs', 'rest-harness.cjs', 'fight-kept-harness.cjs',
           'wizard2-harness.js', 'wizard3-harness.js', 'review-reminder-harness.js', 'stats-header-harness.cjs', 'stat-tap-harness.cjs', 'quick-access-goes-harness.cjs', 'fight-line-harness.cjs', 'combat-i-end-harness.cjs', 'one-stance-i-harness.cjs', 'initiative-without-wounds-harness.cjs', 'initiative-bonuses-harness.cjs', 'save-in-menu-harness.cjs', 'character-picture-harness.cjs', 'actions-card-harness.cjs', 'spells-in-list-harness.cjs', 'kata-kiho-in-list-harness.cjs', 'move-in-list-harness.cjs', 'owned-equipped-harness.cjs', 'hand-slots-harness.cjs', 'armour-type-harness.cjs', 'raises-harness.cjs', 'hit-or-miss-harness.cjs', 'ranged-in-list-harness.cjs')
# The automatic-entries group's pattern (G4's geometry, focus and the splash, plus opening a character and the wizard), kept,
# plus Phase 7's compact controls (CP7), card editing (CE7) and History (AL71) (G5), and the Void card, Touch of the Void
# and the roll preview, which G6's units watch or redraw (G6), Search's page, box, filters and bar (group 4), group 5's
# print units, B19.1's object and blocks, Phase 16's units, Phase 17's units' objects and classes, and Phase 18's.
PATTERN = re.compile(r'elementFromPoint|getBoundingClientRect|car-tabbar|carTabbar|carShell|car-shell|innerHeight|clientHeight|'
                     r'floatingDice|scrollTopBtn|quickAccess|carViewport|\.screenshot\(|offsetHeight|boundingBox|'
                     r'skillsBody|sk-name|sk-trait|sk-rank|sk-school|emph-container|advList|disadvList|'
                     r'activeElement|focus-visible|\.focus\(|keyboard\.press|ap7Go|ap7Pointer|sc8Done|l5rSplash|'
                     r'applyData|setInputFiles|openCharacter|btnLoad|cw112|techList|'
                     r'CP7|cp7-|CE7|ce7-|AL71|al71|'
                     r'voidSpendButtons|voidDamage|VI4533|rollPreviewBody|rollPreviewGo|rp-baserow|'
                     r's14Input|s14-page|SEARCHPAGE14|FACETPAGE141|s141Bar|sb15|sbf16|mf17|cf171|'
                     r'rf18-on|pc19-on|rc20-on|si21-|at22-on|ro23-on|ep24-on|ft25-on|tm26-on|'
                     r'KP151|keeps-pace|'
                     r'SH161|sh161|TS162|ts162|QG163|qg163|IF164|if164|CE165|ce165|SI166|si166|WI167|IB168|ib168|SV1610|sv1610|CP169|cp169|'
                     r'AC171|ac171|SP172|sp172|KK173|kk173|MV174|mv174|OE175|oe175|HS176|hs176|AR177|ar177|RA178|ra178|HM179|hm179|RG1710|rg1710|WD1711|wd1711|WL1712|wl1712|RS1713|rs1713|FK1714|fk1714|'
                     r'OR181|or181|AT182|at182|OP183|op183|WO184|wo184|OC185|oc185|SO186|so186|RS187|rs187|'
                     r'AW1811|aw1811|OW1812|ow1812|WF1813|wf1813|EW1814|ew1814|WL1815|wl1815|BB1816|bb1816')
EXPECTED = 248  # 18a's 242 plus the six units' own (the seven older harnesses 18b changed were already picked), measured with --count on 18 December
leaves = json.loads((Q / 'candidate-list.json').read_bytes())['leaves']
picked = [l for l in leaves if Path(l['file']).name in OWN + EARLIER or PATTERN.search(Path(l['file']).read_bytes().decode('utf-8'))]
if '--count' in sys.argv:
    print(len(picked), [Path(l['file']).name for l in picked if Path(l['file']).name in OWN])
    sys.exit(0)
assert len(picked) == EXPECTED and sum(Path(l['file']).name in OWN for l in picked) == len(OWN) and sum(Path(l['file']).name in EARLIER for l in picked) == len(EARLIER), len(picked)
OUT = Q / sys.argv[1]
OUT.mkdir(exist_ok=False)
os.environ.update(NODE_PATH='C:/Users/jcrow/l5r-qa-tools/node_modules', PLAYWRIGHT_BROWSERS_PATH='C:/Users/jcrow/l5r-qa-tools/ms-playwright',
                  PYTHONUTF8='1', L5R_CPU_RATE=RATE)
os.environ.pop('NODE_OPTIONS', None)
NODE = r'C:\Program Files\nodejs\node.exe'
PRE = [str(V / 'PART K — Phase 14.2 Kata and Kiho References/qa/navigation-budget.cjs'),
       str(V / 'Part F — Cross-Platform Delivery/PART F — Phase 0.6.2 Splash Screen/qa/splash-fast.cjs'),
       str(V / 'QA — Cycle 7a Device Follow-up 2026-10-27/qa/cpu-throttle.cjs')]
results = []
assert ctypes.windll.kernel32.SetThreadExecutionState(0x80000003)
try:
    for i, leaf in enumerate(picked, 1):
        log = OUT / ('%03d-%s.cpu%s.log' % (i, Path(leaf['file']).stem, RATE))
        args = [NODE] + sum([['--require', p] for p in PRE], []) + [leaf['file']] + leaf['args']
        started = time.time()
        with log.open('wb') as f:
            r = subprocess.run(args, cwd=leaf['cwd'], stdout=f, stderr=subprocess.STDOUT, timeout=7200)
        text = log.read_bytes().decode('utf-8', 'replace')
        counts = re.findall(r'(\d+)\s*/\s*(\d+)\s+(?:checks|tests|assertions)\s+passed', text)
        got = list(map(int, counts[-1])) if counts else []
        ok = r.returncode == 0 and len(got) == 2 and got[0] == got[1] > 0
        results.append({'file': leaf['file'], 'args': leaf['args'], 'exit': r.returncode, 'counts': got, 'passed': ok,
                        'seconds': round(time.time() - started, 1), 'cpu_rate': RATE})
        (OUT / 'results.json').write_bytes((json.dumps(results, indent=2) + '\n').encode())
        print(('PASS ' if ok else 'FAIL ') + Path(leaf['file']).name + ' ' + str(got), flush=True)
finally:
    ctypes.windll.kernel32.SetThreadExecutionState(0x80000000)
print('UNDER LOAD ' + str(sum(r['passed'] for r in results)) + '/' + str(len(results)) + ' leaves passed at CPU x' + RATE)
sys.exit(0 if all(r['passed'] for r in results) else 1)
