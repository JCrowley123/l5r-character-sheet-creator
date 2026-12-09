"""Proof that B19.1's full passes carry the owner's ruling of 8 December 2026 (group 5's keystroke-ruling.json) to the
retained run only, and allow exactly the one failure there and nothing more; the candidate, B19.1 itself, is held to
every check. Two parts, neither of which opens a browser:
1. flat-suite-runner.js: allowedFailureOnly() on synthetic leaves (group 5's eight cases, the function unchanged), and
   runSuite() on a synthetic two-leaf suite, with and without allowFailure; main() passes allowFailure for --retained only.
2. final-qa.py's suite() on synthetic runner output: the candidate refuses the allowed failure; the retained run accepts
   it and nothing else.
python -B allowance-proof.py"""
from pathlib import Path
import ast, json, os, re, subprocess, sys

Q = Path(__file__).resolve().parent
results = []
def check(name, ok):
    results.append(ok); print(('PASS ' if ok else 'FAIL ') + name, flush=True)

# 1. The runner's decision.
js = r'''
const fs = require('fs'), os = require('os'), path = require('path');
const {allowedFailureOnly, ALLOWED_FAILURE, runSuite} = require(process.argv[1]);
const ok = (extra = {}) => ({file: '/x/other.js', pass: true, status: 0, error: false, passed: 5, total: 5, failIds: [], ...extra});
const facets = (extra = {}) => ({file: ALLOWED_FAILURE.file, pass: false, status: 1, error: false, passed: 43, total: 44,
  failIds: ['F141-UI-KEYSTROKE-UNDER-50MS'], ...extra});
const out = {};
const cases = {
  'allowed: the one failure': [[ok(), facets(), ok()], true],
  'refused: no failure (the strict path covers it)': [[ok(), ok()], false],
  'refused: another check failed in the facets harness': [[ok(), facets({failIds: ['F141-UI-SIZES']})], false],
  'refused: two checks failed in the facets harness': [[facets({passed: 42, failIds: ['F141-UI-KEYSTROKE-UNDER-50MS', 'F141-UI-SIZES']})], false],
  'refused: the same id from another harness': [[ok({file: '/x/other.js', pass: false, status: 1, passed: 43, total: 44, failIds: ['F141-UI-KEYSTROKE-UNDER-50MS']})], false],
  'refused: a second failed leaf': [[facets(), ok({pass: false, status: 1, passed: 4, failIds: ['X']})], false],
  'refused: the facets harness crashed': [[facets({error: true, status: null})], false],
  'refused: the facets harness short of checks': [[facets({passed: 40, total: 41})], false],
};
for (const [k, [leaves, want]] of Object.entries(cases)) out['allowedFailureOnly ' + k] = !!allowedFailureOnly(leaves) === want;
// runSuite() on a synthetic suite: one ordinary leaf (5 checks) and the facets harness (44), launched by a fake.
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'l5r-15b-b191-proof-'));
const entry = path.join(dir, 'entry.js');
fs.writeFileSync(entry, `
const path = require('path'), {spawnSync} = require('child_process');
let passed = 0, total = 0, failed = 0;
for (const file of ${JSON.stringify([path.resolve('/x/other.js'), ALLOWED_FAILURE.file])}) {
  const run = spawnSync(process.execPath, [file, process.argv[2]], {env: process.env});
  const output = String(run.stdout || '') + String(run.stderr || '');
  process.stdout.write(output);
  const m = [...output.matchAll(/(\\d+)\\/(\\d+) checks passed/g)].at(-1);
  if (m) { passed += Number(m[1]); total += Number(m[2]); }
  if (run.status !== 0) failed++;
}
console.log('COMBINED ' + passed + '/' + total + ' checks passed');
process.exitCode = failed ? 1 : 0;
`);
const leaf = (status, text) => ({status, signal: null, stdout: text, stderr: ''});
function suite(facetsFails, otherFails, allowFailure) {
  const launch = (command, args) => args[0] === ALLOWED_FAILURE.file
    ? (facetsFails ? leaf(1, 'FAIL F141-UI-KEYSTROKE-UNDER-50MS actual=false\n43/44 checks passed\n') : leaf(0, '44/44 checks passed\n'))
    : (otherFails ? leaf(1, 'FAIL X\n4/5 checks passed\n') : leaf(0, '5/5 checks passed\n'));
  return runSuite({entry, sheet: path.join(dir, 'sheet.html'), expected: 49, cwd: dir, launch, allowFailure});
}
let r;
r = suite(true, false, false); out['runSuite candidate (no allowance) refuses the keystroke failure'] = r.pass === false && r.allowedFailure === null;
r = suite(true, false, true); out['runSuite retained (allowance) accepts the keystroke failure alone'] = r.pass === true && !!r.allowedFailure && r.allowedFailure.id === 'F141-UI-KEYSTROKE-UNDER-50MS';
r = suite(false, false, false); out['runSuite candidate strict pass accepted'] = r.pass === true && r.allowedFailure === null;
r = suite(false, false, true); out['runSuite retained strict pass accepted, no allowance recorded'] = r.pass === true && r.allowedFailure === null;
r = suite(true, true, true); out['runSuite retained refuses a second failure'] = r.pass === false;
r = suite(false, true, true); out['runSuite retained refuses another failure alone'] = r.pass === false;
r = suite(false, true, false); out['runSuite candidate refuses another failure'] = r.pass === false;
fs.rmSync(dir, {recursive: true, force: true});
console.log(JSON.stringify(out));
'''
node = os.environ.get('L5R_NODE', r'C:\Program Files\nodejs\node.exe')
proc = subprocess.run([node, '-e', js, str(Q / 'flat-suite-runner.js')], capture_output=True, text=True, encoding='utf-8')
try:
    decided = json.loads(proc.stdout.strip().splitlines()[-1])
