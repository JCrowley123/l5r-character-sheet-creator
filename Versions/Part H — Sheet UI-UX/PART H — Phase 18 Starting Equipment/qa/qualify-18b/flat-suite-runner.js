// 18b adds 75 to 18a (8,457). Retained restores 18a as live less the two live-site files (8,384).
// Leaf handling unchanged (copied from Phase 16). No allowed failure in either run.
/* Run the historical wrappers unchanged inside one Node process. Only leaf
 * harnesses start real child processes, sequentially, with their original
 * arguments, working directories, environment and per-harness limits.
 *
 * Wrapper-wide subprocess deadlines are deliberately not reproduced: those
 * deadlines cover the entire retained chain and caused otherwise valid runs
 * to expire. Each wrapper still parses its children's REAL output and applies
 * its original assertions. No passing summaries are manufactured.
 *
 * node flat-suite-runner.js <sheet.html> [--retained] [--list]
 * Cycle 5, Release 5a (21 October 2026): the candidate is 5a's build (5,850 checks); --retained runs the predecessor,
 * main before 5a (the Library, 5,705). Adapted from the Library's runner (entries, totals and cache folder only); leaf
 * handling is unchanged. Release 5a.2 (22 October 2026): 5,856 checks (the splash harness 13 → 19), and every leaf
 * also gets the splash's test switch (SPLASH_FAST). Release 5b (22 October 2026): the candidate is 5b's build (5,912);
 * --retained runs main before 5b with 5a's sheet-level suites (5,795, retained-suite-runner.js). Entries and totals only.
 * Release 5c.1 (23 October 2026): the candidate is 5c.1's build (5,983); --retained runs the tree with 5c.1's two layers
 * removed (5,884). Totals only.
 * Release 6a (24 October 2026): the candidate is 6a's build (6,046); --retained runs the tree with 6a's five layers
 * removed, main's build, with 5c.1's sheet-level suites (5,910). Totals only.
 * Release 7a: candidate 6,175; retained 5,973. Changed leaf counts are checked explicitly.
 * Release 7b.1 (28 October 2026): candidate 6,452, the eight desk-review layers; retained 6,292, main less the two
 * live-site leaves (5a's sw-checks, 5b's notice-checks), as 7a ran its own. Totals only.
 * Release 7b.1.1 (28 October 2026): candidate 6,477, the three device-check layers; retained 6,379, main less the two
 * live-site leaves. Totals only.
 * Release 7b.2 (29 October 2026): candidate 6,551, the three reading-session layers; retained 6,404, main less the two
 * live-site leaves. Totals only.
 * Release 7c.1 (29 October 2026): candidate 6,629, the two layers on 7c; retained 6,545, main (7c) less the two
 * live-site leaves. Before it, Release 7c (29 October 2026): candidate 6,618, the six layers; retained 6,478, main less the two
 * live-site leaves. Totals only.
 * Release 8a.1 (30 October 2026): candidate 6,673, the two layers on 8a; retained 6,579, main (8a) less the two
 * live-site leaves. Before it, Release 8a (30 October 2026): candidate 6,652, the two layers on 7c.1; retained 6,556,
 * main (7c.1) less the two live-site leaves. Totals only.
 * Release 15a, A01 (4 November 2026): candidate 6,805 (A01's 31 + Release 8c's 6,774); --retained runs the tree
 * with A01 removed, exactly Release 8c, less the two live-site leaves (6,701). A01 sits four folders below Versions/,
 * so Versions/ is found by walking up to the ledger instead of counting parents. Leaf handling is unchanged.
 * Release 15a, A02 (4 November 2026): candidate 6,828 (A02's 23 + A01's 6,805); --retained runs the tree with A02
 * removed, exactly A01 as live, less the two live-site leaves (6,732). Totals only; leaf handling is unchanged.
 * Release 15a, A03 (6 November 2026): candidate 6,860 (A03's 32 + A02's 6,828); --retained runs the tree with A03
 * removed, exactly A02 as live, less the two live-site leaves (6,755). Totals only; leaf handling is unchanged.
 * Release 15a, A03 revision 2 (6 November 2026): candidate 6,865 (A03's 37 + A02's 6,828); retained unchanged (6,755).
 * Release 15a group G1 (7 November 2026): candidate 7,002 (G1's 35 + 33 + 50 + 19 = 137, plus A03's 6,865); --retained
 *   runs the tree with the whole group removed, exactly A03 as live, less the two live-site leaves (37 + 6,755 = 6,792).
 *   Totals only; leaf handling is unchanged.
 * Release 15a group G3 (11 November 2026): candidate 7,242 (G3's 32 + 28 + 34 = 94, plus G2's 7,148); --retained runs
 *   the tree with the whole group removed, exactly G2 as live, less the two live-site leaves (146 + 6,929 = 7,075).
 *   Totals only; leaf handling is unchanged.
 * Release 15a group G4 (12 November 2026): candidate 7,326 (G4's 20 + 23 + 16 + 25 = 84, plus G3's 7,242); --retained
 *   runs the tree with the whole group removed, exactly G3 as live, less the two live-site leaves (94 + 7,075 = 7,169).
 *   Totals only; leaf handling is unchanged.
 * Release 15a automatic-entries group (13 November 2026): candidate 7,380 (AE1 13 + AE2 21 + AE3 20 = 54, plus G4's
 *   7,326); --retained runs the tree with the whole group removed, exactly G4 as live, less the two live-site leaves
 *   (84 + 7,169 = 7,253). Totals only; leaf handling is unchanged.
 * Release 15a group G5, A08 alone (18 November 2026; A12 withdrawn): candidate 7,401 (A08 21, plus the automatic-entries
 *   group's 7,380); --retained runs the tree with A08 removed, exactly the automatic-entries group as live, less the two
 *   live-site leaves (54 + 7,253 = 7,307). Totals only; leaf handling is unchanged.
 * Release 15a group G6 (19 November 2026): candidate 7,453 (A19 25 + A20 18 + A19.1 9, plus G5's 7,401); --retained runs
 *   the tree with G6's three units removed, exactly G5 (A08) as live, less the two live-site leaves (21 + 7,307 = 7,328).
 * Release 15b group 1 (23 November 2026): candidate 7,505 (A14 17 + B04 12 + B14 10 + B17 13, plus G6's 7,453); --retained
 *   runs the tree with the group's four units removed, exactly Release 15a (G6) as live, less the two live-site leaves
 *   (52 + 7,328 = 7,380). Totals only; leaf handling is unchanged.
 * Release 15b group 2 (24 November 2026): candidate 7,562 (B01 23 + B03 15 + B05 10 + B09 9, plus group 1's 7,505); --retained
 *   runs the tree with the group's four units removed, exactly group 1 as live, less the two live-site leaves
 *   (52 + 7,380 = 7,432). Totals only; leaf handling is unchanged.
 * Release 15b B18 group (29 November 2026): candidate 7,644 (B18 35 + B18.1 11 + B18.2 11 + B18.3 12 + B18.4 13, plus
 *   group 2's 7,562); --retained runs the tree with the group's five units removed, exactly group 2 as live, less the two
 *   live-site leaves (57 + 7,432 = 7,489). Totals only; leaf handling is unchanged.
 * Release 15b group 3 (4 December 2026): candidate 7,720 (B06 14 + B10 11 + B11 10 + B11.1 14 + B16 12 + B06.1 15, plus the
 *   B18 group's 7,644); --retained runs the tree with the group's six units removed, exactly the B18 group as live, less
 *   the two live-site leaves (82 + 7,489 = 7,571). Totals only; leaf handling is unchanged.
 * Release 15b group 4 (6 December 2026): candidate 7,797 (B19 21 + B07 17 + B08 18 + B08.1 21, plus group 3's 7,720);
 *   --retained runs the tree with the group's four units removed, exactly group 3 as live, less the two live-site
 *   leaves (76 + 7,571 = 7,647). Totals only; leaf handling is unchanged.
 * Release 15b group 5 (7 December 2026): candidate 7,913 (the nine units' 116, plus group 4's 7,797); --retained runs the
 *   tree with the nine removed, exactly group 4 as live, less the two live-site leaves (7,724).
 * Release 15b B19.1 (9 December 2026): candidate 7,929 (B19.1's 16, plus group 5's 7,913); --retained runs the tree with
 *   B19.1 removed, exactly group 5 as live, less the two live-site leaves (116 + 7,724 = 7,840). The one allowed failure
 *   applies to --retained only (see ALLOWED_FAILURE). Leaf handling is unchanged.
 * Phase 16 (Part H), the stats header (11 December 2026): candidate 8,138 (the ten units' 209, plus B19.1's 7,929);
 *   --retained runs the tree with the ten removed, exactly B19.1 as live, less the two live-site leaves (16 + 7,840 = 7,856).
 *   No allowed failure in either run (B19.1, the keystroke fix, is live). Leaf handling is unchanged.
 * Phase 17 (Part H), the Combat tab, release 17a (13 December 2026): candidate 8,278 (the ten units' 140, plus Phase 16's
 *   8,138); --retained runs the tree with the ten removed, exactly Phase 16 as live, less the two live-site leaves
 *   (209 + 7,856 = 8,065). No allowed failure in either run. Leaf handling is unchanged.
 * Phase 17 (Part H), release 17b (16 December 2026): candidate 8,371; --retained 8,205 (17a as live).
 * Phase 18 (Part H), starting equipment, release 18a (17 December 2026): candidate 8,457 (the seven units' 86, plus 17b's
 *   8,371, three older wizard harnesses made conditional on 18.4 at their full counts); --retained runs the tree with the
 *   seven removed, exactly 17b as live, with 17b's candidate list (8,371). No allowed failure in either run. Leaf
 *   handling is unchanged.
 *   Chain 2 (owner's word, 17 December 2026): --retained is 17b as live less the two live-site leaves, 8,298 (17b's four
 *   units' 93 plus 17b's retained 8,205), as every release since 7a. Chain 1 gave it 17b's candidate list (8,371).
 * Phase 18 (Part H), starting equipment, release 18b with revision 1 (18 December 2026): candidate 8,532 (the six units'
 *   75, plus 18a's candidate 8,457); --retained 8,384, 18a as live (451c53e4) less the two live-site files: 18a's seven
 *   units' 86 plus 18a's retained 8,298. No allowed failure in either run.
 * --list records the exact invocation order without launching any harnesses.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const {Console} = require('console');
const {Writable} = require('stream');
const {spawnSync} = require('child_process');
const crypto = require('crypto');
// Versions/, found by walking up to the folder holding the ledger -- never by counting parents.
const VERSIONS = (() => { for (let d = __dirname; d !== path.dirname(d); d = path.dirname(d))
  if (fs.existsSync(path.join(d, 'BUILD-LEDGER.md')) && fs.existsSync(path.join(d, 'CLAUDE.md'))) return d;
  throw new Error('Cannot find Versions/ above ' + __dirname); })();

class WrapperExit {
  constructor(code) { this.code = code; }
}

function lastCount(output) {
  const matches = [...String(output).matchAll(/(?:COMBINED )?(\d+)\s*\/\s*(\d+)\s+(?:checks|assertions|tests)\s+passed/g)];
  const match = matches.at(-1);
  return match ? {passed: Number(match[1]), total: Number(match[2])} : null;
}

function createRunner({launch = spawnSync, listOnly = false, progress = () => {}} = {}) {
  const leaves = [], wrappers = [], wrapperErrors = [], stack = [];
  let leafFailures = 0;

  function execute(file, args = [], options = {}) {
    const cwd = path.resolve(options.cwd || process.cwd());
    file = path.resolve(cwd, file);
    const env = {...(options.env || process.env)};
    if (stack.includes(file)) throw new Error('Cyclic suite runner: ' + file);
    if (stack.length >= 200) throw new Error('Suite wrapper depth exceeds 200');
    stack.push(file);
    wrappers.push({file, cwd, depth: stack.length});
    let stdout = '', stderr = '', exitCode = 0, exported = {};
    const stdoutStream = new Writable({write(chunk, encoding, done) { stdout += chunk.toString(); done(); }});
    const stderrStream = new Writable({write(chunk, encoding, done) { stderr += chunk.toString(); done(); }});
    const virtualProcess = {
      argv: [process.execPath, file, ...args], execPath: process.execPath,
      env, platform: process.platform, arch: process.arch,
      cwd: () => cwd, stdout: stdoutStream, stderr: stderrStream,
      get exitCode() { return exitCode; },
      set exitCode(value) { exitCode = Number(value) || 0; },
      exit(code) { throw new WrapperExit(code == null ? exitCode : Number(code)); }
    };
    const virtualPath = {...path, resolve: (...parts) => path.resolve(cwd, ...parts)};

    function spawn(command, childArgs, childOptions = {}) {
      if (command !== process.execPath || !Array.isArray(childArgs) || !childArgs.length) {
        throw new Error('Unsupported suite launch; expected Node and a script path');
      }
      const effectiveOptions = {...childOptions,
        cwd: path.resolve(cwd, childOptions.cwd || '.'),
        env: childOptions.env || env};
      const child = path.resolve(effectiveOptions.cwd, childArgs[0]);
      // A01: Release 8c's retained wrapper is reached as a child here, so it is flattened like current-suite-runner.js.
      if (['current-suite-runner.js', 'retained-suite-runner.js'].includes(path.basename(child))) {
        return execute(child, childArgs.slice(1), effectiveOptions);
      }
      const leaf = {file: child, args: childArgs.slice(1), cwd: effectiveOptions.cwd,
        timeout: effectiveOptions.timeout, maxBuffer: effectiveOptions.maxBuffer};
      leaves.push(leaf);
      if (listOnly) {
        if (!fs.existsSync(child)) wrapperErrors.push('Missing leaf harness: ' + child);
        return {status: 0, signal: null, stdout: '', stderr: '', output: [null, '', '']};
      }
      progress({event: 'start', index: leaves.length, ...leaf});
      const started = Date.now();
      let result;
      try { result = launch(command, [child, ...childArgs.slice(1)], effectiveOptions); }
      catch (error) { result = {status: null, signal: null, error, stdout: '', stderr: String(error)}; }
      const output = String(result.stdout || '') + String(result.stderr || '');
      const count = lastCount(output);
      leaf.passed = count && count.passed;
      leaf.total = count && count.total;
      leaf.status = result.status;
      leaf.elapsedMs = Date.now() - started;
      leaf.pass = result.status === 0 && !result.error && !!count && count.total > 0 && count.passed === count.total;
      leaf.failIds = [...output.matchAll(/^FAIL (\S+)/gm)].map(m => m[1]);
      leaf.error = !!result.error;
      if (!leaf.pass) leafFailures++;
      progress({event: 'end', index: leaves.length, ...leaf, error: result.error && String(result.error)});
      return result;
    }

    function virtualRequire(name) {
      if (name === 'path' || name === 'node:path') return virtualPath;
      if (name === 'fs' || name === 'node:fs') return fs;
      if (name === 'child_process' || name === 'node:child_process') return {spawnSync: spawn};
      throw new Error('Unexpected module in suite wrapper: ' + name);
    }

    try {
      const sandbox = {require: virtualRequire, process: virtualProcess,
        console: new Console({stdout: stdoutStream, stderr: stderrStream}),
        __filename: file, __dirname: path.dirname(file), module: {exports: {}}, exports: {}};
      vm.runInNewContext(fs.readFileSync(file, 'utf8'), sandbox, {filename: file});
      exported = sandbox.module.exports;
    } catch (error) {
      if (error instanceof WrapperExit) exitCode = error.code;
      else {
        wrapperErrors.push(file + ': ' + String(error));
        stderr += (error.stack || String(error)) + '\n'; exitCode = 1;
      }
    } finally {
      stack.pop();
    }
    return {exports: exported, status: exitCode, signal: null, stdout, stderr, output: [null, stdout, stderr]};
  }

  return {execute, leaves, wrappers, wrapperErrors, get leafFailures() { return leafFailures; }};
}

// The owner's ruling of 8 December 2026 ("Go with your recommendation"): Phase 14.1's (Part K) keystroke-timing check
// F141-UI-KEYSTROKE-UNDER-50MS may fail in these full passes, because group 4 as live fails it too and group 5 does not
// slow it (KEYSTROKE-UNDER-LOAD-INVESTIGATION.md). Only that check, only in that harness, at exactly 43/44, with the
// harness's own exit 1 and no other failure anywhere: every other check in the suite must pass. The check is unchanged,
// and a pass that includes it passes as before.
// Release 15b B19.1 (9 December 2026): the allowance is carried to the --retained run ONLY, which is group 5 as live
// (616f88cb), the build the ruling was given for. The candidate is B19.1, the keystroke fix, and must pass the check:
// runSuite() consults allowedFailureOnly() only when it is called with allowFailure true (main(): --retained).
const ALLOWED_FAILURE = {file: path.resolve(VERSIONS, 'PART K — Phase 14.1 Search Facets/qa/facets-harness.js'),
  id: 'F141-UI-KEYSTROKE-UNDER-50MS', passed: 43, total: 44};
function allowedFailureOnly(leaves) {
  const failed = leaves.filter(leaf => !leaf.pass);
  if (failed.length !== 1) return null;
  const [leaf] = failed;
  return leaf.file === ALLOWED_FAILURE.file && leaf.status === 1 && !leaf.error && leaf.passed === ALLOWED_FAILURE.passed &&
    leaf.total === ALLOWED_FAILURE.total && JSON.stringify(leaf.failIds) === JSON.stringify([ALLOWED_FAILURE.id]) ? leaf : null;
}

function runSuite({entry, sheet, expected, cwd = process.cwd(), env = process.env,
  launch = spawnSync, listOnly = false, progress, allowFailure = false} = {}) {
  if (!Number.isInteger(expected) || expected <= 0) throw new Error('A positive expected total is required');
  const runner = createRunner({launch, listOnly, progress});
  const run = runner.execute(entry, [path.resolve(cwd, sheet)], {cwd, env});
  const output = run.stdout + run.stderr;
  const count = lastCount(output);
  const leafTotal = runner.leaves.reduce((total, leaf) => total + (leaf.total || 0), 0);
  const changed = run.exports?.changedHarnesses || {};
  const allowed = listOnly || !allowFailure ? null : allowedFailureOnly(runner.leaves);
  const changedPass = Object.entries(changed).every(([file, expectedCount]) => {
    const matches = runner.leaves.filter(leaf => leaf.file === path.resolve(VERSIONS, file));
    return matches.length === 1 && matches[0].total === expectedCount && (matches[0].pass || matches[0] === allowed);
  });
  const strictPass = changedPass && !listOnly && run.status === 0 && runner.leafFailures === 0 && !runner.wrapperErrors.length && !!count &&
    count.total === expected && count.passed === expected && leafTotal === expected;
  // With the one allowed failure the wrappers above it exit 1, as they must; everything else is held to the same rules.
  const allowedPass = !!allowed && changedPass && run.status === 1 && runner.leafFailures === 1 && !runner.wrapperErrors.length &&
    !!count && count.total === expected && count.passed === expected - 1 && leafTotal === expected;
  return {run, output, count, leafTotal, pass: strictPass || allowedPass, leaves: runner.leaves, wrappers: runner.wrappers,
    leafFailures: runner.leafFailures, wrapperErrors: runner.wrapperErrors,
    allowedFailure: !strictPass && allowedPass ? {file: path.relative(VERSIONS, allowed.file).split(path.sep).join('/'), id: ALLOWED_FAILURE.id} : null};
}

function reusableResult(saved, fingerprint, invocation) {
  if (!saved || !saved.result) return false;
  const output = (saved.result.stdout || '') + (saved.result.stderr || '');
  const count = lastCount(output);
  return saved.fingerprint === fingerprint && JSON.stringify(saved.invocation) === JSON.stringify(invocation) &&
    saved.result.status === 0 && !saved.result.error && !/^FAIL /m.test(output) &&
    !!count && count.total > 0 && count.passed === count.total;
}

// Phase 14.2's test-only 60-second navigation allowance, preloaded into every leaf.
const NAVIGATION_BUDGET = path.resolve(VERSIONS, 'PART K — Phase 14.2 Kata and Kiho References/qa/navigation-budget.cjs');
// Release 5a.2's test switch, preloaded into every leaf: the splash leaves as soon as the sheet is ready and lets taps
// through, as in 5a, instead of staying 5 s and taking taps. The splash harness tests both behaviours itself.
const SPLASH_FAST = path.resolve(VERSIONS, 'Part F — Cross-Platform Delivery/PART F — Phase 0.6.2 Splash Screen/qa/splash-fast.cjs');

function main(argv) {
  const sheet = argv.find(arg => !arg.startsWith('--'));
  if (!sheet || argv.filter(arg => !arg.startsWith('--')).length !== 1 ||
      argv.some(arg => arg.startsWith('--') && !['--retained', '--list'].includes(arg))) {
    console.error('usage: node flat-suite-runner.js <sheet.html> [--retained] [--list]');
    return 2;
  }
  const retained = argv.includes('--retained'), listOnly = argv.includes('--list');
  const entry = retained ? path.resolve(__dirname, 'retained-suite-runner.js')
    : path.resolve(__dirname, 'current-suite-runner.js');
  const expected = retained ? 8384 : 8532;
  // Fresh execution only. Fingerprints label evidence; prior outputs are never reused.
  const hash = value => crypto.createHash('sha256').update(value).digest('hex');
  const repo = path.dirname(VERSIONS);
  const git = args => {
    const r = spawnSync('git', args, {cwd: repo, encoding: 'utf8', maxBuffer: 64*1024*1024});
    if (r.status !== 0 || r.error) throw Error('Cannot fingerprint test inputs: ' + r.stderr);
    return r.stdout;
  };
  const ownInputs = fs.readdirSync(__dirname).filter(n => /\.(?:js|cjs|py)$/.test(n) || n === 'expected-pages.json')
    .sort().map(n => [n, hash(fs.readFileSync(path.join(__dirname, n)))]);
  const runtimeEnv = Object.keys(process.env).filter(k => /^(?:L5R_|PLAYWRIGHT_|NODE_|TZ$|LANG$)/.test(k))
    .sort().map(k => [k, process.env[k]]);
  const fingerprint = hash(JSON.stringify([hash(fs.readFileSync(path.resolve(sheet))), process.version,
    require('playwright/package.json').version, git(['rev-parse','HEAD']), git(['diff','--binary','HEAD']), ownInputs, runtimeEnv]));
  const cacheDir = path.join(process.env.L5R_QA_RUN_DIR || path.join(__dirname, 'final'), retained ? 'retained-leaves' : 'candidate-leaves');
  let leafIndex = 0, reused = 0, executed = 0;
  function launch(command, args, options) {
    const ordinal = String(++leafIndex).padStart(3, '0');
    const invocation = {command, args:args.map(a => a === path.resolve(sheet) ? '<sheet-bytes>' : a),
      cwd: options.cwd, timeout:options.timeout, maxBuffer:options.maxBuffer};
    const cacheFile = path.join(cacheDir, ordinal + '.json');
    executed++;
    const result = spawnSync(command, ['--require', NAVIGATION_BUDGET, '--require', SPLASH_FAST, ...args], options);
    const saved = {fingerprint, invocation, checkedUtc:new Date().toISOString(),
      result:{status:result.status, signal:result.signal, stdout:result.stdout || '', stderr:result.stderr || '',
        ...(result.error ? {error:String(result.error)} : {})}};
    fs.mkdirSync(cacheDir, {recursive:true});
    const data = JSON.stringify(saved, null, 2) + '\n';
    fs.writeFileSync(path.join(cacheDir, ordinal + '-attempt-' + Date.now() + '.json'), data);
    fs.writeFileSync(cacheFile, data);
    return result;
  }
  const result = runSuite({entry, sheet, expected, listOnly, launch, allowFailure: false, progress(event) {
    const relative = path.relative(VERSIONS, event.file);
    if (event.event === 'start') console.error('FLAT START ' + event.index + ' ' + relative);
    else console.error('FLAT END ' + event.index + ' ' + (event.pass ? 'PASS ' : 'FAIL ') +
      event.passed + '/' + event.total + ' ' + event.elapsedMs + 'ms' + (event.error ? ' ' + event.error : ''));
  }});
  if (listOnly) {
    console.log(JSON.stringify({mode: 'invocation-list-only', expected, wrapperCount: result.wrappers.length,
      maxWrapperDepth: Math.max(...result.wrappers.map(item => item.depth)),
      wrapperErrors: result.wrapperErrors, leaves: result.leaves}, null, 2));
    return result.wrapperErrors.length ? 1 : 0;
  }
  process.stdout.write(result.output);
  console.log('FLAT_SUITE_RESULT=' + JSON.stringify({expected, ...result.count, leafTotal: result.leafTotal,
    wrapperCount: result.wrappers.length, leafCount: result.leaves.length,
    leafFailures: result.leafFailures, reused, executed, fingerprint, navigationTimeoutMs:60000, pass: result.pass,
    allowedFailure: result.allowedFailure}));
  return result.pass ? 0 : 1;
}

module.exports = {createRunner, lastCount, runSuite, reusableResult, main, allowedFailureOnly, ALLOWED_FAILURE};
if (require.main === module) process.exitCode = main(process.argv.slice(2));
