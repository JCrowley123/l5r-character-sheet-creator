'use strict';
// Phase 16 (Part H), the stats header: the checks of units 16.1-16.10, one section per unit. Each unit's own harness
// (<unit>/qa/*-harness.cjs) runs its section and pins its check ids (<unit>/qa/expected-checks.json).
//   node <unit harness> [sheet.html]     default: the Phase 0 build
// Opens the sheet from disk with the dense test character (Release 15a A03's fixture, a Kuni Shugenja) through the
// sheet's own Import; phone 390 x 844 and laptop 1440 x 1000. Read only: writes nothing to the tree.
// A check marked "guard" must pass with the unit removed as well (qa/build/without-each.py).
const L = require('./lib.cjs');
const {fs, path, chromium, settle, wait, tab, mode, open} = L;

const T = p => p.evaluate(() => Object.keys(window.__L5R_TEST__ || {}));
// A save check waits for the save itself, up to 10 seconds, and never less than its earlier fixed wait (`min` ms).
// Qualification correction 2, 11 December 2026, was the owner's choice ("Wait for the save"): at CPU x4 a save that a
// 1.2-second timer starts can begin more than 2 seconds later. `fn(arg)` runs in the page and says the save is there.
// The check that follows still decides pass or fail exactly as before. Checks that something is NOT saved keep their
// fixed waits.
const untilSaved = (p, min, fn, arg) => Promise.all([wait(min),
  p.waitForFunction(fn, arg, {timeout: 10000, polling: 100}).then(() => true, () => false)]);
const clearStatus = p => p.evaluate(() => { const s = document.getElementById('statusMsg'); if (s) s.textContent = ''; });
const setWounds = (p, n) => p.evaluate(n => { const e = document.getElementById('f_woundsTaken'); e.value = String(n);
  e.dispatchEvent(new Event('input', {bubbles: true})); e.dispatchEvent(new Event('change', {bubbles: true})); }, n);
const fight = (p, on) => p.evaluate(on => { const t = document.getElementById('combatActiveToggle'); if (t.checked !== on) t.click(); }, on);
const cell = (p, stat) => p.evaluate(s => { const c = document.querySelector('.sh161-s[data-stat="' + s + '"]');
  return c ? {text: c.innerText.replace(/\s+/g, ' ').trim(), hidden: c.hidden, shown: c.getClientRects().length > 0} : null; }, stat);
const box = (p, sel) => p.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect();
  return {x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height), right: Math.round(b.right), bottom: Math.round(b.bottom)}; }, sel);
