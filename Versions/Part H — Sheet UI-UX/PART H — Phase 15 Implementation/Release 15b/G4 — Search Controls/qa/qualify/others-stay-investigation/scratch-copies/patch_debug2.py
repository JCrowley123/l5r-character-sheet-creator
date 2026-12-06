"""Scratch: a second debug copy of B18.2's harness (corrected form) whose rest() samples 120 timed frames instead of waiting,
then prints the runs of equal scrollLeft and the active page's offset from the track."""
from pathlib import Path
B = Path(r'C:\Users\jcrow\l5r-character-sheet-creator\.claude\worktrees\affectionate-chebyshev-7353d2\Versions\Part H — Sheet UI-UX\PART H — Phase 15 Implementation\Release 15b\B18.2 — The i at the End of Its Row\qa')
S = Path(r'C:\Users\jcrow\AppData\Local\Temp\claude\s\120938331254\scratchpad')
s = (B / 'info-row-end-harness.js').read_text(encoding='utf-8')
s = s.replace("require('./expected-checks.json')", "require(" + repr(str(B / 'expected-checks.json')) + ")")
s = s.replace("require('../../B18 — One Name per Button Job/qa/inventory/fixtures.cjs')",
              "require(" + repr(str(B.parent.parent / 'B18 — One Name per Button Job/qa/inventory/fixtures.cjs')) + ")")
start = s.index("        const rest = async () => {")
end = s.index("        const read = async () =>")
sampler = """        const rest = async () => {
          const r = await page.evaluate(() => new Promise(resolve => {
            const t = document.getElementById('carTrack'), C = window.__L5R_CAROUSEL__, t0 = performance.now(), out = [];
            const one = () => { const p = C.getActiveTab().panel; out.push([Math.round(performance.now() - t0), t.scrollLeft, Math.round((p.getBoundingClientRect().left - t.getBoundingClientRect().left) * 10) / 10]);
              if (out.length < 120) requestAnimationFrame(one); else resolve({label: C.getActiveTab().label, out}); };
            requestAnimationFrame(one); }));
          const runs = []; for (const [ms, sl, off] of r.out) { const x = runs[runs.length - 1]; if (x && x[0] === sl && x[1] === off) { x[3] = ms; x[4]++; } else runs.push([sl, off, ms, ms, 1]); }
          console.log('SAMPLE ' + r.label + ' mark=' + (await page.evaluate(() => document.body.classList.contains('ie15-on'))) + ' runs [scrollLeft, offset, from ms, to ms, frames] ' + JSON.stringify(runs));
        };
"""
s = s[:start] + sampler + s[end:]
(S / 'ie-debug2.cjs').write_text(s, encoding='utf-8')
print('written')
