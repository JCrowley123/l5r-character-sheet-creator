'use strict';
// Step 3 after Phase 15 (the Combat tab: actions and wounds), round 1 board pictures. Read-only: the live sheet opened
// from its file, the test characters imported through its own Import (s3-mirumoto.json, made by make-chars.cjs; Release
// 15a A03's dense Kuni Shugenja). Each "Now" is the live sheet; each "After" is drawn in this browser only, in the
// sheet's own materials (its section cards, small-capital labels, ghost buttons, d10 dice buttons and roll window).
// Usage: sh run.sh cards.cjs <out folder>
const C = require('./common.cjs'); const {fs, path, chromium, sha, bytes, settle, wait, tab, mode, open} = C;
const out = path.resolve(process.argv[2]); fs.mkdirSync(out, {recursive: true});
const R = {source_sha256: sha, bytes, captured_utc: new Date().toISOString(), measured: {}, pictures: [], errors: []};
const M = R.measured; const BLUE = '#1d4fd6';
const MIRU = path.join(__dirname, 's3-mirumoto.json');

async function shot(p, name, clip) { const f = path.join(out, name + '.png'); await p.screenshot(clip ? {path: f, clip} : {path: f}); R.pictures.push(name); }
async function el(p, name, sel, pad) { pad = pad || 6; const b = await p.evaluate(s => { const e = document.querySelector(s); if (!e) return null; e.scrollIntoView({block: 'start'}); const r = e.getBoundingClientRect(); return {x: r.x, y: r.y, w: r.width, h: r.height}; }, sel);
  if (!b) throw new Error('no element ' + sel); await settle(p); const r = await p.evaluate(s => { const e = document.querySelector(s).getBoundingClientRect(); return {x: e.x, y: e.y, w: e.width, h: e.height}; }, sel);
  const vp = p.viewportSize(); const x = Math.max(0, r.x - pad), y = Math.max(0, r.y - pad);
  await shot(p, name, {x, y, width: Math.min(vp.width - x, r.w + 2 * pad), height: Math.min(vp.height - y, r.h + 2 * pad)}); }
// A crop from the top of one element to the bottom of another, in a tall window so the whole span fits.
async function span(p, name, topSel, botSel, pad) { pad = pad == null ? 6 : pad; await tall(p, 2600);
  await p.evaluate(s => document.querySelector(s).scrollIntoView({block: 'start'}), topSel); await settle(p);
  const r = await p.evaluate(({topSel, botSel}) => { const a = document.querySelector(topSel).getBoundingClientRect(); const all = document.querySelectorAll(botSel); const z = all[all.length - 1].getBoundingClientRect();
    const box = document.querySelector('.s3-actions') || document.body; const w = box.getBoundingClientRect(); return {x: w.x, y: a.y, w: w.width, h: z.bottom - a.y}; }, {topSel, botSel});
  const x = Math.max(0, r.x - pad), y = Math.max(0, r.y - pad); await shot(p, name, {x, y, width: r.w + 2 * pad, height: r.h + 2 * pad}); await tall(p, 844); }