const shown = (p, sel) => p.evaluate(s => { const e = document.querySelector(s); return !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden'; }, sel);
const topbarH = p => p.evaluate(() => Math.round(document.getElementById('carTopbar').getBoundingClientRect().height));

const SECTIONS = {};

// ---------------- 16.1 — Your stats under your name ----------------
SECTIONS['16.1'] = async (b, sheet, check) => {
  for (const dev of ['phone', 'laptop']) {
    const D = dev.toUpperCase();
    const {c, p} = await open(b, dev === 'phone', sheet, 'dense'); await mode(p, 'play'); await clearStatus(p); await tab(p, 'Skills');
    check(`SH161-${D}-INSTALLED`, await p.evaluate(() => !!(window.__L5R_TEST__.SH161 && window.__L5R_TEST__.SH161.installed) && document.body.classList.contains('sh161-on')));
    const cells = await p.evaluate(() => [...document.querySelectorAll('#sh161Header .sh161-s')].filter(e => e.getClientRects().length).map(e => {
      const r = e.getBoundingClientRect(); return {stat: e.dataset.stat, x: Math.round(r.x), y: Math.round(r.y), fits: e.scrollWidth <= e.clientWidth + 1}; }));
    check(`SH161-${D}-FIVE-STATS`, cells.map(x => x.stat).join() === 'wounds,armor,initiative,void,slots' && cells.every(x => x.fits), cells);
    const vals = await p.evaluate(() => {
      const q = s => document.querySelector('.sh161-s[data-stat="' + s + '"]');
      const t = (s, sel) => (q(s).querySelector(sel || '.sh161-v') || {}).textContent;
      const T = window.__L5R_TEST__;
      return {wounds: t('wounds', '.sh161-level'), level: typeof T.getCurrentWoundLevelName === 'function' ? T.getCurrentWoundLevelName() : document.getElementById('woundSummaryLine').textContent.split(' — ')[0],
        armor: t('armor', '.sh161-tn'), tn: document.getElementById('f_currentTN').value, ini: t('initiative'), fi: document.getElementById('f_initiative').value,
        voidNum: t('void', '.sh161-num'), voidPts: document.getElementById('void_current').value + '/' + document.getElementById('ring_void').value,
        pips: q('void').querySelectorAll('.sh161-pips b').length, cardPips: document.querySelectorAll('#voidPips .void-pip').length,
        slots: t('slots', '.sh161-num')};
    });
    check(`SH161-${D}-VALUES`, vals.wounds === vals.level && vals.armor === vals.tn && vals.ini === vals.fi && vals.voidNum.indexOf(vals.voidPts) === 0 &&
      vals.pips === vals.cardPips && /^\d+ \/ \d+$/.test(vals.slots || ''), vals);
    if (dev === 'phone') {
      // Measured against Manage/Done, which stays in the name's row whether or not 16.10 has moved Save into the menu.
      const nb = await box(p, '#headerName'), sv = await box(p, '#pm12Toggle'), hd = await box(p, '#sh161Header'), tb = await box(p, '#carTopbar .titlebar');
      const ell = await p.evaluate(() => { const h = document.getElementById('headerName'); const s = getComputedStyle(h); return s.whiteSpace === 'nowrap' && s.textOverflow === 'ellipsis'; });
      check('SH161-PHONE-NAME-ONE-LINE', ell && Math.abs((nb.y + nb.h / 2) - (sv.y + sv.h / 2)) <= 8 && nb.h <= 30, {nb, sv});
      check('SH161-PHONE-UNDER-NAME-ROW', hd && tb && hd.y >= tb.bottom - 1, {hd, tb});
      const rows = [...new Set(cells.map(x => x.y))];
      check('SH161-PHONE-TWO-ROWS', rows.length === 2 && cells.slice(0, 3).every(x => x.y === cells[0].y) && cells[3].y === cells[4].y && cells[3].y > cells[0].y, cells);
      const h = await topbarH(p);
      check('SH161-PHONE-HEIGHT', h <= 144, h);
      // Device-round fix (card 2): a long name shrinks in half-pixel steps, never below 75%, and is cut only after that.
      // Which name needs shrinking depends on the room: 16.10 moves Save out of the row and widens it.
      const fitName = (name) => p.evaluate(async name => {
        const n = document.getElementById('headerName'); n.textContent = name;
        await new Promise(r => setTimeout(r, 150));
        const T = window.__L5R_TEST__.SH161, size = parseFloat(getComputedStyle(n).fontSize);
        const cut = n.scrollWidth > n.clientWidth + 0.5;
        const was = n.style.fontSize; n.style.fontSize = ''; const full = parseFloat(getComputedStyle(n).fontSize);
        n.style.fontSize = (size + 0.5) + 'px'; const biggerCut = n.scrollWidth > n.clientWidth + 0.5; n.style.fontSize = was;
        return {name, size, full, floor: full * T.NAME_FLOOR, cut, biggerCut, width: n.clientWidth, ell: getComputedStyle(n).textOverflow}; }, name);
      const roomy = await p.evaluate(() => !!(window.__L5R_TEST__.SV1610 && window.__L5R_TEST__.SV1610.installed));
      const short = await fitName('Doji Ayame');
      check('SH161-PHONE-SHORT-NAME-FULL-SIZE', short.size === short.full && !short.cut, short);
      const mid = await fitName(roomy ? 'Hida Yakamo no Kazuhiro' : 'Kakita Toshimoko');
      check('SH161-PHONE-LONG-NAME-SHRINKS', mid.size < mid.full && mid.size >= mid.floor - 0.01 && !mid.cut && mid.biggerCut, mid);
      const huge = await fitName('Kakita Toshimoko no Doji Hayaku Yasurugi Hiroshi');
      check('SH161-PHONE-LONGEST-NAME-CUT-AT-75', Math.abs(huge.size - huge.floor) <= 0.5 && huge.size >= huge.floor - 0.01 && huge.cut && huge.ell === 'ellipsis', huge);
      // Refitted when its place changes width: a narrower phone shrinks the same name again.
      await fitName(roomy ? 'Hida Yakamo no Kazuhiro' : 'Kakita Toshimoko');
      await p.setViewportSize({width: 340, height: 844}); await wait(300);
      const narrow = await p.evaluate(() => ({size: parseFloat(getComputedStyle(document.getElementById('headerName')).fontSize)}));
      check('SH161-PHONE-NAME-REFITS-ON-RESIZE', narrow.size < mid.size, {mid: mid.size, narrow});
      await p.setViewportSize({width: 390, height: 844}); await wait(300);
      await p.evaluate(() => { document.getElementById('headerName').textContent = document.getElementById('f_name').value; });
    } else {
      const inRow = await p.evaluate(() => { const w = document.getElementById('sh161Header'); const tb = document.querySelector('#carTopbar .titlebar');
        return w.parentElement === tb && w.previousElementSibling === document.getElementById('headerName').parentElement; });
      const nb = await box(p, '#headerName'), hd = await box(p, '#sh161Header'), sv = await box(p, '#pm128Actions');
      check('SH161-LAPTOP-IN-NAME-ROW', inRow && hd.x > nb.right && hd.right < sv.x, {nb, hd, sv});
      const h = await topbarH(p);
      check('SH161-LAPTOP-HEIGHT', h <= 98, h);
    }
    // Device-round fix (card 1): a larger shield, wider for a two-digit Armor TN, the number with room on each side.
    const shield = () => p.evaluate(() => { const s = document.querySelector('.sh161-s[data-stat="armor"] .sh161-shield'), n = s.querySelector('.sh161-tn');
      const b = s.getBoundingClientRect(), g = s.querySelector('svg').getBoundingClientRect(), d = n.getBoundingClientRect();
      return {tn: n.textContent, w: Math.round(b.width), h: Math.round(b.height), svg: [Math.round(g.width), Math.round(g.height)], room: Math.round((b.width - d.width) * 10) / 10}; });
    const one = await shield();
    await p.evaluate(() => { const a = document.getElementById('f_armorTN'); a.dataset.was = a.value; a.value = '10'; a.dispatchEvent(new Event('input', {bubbles: true})); });
    await wait(250);
    const two = await shield();
    await p.evaluate(() => { const a = document.getElementById('f_armorTN'); a.value = a.dataset.was; a.dispatchEvent(new Event('input', {bubbles: true})); });
    await wait(250);
    const back = await shield();
    check(`SH161-${D}-SHIELD-ONE-DIGIT`, one.tn.length === 1 && one.w === 26 && one.h === 29 && one.svg.join() === '26,29' && one.room >= 12, one);
    check(`SH161-${D}-SHIELD-TWO-DIGITS`, two.tn.length === 2 && two.w === 33 && two.h === 29 && two.svg.join() === '33,29' && two.room >= 12, two);
    check(`SH161-${D}-SHIELD-NARROWS-AGAIN`, back.tn === one.tn && back.w === 26, back);
    await setWounds(p, 20); await wait(250);
    const hurt = await p.evaluate(() => { const v = document.querySelector('.sh161-s[data-stat="wounds"] .sh161-v');
      const segs = [...document.querySelectorAll('.sh161-track .sh161-seg')].map(s => s.className.replace('sh161-seg ', ''));
      const bar = [...document.querySelectorAll('#woundBar .wound-seg')].map(s => (/sev-\w+/.exec(s.className) || [''])[0] + (s.classList.contains('current') ? ' current' : ''));
      return {text: v.textContent, cls: v.classList.contains('sh161-hurt'), color: getComputedStyle(v).color, segs, bar}; });
    check(`SH161-${D}-HURT-RED`, hurt.text === 'Hurt' && hurt.cls && hurt.color === 'rgb(143, 46, 36)', hurt);
    check(`SH161-${D}-TRACK-COPIES-BAR`, hurt.segs.length === 8 && hurt.segs.join('|') === hurt.bar.join('|'), hurt);
    await tab(p, 'Rings & Traits');
    await p.evaluate(() => { const f = document.querySelector('#voidPips .void-pip.filled'); if (f) f.click(); }); await wait(250);
    const after = await p.evaluate(() => ({num: document.querySelector('.sh161-s[data-stat="void"] .sh161-num').textContent,
      want: document.getElementById('void_current').value + '/' + document.getElementById('ring_void').value,
      off: document.querySelectorAll('.sh161-s[data-stat="void"] .sh161-pips b.off').length, cardOff: document.querySelectorAll('#voidPips .void-pip:not(.filled)').length}));
    check(`SH161-${D}-VOID-FOLLOWS`, after.num.indexOf(after.want) === 0 && after.off === after.cardOff && after.off >= 1, after);
    check(`SH161-${D}-NO-SIDEWAYS-SCROLL`, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    if (dev === 'laptop') {
      await p.emulateMedia({media: 'print'});
      check('SH161-PRINT-HIDDEN', !(await shown(p, '#sh161Header')));
      await p.emulateMedia({media: 'screen'});
    }
    check(`SH161-${D}-NO-ERRORS`, p.errors.length === 0, p.errors);
    await c.close();
  }
  // A character who is not a caster: a new, blank sheet.
  const {c, p} = await open(b, true, sheet, null);
  await p.evaluate(() => { const o = document.getElementById('cl11Overlay') || document.querySelector('.cl11-overlay'); if (o && window.__L5R_TEST__.CL11 && window.__L5R_TEST__.CL11.close) window.__L5R_TEST__.CL11.close(); });
  const slots = await cell(p, 'slots');
  check('SH161-SLOTS-CASTERS-ONLY', !!slots && slots.hidden === true && !slots.shown, slots);
  await c.close();
};

// ---------------- 16.2 — Tap a stat to reach its card ----------------
SECTIONS['16.2'] = async (b, sheet, check) => {
  for (const dev of ['phone', 'laptop']) {
    const D = dev.toUpperCase();
    const {c, p} = await open(b, dev === 'phone', sheet, 'dense'); await mode(p, 'play'); await clearStatus(p);
    const roles = await p.evaluate(() => [...document.querySelectorAll('#sh161Header .sh161-s')].map(e => e.getAttribute('role') + ':' + e.tabIndex));
    check(`TS162-${D}-BUTTONS`, roles.length === 5 && roles.every(r => r === 'button:0'), roles);
    const routes = [['VOID', 'void', 'Rings & Traits', 'Void Points'], ['WOUNDS', 'wounds', 'Combat', 'Wounds'], ['ARMOR', 'armor', 'Combat', 'Armor'],
      ['INITIATIVE', 'initiative', 'Combat', 'Armor'], ['SLOTS', 'slots', 'Spell Slots', 'Spell Slots']];
    for (const [id, stat, page, focus] of routes) {
      await tab(p, 'Skills');
      await p.evaluate(() => { const d = document.getElementById('armorTnDetails'); if (d) d.open = false; if (document.activeElement) document.activeElement.blur(); });
      await p.locator(`.sh161-s[data-stat="${stat}"]`).click();
      // Phase 17 (Part H), unit 17.11 (release 17b), a declared conditional: with the Wounds window in the build, Wounds
      // opens that window over the page you are on (Skills here) instead of turning to Combat. Without 17.11 as before.
      if (stat === 'wounds' && await p.evaluate(() => !!(window.__L5R_TEST__.WD1711 && window.__L5R_TEST__.WD1711.installed))) {
        const on = await p.waitForFunction(() => getComputedStyle(document.getElementById('stanceInfoOverlay')).display !== 'none', null, {timeout: 6000}).then(() => true, () => false);
        const w = await p.evaluate(() => ({tab: window.__L5R_CAROUSEL__.getActiveTab().label, title: document.getElementById('stanceInfoTitle').textContent}));
        await p.evaluate(() => document.getElementById('stanceInfoClose').click());
        check(`TS162-${D}-${id}`, on && w.tab === 'Skills' && w.title === 'Wounds', w);
        continue;
      }
      await p.waitForFunction(pg => window.__L5R_CAROUSEL__.getActiveTab().label === pg, page, {timeout: 6000}).catch(() => {});
      await p.waitForFunction(() => document.activeElement && document.activeElement !== document.body && !document.activeElement.closest('#sh161Header'), null, {timeout: 6000}).catch(() => {});
      const r = await p.evaluate(() => { const a = document.activeElement; const t = window.__L5R_CAROUSEL__.getActiveTab();
        const ab = a.getBoundingClientRect(), pb = t.panel.getBoundingClientRect();
        return {tab: t.label, focus: (a.textContent || '').trim().slice(0, 30), inView: ab.top >= pb.top - 1 && ab.bottom <= pb.bottom + 1,
          open: document.getElementById('armorTnDetails').open, outline: getComputedStyle(a).outlineStyle}; });
      const ok = r.tab === page && r.focus.indexOf(focus) === 0 && r.inView && r.outline === 'none' && (stat === 'armor' || stat === 'initiative' ? r.open : true);
      check(`TS162-${D}-${id}`, ok, r);
    }
    await tab(p, 'Skills');
    await p.focus('.sh161-s[data-stat="void"]'); await p.keyboard.press('Enter');
    await p.waitForFunction(() => window.__L5R_CAROUSEL__.getActiveTab().label === 'Rings & Traits', null, {timeout: 6000}).catch(() => {});
    check(`TS162-${D}-KEYBOARD`, await p.evaluate(() => window.__L5R_CAROUSEL__.getActiveTab().label === 'Rings & Traits'));
    check(`TS162-${D}-NO-ERRORS`, p.errors.length === 0, p.errors);
    await c.close();
  }
};

// ---------------- 16.3 — Quick Access goes ----------------
SECTIONS['16.3'] = async (b, sheet, check) => {
  for (const dev of ['phone', 'laptop']) {
    const D = dev.toUpperCase();
    const {c, p} = await open(b, dev === 'phone', sheet, 'dense'); await mode(p, 'play');
    check(`QG163-${D}-BUTTON-GONE`, await p.evaluate(() => !!document.getElementById('quickAccessToggleBtn')) && !(await shown(p, '#quickAccessToggleBtn')));
    await p.evaluate(() => { if (typeof window.__L5R_TEST__.openQuickAccessPanel === 'function') window.__L5R_TEST__.openQuickAccessPanel();
      else { const b = document.getElementById('quickAccessToggleBtn'); if (b) b.click(); } }); await wait(200);
    check(`QG163-${D}-PANEL-GONE`, await p.evaluate(() => !!document.getElementById('quickAccessPanel')) && !(await shown(p, '#quickAccessPanel')));
    check(`QG163-${D}-DICE-STAYS`, await shown(p, '#floatingDiceBtn'));
    await setWounds(p, 20); await wait(250);
    const same = await p.evaluate(() => { const q = id => (document.getElementById(id) || {}).textContent || '';
      const h = s => (document.querySelector('.sh161-s[data-stat="' + s + '"] .sh161-v') || {}).textContent || '';
      return {qaWounds: q('qaWoundsValue'), hWounds: h('wounds'), qaTN: q('qaArmorTNValue'), hTN: h('armor'), qaIni: q('qaInitiativeValue'), hIni: h('initiative')}; });
    check(`QG163-${D}-HEADER-SHOWS-THE-SAME`, same.qaWounds.indexOf(same.hWounds) === 0 && same.qaTN.indexOf(same.hTN) === 0 && same.qaIni.indexOf(same.hIni) === 0 &&
      await shown(p, '#sh161Header'), same);
    check(`QG163-${D}-NO-ERRORS`, p.errors.length === 0, p.errors);
    await c.close();
  }
};

// ---------------- 16.4 — In a fight ----------------
SECTIONS['16.4'] = async (b, sheet, check) => {
  for (const dev of ['phone', 'laptop']) {
    const D = dev.toUpperCase();
    const {c, p} = await open(b, dev === 'phone', sheet, 'dense'); await mode(p, 'play'); await clearStatus(p);
    const h0 = await topbarH(p);
    check(`IF164-${D}-NOT-IN-A-FIGHT`, await p.evaluate(() => !!document.querySelector('.if164-fight')) && !(await shown(p, '.if164-fight')));
    await tab(p, 'Combat'); await fight(p, true); await wait(250);
    const on = await p.evaluate(() => (document.querySelector('.if164-fight') || {}).innerText || '');
    check(`IF164-${D}-IN-A-FIGHT`, await shown(p, '.if164-fight') && /^in a fight · round 1 · attack stance$/i.test(on.replace(/\s+/g, ' ').trim()), on);
    await p.evaluate(() => window.__L5R_TEST__.setCurrentStance('fullDefense', {silent: true})); await wait(200);
    await p.evaluate(() => document.getElementById('btnNextRound').click()); await wait(250);
    const later = await p.evaluate(() => document.querySelector('.if164-fight').innerText.replace(/\s+/g, ' ').trim());
    check(`IF164-${D}-FOLLOWS-ROUND-AND-STANCE`, /^in a fight · round 2 · full defense stance$/i.test(later), later);
    await clearStatus(p);
    const h1 = await topbarH(p);
    check(`IF164-${D}-ONE-LINE-TALLER`, h1 - h0 >= 14 && h1 - h0 <= (dev === 'phone' ? 30 : 34), {h0, h1});
    if (dev === 'laptop') {
      const r = await p.evaluate(() => { const l = document.querySelector('.if164-fight'); const s = document.querySelector('#sh161Header .sh161-stats');
        return {just: getComputedStyle(l).justifyContent, under: l.getBoundingClientRect().top >= s.getBoundingClientRect().bottom - 1}; });
      check('IF164-LAPTOP-CENTRED-UNDER-STATS', r.just === 'center' && r.under, r);
    }
    await fight(p, false); await wait(250);
    check(`IF164-${D}-GONE-AFTER-THE-FIGHT`, !(await shown(p, '.if164-fight')));
    check(`IF164-${D}-NO-ERRORS`, p.errors.length === 0, p.errors);
    await c.close();
  }
};

// ---------------- 16.5 — The Combat i's at the end of their headings ----------------
SECTIONS['16.5'] = async (b, sheet, check) => {
  for (const dev of ['phone', 'laptop']) {
    const D = dev.toUpperCase();
    const {c, p} = await open(b, dev === 'phone', sheet, 'dense'); await mode(p, 'play'); await tab(p, 'Combat');
    // Phase 18 (Part H), unit 18.15, declared in its ROLLBACK.md: with 18.15 installed the Weapons card is not drawn on
    // screen and its i sits at the end of the Weapons you own heading instead, so the Attack i is measured there.
    // Without 18.15 the original expectation applies unchanged.
    const wl = await p.evaluate(() => !!(window.__L5R_TEST__.WL1815 && window.__L5R_TEST__.WL1815.installed));
    for (const [id, btn, det] of [['TN', 'combatTnInfoBtn', 'armorTnDetails'], ['ATTACK', 'combatAttackInfoBtn', 'weaponsDetails']]) {
      const r = await p.evaluate(([btn, det, wl]) => { const i = document.getElementById(btn);
        const s = wl && btn === 'combatAttackInfoBtn' ? document.querySelector('#oe175Owned > .oe175-head') : document.querySelector('#' + det + ' > summary');
        const a = i.getBoundingClientRect(), z = s.getBoundingClientRect(), pad = parseFloat(getComputedStyle(s).paddingRight) || 0;
        return {gap: Math.round(z.right - pad - a.right), shown: a.width > 0, inHead: !wl || btn !== 'combatAttackInfoBtn' || i.parentElement === s}; }, [btn, det, wl]);
      check(`CE165-${D}-${id}-I-AT-END`, r.shown && r.inHead && Math.abs(r.gap) <= 2, r);
    }
    const before = await p.evaluate(() => document.getElementById('armorTnDetails').open);
    await p.evaluate(() => document.getElementById('combatTnInfoBtn').scrollIntoView({block: 'center'}));
    await p.locator('#combatTnInfoBtn').click(); await wait(200);
    const r = await p.evaluate(() => ({win: document.getElementById('stanceInfoOverlay').style.display === 'flex', title: document.getElementById('stanceInfoTitle').textContent,
      open: document.getElementById('armorTnDetails').open}));
    check(`CE165-${D}-I-STILL-OPENS-ITS-WINDOW`, r.win && /TN/.test(r.title) && r.open === before, r);
    await p.evaluate(() => document.getElementById('stanceInfoClose').click());
    check(`CE165-${D}-NO-ERRORS`, p.errors.length === 0, p.errors);
    await c.close();
  }
};

// ---------------- 16.6 — One stance i ----------------
SECTIONS['16.6'] = async (b, sheet, check) => {
  for (const dev of ['phone', 'laptop']) {
    const D = dev.toUpperCase();
    const {c, p} = await open(b, dev === 'phone', sheet, 'dense'); await mode(p, 'play'); await tab(p, 'Combat');
    await p.evaluate(() => { const s = document.getElementById('stanceDetails'); s.open = true; s.scrollIntoView({block: 'center'}); }); await wait(150);
    const r = await p.evaluate(() => { const s = document.querySelector('#stanceDetails > summary'); const is = [...s.querySelectorAll('button')].filter(e => e.getClientRects().length);
      const i = is[0]; const a = i && i.getBoundingClientRect(), z = s.getBoundingClientRect(), pad = parseFloat(getComputedStyle(s).paddingRight) || 0;
      return {count: is.length, name: i && i.getAttribute('aria-label'), title: i && i.getAttribute('title'), gap: i ? Math.round(z.right - pad - a.right) : null,
        ring: i && i.classList.contains('bn15-i')}; });
    check(`SI166-${D}-ONE-I-ON-THE-HEADING`, r.count === 1 && r.name === 'Stance information' && r.title === null && Math.abs(r.gap) <= 2, r);
    check(`SI166-${D}-NO-I-UNDER-THE-TILES`, await p.evaluate(() => { const t = [...document.querySelectorAll('#stanceTiles .stance-info-btn')];
      return t.length === 5 && t.every(e => e.getClientRects().length === 0); }));
    await p.evaluate(() => window.__L5R_TEST__.setCurrentStance('defense', {silent: true})); await wait(150);
    await p.evaluate(() => { const s = document.getElementById('stanceDetails'); s.open = true; });
    await p.locator('#stanceDetails > summary button:visible').first().click(); await wait(250);
    const w = await p.evaluate(() => ({shown: document.getElementById('stanceInfoOverlay').style.display === 'flex', title: document.getElementById('stanceInfoTitle').textContent,
      sub: document.getElementById('stanceInfoRing').textContent,
      items: [...document.querySelectorAll('#stanceInfoBody .si166-stance h4')].map(h => h.firstChild.textContent),
      current: [...document.querySelectorAll('#stanceInfoBody .si166-current')].map(e => e.dataset.stance), now: (document.querySelector('.si166-now') || {}).textContent,
      open: document.getElementById('stanceDetails').open}));
    const lib = await p.evaluate(() => window.__L5R_TEST__.STANCE_LIBRARY.map(s => s.name + ' · Ring of ' + s.ring));
    check(`SI166-${D}-WINDOW-LISTS-ALL-FIVE`, w.shown && w.title === 'Stances' && w.items.join('|') === lib.join('|') && w.open === true, {w, lib});
    check(`SI166-${D}-CURRENT-MARKED`, w.current.join() === 'defense' && w.now === 'Your stance now' && w.sub === 'Your stance now: Defense', w);
    await p.evaluate(() => document.getElementById('stanceInfoClose').click());
    await p.locator('#combatTnInfoBtn').click(); await wait(200);
    check(`SI166-${D}-OTHER-WINDOWS-PLAIN`, await p.evaluate(() => { const b = document.getElementById('stanceInfoBody');
      return !b.classList.contains('si166-list') && !b.querySelector('.si166-stance') && /Base TN/.test(b.textContent); }));
    await p.evaluate(() => document.getElementById('stanceInfoClose').click());
    check(`SI166-${D}-NO-ERRORS`, p.errors.length === 0, p.errors);
    await c.close();
  }
};

// ---------------- 16.7 — Wounds leave Initiative alone ----------------
SECTIONS['16.7'] = async (b, sheet, check) => {
  const {c, p} = await open(b, true, sheet, 'dense'); await mode(p, 'play');
  await setWounds(p, 20); await wait(250);
  const r = await p.evaluate(() => { const T = window.__L5R_TEST__, K = T.ROLL_KINDS;
    const w = kind => T.getPreRollModifiers(T.makeRollContext(kind, {traitValue: 3, insightRank: 2, skillName: 'Kenjutsu', traitName: 'Agility'})).filter(m => m.source === 'wounds').map(m => m.totalDelta);
    return {level: document.getElementById('woundSummaryLine').textContent, ini: w(K.INITIATIVE), skill: w(K.SKILL), trait: w(K.TRAIT), attack: w(K.ATTACK), damage: w(K.DAMAGE),
      seats: T.PREROLL_MODIFIER_REGISTRY.map(m => m.id + ':' + m.priority).join(',')}; });
  check('WI167-INITIATIVE-WITHOUT-WOUNDS', r.ini.length === 0, r);
  check('WI167-SKILL-KEEPS-WOUNDS', r.skill.length === 1 && r.skill[0] === -10, r);
  check('WI167-TRAIT-KEEPS-WOUNDS', r.trait.length === 1 && r.trait[0] === -10, r);
  check('WI167-ATTACK-KEEPS-WOUNDS', r.attack.length === 1 && r.attack[0] === -10, r);
  check('WI167-DAMAGE-UNCHANGED', r.damage.length === 0, r); // guard
  check('WI167-SEVEN-SEATS', r.seats.split(',').length === 7 && r.seats.indexOf('wounds:40') !== -1, r); // guard
  check('WI167-NO-ERRORS', p.errors.length === 0, p.errors); // guard
  await c.close();
};

// ---------------- 16.8 — Always-on Initiative bonuses ----------------
SECTIONS['16.8'] = async (b, sheet, check) => {
  const {c, p} = await open(b, true, sheet, 'dense'); await mode(p, 'manage');
  const base = await p.evaluate(() => ({fi: document.getElementById('f_initiative').value, line: !!document.getElementById('ib168Line') && !document.getElementById('ib168Line').hidden}));
  check('IB168-NONE-FOR-THIS-CHARACTER', !base.line && /^\d+k\d+( \+\d+)?$/.test(base.fi), base); // guard
  // Set the character up: a School list, and Skill rows renamed in place (the dense character has many Skills).
  const setup = (schools, skills) => p.evaluate(([schools, skills]) => {
    document.getElementById('f_schoolsData').value = JSON.stringify(schools.map(n => ({name: n, frozen: false, frozenRank: null, floorRank: 1, anchorInsightRank: 0})));
    const rows = [...document.querySelectorAll('#skillsBody tr')].filter(tr => tr.querySelector('.sk-name') && tr.querySelector('.sk-rank'));
    Object.keys(skills).forEach((name, i) => { const tr = rows[rows.length - 1 - i]; tr.querySelector('.sk-name').value = name; tr.querySelector('.sk-rank').value = String(skills[name]); });
    window.__L5R_TEST__.recalcAll();
  }, [schools, skills]);
  const ini = () => p.evaluate(() => { const T = window.__L5R_TEST__;
    return T.getPreRollModifiers(T.makeRollContext(T.ROLL_KINDS.INITIATIVE, {traitValue: 3, insightRank: 2})).filter(m => /^ib168-|^polearms$/.test(m.source))
      .map(m => ({s: m.source, r: m.rolledDelta, k: m.keptDelta, t: m.totalDelta, label: m.label, note: m.note})); });
  await setup(['Kakita Bushi'], {Iaijutsu: 3});
  let m = await ini();
  check('IB168-KAKITA', m.length === 1 && m[0].s === 'ib168-kakita' && m[0].t === 6 && /twice your Iaijutsu Rank \(3\), Core p\.109/.test(m[0].note), m);
  // Measured where the player sees it: Play, the Combat page, Armor & TN opened. (Right after an import in Management the
  // Combat page is not laid out, so every box there measures 0.)
  await mode(p, 'play'); await tab(p, 'Combat'); await p.evaluate(() => { document.getElementById('armorTnDetails').open = true; }); await wait(150);
  const disp = await p.evaluate(() => { const l = document.getElementById('ib168Line'), f = document.getElementById('f_initiative');
    return {fi: f.value, label: l ? (l.querySelector('.ib168-k') || {}).textContent : '', items: l ? [...l.querySelectorAll('li')].map(li => li.textContent) : [],
      bold: l ? [...l.querySelectorAll('li b')].map(x => x.textContent) : [], underRow: !!l && l.previousElementSibling === f.parentElement && !f.parentElement.contains(l),
      box: Math.round(f.getBoundingClientRect().width), hdr: (document.querySelector('.sh161-s[data-stat="initiative"] .sh161-v') || {}).textContent}; });
  check('IB168-COMBAT-CARD-AND-LINE', /\+\d+$/.test(disp.fi) && disp.fi !== base.fi && disp.label === 'Always on' &&
    disp.items.join('|') === 'Kakita Bushi Technique +6: twice your Iaijutsu Rank (3), Core p.109' && disp.bold.join('|') === 'Kakita Bushi Technique +6', disp);
  // Device-round fix (card 4): the line sits under the box's row, so the box keeps its width.
  check('IB168-LINE-UNDER-ROW-BOX-KEEPS-WIDTH', disp.underRow && disp.box > 150, disp);
  await mode(p, 'management');
  check('IB168-HEADER-SHOWS-IT', disp.hdr === disp.fi, disp);
  await setup(['Bayushi Bushi'], {});
  m = await ini(); check('IB168-BAYUSHI', m.length === 1 && m[0].r === 1 && m[0].k === 1 && m[0].t === 0, m);
  await setup(['Tsuruchi Archer [Bushi]'], {});
  m = await ini(); check('IB168-TSURUCHI', m.length === 1 && m[0].t === 3 && /Core p\.122/.test(m[0].note), m);
  await setup(['Hiruma Scout [Bushi]'], {Stealth: 2});
  m = await ini(); check('IB168-HIRUMA-SCOUT', m.length === 1 && m[0].t === 2 && /not when surprised/.test(m[0].note), m);
  await setup(['Utaku Mounted Infantry [Bushi]'], {});
  m = await ini(); check('IB168-UTAKU', m.length === 1 && m[0].r === 1 && m[0].k === 0, m);
  await setup(['Kuni Shugenja'], {Battle: 4});
  m = await ini(); const four = m.length;
  await setup(['Kuni Shugenja'], {Battle: 5});
  m = await ini(); check('IB168-BATTLE-RANK-5', four === 0 && m.length === 1 && m[0].t === 5 && /in a skirmish/.test(m[0].note), {four, m});
  // Polearms: Rank 3, a polearm in the Weapons list, Round 1 only.
  await setup(['Kuni Shugenja'], {Polearms: 3});
  const noPole = (await ini()).length;
  // Added the way a player does: the Weapons card's own "choose a weapon to add" list.
  const added = await p.evaluate(() => { const sel = document.getElementById('weaponQuickAdd');
    sel.value = 'Nagamaki'; sel.dispatchEvent(new Event('change', {bubbles: true}));
    window.__L5R_TEST__.recalcAll(); return [...document.querySelectorAll('#weaponsBody tr .wp-skill')].some(e => e.value === 'Polearms'); });
  // Phase 17 (Part H), unit 17.5 (declared in its ROLLBACK.md): only a HELD polearm counts. While 17.5 is installed and
  // the new Nagamaki is only owned (17.6 keeps a new weapon owned when the main hand is full), there is no bonus yet; it
  // is then equipped as a player does (Equip on its owned row, the main hand if asked) and the bonus must follow.
  const held = await p.evaluate(async () => { const T = window.__L5R_TEST__, O = T.OE175;
    if (!(O && O.installed)) return null;
    const tr = O.rows().find(t => O.name(t) === 'Nagamaki'); if (!tr) return {found: false};
    const was = O.isEquipped(tr);
    const before = T.getPreRollModifiers(T.makeRollContext(T.ROLL_KINDS.INITIATIVE, {traitValue: 3, insightRank: 2})).filter(m => m.source === 'polearms').length;
    if (!was) { O.equip(tr); const c = document.querySelector('.hs176-choice[data-choice="main"]'); if (c) c.click(); T.recalcAll(); }
    return {found: true, was, before, now: O.isEquipped(tr)}; });
  m = await ini();
  check('IB168-POLEARMS-ROUND-1', noPole === 0 && added && (held === null || (held.found && held.now && (held.was || held.before === 0))) &&
    m.length === 1 && m[0].s === 'polearms' && m[0].t === 5, {noPole, added, held, m});
  // Two bonuses at once: one line each, in the order they apply.
  await p.evaluate(() => { const rows = [...document.querySelectorAll('#skillsBody tr')].filter(tr => tr.querySelector('.sk-name') && tr.querySelector('.sk-rank'));
    const tr = rows.reverse().find(tr => tr.querySelector('.sk-name').value !== 'Polearms');
    tr.querySelector('.sk-name').value = 'Iaijutsu'; tr.querySelector('.sk-rank').value = '3';
    document.getElementById('f_schoolsData').value = JSON.stringify([{name: 'Kakita Bushi', frozen: false, frozenRank: null, floorRank: 1, anchorInsightRank: 0}]);
    window.__L5R_TEST__.recalcAll(); });
  await wait(150);
  const both = await p.evaluate(() => [...document.querySelectorAll('#ib168Line li')].map(li => li.textContent));
  check('IB168-ONE-BONUS-PER-LINE', both.length === 2 && both[0] === 'Kakita Bushi Technique +6: twice your Iaijutsu Rank (3), Core p.109' &&
    both[1] === 'Polearms mastery +5: Round 1, with a polearm listed, Core p.142', both);
  await setup(['Kuni Shugenja'], {Polearms: 3});
  const src = await p.evaluate(() => window.__L5R_TEST__.IS4535 ? window.__L5R_TEST__.IS4535.SOURCES.polearms : null);
  await p.evaluate(() => document.getElementById('btnNextRound').click()); await wait(200);
  m = await ini();
  check('IB168-POLEARMS-NOT-AFTER-ROUND-1', m.length === 0 && src === 'Polearms mastery', {m, src});
  const others = await p.evaluate(() => { const T = window.__L5R_TEST__;
    return ['SKILL', 'TRAIT', 'ATTACK', 'DAMAGE'].map(k => T.getPreRollModifiers(T.makeRollContext(T.ROLL_KINDS[k], {skillName: 'Iaijutsu', traitName: 'Reflexes', traitValue: 3})).filter(x => /^ib168-|^polearms$/.test(x.source)).length); });
  await setup(['Kakita Bushi'], {Iaijutsu: 3});
  const others2 = await p.evaluate(() => { const T = window.__L5R_TEST__;
    return ['SKILL', 'TRAIT', 'ATTACK', 'DAMAGE'].map(k => T.getPreRollModifiers(T.makeRollContext(T.ROLL_KINDS[k], {skillName: 'Iaijutsu', traitName: 'Reflexes', traitValue: 3})).filter(x => /^ib168-|^polearms$/.test(x.source)).length); });
  check('IB168-ONLY-INITIATIVE-ROLLS', others.concat(others2).every(n => n === 0) && (await ini()).length === 1, {others, others2});
  check('IB168-SEVEN-SEATS', await p.evaluate(() => window.__L5R_TEST__.PREROLL_MODIFIER_REGISTRY.length === 7)); // guard
  check('IB168-NO-ERRORS', p.errors.length === 0, p.errors); // guard
  await c.close();
};

// ---------------- 16.10 — Save in the ⋯ menu ----------------
// The owner's answers on the device-round fixes board (10 December 2026): Save at the top of the ⋯ menu; a first blank
// sheet saves itself at its first change; the seal stamps on every save, autosave included.
SECTIONS['16.10'] = async (b, sheet, check) => {
  const chars = p => p.evaluate(() => Object.keys(localStorage).filter(k => k.indexOf('l5r-sheet:local:l5r-char:') === 0).length);
  const watchSeal = p => p.evaluate(() => { window.__sv1610Stamps = 0; const s = document.getElementById('seal');
    new MutationObserver(() => { if (s.classList.contains('stamped')) window.__sv1610Stamps++; }).observe(s, {attributes: true, attributeFilter: ['class']}); });
  const stamps = p => p.evaluate(() => window.__sv1610Stamps);
  const S = p => p.evaluate(() => { const T = window.__L5R_TEST__.SV1610; return {firstSaves: T.firstSaves, stamps: T.stamps, fresh: T.fresh}; });
  const storedName = (p, id) => p.evaluate(id => { const s = localStorage.getItem('l5r-sheet:local:l5r-char:' + id); return s ? JSON.parse(s).fields.f_name : null; }, id);
  for (const dev of ['phone', 'laptop']) {
    const D = dev.toUpperCase();
    const {c, p} = await open(b, dev === 'phone', sheet, 'dense'); await mode(p, 'play'); await clearStatus(p); await tab(p, 'Skills');
    check(`SV1610-${D}-INSTALLED`, await p.evaluate(() => !!(window.__L5R_TEST__.SV1610 && window.__L5R_TEST__.SV1610.installed) && document.body.classList.contains('sv1610-on')));
    const where = await p.evaluate(() => { const s = document.getElementById('btnSave'), m = document.getElementById('pm128Menu');
      return {first: m.firstElementChild === s, role: s.getAttribute('role'), item: s.classList.contains('pm128-item'),
        row: [...document.getElementById('pm128Actions').children].map(e => e.id || e.className)}; });
    check(`SV1610-${D}-SAVE-FIRST-IN-MENU`, where.first && where.role === 'menuitem' && where.item && where.row.indexOf('btnSave') === -1, where);
    // On a phone the name gains the room Save had (162 px before; 214 px measured for the board).
    if (dev === 'phone') { const nb = await box(p, '#headerName'); check('SV1610-PHONE-NAME-ROOM', nb.w >= 205, nb); }
    // Save from the menu, in Play: one character saved, the menu closed, the seal stamped.
    await watchSeal(p);
    await p.locator('#pm128More').click();
    const items = await p.evaluate(() => [...document.querySelectorAll('#pm128Menu > *')].filter(e => e.getClientRects().length).map(e => e.textContent.trim()));
    check(`SV1610-${D}-PLAY-MENU-SAVE-FIRST`, items[0] === 'Save' && items.indexOf('Print') > 0, items);
    await p.locator('#btnSave').click(); await wait(400);
    const after = await p.evaluate(() => ({open: !document.getElementById('pm128Menu').hidden, id: document.getElementById('charSelect').value,
      status: document.getElementById('statusMsg').textContent}));
    const n = await chars(p), st = await stamps(p);
    check(`SV1610-${D}-MENU-SAVE-SAVES`, n === 1 && !!after.id && !after.open && /^Saved/.test(after.status) && st === 1, {after, n, st});
    await clearStatus(p);
    const h = await topbarH(p);
    check(`SV1610-${D}-HEADER-HEIGHT`, h <= (dev === 'phone' ? 144 : 98), h);
    if (dev === 'phone') {
      // Autosave's writes stamp the seal as well.
      await mode(p, 'management'); await tab(p, 'Identity'); await wait(1500);
      const w0 = await p.evaluate(() => window.__L5R_TEST__.CL11.writes), st0 = await stamps(p);
      await p.locator('#f_name').fill('Kuni Autosaved');
      await untilSaved(p, 2000, a => window.__L5R_TEST__.CL11.writes >= a.w0 + 1 && window.__sv1610Stamps >= a.st0 + 1, {w0, st0});
      const w1 = await p.evaluate(() => window.__L5R_TEST__.CL11.writes), st1 = await stamps(p);
      check('SV1610-AUTOSAVE-STAMPS-SEAL', w1 === w0 + 1 && st1 === st0 + 1 && (await storedName(p, after.id)) === 'Kuni Autosaved', {w0, w1, st0, st1});
    }
    check(`SV1610-${D}-NO-ERRORS`, p.errors.length === 0, p.errors);
    await c.close();
  }
  // A first blank sheet, with nothing saved yet.
  {
    const {c, p} = await open(b, true, sheet, null); await mode(p, 'management'); await tab(p, 'Identity'); await watchSeal(p);
    await wait(1600);
    check('SV1610-BLANK-UNTOUCHED-NOT-SAVED', (await chars(p)) === 0, await chars(p));
    // A change made by code is not a person's change.
    await p.evaluate(() => { const f = document.getElementById('f_name'); f.value = 'Scripted'; f.dispatchEvent(new Event('input', {bubbles: true})); });
    await wait(1600);
    check('SV1610-SCRIPTED-CHANGE-NOT-SAVED', (await chars(p)) === 0, await chars(p));
    await p.locator('#f_name').fill('Doji Ayame');
    // A message already on the status line (say, "Applied …" from the change that started the save) is left as it is:
    // the first full-suite run found the save wiping one that another test was about to read.
    const kept = 'Applied Doji Courtier School.';
    await p.evaluate(m => { document.getElementById('statusMsg').textContent = m; }, kept);
    await untilSaved(p, 2000, () => window.__L5R_TEST__.SV1610.firstSaves >= 1 && !!document.getElementById('charSelect').value && window.__sv1610Stamps >= 1);
    const first = await p.evaluate(() => ({id: document.getElementById('charSelect').value, status: document.getElementById('statusMsg').textContent}));
    const s1 = await S(p), n1 = await chars(p), st1 = await stamps(p);
    check('SV1610-FIRST-BLANK-SAVES', n1 === 1 && !!first.id && s1.firstSaves === 1 && !/^Saved/.test(first.status) && st1 >= 1, {first, s1, n1, st1});
    check('SV1610-FIRST-SAVE-KEEPS-STATUS', first.status === kept, first.status);
    check('SV1610-FIRST-SAVE-HAS-NAME', (await storedName(p, first.id)) === 'Doji Ayame', await storedName(p, first.id));
    // From then on Phase 11's (Part K) autosave follows it: the same character, never a second.
    await p.locator('#f_name').fill('Doji Ayame the Second');
    await untilSaved(p, 2000, a => { const s = localStorage.getItem('l5r-sheet:local:l5r-char:' + a.id); return !!s && JSON.parse(s).fields.f_name === a.name; },
      {id: first.id, name: 'Doji Ayame the Second'});
    const later = await storedName(p, first.id), n2 = await chars(p), s2 = await S(p);
    check('SV1610-THEN-AUTOSAVE-FOLLOWS', n2 === 1 && later === 'Doji Ayame the Second' && s2.firstSaves === 1, {later, n2, s2});
    // Opened again with a character saved: the blank sheet behind the Characters screen does not save itself.
    await p.reload({waitUntil: 'domcontentloaded'});
    await p.waitForFunction(() => window.__L5R_TEST__?.CL11?.ready, null, {timeout: 60000});
    await p.waitForFunction(() => !document.getElementById('l5rSplash'), null, {timeout: 30000}); await wait(400);
    await p.evaluate(() => window.__L5R_TEST__.CL11.close()); await wait(250);
    await mode(p, 'management'); await tab(p, 'Identity');
    await p.locator('#f_name').fill('Not saved by itself'); await wait(2000);
    check('SV1610-NOT-WHEN-CHARACTERS-SAVED', (await chars(p)) === 1 && (await S(p)).firstSaves === 0, await chars(p));
    check('SV1610-BLANK-NO-ERRORS', p.errors.length === 0, p.errors);
    await c.close();
  }
  // A character imported over the blank sheet is not a first blank sheet.
  {
    const {c, p} = await open(b, true, sheet, 'dense'); await mode(p, 'management'); await tab(p, 'Identity');
    await p.locator('#f_name').fill('Imported, then renamed'); await wait(2000);
    check('SV1610-NOT-AFTER-IMPORT', (await chars(p)) === 0 && (await S(p)).firstSaves === 0, await chars(p));
    await c.close();
  }
};

// ---------------- 16.9 — The character picture ----------------
// The step 2 board, round 2 card 3, with the owner's two points (10 December 2026): its own removable part, and shown
// only once chosen (in Manage a dashed "Add picture" frame takes its place; in Play nothing shows).
SECTIONS['16.9'] = async (b, sheet, check) => {
  const KEY = 'characterPicture';
  const P = p => p.evaluate(() => { const T = window.__L5R_TEST__.CP169;
    return T ? {installed: T.installed, data: T.data, chosen: T.chosen, removed: T.removed, unreadable: T.unreadable, busy: T.busy} : null; });
  const pic = p => p.evaluate(() => {
    const el = document.getElementById('cp169Picture'); if (!el) return null;
    const f = el.querySelector('.cp169-frame'), img = el.querySelector('.cp169-img'), x = el.querySelector('.cp169-remove');
    const r = e => { const q = e.getBoundingClientRect(); return {x: +q.x.toFixed(1), y: +q.y.toFixed(1), w: +q.width.toFixed(1), h: +q.height.toFixed(1), right: +q.right.toFixed(1)}; };
    const n = document.getElementById('headerName'), st = document.querySelector('.sh161-stats');
    return {shown: getComputedStyle(el).display !== 'none' && el.getClientRects().length > 0, box: r(el), parent: String(el.parentElement.className),
      first: el.parentElement.firstElementChild === el, beforeName: !!el.nextElementSibling && el.nextElementSibling.contains(n),
      host: !!n && el.parentElement === n.parentElement && el.parentElement.parentElement.classList.contains('titlebar'),
      words: n && n.textContent.trim() ? (rg => { rg.selectNodeContents(n); return r(rg); })(document.createRange()) : null,
      stats: st ? r(st) : null, name: n ? r(n) : null, border: getComputedStyle(f).borderTopStyle, colour: getComputedStyle(f).borderTopColor,
      seal: getComputedStyle(document.getElementById('seal')).borderTopColor, label: f.getAttribute('aria-label'), tab: f.tabIndex,
      text: f.innerText.replace(/\s+/g, ' ').trim(), img: getComputedStyle(img).display !== 'none' && img.complete && img.naturalWidth > 0,
      sub: (s => getComputedStyle(s).display + '/' + getComputedStyle(s).visibility)(document.querySelector('#carTopbar .titlebar .sub')),
      level: n ? +Math.abs((n.getBoundingClientRect().top + n.getBoundingClientRect().bottom) / 2 - (el.getBoundingClientRect().top + el.getBoundingClientRect().bottom) / 2).toFixed(2) : null,
      wordsFit: (() => { const w = f.querySelector('.cp169-add span'); if (!w || !w.getClientRects().length) return null; const a = w.getBoundingClientRect(), q = f.getBoundingClientRect();
        return a.left >= q.left + 2 - 0.5 && a.right <= q.right - 2 + 0.5 && a.top >= q.top + 2 - 0.5 && a.bottom <= q.bottom - 2 + 0.5; })(),
      src: img.getAttribute('src') || '', removeShown: getComputedStyle(x).display !== 'none'};
  });
  const H = p => p.evaluate(() => +document.getElementById('carTopbar').getBoundingClientRect().height.toFixed(2));
  // A tall picture in three bands (red, blue, green), drawn by the test browser itself.
  const tall = async p => Buffer.from(await p.evaluate(() => { const c = document.createElement('canvas'); c.width = 300; c.height = 400;
    const g = c.getContext('2d'); [['rgb(200,40,40)', 0, 100], ['rgb(40,120,200)', 100, 200], ['rgb(40,160,60)', 300, 100]].forEach(([s, y, h]) => { g.fillStyle = s; g.fillRect(0, y, 300, h); });
    return c.toDataURL('image/png').split(',')[1]; }), 'base64');
  // Choosing opens the frame step (the owner's answer of 10 December 2026); OK is pressed unless `act` does otherwise.
  // A file that is not a picture never reaches it.
  const choose = async (p, buffer, name, act) => {
    await p.locator('#cp169File').setInputFiles({name: name || 'tall.png', mimeType: 'image/png', buffer});
    await p.waitForFunction(() => { const T = window.__L5R_TEST__.CP169; return !!T.cropEl || !T.busy; }, null, {timeout: 15000});
    if (await p.evaluate(() => !!window.__L5R_TEST__.CP169.cropEl)) { await wait(100); if (act) await act(p); else await p.locator('.cp169-crop-ok').click(); }
    await p.waitForFunction(() => !window.__L5R_TEST__.CP169.busy, null, {timeout: 10000}); await settle(p);
  };
  const S = p => p.evaluate(() => { const T = window.__L5R_TEST__.CP169; return {data: T.data, chosen: T.chosen, cancelled: T.cancelled, unreadable: T.unreadable}; });
  const crop = p => p.evaluate(() => { const T = window.__L5R_TEST__.CP169, w = document.querySelector('.cp169-crop'); if (!w || !T.cropState) return null;
    const sq = w.querySelector('.cp169-crop-square').getBoundingClientRect(), im = w.querySelector('.cp169-crop-img').getBoundingClientRect(), r = x => Math.round(x * 100) / 100;
    return {title: w.querySelector('.cp169-crop-title').textContent, hint: w.querySelector('.cp169-crop-hint').textContent, okFocused: document.activeElement === w.querySelector('.cp169-crop-ok'),
      sq: {x: r(sq.left), y: r(sq.top), w: r(sq.width), h: r(sq.height)}, covers: im.left <= sq.left + 0.5 && im.top <= sq.top + 0.5 && im.right >= sq.right - 0.5 && im.bottom >= sq.bottom - 0.5,
      inView: sq.left >= 0 && sq.top >= 0 && sq.right <= innerWidth && sq.bottom <= innerHeight,
      btns: [...w.querySelectorAll('.cp169-crop-buttons button')].map(b => b.textContent + ':' + Math.round(b.getBoundingClientRect().height)),
      onTop: (document.elementFromPoint(sq.left + sq.width / 2, sq.top + sq.height / 2) || document.body).closest('.cp169-crop') === w,
      z: T.cropState.z, ox: T.cropState.ox, oy: T.cropState.oy, rect: T.rectOf(T.cropState)}; });
  // Colours at points of a saved picture, drawn at its own 600 px.
  const px600 = (p, src, pts) => p.evaluate(([src, pts]) => new Promise(res => { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 600;
    const g = c.getContext('2d'); g.drawImage(i, 0, 0); res(pts.map(([x, y]) => Array.from(g.getImageData(x, y, 1, 1).data.slice(0, 3)))); }; i.src = src; }), [src, pts]);
  const near = (a, w) => a.every((v, i) => Math.abs(v - w[i]) <= 14);
  const picker = async (p, sel) => { const fc = p.waitForEvent('filechooser', {timeout: 2500}).then(() => true, () => false);
    await p.locator(sel).click(); return fc; };
  const stored = (p, id) => p.evaluate(id => { const s = localStorage.getItem('l5r-sheet:local:l5r-char:' + id); return s ? JSON.parse(s) : null; }, id);
  const chars = p => p.evaluate(() => Object.keys(localStorage).filter(k => k.indexOf('l5r-sheet:local:l5r-char:') === 0).length);
  // In the page: the saved character `id` holds the picture now shown / holds none.
  const pictureSaved = id => { const s = localStorage.getItem('l5r-sheet:local:l5r-char:' + id), d = window.__L5R_TEST__.CP169.data;
    return !!s && !!d && JSON.parse(s).characterPicture === d; };
  const pictureGone = id => { const s = localStorage.getItem('l5r-sheet:local:l5r-char:' + id); return !!s && !('characterPicture' in JSON.parse(s)); };
  const jpeg = v => typeof v === 'string' && v.indexOf('data:image/jpeg;base64,') === 0 && v.length <= 400000;
  // Opening a saved character from an unsaved sheet asks first (Phase 11's discard question), so it is not awaited
  // inside the page: the question is answered here, as a person would.
  const openSaved = async (p, id) => {
    await p.evaluate(id => { window.__L5R_TEST__.CL11.openCharacter(id); }, id); await wait(400);
    const asked = await p.evaluate(() => { const o = document.getElementById('appConfirmOk'); return !!o && o.offsetParent !== null; });
    if (asked) await p.locator('#appConfirmOk').click();
    await wait(800); return asked;
  };
  for (const dev of ['phone', 'laptop']) {
    const D = dev.toUpperCase(), phone = dev === 'phone', size = phone ? 54 : 42;
    const {c, p} = await open(b, phone, sheet, 'dense'); await clearStatus(p);
    check(`CP169-${D}-INSTALLED`, await p.evaluate(() => !!(window.__L5R_TEST__.CP169 && window.__L5R_TEST__.CP169.installed) && document.body.classList.contains('cp169-on')));
    await mode(p, 'play'); const m0 = await pic(p), h0 = await H(p);
    check(`CP169-${D}-PLAY-NONE-SHOWS-NOTHING`, !m0.shown, m0);
    await mode(p, 'management'); const m1 = await pic(p), h1 = await H(p);
    // innerText is what shows: the frame's words are set in small capitals.
    check(`CP169-${D}-MANAGE-ADD-FRAME`, m1.shown && m1.border === 'dashed' && m1.text === 'ADD PICTURE' && m1.label === 'Add a picture of your character' &&
      m1.box.w === size && m1.box.h === size && m1.colour === m1.seal && !m1.removeShown, m1);
    check(`CP169-${D}-FRAME-WORDS-FIT`, m1.wordsFit === true, m1.wordsFit);
    // Laptop: inside the name's block, just before the name, and clear of the name's words by at least 12 px.
    check(`CP169-${D}-PLACE`, phone ? (m1.parent === 'sh161-band' && m1.first && m1.box.right <= m1.stats.x) : (m1.host && m1.beforeName && !!m1.words && m1.box.right + 12 <= m1.words.x + 0.5), m1);
    check(`CP169-${D}-TAP-OPENS-PICKER`, await picker(p, '.cp169-frame'));
    await choose(p, await tall(p)); const s2 = await P(p), m2 = await pic(p), h2 = await H(p);
    check(`CP169-${D}-CHOSEN`, jpeg(s2.data) && s2.chosen === 1 && m2.img && m2.src === s2.data && m2.border === 'solid' && m2.text === '' &&
      m2.label === 'Choose another picture of your character' && m2.removeShown && m2.box.w === size, {s2: {...s2, data: s2.data.length}, m2: {...m2, src: m2.src.length}});
    if (phone) {
      // OK without moving keeps the starting square: a tall picture's upper part, saved at 600 px.
      const px = await px600(p, s2.data, [[300, 22], [300, 300], [300, 578]]);
      check('CP169-SQUARE-600-KEEPS-TOP', await p.evaluate(src => new Promise(res => { const i = new Image(); i.onload = () => res([i.naturalWidth, i.naturalHeight]); i.src = src; }), s2.data)
        .then(wh => wh[0] === 600 && wh[1] === 600) && near(px[0], [200, 40, 40]) && near(px[1], [40, 120, 200]) && near(px[2], [40, 160, 60]), px);
      // Turned sideways (laptop width) and back: the picture moves before the name, then back beside the stats.
      await p.setViewportSize({width: 1000, height: 600}); await wait(300); const wide = await pic(p);
      await p.setViewportSize({width: 390, height: 844}); await wait(300); const narrow = await pic(p);
      check('CP169-PHONE-TURNS', wide.host && wide.beforeName && wide.box.w === 42 && narrow.parent === 'sh161-band' && narrow.first && narrow.box.w === 54, {wide, narrow});
    }
    // The frame step (the owner's answer of 10 December 2026): a chosen photo opens behind a square with guide lines;
    // it can be moved and zoomed, and only OK changes the picture.
    {
      const before = await S(p);
      let seen = null;
      await choose(p, await tall(p), 'tall.png', async p => { seen = await crop(p); await p.locator('.cp169-crop-cancel').click(); });
      const afterCancel = await S(p), gone1 = await p.evaluate(() => !document.querySelector('.cp169-crop'));
      check(`CP169-${D}-FRAME-STEP-OPENS`, !!seen && seen.title === 'Frame your picture' && seen.covers && seen.inView && seen.onTop && seen.okFocused &&
        seen.sq.w === seen.sq.h && seen.sq.w >= 200 && seen.z === 1 && seen.btns.length === 2 && /^Cancel:/.test(seen.btns[0]) && /^OK:/.test(seen.btns[1]) &&
        seen.btns.every(s => +s.split(':')[1] >= 44) && seen.hint === (phone ? 'Drag to move · pinch or slide to zoom' : 'Drag to move · scroll or slide to zoom') &&
        Math.abs(seen.rect.sx) < 0.6 && Math.abs(seen.rect.sy - 25) < 0.6 && Math.abs(seen.rect.side - 300) < 0.6, seen);
      check(`CP169-${D}-FRAME-CANCEL-CHANGES-NOTHING`, gone1 && afterCancel.data === before.data && afterCancel.chosen === before.chosen &&
        afterCancel.cancelled === before.cancelled + 1, {gone1, chosen: [before.chosen, afterCancel.chosen], cancelled: [before.cancelled, afterCancel.cancelled]});
      await choose(p, await tall(p), 'tall.png', async p => { await p.keyboard.press('Escape'); });
      const afterEsc = await S(p), gone2 = await p.evaluate(() => !document.querySelector('.cp169-crop'));
      check(`CP169-${D}-FRAME-ESC-CANCELS`, gone2 && afterEsc.data === before.data && afterEsc.chosen === before.chosen && afterEsc.cancelled === before.cancelled + 2, afterEsc.cancelled);
      let ar = null;
      await choose(p, await tall(p), 'tall.png', async p => { const a = await crop(p); await p.locator('.cp169-crop-stage').focus(); await p.keyboard.press('ArrowDown');
        const b2 = await crop(p); ar = {a: a.oy, b: b2.oy}; await p.keyboard.press('Escape'); });
      check(`CP169-${D}-FRAME-ARROWS-MOVE`, !!ar && Math.abs(ar.b - ar.a - 10) < 0.01, ar);
      // Dragged down past the photo's top edge: it stops there (the photo always covers the square), and OK keeps that square.
      let dragged = null;
      await choose(p, await tall(p), 'tall.png', async p => { const s = await crop(p), cx = s.sq.x + s.sq.w / 2, cy = s.sq.y + s.sq.h / 2;
        await p.mouse.move(cx, cy); await p.mouse.down(); await p.mouse.move(cx + 40, cy + 300, {steps: 6}); await p.mouse.up();
        dragged = await crop(p); await p.locator('.cp169-crop-ok').click(); });
      const sd = await S(p), last = await p.evaluate(() => window.__L5R_TEST__.CP169.lastRect), bottom = await px600(p, sd.data, [[300, 585]]);
      check(`CP169-${D}-FRAME-DRAG-MOVES`, !!dragged && dragged.covers && Math.abs(dragged.rect.sx) < 0.6 && Math.abs(dragged.rect.sy) < 0.6 &&
        sd.chosen === before.chosen + 1 && !!last && Math.abs(last.sy) < 0.6 && Math.abs(last.side - 300) < 0.6 && near(bottom[0], [40, 120, 200]), {dragged, last, bottom});
      let zoomed = null;
      await choose(p, await tall(p), 'tall.png', async p => { await p.evaluate(() => { const z = document.querySelector('.cp169-crop-zoom'); z.value = '2'; z.dispatchEvent(new Event('input', {bubbles: true})); });
        zoomed = await crop(p); await p.locator('.cp169-crop-ok').click(); });
      const lz = await p.evaluate(() => window.__L5R_TEST__.CP169.lastRect), sz = await S(p);
      // Zoomed about the square's middle: half the side, the same middle.
      check(`CP169-${D}-FRAME-SLIDER-ZOOMS`, !!zoomed && zoomed.covers && Math.abs(zoomed.z - 2) < 0.001 && sz.chosen === before.chosen + 2 &&
        !!lz && Math.abs(lz.side - 150) < 0.6 && Math.abs(lz.sx - 75) < 0.6 && Math.abs(lz.sy - 100) < 0.6, {zoomed, lz});
      if (phone) {
        let pz = null;
        await choose(p, await tall(p), 'tall.png', async p => { pz = await p.evaluate(() => { const st = document.querySelector('.cp169-crop-stage'), q = document.querySelector('.cp169-crop-square').getBoundingClientRect();
          const ev = (type, id, x, y) => st.dispatchEvent(new PointerEvent(type, {pointerId: id, pointerType: 'touch', clientX: q.left + x, clientY: q.top + y, bubbles: true, cancelable: true, isPrimary: id === 11}));
          const c = q.width / 2; ev('pointerdown', 11, c - 40, c); ev('pointerdown', 12, c + 40, c); ev('pointermove', 12, c + 120, c); ev('pointerup', 11, c - 40, c); ev('pointerup', 12, c + 120, c);
          return {z: window.__L5R_TEST__.CP169.cropState.z}; }); await p.locator('.cp169-crop-cancel').click(); });
        check('CP169-PHONE-FRAME-PINCH-ZOOMS', !!pz && Math.abs(pz.z - 2) < 0.01, pz);
        // A very busy photo (random noise, far busier than any real one) is still saved, a little more compressed.
        const noisy = Buffer.from(await p.evaluate(() => { const c = document.createElement('canvas'); c.width = 1200; c.height = 900; const g = c.getContext('2d'), d = g.createImageData(1200, 900);
          for (let i = 0; i < d.data.length; i++) d.data[i] = (i % 4 === 3) ? 255 : Math.random() * 256; g.putImageData(d, 0, 0); return c.toDataURL('image/png').split(',')[1]; }), 'base64');
        const b4 = await S(p); await choose(p, noisy, 'busy.png'); const sn = await S(p);
        console.log('SIZES tall', sd.data.length, 'busy', sn.data.length);
        check('CP169-BUSY-PHOTO-STILL-SAVED', jpeg(sn.data) && sn.chosen === b4.chosen + 1 && sn.unreadable === b4.unreadable, sn.data.length);
      } else {
        let wz = null;
        await choose(p, await tall(p), 'tall.png', async p => { const s = await crop(p); await p.mouse.move(s.sq.x + s.sq.w / 2, s.sq.y + s.sq.h / 2); await p.mouse.wheel(0, -400); await wait(150);
          wz = await crop(p); await p.locator('.cp169-crop-cancel').click(); });
        check('CP169-LAPTOP-FRAME-WHEEL-ZOOMS', !!wz && wz.z > 2.6 && wz.z < 2.8 && wz.covers, wz);
      }
    }
    await mode(p, 'play'); const m3 = await pic(p), h3 = await H(p);
    check(`CP169-${D}-PLAY-SHOWS-PICTURE`, m3.shown && m3.img && !m3.removeShown && m3.tab === 0 && m3.label === 'Show the picture of your character larger', {...m3, src: m3.src.length});
    // Play: a tap on the picture shows it large in the middle of the screen (the owner's answer of 10 December 2026);
    // a tap anywhere, Esc or the × closes it, and the picker never opens.
    const tapPicker = await picker(p, '.cp169-frame'); await wait(150);
    const v = await p.evaluate(() => { const w = document.querySelector('.cp169-view'); if (!w) return null; const T = window.__L5R_TEST__.CP169, i = w.querySelector('.cp169-view-img').getBoundingClientRect();
      return {src: w.querySelector('.cp169-view-img').getAttribute('src') === T.data, w: Math.round(i.width), h: Math.round(i.height),
        mid: [Math.round(i.left + i.width / 2 - innerWidth / 2), Math.round(i.top + i.height / 2 - innerHeight / 2)],
        inView: i.left >= 0 && i.right <= innerWidth && i.top >= 0 && i.bottom <= innerHeight, label: w.getAttribute('aria-label'),
        name: (w.querySelector('.cp169-view-name') || {}).textContent || '', closeFocused: document.activeElement === w.querySelector('.cp169-view-close'),
        onTop: (document.elementFromPoint(innerWidth / 2, innerHeight / 2) || document.body).closest('.cp169-view') === w}; });
    const nm = await p.evaluate(() => document.getElementById('headerName').textContent.trim());
    check(`CP169-${D}-PLAY-TAP-SHOWS-LARGER`, !tapPicker && !!v && v.src && v.w === v.h && v.w >= (phone ? 300 : 400) && v.inView && v.onTop && v.closeFocused &&
      v.label === 'Picture of ' + nm && v.name === nm && Math.abs(v.mid[0]) <= 1 && Math.abs(v.mid[1]) <= 40, v);
    await p.mouse.click(12, 12); await wait(150); const c1 = await p.evaluate(() => !document.querySelector('.cp169-view'));
    await p.locator('.cp169-frame').click(); await wait(150); await p.keyboard.press('Escape'); await wait(150); const c2 = await p.evaluate(() => !document.querySelector('.cp169-view'));
    await p.locator('.cp169-frame').click(); await wait(150); await p.locator('.cp169-view-close').click(); await wait(150);
    const c3 = await p.evaluate(() => !document.querySelector('.cp169-view') && document.activeElement === document.querySelector('.cp169-frame'));
    check(`CP169-${D}-PLAY-LARGER-CLOSES`, c1 && c2 && c3, [c1, c2, c3]);
    check(`CP169-${D}-HEADER-HEIGHT-SAME`, h0 === h1 && h1 === h2 && h2 === h3, [h0, h1, h2, h3]);
    // The owner's answer of 10 December 2026 ("Hide the subtitle"): on a laptop-width screen the sheet's fixed subtitle
    // gives way while the picture or the frame shows, and only then, keeping its room for the picture (the width sweep
    // below holds the room). On a phone it is not shown at all, as before.
    check(`CP169-${D}-SUBTITLE-GIVES-WAY`, phone ? [m0.sub, m1.sub, m2.sub, m3.sub].every(s => /^none\//.test(s))
      : m0.sub === 'block/visible' && [m1.sub, m2.sub, m3.sub].every(s => s === 'block/hidden'), [m0.sub, m1.sub, m2.sub, m3.sub]);
    // Beside the picture, the name sits level with its middle (within a pixel).
    if (!phone) check('CP169-LAPTOP-NAME-LEVEL', m1.level <= 1 && m2.level <= 1 && m3.level <= 1, [m1.level, m2.level, m3.level]);
    if (!phone) {
      await p.emulateMedia({media: 'print'}); const pr = await pic(p);
      const prName = await p.evaluate(() => getComputedStyle(document.getElementById('headerName')).top);
      await p.emulateMedia({media: 'screen'});
      check('CP169-PRINT-HIDDEN', !pr.shown, pr.shown);
      // On paper the subtitle prints as it always has, and the name is not moved.
      check('CP169-PRINT-SUBTITLE-SHOWS', /\/visible$/.test(pr.sub) && !/^none/.test(pr.sub) && (prName === 'auto' || prName === '0px'), [pr.sub, prName]);
    }
    check(`CP169-${D}-NO-ERRORS`, p.errors.length === 0, p.errors); // guard
    await c.close();
  }
  // Every laptop-layout width from just above the phone's (821 px) to 1440 px, on a blank sheet and on the dense
  // character: with the frame (Manage) or a chosen picture (Play and Manage) the header is exactly as tall as in Play
  // without a picture, and every other part of the header stays exactly where it was (only the picture and the name's
  // block differ), with a name that fits beside the picture and with one too long for it (a long name keeps the room it
  // has without the picture, and only a name cut at the block's edge fades). Found by the full suite on 10 December 2026: 45 px and the subtitle pushed the header onto a second
  // line between about 820 and 1,210 px, and a header whose height changed with the mode moved the page sideways for a
  // moment (A02's sideways-phone check, Phase 15).
  {
    const W = [821, 844, 926, 1024, 1100, 1180, 1280, 1440], seen = {};
    const LONG = 'Doji Hotaru, Emerald Champion of the Crane';
    for (const fixture of [null, 'dense', 'long']) {
      const {c, p} = await open(b, false, sheet, fixture === 'long' ? 'dense' : fixture); if (!fixture) await p.evaluate(() => window.__L5R_TEST__.CL11?.close?.());
      // Renamed as a person would, in the Name box.
      if (fixture === 'long') { await mode(p, 'management'); await p.evaluate(n => { const f = document.getElementById('f_name'); f.value = n; f.dispatchEvent(new Event('input', {bubbles: true})); }, LONG); await wait(300); }
      const others = () => p.evaluate(() => { const n = document.getElementById('headerName');
        return [...document.querySelectorAll('#carTopbar .titlebar > *')].filter(k => k.id !== 'cp169Picture' && !k.contains(n) && k.getClientRects().length)
          // Where each part is laid out (unaffected by a tilt: the seal tilts when it stamps a save, unit 16.10).
          .map(k => { const q = k.getBoundingClientRect(), x = q.left + q.width / 2 - k.offsetWidth / 2, y = q.top + q.height / 2 - k.offsetHeight / 2;
            return [k.id || k.className, ...[x, y, k.offsetWidth, k.offsetHeight].map(v => +v.toFixed(2))]; }); });
      // Within half a pixel, as BUGFIX — Manage Button Clipping compares boxes (a tilted seal's outline rounds).
      const same = (a, b) => a.length === b.length && a.every((q, i) => q[0] === b[i][0] && q.slice(1).every((v, j) => Math.abs(v - b[i][j + 1]) <= 0.5));
      const at = async w => { await p.setViewportSize({width: w, height: 900}); await wait(250); await clearStatus(p); return {h: await H(p), o: await others()}; };
      const rows = {};
      for (const w of W) { await mode(p, 'play'); const none = await at(w); await mode(p, 'management'); rows[w] = {none, frame: await at(w)}; }
      await choose(p, await tall(p));
      for (const w of W) { await mode(p, 'management'); rows[w].manage = await at(w); await mode(p, 'play'); rows[w].play = await at(w); }
      seen[fixture || 'blank'] = rows;
      const F = (fixture || 'blank').toUpperCase(), states = ['frame', 'manage', 'play'];
      check(`CP169-SAME-HEIGHT-ALL-WIDTHS-${F}`, W.every(w => states.every(s => rows[w][s].h === rows[w].none.h)), W.map(w => [w, rows[w].none.h, ...states.map(s => rows[w][s].h)]));
      const moved = W.flatMap(w => states.filter(s => !same(rows[w][s].o, rows[w].none.o)).map(s => ({w, s, none: rows[w].none.o, now: rows[w][s].o})));
      check(`CP169-OTHERS-STAY-PUT-${F}`, moved.length === 0, moved.slice(0, 3));
      // At 1440 px in Manage with the picture: the long name is cut at its block's edge and fades there; a name that fits
      // is never faded.
      if (fixture) {
        await p.setViewportSize({width: 1440, height: 900}); await mode(p, 'management'); await wait(250);
        const cut = await p.evaluate(() => { const n = document.getElementById('headerName'), blk = n.parentElement, rg = document.createRange(); rg.selectNodeContents(n);
          return {text: n.textContent, fade: getComputedStyle(blk).getPropertyValue('--cp169-name-fade').trim(), over: +(rg.getBoundingClientRect().right - blk.getBoundingClientRect().right).toFixed(1),
            clip: getComputedStyle(n).clipPath}; });
        check(fixture === 'long' ? 'CP169-LONG-NAME-FADES' : 'CP169-SHORT-NAME-NOT-FADED', fixture === 'long'
          ? cut.text === LONG && cut.over > 0 && cut.fade === '18px' && /inset/.test(cut.clip) : cut.over <= 0 && cut.fade === '0px', cut);
      }
      check(`CP169-WIDTHS-${(fixture || 'blank').toUpperCase()}-NO-ERRORS`, p.errors.length === 0, p.errors); // guard
      await c.close();
    }
  }
  // Saved with the character, carried by Export JSON, removed, reloaded, and gone for another character or a new sheet.
  {
    const {c, p} = await open(b, true, sheet, 'dense'); await mode(p, 'management');
    await p.evaluate(() => document.getElementById('btnSave').click()); await wait(800);
    const id = await p.evaluate(() => document.getElementById('charSelect').value);
    check('CP169-SAVE-WITHOUT-PICTURE-HAS-NO-KEY', !!id && !(KEY in (await stored(p, id))) && !(KEY in JSON.parse(await p.evaluate(() => window.__L5R_TEST__.CL11.snapshot()))), id);
    await choose(p, await tall(p)); await untilSaved(p, 2000, pictureSaved, id);
    const data = (await P(p)).data, s = await stored(p, id);
    check('CP169-AUTOSAVED-WITH-CHARACTER', jpeg(data) && s[KEY] === data, s && (s[KEY] || '').length);
    check('CP169-EXPORT-CARRIES-IT', JSON.parse(await p.evaluate(() => window.__L5R_TEST__.CL11.snapshot()))[KEY] === data);
    await p.locator('.cp169-remove').click(); await wait(250); await p.locator('#appConfirmCancel').click(); await wait(250);
    check('CP169-REMOVE-CANCEL-KEEPS', (await P(p)).data === data);
    await p.locator('.cp169-remove').click(); await wait(250);
    const ask = await p.evaluate(() => document.getElementById('appConfirmMsg').textContent);
    await p.locator('#appConfirmOk').click(); await untilSaved(p, 2000, pictureGone, id);
    const r = await P(p), mr = await pic(p), sr = await stored(p, id);
    check('CP169-REMOVE', ask === 'Remove the picture of your character?' && r.data === '' && r.removed === 1 && !(KEY in sr) && mr.shown && mr.border === 'dashed', {ask, r: {...r, data: r.data.length}, key: KEY in sr});
    await choose(p, await tall(p)); await untilSaved(p, 2000, pictureSaved, id);
    const again = (await P(p)).data;
    await p.reload({waitUntil: 'domcontentloaded'});
    await p.waitForFunction(() => window.__L5R_TEST__?.CL11?.ready, null, {timeout: 60000});
    await p.waitForFunction(() => !document.getElementById('l5rSplash'), null, {timeout: 30000}); await wait(400);
    await openSaved(p, id); await mode(p, 'play');
    const lr = await P(p), ml = await pic(p);
    check('CP169-RELOAD-SHOWS-IT', jpeg(again) && lr.data === again && ml.shown && ml.img, lr.data.length);
    const fx = L.fixtureFile('dense', d => { d.fields.f_name = 'Kitsu Hanae'; });
    await p.locator('#fileImport').setInputFiles(fx.file); await p.waitForFunction(n => document.getElementById('f_name').value === n, fx.name); await wait(400); fs.unlinkSync(fx.file);
    const lo = await P(p), mo = await pic(p);
    // Importing opens the character in Manage, where an empty frame shows the dashed "Add picture".
    check('CP169-OTHER-CHARACTER-HAS-NONE', lo.data === '' && !mo.img && mo.src === '' && (!mo.shown || mo.border === 'dashed'), {data: lo.data.length, mo: {...mo, src: mo.src.length}});
    await openSaved(p, id);
    const back = (await P(p)).data;
    await p.evaluate(() => window.__L5R_TEST__.resetToBaseline()); await settle(p);
    check('CP169-NEW-SHEET-HAS-NONE', back === again && (await P(p)).data === '', back.length);
    const fx2 = L.fixtureFile('dense', d => { d.fields.f_name = 'Asahina Ren'; d[KEY] = again; });
    await p.locator('#fileImport').setInputFiles(fx2.file); await p.waitForFunction(n => document.getElementById('f_name').value === n, fx2.name); await wait(400); fs.unlinkSync(fx2.file);
    const im = await P(p), mi = await pic(p);
    check('CP169-IMPORT-SHOWS-IT', im.data === again && mi.shown && mi.img, im.data.length);
    await mode(p, 'management'); await clearStatus(p);
    await choose(p, Buffer.from('this is not a picture'), 'notes.png');
    const un = await P(p), st = await p.evaluate(() => document.getElementById('statusMsg').textContent);
    check('CP169-UNREADABLE-KEEPS-PICTURE', un.unreadable === 1 && un.data === again && st === 'That picture could not be read. Try a JPEG or PNG.', {un: un.unreadable, st});
    check('CP169-SAVING-NO-ERRORS', p.errors.length === 0, p.errors); // guard
    await c.close();
  }
  // A first blank sheet whose first change is a picture saves itself when unit 16.10 is in the build (without it, nothing
  // saves a blank sheet by itself).
  {
    const {c, p} = await open(b, true, sheet, null); await mode(p, 'management'); await wait(400);
    const sv = await p.evaluate(() => !!(window.__L5R_TEST__.SV1610 && window.__L5R_TEST__.SV1610.installed));
    await choose(p, await tall(p));
    if (sv) await untilSaved(p, 2200, () => { const k = Object.keys(localStorage).filter(k => k.indexOf('l5r-sheet:local:l5r-char:') === 0);
      return k.length === 1 && JSON.parse(localStorage.getItem(k[0])).characterPicture === window.__L5R_TEST__.CP169.data; });
    else await wait(2200);
    const n = await chars(p), data = (await P(p)).data;
    const s = n ? await p.evaluate(() => JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k => k.indexOf('l5r-sheet:local:l5r-char:') === 0)))) : null;
    check('CP169-FIRST-BLANK-SAVES-PICTURE', sv ? (n === 1 && s[KEY] === data) : n === 0, {sv, n});
    check('CP169-BLANK-NO-ERRORS', p.errors.length === 0, p.errors); // guard
    await c.close();
  }
};

async function run(unitId, expectedFile, sheet) {
  const expected = JSON.parse(fs.readFileSync(expectedFile, 'utf8'));
  const {check, done} = L.checker(expected.checks);
  const info = L.sheetInfo(sheet || L.BUILD);
  console.log(`Phase 16 (Part H) ${unitId}: ${info.file} ${info.sha256} ${info.bytes}`);
  const b = await chromium.launch();
  try { await SECTIONS[unitId](b, info.file, check); }
  catch (e) { console.log('FAIL HARNESS-ERROR ' + String(e && e.stack || e).slice(0, 600)); }
  finally { await b.close(); }
  done();
}
module.exports = {run, SECTIONS};
