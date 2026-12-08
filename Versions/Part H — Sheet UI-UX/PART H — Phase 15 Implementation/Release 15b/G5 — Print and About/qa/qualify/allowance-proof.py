"""Proof that the owner's ruling of 8 December 2026 (keystroke-ruling.json) allows exactly one failure and nothing more.
Three parts, none of which opens a browser:
1. flat-suite-runner.js's allowedFailureOnly() on synthetic leaves: only the facets harness at 43/44, exit 1, with the
   one failed check F141-UI-KEYSTROKE-UNDER-50MS, is allowed.
2. final-qa.py's suite() on synthetic runner output: the strict pass and the one allowed failure pass; anything else fails.
3. run-final-twice.py's acceptance, up to the point where it would launch, on the real kept records.
python -B allowance-proof.py"""
from pathlib import Path
import ast, json, os, subprocess, sys

Q = Path(__file__).resolve().parent
results = []
def check(name, ok):
    results.append(ok); print(('PASS ' if ok else 'FAIL ') + name, flush=True)

# 1. The runner's decision.
js = r'''
const {allowedFailureOnly, ALLOWED_FAILURE} = require(process.argv[1]);
const ok = (extra = {}) => ({file: '/x/other.js', pass: true, status: 0, error: false, passed: 5, total: 5, failIds: [], ...extra});
const facets = (extra = {}) => ({file: ALLOWED_FAILURE.file, pass: false, status: 1, error: false, passed: 43, total: 44,
  failIds: ['F141-UI-KEYSTROKE-UNDER-50MS'], ...extra});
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
console.log(JSON.stringify(Object.fromEntries(Object.entries(cases).map(([k, [leaves, want]]) => [k, !!allowedFailureOnly(leaves) === want]))));
'''
out = subprocess.run([os.environ.get('L5R_NODE', r'C:\Program Files\nodejs\node.exe'), '-e', js, str(Q / 'flat-suite-runner.js')],
                     capture_output=True, text=True, encoding='utf-8')
for name, ok in json.loads(out.stdout.strip().splitlines()[-1]).items():
    check('runner ' + name, ok)

# 2. final-qa.py's suite(), compiled alone, with its command() replaced by synthetic output.
tree = ast.parse((Q / 'final-qa.py').read_text(encoding='utf-8'))
fn = next(n for n in tree.body if isinstance(n, ast.FunctionDef) and n.name == 'suite')
ALLOWED = {'file': 'PART K — Phase 14.1 Search Facets/qa/facets-harness.js', 'id': 'F141-UI-KEYSTROKE-UNDER-50MS'}
def run_suite(output):
    import re, time
    space = {'re': re, 'json': json, 'time': time, 'NODE': 'node', 'Q': Q, 'RETAINED': 7724, 'summary': {'cases': []},
             'save': lambda: None, 'print': lambda *a, **k: None, 'command': lambda args, log: output}
    exec(compile(ast.Module(body=[fn], type_ignores=[]), 'final-qa.py', 'exec'), space)
    try: space['suite'](Path('.'), 7913, 'proof'); return True
    except AssertionError: return False
def out_of(passed, details, fails=()):
    return ''.join('FAIL ' + f + ' actual=false expected=true\n' for f in fails) + \
        'COMBINED %d/7913 checks passed\nFLAT_SUITE_RESULT=%s\n' % (passed, json.dumps(details))
check('final-qa strict pass accepted', run_suite(out_of(7913, {'pass': True, 'allowedFailure': None})))
check('final-qa the one allowed failure accepted', run_suite(out_of(7912, {'pass': True, 'allowedFailure': ALLOWED}, ['F141-UI-KEYSTROKE-UNDER-50MS'])))
check('final-qa refused: runner did not pass', not run_suite(out_of(7912, {'pass': False, 'allowedFailure': None}, ['F141-UI-KEYSTROKE-UNDER-50MS'])))
check('final-qa refused: another allowed id', not run_suite(out_of(7912, {'pass': True, 'allowedFailure': dict(ALLOWED, id='F141-UI-SIZES')}, ['F141-UI-SIZES'])))
check('final-qa refused: a second FAIL line', not run_suite(out_of(7912, {'pass': True, 'allowedFailure': ALLOWED}, ['F141-UI-KEYSTROKE-UNDER-50MS', 'X'])))
check('final-qa refused: count short by two', not run_suite(out_of(7911, {'pass': True, 'allowedFailure': ALLOWED}, ['F141-UI-KEYSTROKE-UNDER-50MS'])))
check('final-qa refused: a FAIL line in a strict pass', not run_suite(out_of(7913, {'pass': True, 'allowedFailure': None}, ['X'])))

# 3. run-final-twice.py's acceptance on the real records, stopped before it takes the lock or launches anything.
text = (Q / 'run-final-twice.py').read_text(encoding='utf-8')
head = text[:text.index("power = (ctypes.c_byte * 12)()")]
argv = sys.argv; sys.argv = ['run-final-twice.py', '1']
try:
    exec(compile(head, 'run-final-twice.py', 'exec'), {'__file__': str(Q / 'run-final-twice.py'), '__name__': 'proof'}); accepted = True
except AssertionError as e:
    accepted = False; print('  ', repr(e))
finally:
    sys.argv = argv
check('launcher accepts the kept records under the ruling', accepted)
check('launcher did not take the lock', not (Q / 'full-launched.txt').exists())

print('%d/%d checks passed' % (sum(results), len(results)))
sys.exit(0 if all(results) else 1)
