'use strict';
// Phase 16 (Part H), release 16a device round (10 December 2026): pictures and measurements for the board of the three
// fixes the owner asked for after the round, before anything is built:
//   1. the Armor TN shield (16.1), larger and wider for two digits;
//   2. long names in the header (16.1): shrink to about three-quarters, Save into the ⋯ menu, both, wrap, own line;
//   3. Save into the ⋯ menu (revises Phase 12.8 (Part K)), and how a first blank sheet is kept;
//   4. the 16.8 "Always on" line, which today sits inside the Initiative row and squeezes its box.
// Nothing here edits an application file: the 16a build (16.1 to 16.8) is opened from the file and every "after" is
// drawn in the test browser only, by the CSS and DOM changes below.   run.sh fixes.cjs <out folder>
const M = require('./common.cjs');
const out = M.path.resolve(process.argv[2] || 'out'); M.fs.mkdirSync(out, {recursive: true});
const KAKITA = M.path.join(M.V, 'Part H — Sheet UI-UX', 'PART H — Phase 16 Stats Header', 'qa', 'device', 'P16 Kakita Bushi (Initiative).json');
const R = {source_sha256: M.sha, source_bytes: M.bytes, captured_utc: new Date().toISOString(), errors: [], measured: {}};

// ---- The "after" drawings ----
const CSS = `
/* Card 1: the shield, larger, and wider when the number has two digits (the outline stretches; its line keeps its weight). */
html body.fx-shield.sh161-on .sh161-shield{width:26px;height:29px;font-size:14.5px;padding-bottom:2px;box-sizing:border-box}
html body.fx-shield.sh161-on .sh161-shield.fx-two{width:33px}
html body.fx-shield.sh161-on .sh161-shield svg path{vector-effect:non-scaling-stroke}
/* Card 2 and 3: Save leaves the header. */
html body.fx-nosave #pm128Actions #btnSave{display:none!important}
/* Card 2: wrap onto two lines. */
html body.fx-wrap.sh161-on.car-active #headerName{white-space:normal;text-overflow:clip;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-height:1.12}
/* Card 2: the name on its own line, the buttons under it on the right. */
html body.fx-ownline.sh161-on.car-active .car-topbar .titlebar{flex-wrap:wrap;justify-content:flex-end;row-gap:6px}
html body.fx-ownline.sh161-on.car-active .car-topbar .titlebar > div:first-child{flex:1 1 100%}
/* Card 3: Save as the menu's first item, drawn like the others. */
html body.fx-nosave #fxMenuSave{display:block}
/* Card 4: the line under the row, one bonus per line. */
.fx-ib{margin:6px 0 2px;font-size:.82rem;line-height:1.35;color:var(--ink-soft)}
.fx-ib .fx-k{display:block;font-size:.68rem;letter-spacing:.12em;text-transform:uppercase;margin-bottom:2px}
.fx-ib ul{margin:0;padding:0;list-style:none}
.fx-ib li{margin:0 0 2px}
.fx-ib b{font-weight:600;color:var(--ink)}
`;
async function prep(p) {
  await p.addStyleTag({content: CSS});
}
// Card 1: mark two-digit shields, and stretch the outline sideways (the drawing keeps its shape otherwise).
async function shield(p, on) {
  await p.evaluate(on => {
    document.body.classList.toggle('fx-shield', on);
    document.querySelectorAll('.sh161-shield').forEach(s => {
      const svg = s.querySelector('svg');
      if (svg) { if (on) svg.setAttribute('preserveAspectRatio', 'none'); else svg.removeAttribute('preserveAspectRatio'); }
      s.classList.toggle('fx-two', on && s.textContent.trim().length >= 2);
    });
  }, on);
  await M.settle(p);
}
async function setTN(p, v) {
  await p.evaluate(v => {
    document.querySelectorAll('.sh161-shield').forEach(s => {
      const t = [...s.childNodes].find(n => n.nodeType === 3 && n.textContent.trim()) || s.querySelector('.sh161-tn') || s.lastChild;
      t.textContent = String(v);
      s.classList.toggle('fx-two', document.body.classList.contains('fx-shield') && String(v).length >= 2);
    });
  }, v);
  await M.settle(p);
}
// Card 2: the name shrinks, in half-pixel steps, until it fits or reaches three-quarters of its size.
async function fit(p, on) {
  return p.evaluate(on => {
    const n = document.getElementById('headerName');
    n.style.fontSize = '';
    if (!on) return parseFloat(getComputedStyle(n).fontSize);
    const full = parseFloat(getComputedStyle(n).fontSize), floor = full * 0.75;
    let s = full;
    while (n.scrollWidth > n.clientWidth + 0.5 && s - 0.5 >= floor - 0.01) { s -= 0.5; n.style.fontSize = s + 'px'; }
    return s;
  }, on);
}
async function setName(p, name) {
  await M.mode(p, 'manage');
  await p.evaluate(name => {
    const f = document.getElementById('f_name'); f.value = name;
    f.dispatchEvent(new Event('input', {bubbles: true})); f.dispatchEvent(new Event('change', {bubbles: true}));
    // Away from the Identity tab the name field's own listener does not redraw the header, so the header is given the name
    // the way a load does (120-persistence.js sets #headerName from f_name).
    document.getElementById('headerName').textContent = name;
  }, name);
  await M.wait(150); await M.mode(p, 'play'); await quiet(p);
}
// The import's own status line ("Imported … Save to keep it …") clears itself after 3.5 s; it is cleared at once here so
// every picture and height is of the header alone.
async function quiet(p) { await p.evaluate(() => { const s = document.getElementById('statusMsg'); if (s) s.textContent = ''; }); await M.settle(p); }
const LAYOUTS = {now: [], shrink: [], save: ['fx-nosave'], blend: ['fx-nosave'], wrap: ['fx-wrap'], ownline: ['fx-ownline']};
async function layout(p, key) {
  await p.evaluate(cls => {
    document.body.classList.remove('fx-nosave', 'fx-wrap', 'fx-ownline');
    cls.forEach(c => document.body.classList.add(c));
  }, LAYOUTS[key]);
  await M.settle(p);
  return fit(p, key === 'shrink' || key === 'blend');
}
// What the name shows: whole or cut, its size, its lines, and how wide its place is.
async function nameState(p) {
  return p.evaluate(() => {
    const n = document.getElementById('headerName'), cs = getComputedStyle(n), r = n.getBoundingClientRect();
    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2;
    const lines = Math.round(r.height / lh);
    let cut; if (cs.webkitLineClamp && cs.webkitLineClamp !== 'none') { n.style.webkitLineClamp = 'unset'; n.style.display = 'block'; const need = Math.round(n.getBoundingClientRect().height / lh); n.style.webkitLineClamp = ''; n.style.display = ''; cut = need > 2; } else cut = n.scrollWidth > n.clientWidth + 0.5;
    const top = document.getElementById('carTopbar').getBoundingClientRect();
    return {font: Math.round(parseFloat(cs.fontSize) * 100) / 100, width: Math.round(n.clientWidth), lines, cut, topbar: Math.round(top.height)};
  });
}
// How many letters of an ordinary name fit on one line in the name's place, at full size and at three-quarters.
async function letters(p) {
  return p.evaluate(() => {
    const n = document.getElementById('headerName'), cs = getComputedStyle(n);
    const probe = document.createElement('span');
    probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;left:-9999px;top:0';
    probe.style.fontFamily = cs.fontFamily; probe.style.fontWeight = cs.fontWeight; probe.style.letterSpacing = cs.letterSpacing;
    document.body.appendChild(probe);
    const text = 'Hida Yakamo no Kazuhiro Kakita Toshimoko Bayushi Kachiko';
    const fits = size => { probe.style.fontSize = size + 'px'; let k = 0; while (k < text.length) { probe.textContent = text.slice(0, k + 1); if (probe.getBoundingClientRect().width > n.clientWidth) break; k++; } return k; };
    const full = parseFloat(getComputedStyle(n).fontSize) || 17.92;
    const base = 17.92;
    const res = {width: Math.round(n.clientWidth), full: fits(base), small: fits(base * 0.75)};
    probe.remove(); void full; return res;
  });
}
async function shot(p, file, box, pad = 0) {
  const vp = p.viewportSize();
  const clip = {x: Math.max(0, box.x - pad), y: Math.max(0, box.y - pad), width: Math.min(vp.width, box.width + 2 * pad), height: box.height + 2 * pad};
  if (clip.x + clip.width > vp.width) clip.width = vp.width - clip.x;
  await p.screenshot({path: M.path.join(out, file + '.png'), clip});
}
const rect = (p, sel) => p.evaluate(sel => { const r = document.querySelector(sel).getBoundingClientRect(); return {x: r.x, y: r.y, width: r.width, height: r.height}; }, sel);
async function topbar(p, file) { await p.evaluate(() => window.scrollTo(0, 0)); await M.settle(p); const r = await rect(p, '#carTopbar'); await shot(p, file, {x: 0, y: r.y, width: p.viewportSize().width, height: r.height}); }