except Exception:
    print(proc.stdout[-2000:], proc.stderr[-2000:]); decided = {'runner proof ran': False}
for name, ok in decided.items():
    check('runner ' + name, ok)
runner = (Q / 'flat-suite-runner.js').read_text(encoding='utf-8')
check('runner main() passes allowFailure for --retained only',
      runner.count('allowFailure: retained') == 1 and 'allowFailure = false} = {}) {' in runner and
      re.search(r"const retained = argv\.includes\('--retained'\)", runner) is not None)

# 2. final-qa.py's suite(), compiled alone, with its command() replaced by synthetic output.
tree = ast.parse((Q / 'final-qa.py').read_text(encoding='utf-8'))
fn = next(n for n in tree.body if isinstance(n, ast.FunctionDef) and n.name == 'suite')
ALLOWED = {'file': 'PART K — Phase 14.1 Search Facets/qa/facets-harness.js', 'id': 'F141-UI-KEYSTROKE-UNDER-50MS'}
def run_suite(expected, output):
    import time
    space = {'re': re, 'json': json, 'time': time, 'NODE': 'node', 'Q': Q, 'RETAINED': 7840, 'summary': {'cases': []},
             'save': lambda: None, 'print': lambda *a, **k: None, 'command': lambda args, log: output}
    exec(compile(ast.Module(body=[fn], type_ignores=[]), 'final-qa.py', 'exec'), space)
    try: space['suite'](Path('.'), expected, 'proof'); return True
    except AssertionError: return False
def out_of(passed, total, details, fails=()):
    return ''.join('FAIL ' + f + ' actual=false expected=true\n' for f in fails) + \
        'COMBINED %d/%d checks passed\nFLAT_SUITE_RESULT=%s\n' % (passed, total, json.dumps(details))
K = ['F141-UI-KEYSTROKE-UNDER-50MS']
check('final-qa candidate strict pass accepted', run_suite(7929, out_of(7929, 7929, {'pass': True, 'allowedFailure': None})))
check('final-qa candidate refuses the keystroke failure', not run_suite(7929, out_of(7928, 7929, {'pass': True, 'allowedFailure': ALLOWED}, K)))
check('final-qa retained strict pass accepted', run_suite(7840, out_of(7840, 7840, {'pass': True, 'allowedFailure': None})))
check('final-qa retained accepts the one allowed failure', run_suite(7840, out_of(7839, 7840, {'pass': True, 'allowedFailure': ALLOWED}, K)))
check('final-qa retained refused: runner did not pass', not run_suite(7840, out_of(7839, 7840, {'pass': False, 'allowedFailure': None}, K)))
check('final-qa retained refused: another allowed id', not run_suite(7840, out_of(7839, 7840, {'pass': True, 'allowedFailure': dict(ALLOWED, id='F141-UI-SIZES')}, ['F141-UI-SIZES'])))
check('final-qa retained refused: a second FAIL line', not run_suite(7840, out_of(7839, 7840, {'pass': True, 'allowedFailure': ALLOWED}, K + ['X'])))
check('final-qa retained refused: count short by two', not run_suite(7840, out_of(7838, 7840, {'pass': True, 'allowedFailure': ALLOWED}, K)))
check('final-qa retained refused: a FAIL line in a strict pass', not run_suite(7840, out_of(7840, 7840, {'pass': True, 'allowedFailure': None}, ['X'])))

print('%d/%d checks passed' % (sum(results), len(results)))
sys.exit(0 if all(results) else 1)
