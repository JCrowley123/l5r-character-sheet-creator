  // ============ PART H PHASE 17.11 — THE WOUNDS WINDOW ============
  // Phase 17 (step 3 after Phase 15, the Combat tab: actions and wounds), release 17b, unit 17.11, approved by the owner
  // on 12 December 2026 (the step 3 board, round 1 cards 12 and 13): a Wounds window with two tabs, opened from Wounds
  // in the header (the tap of unit 16.2 (Part H)) and from Take damage and Heal in the Combat page's Wounds section.
  //   Take damage: type the damage rolled; the worn armour's Reduction (#f_armorRed) is taken off; "Spend a Void Point:
  //   10 fewer" by the Void card's own rules (canSpendVoid('damage'): one Void spend a Round in a fight); the wound track
  //   with Now and After and each level's penalty from the sheet's own track (computeWoundThresholds, WOUND_LEVELS). A
  //   hit that would take you past the track's end offers Great Destiny or Dark Fate's own Use (Feature 4.5.32 (Part I),
  //   DSX4532.useDestiny, soft) when you have it. The Void card's "Reduce damage by 10" opens Take damage with the Void
  //   Point ticked, so its Damage announced box no longer opens (replaced, as agreed).
  //   Heal: type how much (Medicine, a spell, a potion); a night's rest is shown with what it heals, 2 x Stamina +
  //   Insight Rank (Core p.84; Quick Healer counts Stamina two higher, Core p.152).
  // WD1711.change(after, entry) is the one place the window writes Wounds taken; each change is handed to the functions
  // in WD1711.listeners (unit 17.12 logs them). WD1711.revert(entry) takes a change back by its own size, and
  // WD1711.reverters[kind] puts back anything else that change did (a Take's Void Point; unit 17.13 a rest's).
  // WD1711.nightLinks lets a later unit add to the night's rest line (unit 17.13: Rest ›). Screen only; nothing saved.
  const WOUNDS_WINDOW_ENABLED = true;

  const WD1711 = (function(){
    const api = {installed: false, listeners: [], reverters: {}, nightLinks: [], tabs: [], last: null, opened: 0, previousToggle: null};
    const $ = function(id){ return document.getElementById(id); };
    const int = function(v){ const n = parseInt(v, 10); return Number.isFinite(n) ? n : 0; };
    api.enabled = function(){
      return WOUNDS_WINDOW_ENABLED === true && !!$('f_woundsTaken') && !!$('ring_earth') && !!$('stanceInfoBody') &&
        !!document.querySelector('.wound-section') && typeof computeWoundThresholds === 'function' &&
        typeof renderWounds === 'function' && typeof populateInfoOverlay === 'function' && typeof WOUND_LEVELS !== 'undefined';
    };

    // ---- The track, read the way renderWounds() reads it ----
    api.taken = function(){ return Math.max(0, int(($('f_woundsTaken') || {}).value)); };
    api.thresholds = function(){ return computeWoundThresholds(int(($('ring_earth') || {}).value || '2') || 2); };
    api.limit = function(){ const t = api.thresholds(); return t[t.length - 1]; };
    api.levelIndex = function(n){ const i = api.thresholds().findIndex(function(t){ return n <= t; }); return i < 0 ? WOUND_LEVELS.length - 1 : i; };
    api.levelName = function(n){ return WOUND_LEVELS[api.levelIndex(n)].name; };
    api.penalty = function(lvl){
      if(lvl.pen === '—') return 'no penalty';
      if(/^-\d+$/.test(lvl.pen)) return 'TN +' + lvl.pen.slice(1);
      return lvl.pen;
    };
    api.track = function(){
      const t = api.thresholds();
      return WOUND_LEVELS.map(function(l, i){ return {name: l.name, from: i ? t[i - 1] + 1 : 0, to: t[i], pen: api.penalty(l)}; });
    };
    api.reduction = function(){ return Math.max(0, int(($('f_armorRed') || {}).value)); };
    api.voidCheck = function(){ return typeof canSpendVoid === 'function' ? canSpendVoid('damage') : {ok: false, reason: 'Void Points are not available.'}; };
    api.inFight = function(){ return typeof isCombatActive === 'function' && isCombatActive(); };
    api.round = function(){ return api.inFight() && typeof getCombatRound === 'function' ? getCombatRound() : 0; };

    // ---- A night's rest (Core p.84), with Quick Healer (Core p.152) ----
    api.has = function(name){
      const want = String(name).toLowerCase();
      return Array.from(document.querySelectorAll('#advList .entry .en-name')).some(function(n){
        return String(n.value || '').trim().replace(/\s+/g, ' ').toLowerCase() === want;
      });
    };
    api.night = function(){
      const stamina = int(($('trait_stamina') || {}).value), insight = int(($('f_insightRank') || {}).value);
      const quick = api.has('Quick Healer');
      const amount = 2 * (stamina + (quick ? 2 : 0)) + insight;
      const how = quick ? '2 × (Stamina ' + stamina + ' + 2 for Quick Healer) + Insight Rank ' + insight
        : '2 × Stamina ' + stamina + ' + Insight Rank ' + insight;
      return {stamina: stamina, insight: insight, quick: quick, amount: amount, how: how};
    };

    // ---- Changing Wounds ----
    api.record = function(entry){
      const e = Object.assign({kind: 'change', text: ''}, entry);
      e.level = api.levelName(e.after);
      e.round = api.round();
      api.last = e;
      api.listeners.forEach(function(fn){ try { fn(e); } catch(x){ /* a listener never stops a change */ } });
      return e;
    };
    api.write = function(n){
      const el = $('f_woundsTaken');
      el.value = String(Math.max(0, Math.min(api.limit(), Math.round(n))));
      if(typeof renderWounds === 'function') renderWounds();
      if(typeof recalcAll === 'function') recalcAll();
      return api.taken();
    };
    api.change = function(after, entry){
      const before = api.taken();
      const now = api.write(after);
      return api.record(Object.assign({}, entry || {}, {before: before, after: now}));
    };
    api.revert = function(entry){
      if(!entry) return false;
      const target = api.taken() - (int(entry.after) - int(entry.before));
      const fn = api.reverters[entry.kind];
      if(typeof fn === 'function'){ try { fn(entry); } catch(x){ /* the Wounds still go back */ } }
      api.write(target);
      api.listeners.forEach(function(l){ try { l({kind: 'undo', of: entry}); } catch(x){ /* as above */ } });
      return true;
    };
    // A Take that spent a Void Point gives it back, and clears that Round's Void spend if it is still this one.
    api.reverters.take = function(entry){
      if(!entry.void) return;
      const pts = $('void_current'), ring = Math.max(1, int(($('ring_void') || {}).value));
      if(pts){ pts.value = String(Math.min(ring, int(pts.value) + 1)); if(typeof renderVoidPips === 'function') renderVoidPips(); }
      if(entry.voidRound && typeof getRoundSpend === 'function' && getRoundSpend('void', entry.voidRound) === 'damage' &&
         typeof clearRoundSpend === 'function') clearRoundSpend('void', entry.voidRound);
      if(typeof renderVoidPanel === 'function') renderVoidPanel();
    };

    // ---- The window ----
    const el = function(tag, cls, text){ const e = document.createElement(tag); if(cls) e.className = cls; if(text !== undefined) e.textContent = text; return e; };
    const close = function(){ if(typeof closeStanceInfo === 'function') closeStanceInfo(); };
    const status = function(t){ if(typeof setStatus === 'function') setStatus(t); };
    api.subtitle = function(){ const n = api.taken(); return n + ' of ' + api.limit() + ' · ' + api.levelName(n); };
    api.trackRows = function(box, now, after){
      box.textContent = '';
      const a = api.levelIndex(now), b = api.levelIndex(after);
      api.track().forEach(function(l, i){
        const row = el('div', 'wd1711-lv' + (i === a ? ' wd1711-now' : '') + (i === b ? ' wd1711-after' : ''));
        row.append(el('span', 'wd1711-lvn', l.name + (i === a ? ' · now' : '') + (i === b && b !== a ? ' · after this' : '')),
          el('span', 'wd1711-lvr', l.from + '–' + l.to), el('span', 'wd1711-lvp', l.pen));
        box.appendChild(row);
      });
    };
    api.destiny = function(){
      if(typeof DSX4532 !== 'object' || !DSX4532 || typeof DSX4532.useDestiny !== 'function' || typeof DSX4532.rows !== 'function') return null;
      const keys = ['great destiny', 'dark fate'];
      for(let i = 0; i < keys.length; i++){
        const div = DSX4532.rows(keys[i])[0];
        if(div){
          const used = typeof DSX4532.state === 'function' && DSX4532.state(div).used === true;
          return {div: div, key: keys[i], name: DSX4532.DESTINY[keys[i]].name, used: used};
        }
      }
      return null;
    };
    api.takePane = function(opts){
      const pane = el('div', 'wd1711-pane');
      pane.dataset.pane = 'take';
      const before = api.taken(), limit = api.limit(), red = api.reduction();
      const line = el('label', 'wd1711-line');
      const input = el('input', 'wd1711-in'); input.type = 'number'; input.min = '0'; input.step = '1'; input.inputMode = 'numeric';
      input.id = 'wd1711Damage';
      input.setAttribute('aria-label', 'Damage rolled');
      if(opts && opts.damage) input.value = String(opts.damage);
      const calc = el('span', 'wd1711-calc');
      line.append(el('span', 'wd1711-k', 'Damage rolled'), input, calc);
      pane.appendChild(line);
      const check = api.voidCheck();
      const v = el('label', 'wd1711-void' + (check.ok ? '' : ' wd1711-off'));
      const tick = el('input'); tick.type = 'checkbox'; tick.id = 'wd1711Void'; tick.disabled = !check.ok;
      tick.checked = !!(opts && opts.void) && check.ok;
      const pts = typeof getVoidPoints === 'function' ? getVoidPoints() : 0;
      const vn = el('span', 'wd1711-nm', 'Spend a Void Point: 10 fewer');
      vn.appendChild(el('small', '', check.ok ? (api.inFight() ? 'One Void spend a Round; ' : '') + pts + ' Void Point' + (pts === 1 ? '' : 's') + ' left' : check.reason));
      v.append(tick, vn);
      pane.appendChild(v);
      const head = el('div', 'wd1711-grp', 'Wound track');
      const headNote = el('em');
      head.appendChild(headNote);
      const track = el('div', 'wd1711-track');
      const kill = el('p', 'wd1711-kill'); kill.hidden = true;
      const destiny = el('div', 'wd1711-destiny'); destiny.hidden = true;
      const go = el('button', 'ghost wd1711-go'); go.type = 'button'; go.id = 'wd1711Take';
      pane.append(head, track, kill, destiny, go);
      const sums = function(){
        const rolled = Math.max(0, int(input.value));
        const off = red + (tick.checked ? 10 : 0);
        const dealt = Math.max(0, rolled - off);
        return {rolled: rolled, dealt: dealt, raw: before + dealt, after: Math.min(limit, before + dealt)};
      };
      const draw = function(){
        const s = sums();
        calc.textContent = '';
        if(red) calc.appendChild(document.createTextNode('− Reduction ' + red + (tick.checked ? ' − Void 10' : '') + ' = '));
        else if(tick.checked) calc.appendChild(document.createTextNode('− Void 10 = '));
        else calc.appendChild(document.createTextNode('= '));
        calc.appendChild(el('b', '', s.dealt + (s.dealt === 1 ? ' Wound' : ' Wounds')));
        headNote.textContent = before + ' now → ' + s.after;
        api.trackRows(track, before, s.after);
        const dies = s.raw > limit;
        kill.hidden = !dies;
        kill.textContent = dies ? 'This hit takes you past ' + limit + ' Wounds: it would kill you.' : '';
        destiny.textContent = '';
        const d = dies ? api.destiny() : null;
        destiny.hidden = !d;
        if(d){
          const b = el('button', 'ghost wd1711-destiny-btn'); b.type = 'button';
          b.textContent = d.used ? d.name + ' is used this session' : 'Use ' + d.name + ': 1 Wound from death instead';
          b.disabled = d.used;
          b.addEventListener('click', async function(){
            const was = api.taken();
            close();
            const ok = await DSX4532.useDestiny(d.div, d.key);
            if(ok) api.record({kind: 'destiny', before: was, after: api.taken(), text: d.name + ': a killing blow left you 1 Wound from death'});
          });
          destiny.appendChild(b);
        }
        go.disabled = s.rolled <= 0;
        go.textContent = s.rolled <= 0 ? 'Type the damage rolled' : s.dealt ? 'Take ' + s.dealt + (s.dealt === 1 ? ' Wound' : ' Wounds') : 'Take no Wounds';
      };
      input.addEventListener('input', draw);
      tick.addEventListener('change', draw);
      go.addEventListener('click', function(){
        const s = sums();
        if(s.rolled <= 0) return;
        let spent = false, voidRound = 0;
        if(tick.checked){
          const c = api.voidCheck();
          if(!c.ok){ if(typeof appAlert === 'function') appAlert(c.reason); return; }
          if(typeof consumeVoidPoint === 'function' && consumeVoidPoint()){
            spent = true;
            if(api.inFight() && typeof recordRoundSpend === 'function'){ voidRound = getCombatRound(); recordRoundSpend('void', 'damage'); }
            if(typeof renderVoidPanel === 'function') renderVoidPanel();
          }
        }
        const dealt = Math.max(0, s.rolled - red - (spent ? 10 : 0));
        const how = (red || spent) ? ' (' + s.rolled + (red ? ' − Reduction ' + red : '') + (spent ? ' − Void 10' : '') + ')' : '';
        const e = api.change(before + dealt, {kind: 'take', rolled: s.rolled, red: red, void: spent, voidRound: voidRound,
          text: (dealt ? 'took ' + dealt : 'took no Wounds') + how});
        close();
        status('Took ' + dealt + (dealt === 1 ? ' Wound' : ' Wounds') + ': ' + e.after + ' of ' + limit + ', ' + e.level + '.');
      });
      draw();
      return pane;
    };
    api.healPane = function(){
      const pane = el('div', 'wd1711-pane');
      pane.dataset.pane = 'heal';
      const before = api.taken();
      const line = el('label', 'wd1711-line');
      const input = el('input', 'wd1711-in'); input.type = 'number'; input.min = '0'; input.step = '1'; input.inputMode = 'numeric';
      input.id = 'wd1711Heal';
      input.setAttribute('aria-label', 'Wounds healed');
      line.append(el('span', 'wd1711-k', 'Healing'), input, el('span', 'wd1711-calc', 'Medicine, a spell, a potion'));
      const go = el('button', 'ghost wd1711-go'); go.type = 'button'; go.id = 'wd1711HealGo';
      const draw = function(){
        const n = Math.max(0, int(input.value)), h = Math.min(n, before);
        go.disabled = h <= 0;
        go.textContent = !before ? 'No Wounds to heal' : h ? 'Heal ' + h + (h === 1 ? ' Wound' : ' Wounds') : 'Type how much';
      };
      input.addEventListener('input', draw);
      go.addEventListener('click', function(){
        const n = Math.max(0, int(input.value)), h = Math.min(n, before);
        if(h <= 0) return;
        const e = api.change(before - h, {kind: 'heal', amount: h, text: 'healed ' + h + (n > h ? ' (all your Wounds)' : '')});
        close();
        status('Healed ' + h + (h === 1 ? ' Wound' : ' Wounds') + ': ' + e.after + ' of ' + api.limit() + ', ' + e.level + '.');
      });
      const night = api.night();
      const nl = el('div', 'wd1711-line wd1711-night');
      const txt = el('span', 'wd1711-nt', 'Heals ' + night.amount + ' (' + night.how + ')');
      nl.append(el('span', 'wd1711-k', 'A night’s rest'), txt);
      api.nightLinks.forEach(function(fn){ try { fn(txt, night); } catch(x){ /* the line stands without it */ } });
      pane.append(line, go, nl);
      draw();
      return pane;
    };
    api.open = function(tab, opts){
      if(!api.installed) return false;
      populateInfoOverlay('Wounds', api.subtitle(), '');
      const body = $('stanceInfoBody');
      const win = el('div', 'wd1711-win');
      const tabs = el('div', 'wd1711-tabs');
      const panes = [api.takePane(opts || {}), api.healPane()];
      const labels = [['take', 'Take damage'], ['heal', 'Heal']];
      api.tabs.forEach(function(t){
        if(!t || typeof t.pane !== 'function' || !t.key || !t.label || labels.some(function(l){ return l[0] === t.key; })) return;
        const pane = t.pane();
        if(!pane) return;
        pane.classList.add('wd1711-pane');
        pane.dataset.pane = t.key;
        panes.push(pane);
        labels.push([t.key, t.label]);
      });
      if(labels.length === 3) tabs.classList.add('wd1711-three');
      labels.forEach(function(t){
        const b = el('button', 'ghost wd1711-tab', t[1]); b.type = 'button'; b.dataset.tab = t[0];
        b.addEventListener('click', function(){ api.show(win, t[0]); });
        tabs.appendChild(b);
      });
      win.appendChild(tabs);
      panes.forEach(function(p){ win.appendChild(p); });
      body.textContent = '';
      body.appendChild(win);
      api.show(win, labels.some(function(t){ return t[0] === tab; }) ? tab : 'take');
      api.opened++;
      return true;
    };
    // A later tab can change Wounds or give back a Void Point. Keep typed values, but recompute
    // both previews and their click handlers from the new totals before the player uses them.
    api.refresh = function(win){
      const take = win.querySelector('[data-pane="take"]'), heal = win.querySelector('[data-pane="heal"]');
      const next = api.takePane({damage: $('wd1711Damage').value, void: $('wd1711Void').checked});
      const other = api.healPane();
      const amount = other.querySelector('.wd1711-in');
      amount.value = $('wd1711Heal').value;
      amount.dispatchEvent(new Event('input'));
      next.hidden = take.hidden;
      other.hidden = heal.hidden;
      take.replaceWith(next);
      heal.replaceWith(other);
      $('stanceInfoRing').textContent = api.subtitle();
    };
    api.show = function(win, tab){
      win.querySelectorAll('.wd1711-tab').forEach(function(b){ const on = b.dataset.tab === tab; b.classList.toggle('wd1711-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      win.querySelectorAll('.wd1711-pane').forEach(function(p){ p.hidden = p.dataset.pane !== tab; });
      const first = win.querySelector('.wd1711-pane:not([hidden]) .wd1711-in');
      if(first && !(window.matchMedia && window.matchMedia('(hover: none)').matches)) first.focus({preventScroll: true});
    };
    // The trunk's own Damage announced row, for the older harnesses that still measure it (declared in ROLLBACK.md).
    api.showOldRow = function(){ if(typeof api.previousToggle === 'function') api.previousToggle(true); };

    // ---- The Wounds section: Take damage and Heal ----
    api.build = function(){
      const bar = $('woundBar');
      const two = el('div', 'wd1711-two print-hide');
      two.id = 'wd1711Buttons';
      [['take', 'Take damage'], ['heal', 'Heal']].forEach(function(t){
        const b = el('button', 'ghost wd1711-open', t[1]); b.type = 'button'; b.dataset.tab = t[0];
        b.id = t[0] === 'take' ? 'wd1711OpenTake' : 'wd1711OpenHeal';
        b.addEventListener('click', function(){ api.open(t[0]); });
        two.appendChild(b);
      });
      if(bar) bar.after(two); else document.querySelector('.wound-section').appendChild(two);
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      api.build();
      document.body.classList.add('wd1711-on');
      api.installed = true;
      // The Void card's "Reduce damage by 10" opens Take damage with the Void Point ticked (its Damage announced box goes).
      if(typeof toggleVoidDamageRow === 'function'){
        api.previousToggle = toggleVoidDamageRow;
        toggleVoidDamageRow = function(show){
          if(show && api.installed){ api.open('take', {void: true}); return; }
          return api.previousToggle.apply(this, arguments);
        };
      }
      // Wounds in the header (unit 16.2's tap) opens this window where you are.
      if(typeof TS162 === 'object' && TS162 && typeof TS162.go === 'function'){
        const previousGo = TS162.go;
        TS162.go = function(key){
          if(key === 'wounds' && api.installed){ api.open('take'); return Promise.resolve(true); }
          return previousGo.apply(this, arguments);
        };
        const cell = typeof SH161 === 'object' && SH161 && SH161.cells ? SH161.cells.wounds : null;
        if(cell) cell.setAttribute('aria-description', 'Opens the Wounds window');
      }
      return true;
    };
    return api;
  })();
  if(WOUNDS_WINDOW_ENABLED) WD1711.install();
  // ============ END PART H PHASE 17.11 WD1711 ============
