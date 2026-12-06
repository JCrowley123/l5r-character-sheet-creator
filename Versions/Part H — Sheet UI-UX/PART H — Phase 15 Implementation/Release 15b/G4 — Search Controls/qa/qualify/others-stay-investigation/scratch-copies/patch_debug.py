from pathlib import Path
B = Path(r'C:\Users\jcrow\l5r-character-sheet-creator\.claude\worktrees\affectionate-chebyshev-7353d2\Versions\Part H — Sheet UI-UX\PART H — Phase 15 Implementation\Release 15b\B18.2 — The i at the End of Its Row\qa')
p = Path(r'C:\Users\jcrow\AppData\Local\Temp\claude\s\120938331254\scratchpad\ie-debug.cjs')
s = p.read_text(encoding='utf-8')
s = s.replace("require('./expected-checks.json')", "require(" + repr(str(B / 'expected-checks.json')) + ")")
s = s.replace("require('../../B18 — One Name per Button Job/qa/inventory/fixtures.cjs')",
              "require(" + repr(str(B.parent.parent / 'B18 — One Name per Button Job/qa/inventory/fixtures.cjs')) + ")")
old = """            window.IEH.restAt = on ? s : null; return steady; }, null, {polling: 'raf'});"""
new = """            window.__dbgCalls = (window.__dbgCalls || 0) + 1; window.__dbgLast = {on, s, restAt: window.IEH.restAt, label: window.__L5R_CAROUSEL__.getActiveTab().label, pl: p.getBoundingClientRect().left, tl: t.getBoundingClientRect().left};
            window.IEH.restAt = on ? s : null; return steady; }, null, {polling: 'raf', timeout: 5000}).catch(async e => { console.log('DEBUG timeout ' + JSON.stringify(await page.evaluate(() => ({calls: window.__dbgCalls, last: window.__dbgLast})))); throw e; });
          console.log('DEBUG rested ' + JSON.stringify(await page.evaluate(() => ({calls: window.__dbgCalls, last: window.__dbgLast}))));"""
assert s.count(old) == 1
s = s.replace(old, new)
p.write_text(s, encoding='utf-8')
print('patched')