// The two-weapon question ("Attack with") answered with the main hand, as a player would.
async function mainHand(p, weapon) { await wait(400); const hit = await p.evaluate(w => { const b = [...document.querySelectorAll('button')].find(x => x.offsetParent && new RegExp('main hand\\s*—\\s*' + w, 'i').test(x.innerText)); if (b) { b.click(); return true; } return false; }, weapon); await wait(400); return hit; }
async function ring(p, sel, on) { await p.evaluate(({sel, on, BLUE}) => document.querySelectorAll(sel).forEach(e => { e.style.outline = on ? `3px solid ${BLUE}` : ''; e.style.outlineOffset = on ? '3px' : ''; }), {sel, on, BLUE}); }
async function tall(p, h) { await p.setViewportSize({width: p.viewportSize().width, height: h}); await wait(500); await settle(p); }
async function load(b, phone, file, name) {
  const o = await open(b, phone, null); const p = o.p;
  await p.locator('#fileImport').setInputFiles(file); await p.waitForFunction(n => document.getElementById('f_name').value === n, name); await wait(500);
  await p.evaluate(() => { const t = document.querySelector('#carTopbar .toolbar'); if (t) t.style.display = 'none'; });
  await mode(p, 'play'); await tab(p, 'Combat'); return o;
}
// The in-page drawing kit: CSS taken from the sheet's own computed styles, and builders for the action list's rows.
async function kit(p) {
  await p.evaluate(() => {
    if (window.S3) return;
    const cs = s => getComputedStyle(document.querySelector(s));
    const h2 = cs('.car-page .section h2'), lab = cs('.car-page .field label'), sum = cs('.combat-summary'), ghost = cs('button.ghost');
    const ink = cs('body').color, line = cs('.combat-details').borderTopColor, red = '#8f2e24';
    const css = `
    .s3-turn{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;padding-bottom:8px;border-bottom:1px solid ${line}}
    .s3-turn label{display:flex;align-items:center;gap:6px;font-family:${lab.fontFamily};font-size:${lab.fontSize};letter-spacing:${lab.letterSpacing};text-transform:uppercase;color:${lab.color};margin:0}
    .s3-turn .s3-rd{font-family:${sum.fontFamily};font-size:18px;color:${sum.color}}
    .s3-this{margin:8px 0 2px;font-size:14px;color:${lab.color};display:flex;align-items:center;gap:6px}
    .s3-grp{display:flex;justify-content:space-between;align-items:baseline;margin:14px 0 2px;padding-bottom:3px;border-bottom:1px solid ${line};font-family:${lab.fontFamily};font-size:${lab.fontSize};letter-spacing:${lab.letterSpacing};text-transform:uppercase;color:${red};font-weight:700}
    .s3-grp em{font-style:normal;font-weight:400;color:${lab.color};text-transform:none;letter-spacing:0;font-size:12px}
    .s3-move{margin-top:6px}
    .s3-row{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid ${line};min-height:48px}
    .s3-row.off .s3-d{opacity:.45}.s3-row.off .s3-nm{color:${lab.color}}
    .s3-nm{flex:1 1 auto;min-width:0;font-family:${h2.fontFamily};font-size:17px;color:${ink};line-height:1.2}
    .s3-nm small{display:block;font-family:${cs('body').fontFamily};font-size:12.5px;color:${lab.color};line-height:1.3;margin-top:2px}
    .s3-nm small.why{color:${red}}
    .s3-d{flex:none;min-width:62px;min-height:44px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.05;border:1px solid ${ghost.borderTopColor};border-radius:${ghost.borderRadius};background:transparent;color:${ink};padding:2px 6px;font:inherit}
    .s3-d span{font-family:${lab.fontFamily};font-size:9.5px;letter-spacing:${lab.letterSpacing};text-transform:uppercase;color:${lab.color}}
    .s3-d b{font-family:${h2.fontFamily};font-size:17px;text-transform:none}
    .s3-d.word b{font-family:${lab.fontFamily};font-size:11px;letter-spacing:${lab.letterSpacing};text-transform:uppercase;font-weight:600}
    .s3-chips{display:flex;gap:6px;margin:8px 0 2px;flex-wrap:wrap}
    .s3-chips button{font-family:${lab.fontFamily};font-size:11px;letter-spacing:${lab.letterSpacing};text-transform:uppercase;min-height:36px;padding:0 12px;border-radius:18px;border:1px solid ${line};background:transparent;color:${ink}}
    .s3-chips button.on{border-color:${ink};font-weight:700}
    .s3-card{border:1px solid ${line};border-radius:10px;padding:10px 12px;margin:10px 0;background:rgba(255,255,255,.25)}
    .s3-k{font-family:${lab.fontFamily};font-size:${lab.fontSize};letter-spacing:${lab.letterSpacing};text-transform:uppercase;color:${lab.color};display:block;margin-bottom:3px}
    .s3-slot{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid ${line}}
    .s3-slot .s3-k{width:74px;flex:none;margin:0}
    .s3-on{font-family:${lab.fontFamily};font-size:9.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#fff;background:${red};border-radius:4px;padding:2px 6px;margin-left:6px;vertical-align:2px}
    .s3-note{font-size:13px;color:${lab.color};margin:8px 0 0;line-height:1.35}
    .s3-line{display:flex;gap:10px;padding:7px 0;border-bottom:1px solid ${line};font-size:15px;line-height:1.3}
    .s3-line .s3-k{width:86px;flex:none;margin:0;padding-top:2px}
    .s3-big{font-family:${h2.fontFamily};font-size:56px;line-height:1;color:${ink};text-align:center;margin:6px 0 2px}
    .s3-sub{text-align:center;font-size:14px;color:${lab.color}}
    .s3-q{font-family:${lab.fontFamily};font-size:${lab.fontSize};letter-spacing:${lab.letterSpacing};text-transform:uppercase;color:${lab.color};text-align:center;margin:12px 0 6px}
    .s3-two{display:grid;grid-template-columns:1fr 1fr;gap:8px}
    .s3-two button{min-height:52px}
    .s3-two button small{display:block;font-size:11px;text-transform:none;letter-spacing:0;opacity:.8}
    .s3-mv{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid ${line};min-height:44px}
    .s3-mv input{width:20px;height:20px;flex:none}
    .s3-mv .s3-nm{font-size:16px}
    .s3-cost{font-family:${lab.fontFamily};font-size:11px;font-weight:700;white-space:nowrap;border:1px solid ${line};border-radius:10px;padding:2px 8px}
    .s3-seg{display:flex;gap:4px;margin-top:5px;flex-wrap:wrap}
    .s3-seg button{font-size:11px;min-height:32px;padding:0 8px;border-radius:6px;border:1px solid ${line};background:transparent;color:${ink}}
    .s3-bar{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:3px;margin:6px 0 2px}
    .s3-bar i{height:22px;border-radius:4px;display:block}
    .s3-lv{display:grid;grid-template-columns:minmax(0,1fr) 60px 56px;font-size:14px;padding:3px 8px;border-radius:5px}
    .s3-lv span+span{text-align:right;color:${lab.color};font-size:12px}
    .s3-lv.now{box-shadow:inset 3px 0 0 ${ink};font-weight:600}.s3-lv.aft{background:rgba(143,46,36,.10);font-weight:600}
    .s3-log{display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid ${line};font-size:14.5px}
    .s3-log span{flex:1 1 auto}
    .s3-link{color:${red};text-decoration:underline;font-size:13px;background:none;border:0;padding:0}
    .s3-in{width:84px;font-family:${h2.fontFamily};font-size:20px;text-align:center;min-height:44px}
    .s3-banner{border:1px solid ${line};border-left:4px solid #2f6b45;border-radius:8px;padding:8px 10px;margin:8px 0;font-size:14px;background:rgba(47,107,69,.06)}
    .s3-banner b{display:block;font-size:15px}
    .s3-tabs{display:flex;gap:6px;margin:4px 0 10px}
    .s3-tabs button{flex:1;min-height:40px}
    .s3-tabs button.on{background:${ink};color:#fbf7ec}`;
    const st = document.createElement('style'); st.id = 's3css'; st.textContent = css; document.head.appendChild(st);
    const E = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
    window.S3 = {E,
      row: (nm, sub, btns, cls) => `<div class="s3-row ${cls || ''}"><div class="s3-nm">${E(nm)}${sub ? `<small class="${/^(Full Attack|Defense stance)/.test(sub) ? 'why' : ''}">${E(sub)}</small>` : ''}</div>${(btns || []).map(b => `<button type="button" class="s3-d ${b[2] || ''}"><span>${E(b[0])}</span><b>${E(b[1])}</b></button>`).join('')}</div>`,
      grp: (t, n) => `<div class="s3-grp s3-g-${t.split(' ')[0].toLowerCase()}">${E(t)}<em>${E(n)}</em></div>`,
      info: () => `<button type="button" class="sk-info-btn" style="margin-left:auto">&#9432;</button>`,
      modal: (title, sub, body) => { document.querySelectorAll('.s3-ov').forEach(e => e.remove()); const o = document.createElement('div'); o.className = 'roll-modal-overlay s3-ov'; o.style.display = 'flex';
        o.innerHTML = `<div class="roll-modal"><div class="roll-modal-head"><div><h3>${E(title)}</h3><div class="notation">${E(sub)}</div></div><button type="button" class="rm-btn">✕</button></div><div>${body}</div></div>`; document.body.appendChild(o); return o; },
      combat: () => document.querySelector('.car-page[data-tab-label="Combat"]:not([data-clone]) .section'),
    };
  });
}
// Values the board quotes, read from the live sheet.
async function readMiru(p) {
  return p.evaluate(() => {
    const v = id => document.getElementById(id).value;
    const T = window.__L5R_TEST__;
    const rows = [...document.querySelectorAll('#weaponsBody tr')].map(t => ({name: t.querySelector('.wp-name').value, hand: t.querySelector('.wp-hand').value, skill: t.querySelector('.wp-skill').value,
      atk: t.querySelector('.wp-roll').value || t.querySelector('.wp-roll').placeholder, dmg: t.querySelector('.wp-dmg').value || t.querySelector('.wp-dmg').placeholder, size: t.querySelector('.wp-size').value}));
    const ring = n => +((document.getElementById('ring_' + n) || document.getElementById('f_ring_' + n) || {}).value || 0);
    const d = T.collectData();
    return {rows, tn: v('f_currentTN'), baseTN: v('f_baseTN'), armorTN: v('f_armorTN'), red: v('f_armorRed'), armorName: v('f_armorName'), init: v('f_initiative'),
      rings: d.rings, traits: d.traits, insight: v('f_insightRank') || (d.fields && d.fields.f_insightRank), void: d.voidCurrent,
      woundMax: (document.getElementById('woundsTakenSlider') || {}).max, header: document.getElementById('sh161Header') ? document.getElementById('sh161Header').innerText.replace(/\s+/g, ' ').trim() : null};
  });
}
(async () => {
  const b = await chromium.launch();
  // ================= Mirumoto Kenji, phone =================
  {
    const {c, p} = await load(b, true, MIRU, 'Mirumoto Kenji'); await kit(p);
    const V = M.miru = await readMiru(p);
    M.miru.page = await p.evaluate(() => { const g = document.querySelector('.car-page[data-tab-label="Combat"]:not([data-clone])'); return {scroll: g.scrollHeight, client: g.clientHeight}; });
    // ---- Now: the Combat page, its first screen, then the whole page
    await shot(p, 'now-combat-top');
    await tall(p, 1800); await shot(p, 'now-combat-tall'); await tall(p, 844);
    // ---- Now: the Weapons card open (where weapons and their hands live today)
    await p.evaluate(() => { document.getElementById('weaponsDetails').open = true; }); await settle(p);
    await ring(p, '#weaponsDetails', true); await el(p, 'now-weapons', '#weaponsDetails'); await ring(p, '#weaponsDetails', false);
    await ring(p, '#weaponsBody .wp-hand-row', true); await el(p, 'now-hand', '#weaponsDetails'); await ring(p, '#weaponsBody .wp-hand-row', false);
    await p.evaluate(() => { document.getElementById('weaponsDetails').open = false; document.getElementById('armorTnDetails').open = true; }); await settle(p);
    await ring(p, '#f_armorName,#f_armorTN,#f_armorRed', true); await el(p, 'now-armor', '#armorTnDetails'); await ring(p, '#f_armorName,#f_armorTN,#f_armorRed', false);
    await p.evaluate(() => { document.getElementById('armorTnDetails').open = false; }); await settle(p);
    // ---- Now: wounds (the Void card's damage row open, and the wound section)
    await p.evaluate(() => { document.getElementById('combatActiveToggle').click(); }); await wait(300);
    await p.evaluate(() => { const r = document.getElementById('voidDamageRow'); r.style.display = ''; const btn = [...document.querySelectorAll('#voidSpendButtons button')].find(x => /reduce damage/i.test(x.textContent)); if (btn) btn.click(); }); await wait(300);
    await ring(p, '#voidDamageRow', true); await el(p, 'now-void-damage', '.void-panel'); await ring(p, '#voidDamageRow', false);
    await p.evaluate(() => { const x = document.getElementById('voidDamageCancel'); if (x) x.click(); }); await wait(200);
    await el(p, 'now-wounds', '.wound-section');
    M.miru.voidButtons = await p.evaluate(() => [...document.querySelectorAll('#voidSpendButtons button')].map(x => x.textContent.trim()));
    // ---- Now: the header (phone)
    await p.evaluate(() => document.querySelectorAll('.car-page:not([data-clone]), .car-page:not([data-clone]) .car-page-inner').forEach(e => e.scrollTo(0, 0))); await settle(p);
    await el(p, 'now-header-fight', '#carTopbar', 0);
    await p.evaluate(() => { document.getElementById('combatActiveToggle').click(); }); await wait(300);
    await el(p, 'now-header', '#carTopbar', 0);

    // ---- After (card 1): the action list. Built from the live page's own parts: Armor & TN (closed), the new Actions
    // card (the round line moves into it; the Void card's own spend buttons become its Free actions), Stance, Wounds.
    const drawList = async o => {
      o = o || {};
      await p.evaluate(({V, o}) => {
        const S = window.S3, sec = S.combat(), E = S.E;
        { const t = document.getElementById('combatActiveToggle'); if (!t.checked) t.click(); }
        const w = V.rows.filter(r => !o.equipOnly || r.name !== 'Yumi');
        const handTxt = r => r.hand === 'off' ? 'Off hand' : (r.name === 'Yumi' ? 'Bow' : 'Main hand');
        const skillTxt = r => r.skill ? `${r.skill}` : '';
        let html = `<div class="s3-turn"><label><input type="checkbox" checked> In a fight</label><span class="s3-rd">Round 2</span><button type="button" class="ghost">Next Round</button><button type="button" class="ghost">Reset</button></div>`;
        if (o.chips) html += `<div class="s3-chips"><button class="on">All</button><button>Complex</button><button>Simple</button><button>Free</button></div>`;
        html += `<p class="s3-this">This turn: 1 Complex action, or 2 Simple, and any Free actions ${S.info()}</p>`;
        html += S.grp('Complex actions', 'one a turn');
        for (const r of w) {
          let sub = `${handTxt(r)} · ${skillTxt(r)}`;
          if (r.name === 'Wakizashi' && o.dual !== false) sub = 'Off hand · Way of the Dragon: no penalty';
          if (r.name === 'Yumi' && o.ranged) sub = o.ranged;
          const off = r.name === 'Yumi' && o.rangedOff;
          html += S.row(r.name, sub, [['Attack', r.atk], ['Damage', r.dmg]], off ? 'off s3-ranged' : (r.name === 'Yumi' ? 's3-ranged' : ''));
        }
        if (o.spells) for (const s of o.spells) html += S.row(s.name, s.sub, [['Cast', s.dice, s.dice.length > 5 ? 'word' : '']], 's3-spell');
        html += S.row('Use a Skill', 'Any other Skill roll', [['Skills', '›', 'word']]);
        html += S.grp('Simple actions', 'two a turn');
        html += S.row('Draw or put away a weapon', 'Medium or large; small ones are Free', [['Hands', '›', 'word']]);
        html += `<div class="s3-row"><div class="s3-nm">Guard someone<small>An ally within 5 ft: their Armor TN +10, yours −5, until your next turn</small></div></div>`;
        if (o.kata) html += S.row(o.kata.name, o.kata.sub, [['Kata', 'Activate', 'word']], 's3-kata');
        if (o.move) html += S.row('Move', `Up to ${o.move.simple} ft (Water ${o.move.water} × 10)`, [], 's3-move');
        html += S.grp('Free actions', 'each once a Round');
        html += `<div class="s3-free-void"></div>`;
        if (o.kiho) html += S.row(o.kiho.name, o.kiho.sub, [['Kiho', 'Use', 'word']], 's3-kiho');
        if (o.move) html += S.row('Move', `Up to ${o.move.free} ft (Water ${o.move.water} × 5); at most ${o.move.max} ft a Round`, [], 's3-move');
        html += S.row('Draw a small weapon, or drop something', '', []);
        const card = document.createElement('details'); card.className = 'combat-details s3-actions'; card.open = true;
        card.innerHTML = `<summary class="combat-summary">Actions</summary><div class="combat-details-body">${html}</div>`;
        // The Void card's live spend list moves into Free actions, as it is.
        const vp = document.querySelector('.void-panel'); card.querySelector('.s3-free-void').append(document.getElementById('voidDisabledReason'), document.getElementById('voidSpendButtons'), document.getElementById('voidPanelNote'));
        document.getElementById('voidDetails').style.display = 'none';
        document.getElementById('weaponsDetails').style.display = 'none';
        document.getElementById('armorTnDetails').after(card);
        // The wound section keeps its place at the end (cards in Part 4 change it).
      }, {V, o});
      await settle(p);
    };
    await drawList();
    await tall(p, 1900); await p.evaluate(() => document.querySelectorAll('.car-page:not([data-clone]), .car-page:not([data-clone]) .car-page-inner').forEach(e => e.scrollTo(0, 0))); await settle(p);
    M.miru.listPage = await p.evaluate(() => { const g = document.querySelector('.car-page[data-tab-label="Combat"]:not([data-clone])'); const a = document.querySelector('.s3-actions').getBoundingClientRect(); const t = g.getBoundingClientRect();
      return {scroll: g.scrollHeight, actionsTop: Math.round(a.y - t.y), actionsH: Math.round(a.height), firstAttackTop: Math.round(document.querySelector('.s3-row .s3-d').getBoundingClientRect().y - t.y)}; });
    await shot(p, 'after-list-tall');
    await tall(p, 844); await p.evaluate(() => document.querySelectorAll('.car-page:not([data-clone]), .car-page:not([data-clone]) .car-page-inner').forEach(e => e.scrollTo(0, 0))); await settle(p);
    await shot(p, 'after-list-top');
    // chips (card 2)
    await p.evaluate(() => { document.querySelector('.s3-actions .combat-details-body .s3-turn').insertAdjacentHTML('afterend', '<div class="s3-chips"><button class="on">All</button><button>Complex</button><button>Simple</button><button>Free</button></div>'); });
    await ring(p, '.s3-chips', true); await settle(p); await shot(p, 'after-chips-top'); await p.evaluate(() => document.querySelector('.s3-chips').remove());
    // Move (card 5, question 9): Water Ring and what Lame / Small / Blind would do
    const water = +V.rings.water;
    M.miru.move = {water, simple: water * 10, free: water * 5, max: water * 20};
    await span(p, 'now-move', '.s3-actions .s3-g-simple', '.s3-free-void');
    await p.evaluate(m => { const S = window.S3; const g = [...document.querySelectorAll('.s3-actions .s3-grp')];
      g[2].insertAdjacentHTML('beforebegin', S.row('Move', `Up to ${m.simple} ft (Water ${m.water} × 10)`, [], 's3-move'));
      document.querySelector('.s3-free-void').insertAdjacentHTML('afterend', S.row('Move', `Up to ${m.free} ft (Water ${m.water} × 5); at most ${m.max} ft a Round`, [], 's3-move')); }, M.miru.move);
    await ring(p, '.s3-move', true); await span(p, 'after-move', '.s3-actions .s3-g-simple', '.s3-move'); await ring(p, '.s3-move', false);
    await p.evaluate(() => document.querySelectorAll('.s3-move').forEach(e => e.remove()));
    // Kata (card 4), from the sheet's own Kata library
    M.kata = await p.evaluate(() => { const L = window.__L5R_TEST__.KATA_LIBRARY; const arr = Array.isArray(L) ? L : Object.values(L); const k = arr.find(x => /Striking as Void/i.test(x.name)) || arr[0];
      return {name: k.name, ring: k.ring || k.element || '', mastery: k.mastery || k.rank || '', schools: k.schools || '', desc: String(k.desc || k.effect || '').slice(0, 120)}; });
    await p.evaluate(k => { const S = window.S3; const g = [...document.querySelectorAll('.s3-actions .s3-grp')];
      g[2].insertAdjacentHTML('beforebegin', S.row(k.name, `Kata · ${k.ring} ${k.mastery} · Simple action to activate · one active at a time`, [['Kata', 'Activate', 'word']], 's3-kata')); }, M.kata);
    await ring(p, '.s3-kata', true); await span(p, 'after-kata', '.s3-actions .s3-g-simple', '.s3-kata'); await ring(p, '.s3-kata', false);
    await p.evaluate(() => document.querySelectorAll('.s3-kata').forEach(e => e.remove()));
    // Ranged (card 13): the bow's row with its arrows, and greyed in Full Attack
    await p.evaluate(() => { const r = document.querySelector('.s3-ranged small'); r.textContent = 'Bow · Willow Leaf · 20 left · range asked when you attack'; });
    await ring(p, '.s3-ranged', true); await el(p, 'after-ranged', '.s3-actions');
    await p.evaluate(() => { const r = document.querySelector('.s3-ranged'); r.classList.add('off'); r.querySelector('small').textContent = 'Full Attack: no ranged attacks this round'; r.querySelector('small').className = 'why'; });
    await el(p, 'after-ranged-fa', '.s3-actions'); await ring(p, '.s3-ranged', false);
    await c.close();
  }
  // ================= Mirumoto: the Full Attack refusal today, the roll preview and the result =================
  {
    const {c, p} = await load(b, true, MIRU, 'Mirumoto Kenji'); await kit(p);
    await p.evaluate(() => { document.getElementById('weaponsDetails').open = true; });
    await p.evaluate(() => { const t = window.__L5R_TEST__; if (typeof t.setCurrentStance === 'function') t.setCurrentStance('Full Attack'); else document.querySelector('.stance-tile-btn[data-stance="Full Attack"],.stance-tile:nth-child(2) button').click(); }); await wait(300);
    await p.evaluate(() => { const tr = [...document.querySelectorAll('#weaponsBody tr')].find(t => t.querySelector('.wp-name').value === 'Yumi'); tr.querySelector('.wp-roll-btn').click(); }); await wait(500);
    M.bowPrompt = await p.evaluate(() => { const b = [...document.querySelectorAll('button')].filter(x => x.offsetParent && /main hand|off hand|both weapons/i.test(x.innerText)); return b.map(x => x.innerText.replace(/\s+/g, ' ').trim()); });
    await shot(p, 'now-bow-prompt'); M.fullAttackHand = await mainHand(p, 'Yumi'); await wait(500);
    M.fullAttackAlert = await p.evaluate(() => { const o = document.getElementById('appConfirmOverlay'); return o && getComputedStyle(o).display !== 'none' ? document.getElementById('appConfirmMsg').textContent.trim() : null; });
    await shot(p, 'now-ranged-fa');
    await p.keyboard.press('Escape'); await wait(300); const ok = p.locator('#appConfirmOk'); if (await ok.first().isVisible().catch(() => false)) await ok.first().click(); await wait(300);
    await p.evaluate(() => { const t = window.__L5R_TEST__; if (typeof t.setCurrentStance === 'function') t.setCurrentStance('Attack'); }); await wait(200);
    // The Wakizashi is put in the main hand for these pictures only, so the attack opens without the "which hand" question.
    await p.evaluate(() => { let a = 20261211; Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; });
    await p.evaluate(() => { const tr = [...document.querySelectorAll('#weaponsBody tr')].find(t => t.querySelector('.wp-name').value === 'Katana'); tr.querySelector('.wp-roll-btn').click(); }); M.previewHand = await mainHand(p, 'Katana');
    await p.waitForFunction(() => getComputedStyle(document.getElementById('rollPreviewOverlay')).display !== 'none', null, {timeout: 10000}); await wait(300);
    M.preview = await p.evaluate(() => ({sub: document.getElementById('rollPreviewSubtitle').textContent, body: document.getElementById('rollPreviewBody').innerText.replace(/\s+/g, ' ').slice(0, 400)}));
    await shot(p, 'now-preview');
    await p.evaluate(() => { const S = window.S3, E = S.E; const box = document.createElement('div'); box.className = 's3-raises';
      const mv = (nm, fx, cost, o) => `<div class="s3-mv ${o && o.off ? 's3-off' : ''}" style="${o && o.off ? 'opacity:.5' : ''}"><input type="checkbox" ${o && o.on ? 'checked' : ''} ${o && o.off ? 'disabled' : ''}><div class="s3-nm">${E(nm)}<small>${E(fx)}</small>${o && o.seg ? `<div class="s3-seg">${o.seg}</div>` : ''}</div><span class="s3-cost">${E(cost)}</span></div>`;
      box.innerHTML = `<div class="s3-grp" style="margin-top:6px">Raises<em>2 of 2 called · your Void Ring is 2</em></div>` +
        mv('Knockdown', 'If it hits: normal damage, then a contested Strength roll; if you win they fall Prone. 4 Raises against four legs', '2', {on: true}) +
        mv('Feint', 'If it hits, half of what you beat the TN by is added to damage (at most Insight Rank × 5)', '2', {off: true}) +
        mv('Called Shot', 'Aim at one part of the body; the GM decides any effect', '1–4', {off: true, seg: '<button>Limb 1</button><button>Hand or foot 2</button><button>Head 3</button><button>Eye 4</button>'}) +
        mv('Increased Damage', '+1k0 damage for each Raise', '1+', {off: true}) +
        mv('Disarm', 'Needs 3 Raises; you can call 2. Deals 2k1, then a contested Strength roll', '3', {off: true}) +
        mv('Extra Attack', 'Needs 5 Raises; you can call 2', '5', {off: true}) +
        `<p class="s3-note">The result will show −10 for 2 Raises. Guard is a Simple action in the list, not a Raise.</p>`;
      const body = document.getElementById('rollPreviewBody'); body.insertBefore(box, body.querySelector('button, .rp-actions, .roll-preview-actions') ? body.lastElementChild : null); });
    await ring(p, '.s3-raises', true); await tall(p, 1300); await shot(p, 'after-preview'); await ring(p, '.s3-raises', false);
    await p.evaluate(() => document.querySelector('.s3-raises').remove()); await tall(p, 844);
    await p.evaluate(() => document.getElementById('rollPreviewGo').click());
    await p.waitForFunction(() => getComputedStyle(document.getElementById('rollModalOverlay')).display !== 'none', null, {timeout: 10000}); await wait(500);
    M.result = await p.evaluate(() => ({title: document.getElementById('rollModalTitle').textContent, notation: document.getElementById('rollModalNotation').textContent, body: document.getElementById('rollModalBody').innerText.replace(/\s+/g, ' ').slice(0, 500),
      total: (document.querySelector('#rollModalBody .roll-total, #rollModalBody .total, #rollModalBody [class*="total"]') || {}).textContent || null}));
    await tall(p, 1300); await shot(p, 'now-result');
    // After: the big number, Raises and penalties already taken off, then Hit or Miss. Read the rolled total from the live result.
    const tot = await p.evaluate(() => { const t = document.getElementById('rollModalBody').innerText.match(/Total[^0-9-]*(-?\d+)/i) || document.getElementById('rollModalBody').innerText.match(/(\d+)\s*$/m); return t ? +t[1] : null; });
    M.result.totalRead = tot;
    await p.evaluate(({tot, dmg}) => { const S = window.S3; const box = document.createElement('div'); box.className = 's3-res';
      const big = [...document.querySelectorAll('#rollModalBody *')].find(e => !e.children.length && e.textContent.trim() === String(tot)); if (big) { big.textContent = String(tot - 10); big.insertAdjacentHTML('afterend', `<div class="s3-sub s3-subline">${tot} rolled, −10 for 2 Raises (Knockdown)</div>`); }
      box.innerHTML = `<div class="s3-q">What did the GM say?</div>
        <div class="s3-two"><button type="button" class="ghost">Hit<small>Roll damage ${dmg}, then Knockdown's contest</small></button><button type="button" class="ghost">Miss</button></div>`;
      const body = document.getElementById('rollModalBody'); const anchor = body.querySelector('.s3-subline'); const blk = anchor && anchor.parentElement !== body ? anchor.parentElement : anchor; (blk || body.firstChild).after(box); }, {tot, dmg: M.miru.rows[0].dmg});
    await ring(p, '.s3-res,.s3-subline', true); await shot(p, 'after-result'); await ring(p, '.s3-res,.s3-subline', false);
    await c.close();
  }
  // ================= Mirumoto: Equipment page, wounds sheets, header with Rest, the fight after a reload =================
  {
    const {c, p} = await load(b, true, MIRU, 'Mirumoto Kenji'); await kit(p);
    const V = M.miru;
    // ---- Equipment page today, then with Equipped, Weapons you own and Armour you own
    await tab(p, 'Equipment'); await shot(p, 'now-equipment');
    await p.evaluate(V => { const S = window.S3, E = S.E; const sec = document.querySelector('.car-page[data-tab-label="Equipment"]:not([data-clone]) .section');
      const eq = document.createElement('div'); eq.className = 's3-equip';
      const own = (nm, tag, sub, btn) => `<div class="s3-row"><div class="s3-nm">${E(nm)}${tag ? `<span class="s3-on">${E(tag)}</span>` : ''}<small>${E(sub)}</small></div><button type="button" class="ghost">${E(btn)}</button></div>`;
      const k = V.rows.find(r => r.name === 'Katana'), w = V.rows.find(r => r.name === 'Wakizashi'), y = V.rows.find(r => r.name === 'Yumi');
      eq.innerHTML = `<div class="s3-card s3-equipped"><span class="s3-k" style="color:#8f2e24;font-weight:700">Equipped</span>
        <div class="s3-slot"><span class="s3-k">Main hand</span><div class="s3-nm">${E(k.name)}<small>${E(k.atk)} attack · ${E(k.dmg)} damage · ${E(k.size || 'Medium')}</small></div><button type="button" class="ghost">Change</button></div>
        <div class="s3-slot"><span class="s3-k">Off hand</span><div class="s3-nm">${E(w.name)}<small>${E(w.atk)} attack · ${E(w.dmg)} damage · ${E(w.size || 'Medium')}</small></div><button type="button" class="ghost">Change</button></div>
        <div class="s3-slot s3-wornslot"><span class="s3-k">Worn</span><div class="s3-nm">${E(V.armorName)}<small>+${E(V.armorTN)} Armor TN · Reduction ${E(V.red)}</small></div><button type="button" class="ghost">Change</button></div>
        <p class="s3-note s3-dw">Two weapons equipped: the sheet works out dual-wielding from these two slots (Way of the Dragon applies).</p>
        <p class="s3-note">Only what is equipped appears on Combat.</p></div>
        <div class="s3-card s3-weapons"><span class="s3-k" style="color:#8f2e24;font-weight:700">Weapons you own</span>
        ${own(k.name, 'Main hand', `${k.skill} · ${k.size || 'Medium'}`, 'Unequip')}${own(w.name, 'Off hand', `${w.skill} · ${w.size || 'Medium'}`, 'Unequip')}${own(y.name, '', `${y.skill} · Bow · 20 arrows`, 'Equip')}
        <button type="button" class="ghost add-row-btn">+ Add Weapon</button></div>
        <div class="s3-card s3-armour"><span class="s3-k" style="color:#8f2e24;font-weight:700">Armour you own</span>
        ${own(V.armorName, 'Worn', `+${V.armorTN} Armor TN · Reduction ${V.red}`, 'Take off')}
        <button type="button" class="ghost add-row-btn">+ Add Armour</button></div>`;
      sec.querySelector('h2').after(eq); }, V);
    await ring(p, '.s3-equipped,.s3-weapons,.s3-armour', true); await tall(p, 1500); await shot(p, 'after-equipment'); await ring(p, '.s3-equipped,.s3-weapons,.s3-armour', false); await tall(p, 844);
    await ring(p, '.s3-equipped .s3-slot:not(.s3-wornslot),.s3-dw', true); await el(p, 'after-hand', '.s3-equipped'); await ring(p, '.s3-equipped .s3-slot:not(.s3-wornslot),.s3-dw', false);
    // Question 8: armour as an item with a type
    await p.evaluate(V => { const a = document.querySelector('.s3-armour'); a.querySelector('.s3-row small').textContent = `Light armour · +${V.armorTN} Armor TN · Reduction ${V.red} · Athletics and Stealth TN +5`;
      a.querySelector('.add-row-btn').insertAdjacentHTML('beforebegin', `<div class="s3-row"><div class="s3-nm" style="font-size:15px">Type<small>Light, Heavy, or Other (type its own numbers)</small></div><select class="field" style="max-width:110px"><option>Light</option></select></div>`); }, V);
    await ring(p, '.s3-armour', true); await el(p, 'after-armor', '.s3-armour'); await ring(p, '.s3-armour', false);
    // ---- Wounds: the Take damage and Heal sheets, and the wound log (Earth, Stamina and Insight read from the sheet)
    await tab(p, 'Combat');
    const W = M.wounds = await p.evaluate(() => { const T = window.__L5R_TEST__; const d = T.collectData();
      const bar = [...document.querySelectorAll('#woundBar .wound-seg')].map(s => ({t: s.getAttribute('title') || s.getAttribute('aria-label') || s.textContent.trim()}));
      return {earth: Math.min(+d.traits.stamina, +d.traits.willpower), stamina: +d.traits.stamina, willpower: +d.traits.willpower, max: +document.getElementById('woundsTakenSlider').max, bar,
        summary: document.getElementById('woundSummaryLine').textContent.trim(), insight: +(document.getElementById('f_insightRank') || {}).value || null}; });
    // level thresholds from the sheet's own track: read each level's top by stepping the wound box
    W.levels = await p.evaluate(() => { const f = document.getElementById('f_woundsTaken'); const out = []; let last = null;
      for (let n = 0; n <= +document.getElementById('woundsTakenSlider').max; n++) { f.value = String(n); f.dispatchEvent(new Event('input', {bubbles: true}));
        const line = document.getElementById('woundSummaryLine').textContent; const name = line.split('—')[0].trim(); if (name !== last) { const m = line.match(/\+(\d+)/); out.push({name, from: n, pen: /No TN penalty/i.test(line) ? '+0' : (m ? '+' + m[1] : '—'), line}); last = name; } }
      f.value = '0'; f.dispatchEvent(new Event('input', {bubbles: true})); return out; });
    const lv = W.levels, top = i => (i + 1 < lv.length ? lv[i + 1].from - 1 : W.max);
    const lvRows = (now, after) => lv.map((l, i) => `<div class="s3-lv ${i === now ? 'now' : ''} ${i === after ? 'aft' : ''}"><span>${l.name}${i === now ? ' · now' : ''}${i === after ? ' · after this' : ''}</span><span>${l.from}–${top(i)}</span><span>${l.pen}</span></div>`).join('');
    const red = +V.red; const taken0 = 12, rolled = 12, dealt = rolled - red, after = taken0 + dealt;
    const lvOf = n => { let k = 0; lv.forEach((l, i) => { if (n >= l.from) k = i; }); return k; };
    M.take = {before: taken0, rolled, red, dealt, after, nowLevel: lv[lvOf(taken0)].name, afterLevel: lv[lvOf(after)].name};
    await p.evaluate(({M, lvRows}) => { const S = window.S3; const t = M.take;
      S.modal('Wounds', `${t.before} of ${M.wounds.max} · ${t.nowLevel}`, `<div class="s3-tabs"><button class="ghost on">Take damage</button><button class="ghost">Heal</button></div>
        <div class="s3-line"><span class="s3-k">Damage rolled</span><input class="s3-in" value="${t.rolled}"><span style="align-self:center">− Reduction ${t.red} = <b>${t.dealt} Wounds</b></span></div>
        <div class="s3-mv"><input type="checkbox"><div class="s3-nm">Spend a Void Point: 10 fewer<small>One Void spend a Round; ${M.miru.void} Void Points left</small></div></div>
        <span class="s3-k" style="margin-top:10px">Wound track · ${t.before} now → ${t.after}</span>${lvRows}
        <p class="s3-note">If a hit would kill you, Great Destiny or Dark Fate is offered here when you have it.</p>
        <button type="button" class="ghost" style="width:100%;margin-top:10px;min-height:48px">Take ${t.dealt} Wounds</button>`); }, {M, lvRows: lvRows(lvOf(taken0), lvOf(after))});
    await tall(p, 1100); await el(p, 'after-take', '.s3-ov .roll-modal', 8); await tall(p, 844);
    // Heal (card 15): other healing a number; a night's rest goes to Rest
    const heal = M.heal = {stamina: W.stamina, insight: V.insight ? +V.insight : null};
    heal.night = heal.insight != null ? heal.stamina * 2 + heal.insight : null;
    await p.evaluate(({M}) => { const S = window.S3; const t = M.take, h = M.heal;
      S.modal('Wounds', `${t.after} of ${M.wounds.max} · ${t.afterLevel}`, `<div class="s3-tabs"><button class="ghost">Take damage</button><button class="ghost on">Heal</button></div>
        <div class="s3-line"><span class="s3-k">Other healing</span><input class="s3-in" value="6"><span style="align-self:center">Medicine, a spell, a potion</span></div>
        <button type="button" class="ghost" style="width:100%;margin-top:8px;min-height:48px">Heal 6 Wounds</button>
        <div class="s3-line" style="margin-top:10px"><span class="s3-k">A night's rest</span><span>Heals ${h.night} (2 × Stamina ${h.stamina} + Insight Rank ${h.insight}) and brings back Void Points and spell slots: <button class="s3-link">Rest ›</button></span></div>`); }, {M});
    await el(p, 'after-heal', '.s3-ov .roll-modal', 8); await p.evaluate(() => document.querySelectorAll('.s3-ov').forEach(e => e.remove()));
    // The wound log in the Wounds section (card 16)
    await p.evaluate(({M}) => { const t = M.take; const f = document.getElementById('f_woundsTaken'); f.value = String(t.after); f.dispatchEvent(new Event('input', {bubbles: true}));
      const ws = document.querySelector('.wound-section'); ws.querySelector('.wound-controls').style.display = 'none';
      ws.insertAdjacentHTML('beforeend', `<div class="s3-two" style="margin-top:10px"><button type="button" class="ghost">Take damage</button><button type="button" class="ghost">Heal</button></div>
        <div class="s3-log-box"><div class="s3-grp" style="margin-top:14px">Wound log<em><button class="s3-link">Adjust total</button></em></div>
        <div class="s3-log"><span>Round 2 · took ${t.dealt} (${t.rolled} − Reduction ${t.red}) → ${t.afterLevel}</span><button type="button" class="ghost">Undo</button></div>
        <div class="s3-log"><span>Round 1 · took ${t.before} (25 − Reduction ${t.red} − Void 10) → ${t.nowLevel}</span></div>
        <div class="s3-log"><span>The fight started · Healthy, no Wounds</span></div>
        <p class="s3-note">Only the latest entry can be undone.</p></div>`); }, {M});
    await ring(p, '.s3-log-box', true); await el(p, 'after-log', '.wound-section'); await ring(p, '.s3-log-box', false);
    // ---- Rest in the header (card 18), and greyed in a fight (card 19)
    await p.evaluate(() => document.querySelectorAll('.car-page:not([data-clone]), .car-page:not([data-clone]) .car-page-inner').forEach(e => e.scrollTo(0, 0)));
    const restBtn = async dis => p.evaluate(dis => { document.querySelectorAll('.s3-rest').forEach(e => e.remove()); const h = document.getElementById('sh161Header');
      const m = [...document.querySelectorAll('#carTopbar button')].find(x => /^\s*manage\s*$/i.test(x.textContent)) || document.getElementById('pm128More');
      const r = m.cloneNode(false); r.removeAttribute('id'); r.className = (m.className || '') + ' s3-rest'; r.textContent = 'Rest'; r.disabled = !!dis;
      r.style.cssText = 'justify-self:end;align-self:center;grid-column:3;' + (dis ? 'opacity:.45;' : '');
      const g = h.querySelector('.sh161-stats'); g.appendChild(r); const b = r.getBoundingClientRect(), v = g.querySelector('[data-stat="void"]').getBoundingClientRect();
      return {cols: getComputedStyle(g).gridTemplateColumns, rest: {x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height)}, voidY: Math.round(v.y), sameRow: Math.abs(b.y + b.height / 2 - (v.y + v.height / 2)) < 20, inside: b.right <= innerWidth}; }, dis);
    M.headerLayout = await restBtn(false); await settle(p);
    await ring(p, '.s3-rest', true); await el(p, 'after-header', '#carTopbar', 0); await ring(p, '.s3-rest', false);
    await p.evaluate(() => { document.getElementById('combatActiveToggle').click(); }); await wait(300);
    await restBtn(true); await settle(p);
    await p.evaluate(() => { document.getElementById('sh161Header').insertAdjacentHTML('afterend', '<p class="s3-note s3-why" style="margin:2px 0 4px">Rest waits until the fight ends: untick In a fight first.</p>'); });
    await ring(p, '.s3-rest,.s3-why', true); await el(p, 'after-header-fight', '#carTopbar', 0); await ring(p, '.s3-rest,.s3-why', false);
    await p.evaluate(() => document.querySelectorAll('.s3-why').forEach(e => e.remove()));
    // ---- The fight after a reload (card 20): today it is lost; after, it is kept
    await p.evaluate(() => { const T = window.__L5R_TEST__; if (typeof T.setCurrentStance === 'function') T.setCurrentStance('Defense'); document.getElementById('btnNextRound').click(); document.getElementById('btnNextRound').click(); }); await wait(300);
    M.beforeReload = await p.evaluate(() => ({round: document.getElementById('combatRoundNumber').value, stance: document.getElementById('combatStance').value, active: document.getElementById('isCombatActive').value}));
    // What a save holds: the sheet's own collectData(), which every save, autosave and Export JSON writes.
    const saved = await p.evaluate(() => JSON.stringify(window.__L5R_TEST__.collectData()));
    M.savedHasFight = /combatRound|isCombatActive|combatStance/.test(saved); M.savedWounds = JSON.parse(saved).fields.f_woundsTaken;
    fs.writeFileSync(path.join(out, 'fight-saved.json'), saved);
    await c.close();
  }
  {
    // Today: that save opened again (as after the app is closed and opened) — the wounds come back, the fight does not.
    const {c, p} = await load(b, true, path.join(out, 'fight-saved.json'), 'Mirumoto Kenji'); await kit(p);
    M.afterReload = await p.evaluate(() => ({round: document.getElementById('combatRoundNumber').value, stance: document.getElementById('combatStance').value, active: document.getElementById('isCombatActive').value}));
    await shot(p, 'now-reload');
    await p.evaluate(() => { const T = window.__L5R_TEST__; document.getElementById('combatActiveToggle').click(); if (typeof T.setCurrentStance === 'function') T.setCurrentStance('Defense'); document.getElementById('btnNextRound').click(); document.getElementById('btnNextRound').click();
      document.querySelector('.car-page[data-tab-label="Combat"]:not([data-clone]) .section h2').insertAdjacentHTML('afterend', '<div class="s3-banner s3-kept"><b>Your fight was kept</b>Round 3, Defense stance, the Void you spent this Round and the wound log. ✕</div>'); }); await wait(300);
    await ring(p, '.s3-kept', true); await shot(p, 'after-reload'); await ring(p, '.s3-kept', false);
    await c.close();
  }
  // ================= Laptop header, today and with Rest =================
  {
    const {c, p} = await load(b, false, MIRU, 'Mirumoto Kenji'); await kit(p);
    await el(p, 'now-header-laptop', '#carTopbar', 0);
    await p.evaluate(() => { const h = document.getElementById('sh161Header'); const m = [...document.querySelectorAll('#carTopbar button')].find(x => /^\s*manage\s*$/i.test(x.textContent));
      const r = m.cloneNode(false); r.removeAttribute('id'); r.className = (m.className || '') + ' s3-rest'; r.textContent = 'Rest'; r.style.cssText = 'margin-left:16px;align-self:center;flex:none'; h.querySelector('.sh161-band').appendChild(r); }); await settle(p);
    M.headerLaptop = await p.evaluate(() => { const b = document.querySelector('.s3-rest').getBoundingClientRect(), m = [...document.querySelectorAll('#carTopbar button')].find(x => /^\s*manage\s*$/i.test(x.textContent)).getBoundingClientRect(); return {restRight: Math.round(b.right), restW: Math.round(b.width), gapToMore: Math.round(document.getElementById('pm128Actions').getBoundingClientRect().x - b.right)}; });
    await ring(p, '.s3-rest', true); await el(p, 'after-header-laptop', '#carTopbar', 0);
    await c.close();
  }
  // ================= The dense Kuni Shugenja: spells in the list, and the Rest sheet =================
  {
    const {c, p} = await open(b, true, 'dense'); await p.evaluate(() => { const t = document.querySelector('#carTopbar .toolbar'); if (t) t.style.display = 'none'; });
    await mode(p, 'play'); await tab(p, 'Combat'); await kit(p);
    const K = M.kuni = await p.evaluate(() => { const T = window.__L5R_TEST__; const d = T.collectData();
      const spells = d.tech.filter(t => t.spellElement).map(t => ({name: t.name, el: t.spellElement, mastery: t.spellMastery}));
      const slots = ['water', 'fire', 'earth', 'air', 'void'].map(e => ({e, used: +((d.spellUsed || {})[e] || 0), max: +(document.querySelectorAll('#spellPips_' + e + ' .spell-pip, #spellPips_' + e + ' [class*="pip"]').length || 0)}));
      return {name: d.fields.f_name, school: d.fields.f_school, rank: d.fields.f_rank, insight: d.fields.f_insightRank, rings: d.rings, traits: d.traits, voidCurrent: d.voidCurrent, spells, slots,
        woundsMax: +document.getElementById('woundsTakenSlider').max, headerSlots: (document.querySelector('[data-stat="slots"]') || {}).innerText || null}; });
    K.levels = await p.evaluate(() => { const f = document.getElementById('f_woundsTaken'); const out = []; let last = null;
      for (let n = 0; n <= +document.getElementById('woundsTakenSlider').max; n++) { f.value = String(n); f.dispatchEvent(new Event('input', {bubbles: true}));
        const name = document.getElementById('woundSummaryLine').textContent.split('—')[0].trim(); if (name !== last) { out.push({name, from: n}); last = name; } }
      f.value = '0'; f.dispatchEvent(new Event('input', {bubbles: true})); return out; });
    await shot(p, 'now-shug-top');
    // Spells in the list: each a Complex action with Cast (a universal spell asks its Ring when cast, as today)
    const spells = K.spells.map(s => ({name: s.name, sub: `Spell · ${s.el[0].toUpperCase() + s.el.slice(1)} · Mastery ${s.mastery} · uses a slot`, dice: 'Cast'}));
    await p.evaluate(() => { const t = document.getElementById('combatActiveToggle'); if (!t.checked) t.click(); }); await wait(300);
    await p.evaluate(({spells}) => { const S = window.S3; const sec = S.combat();
      let html = `<div class="s3-turn"><label><input type="checkbox" checked> In a fight</label><span class="s3-rd">Round 1</span><button type="button" class="ghost">Next Round</button><button type="button" class="ghost">Reset</button></div>`;
      html += `<p class="s3-this">This turn: 1 Complex action, or 2 Simple, and any Free actions ${S.info()}</p>` + S.grp('Complex actions', 'one a turn');
      html += `<div class="s3-spells">` + spells.map(s => S.row(s.name, s.sub, [['Spell', s.dice, 'word']])).join('') + `<p class="s3-note">A caster with many spells sees those marked Memorised here, then “All spells ›”.</p></div>`;
      html += S.row('Use a Skill', 'Any other Skill roll', [['Skills', '›', 'word']]) + S.grp('Simple actions', 'two a turn') + S.row('Draw or put away a weapon', 'Medium or large; small ones are Free', [['Hands', '›', 'word']]) + S.grp('Free actions', 'each once a Round') + '<div class="s3-free-void"></div>';
      const card = document.createElement('details'); card.className = 'combat-details s3-actions'; card.open = true; card.innerHTML = `<summary class="combat-summary">Actions</summary><div class="combat-details-body">${html}</div>`;
      card.querySelector('.s3-free-void').append(document.getElementById('voidDisabledReason'), document.getElementById('voidSpendButtons'));
      document.getElementById('voidDetails').style.display = 'none'; document.getElementById('weaponsDetails').style.display = 'none'; document.getElementById('armorTnDetails').after(card); }, {spells});
    // a Kiho, from the sheet's own Kiho library, as a Free or Complex action (card 4)
    M.kiho = await p.evaluate(() => { const L = window.__L5R_TEST__.KIHO_LIBRARY; const arr = Array.isArray(L) ? L : Object.values(L); const k = arr.find(x => /Air Fist/i.test(x.name)) || arr[0];
      return {name: k.name, ring: k.element || k.ring || '', mastery: k.mastery || '', type: k.type || k.kihoType || '', desc: String(k.desc || '').slice(0, 140)}; });
    await ring(p, '.s3-spells', true); await span(p, 'after-shug', '.s3-actions .s3-g-complex', '.s3-spells'); await ring(p, '.s3-spells', false);
    await p.evaluate(k => { const S = window.S3; document.querySelector('.s3-free-void').insertAdjacentHTML('afterend', S.row(k.name, `Kiho · ${k.ring} ${k.mastery} · a Void Point (Free), or a Meditation roll: TN 15 as a Complex action, TN 30 as a Simple one`, [['Kiho', 'Use', 'word']], 's3-kiho')); }, M.kiho);
    await ring(p, '.s3-kiho', true); await span(p, 'after-kiho', '.s3-actions .s3-g-free', '.s3-kiho'); await ring(p, '.s3-kiho', false);
    // The Rest sheet for this caster: a night (8 hours), with each change listed; and the Yume-do short rest
    const st = +K.traits.stamina, ins = +K.insight; const healN = st * 2 + ins;
    const lvlOf = n => { let k = 0; K.levels.forEach((l, i) => { if (n >= l.from) k = i; }); return K.levels[k].name; };
    // For the picture: 16 Wounds taken, every Void Point spent, 2 Water and 1 Fire slots used (an example state, stated on the card).
    const used = {water: 2, fire: 1};
    M.rest = {stamina: st, insight: ins, heals: healN, taken: 16, voidRing: +K.rings.void, voidNow: 0, used,
      slots: K.slots.filter(x => x.max).map(x => ({e: x.e, max: x.max, left: x.max - (used[x.e] || 0)}))};
    M.rest.after = Math.max(0, 16 - healN); M.rest.fromLevel = lvlOf(16); M.rest.toLevel = lvlOf(M.rest.after);
    await p.evaluate(({M}) => { const S = window.S3; const r = M.rest; const used = M.kuni.slots.filter(s => s.max);
      S.modal('Rest', 'Nothing is spent until you press Rest', `<div class="s3-tabs"><button class="ghost on">A night · 8 hours</button><button class="ghost">Short · 4 hours</button></div>
        <div class="s3-line"><span class="s3-k">Wounds</span><span>Heals ${r.heals} (2 × Stamina ${r.stamina} + Insight Rank ${r.insight}): ${r.taken} → ${r.after}, ${r.fromLevel} → ${r.toLevel}</span></div>
        <div class="s3-line"><span class="s3-k">Void Points</span><span>${r.voidNow} → ${r.voidRing} of ${r.voidRing}</span></div>
        <div class="s3-line"><span class="s3-k">Spell slots</span><span>${r.slots.filter(x => x.left < x.max).map(x => `${x.e[0].toUpperCase() + x.e.slice(1)} ${x.left} → ${x.max}`).join(' · ')} · the rest are full</span></div>
        <div class="s3-line"><span class="s3-k">Not reset</span><span>Uses once a session (Luck, for example) keep their own Reset buttons</span></div>
        <p class="s3-note">With Touch of the Spirit Realms (Yume-do), a short rest of 4 hours brings back all your Void Points.</p>
        <div class="s3-two" style="margin-top:10px"><button type="button" class="ghost">Cancel</button><button type="button" class="ghost" style="background:#27231f;color:#fbf7ec">Rest 8 hours</button></div>
        <p class="s3-note">You can undo a rest straight afterwards.</p>`); }, {M});
    await el(p, 'after-rest', '.s3-ov .roll-modal', 8);
    await p.evaluate(({M}) => { const S = window.S3; const r = M.rest;
      S.modal('Rest', 'Nothing is spent until you press Rest', `<div class="s3-tabs"><button class="ghost">A night · 8 hours</button><button class="ghost on">Short · 4 hours</button></div>
        <div class="s3-line"><span class="s3-k">Void Points</span><span>${r.voidNow} → ${r.voidRing} of ${r.voidRing} (Yume-do)</span></div>
        <div class="s3-line"><span class="s3-k">Not changed</span><span>Wounds and spell slots wait for a night's rest</span></div>
        <div class="s3-two" style="margin-top:10px"><button type="button" class="ghost">Cancel</button><button type="button" class="ghost" style="background:#27231f;color:#fbf7ec">Rest 4 hours</button></div>`); }, {M});
    await el(p, 'after-rest-short', '.s3-ov .roll-modal', 8);
    await c.close();
  }
  await b.close();
  fs.writeFileSync(path.join(out, 'cards.json'), JSON.stringify(R, null, 1));
  console.log(JSON.stringify(R.measured, null, 1).slice(0, 6000)); console.log('pictures', R.pictures.length, R.pictures.join(' '));
})().catch(e => { console.error(e); process.exit(1); });