(async () => {
  const b = await M.chromium.launch();
  try {
    // ---------- Card 1: the shield ----------
    for (const phone of [true, false]) {
      const dev = phone ? 'phone' : 'laptop', m = R.measured[dev] = R.measured[dev] || {};
      const {c, p} = await M.open(b, phone, 'dense'); await prep(p);
      await M.mode(p, 'play'); await M.tab(p, 'Skills'); await quiet(p);
      m.tnNow = await p.evaluate(() => document.querySelector('.sh161-shield').textContent.trim());
      m.shield = {};
      for (const on of [false, true]) {
        await shield(p, on);
        const k = on ? 'after' : 'now';
        m.shield[k] = {topbar: (await nameState(p)).topbar, tn: {}};
        for (const v of [7, 15, 20, 45]) {
          await setTN(p, v);
          const cell = await p.evaluate(() => { const s = document.querySelector('.sh161-shield'); const cellEl = s.closest('[data-stat]') || s.parentElement.parentElement; const r = cellEl.getBoundingClientRect(), q = s.getBoundingClientRect(), t = document.createRange(); const node = s.querySelector('.sh161-tn'); t.selectNodeContents(node); const w = t.getBoundingClientRect();
            return {cell: {x: r.x, y: r.y, width: r.width, height: r.height}, shield: {w: Math.round(q.width * 10) / 10, h: Math.round(q.height * 10) / 10}, digits: Math.round(w.width * 10) / 10}; });
          m.shield[k].tn[v] = {shield: cell.shield, digits: cell.digits, room: Math.round((cell.shield.w - cell.digits) * 10) / 10};
          if (phone) await shot(p, `shield-${k}-${v}`, cell.cell, 4);
        }
        await setTN(p, m.tnNow);
        await topbar(p, `shield-${k}-${dev}`);
      }
      await c.close();
    }
    // ---------- Card 2 and 3: names and Save ----------
    for (const phone of [true, false]) {
      const dev = phone ? 'phone' : 'laptop', m = R.measured[dev];
      const {c, p} = await M.open(b, phone, 'dense'); await prep(p);
      await M.mode(p, 'play'); await M.tab(p, 'Skills'); await quiet(p);
      m.names = {}; m.letters = {};
      for (const key of Object.keys(LAYOUTS)) {
        m.names[key] = {};
        for (const [i, name] of ['Doji Ayame', 'Bayushi Kachiko', 'Kakita Toshimoko', 'Hida Yakamo no Kazuhiro'].entries()) {
          await setName(p, name); await layout(p, key);
          m.names[key][name] = await nameState(p);
          if (phone && (i === 2 || i === 3)) await topbar(p, `name-${key}-${i}`);
        }
        await setName(p, 'Kakita Toshimoko'); await layout(p, key);
        m.letters[key] = await letters(p);
      }
      // Card 3: the ⋯ menu, today and with Save as its first item.
      await setName(p, 'Kakita Toshimoko');
      for (const key of ['now', 'blend']) {
        await layout(p, key);
        await p.evaluate(on => {
          let s = document.getElementById('fxMenuSave');
          const menu = document.getElementById('pm128Menu'), first = document.getElementById('btnPrint');
          if (on && !s) { s = first.cloneNode(true); s.id = 'fxMenuSave'; s.textContent = 'Save'; s.removeAttribute('hidden'); menu.insertBefore(s, menu.firstChild); }
          if (!on && s) s.remove();
        }, key === 'blend');
        await p.evaluate(() => window.__L5R_TEST__.MODES128 ? window.__L5R_TEST__.MODES128.open() : document.getElementById('pm128More').click());
        await M.settle(p);
        const menuItems = await p.evaluate(() => [...document.getElementById('pm128Menu').children].filter(e => getComputedStyle(e).display !== 'none').map(e => e.textContent.trim()));
        m['menu_' + key] = menuItems;
        const mr = await rect(p, '#pm128Menu'), tr = await rect(p, '#carTopbar');
        const vw = p.viewportSize().width;
        await shot(p, `menu-${key}-${dev}`, phone ? {x: 0, y: tr.y, width: vw, height: mr.y + mr.height - tr.y + 8} : {x: vw - 640, y: tr.y, width: 640, height: mr.y + mr.height - tr.y + 8});
        await p.evaluate(() => window.__L5R_TEST__.MODES128 ? window.__L5R_TEST__.MODES128.close() : document.getElementById('pm128More').click());
        await M.settle(p);
        if (!phone) await topbar(p, `name-${key}-laptop`);
      }
      await c.close();
    }
    // Card 3: a first-time user, with no characters saved, types a name on the blank sheet: is anything kept?
    {
      const {c, p} = await M.open(b, true, null);
      const before = await p.evaluate(() => ({stored: Object.keys(localStorage).length, characters: (window.__L5R_TEST__.CL11 && window.__L5R_TEST__.CL11.list ? window.__L5R_TEST__.CL11.list().length : null),
        listShown: !!document.getElementById('cl11View') && getComputedStyle(document.getElementById('cl11View')).display !== 'none'}));
      await M.mode(p, 'manage'); await M.tab(p, 'Identity');
      await p.fill('#f_name', 'Doji Ayame'); await p.dispatchEvent('#f_name', 'input'); await p.dispatchEvent('#f_name', 'change');
      await M.wait(3000);
      const after = await p.evaluate(() => ({stored: Object.keys(localStorage).length}));
      R.measured.firstUse = {before, after};
      await c.close();
    }
    // ---------- Card 4: the 16.8 line ----------
    for (const phone of [true, false]) {
      const dev = phone ? 'phone' : 'laptop', m = R.measured[dev];
      const {c, p} = await M.open(b, phone, null); await prep(p);
      await p.locator('#fileImport').setInputFiles(KAKITA);
      await p.waitForFunction(() => document.getElementById('f_name').value === 'P16 Kakita Bushi (Initiative)'); await M.wait(500);
      await M.mode(p, 'play'); await M.tab(p, 'Combat'); await quiet(p);
      // The Initiative field sits in the Armor & TN card (<details id="armorTnDetails">, closed by default since Phase 1.6
      // (Part H)); it is opened as a tap on its heading would.
      await p.evaluate(() => { document.getElementById('armorTnDetails').open = true; }); await M.wait(300); await M.settle(p);
      R.measured[dev].ibCardOpen = await p.evaluate(() => { const f = document.getElementById('f_initiative'), r = f.getBoundingClientRect(); const e = document.elementFromPoint(r.x + 5, r.y + r.height / 2); return !!e && (e === f || f.contains(e)); });
      const state = () => p.evaluate(() => {
        const f = document.getElementById('f_initiative'), row = f.parentElement, l = document.getElementById('ib168Line'), d = document.getElementById('btnRollInitiative');
        return {box: Math.round(f.getBoundingClientRect().width), boxValue: f.value, row: Math.round(row.getBoundingClientRect().height), lineInRow: !!l && l.parentElement === row,
          line: l ? l.textContent : null, die: Math.round(d.getBoundingClientRect().width)};
      });
      // The Combat page scrolls inside the carousel: the Initiative field is brought to the middle at once, and the picture is
      // the union of its label, its row, the 16.8 line and the Initiative Score line under it.
      const area = async () => { await p.evaluate(() => document.getElementById('f_initiative').scrollIntoView({block: 'center', behavior: 'instant'}));
        await M.wait(700); await M.settle(p);
        return p.evaluate(() => { const f = document.getElementById('f_initiative'), row = f.parentElement;
          const els = [row.previousElementSibling, row, document.getElementById('ib168Line'), document.getElementById('is4535Line')].filter(Boolean);
          const rs = els.map(e => e.getBoundingClientRect()).filter(r => r.width && r.height);
          const x = Math.min(...rs.map(r => r.left)), y = Math.min(...rs.map(r => r.top)), rgt = Math.max(...rs.map(r => r.right)), btm = Math.max(...rs.map(r => r.bottom));
          return {x: x + scrollX, y: y + scrollY, width: rgt - x, height: btm - y}; }); };
      m.ib = {now: await state()}; m.ib.area = await area();
      await shot(p, `ib-now-${dev}`, await area(), 8);
      await p.evaluate(() => {
        const f = document.getElementById('f_initiative'), row = f.parentElement, l = document.getElementById('ib168Line');
        l.classList.add('fx-ib'); l.classList.remove('ib168-line');
        l.innerHTML = '<span class="fx-k">Always on</span><ul>' +
          '<li><b>Kakita Bushi Technique +6</b>: twice your Iaijutsu Rank (3), Core p.109</li>' +
          '<li><b>Polearms mastery +5</b>: Round 1, with a polearm listed, Core p.142</li></ul>';
        row.after(l);
      });
      await M.settle(p);
      m.ib.after = await state();
      await shot(p, `ib-after-${dev}`, await area(), 8);
      await c.close();
    }
  } catch (e) { R.errors.push(String(e && e.stack || e)); }
  await b.close();
  M.fs.writeFileSync(M.path.join(out, 'fixes.json'), JSON.stringify(R, null, 1) + '\n');
  console.log(JSON.stringify(R.measured, null, 1).slice(0, 6000));
  console.log('errors', R.errors.length ? R.errors : 'none');
})();
