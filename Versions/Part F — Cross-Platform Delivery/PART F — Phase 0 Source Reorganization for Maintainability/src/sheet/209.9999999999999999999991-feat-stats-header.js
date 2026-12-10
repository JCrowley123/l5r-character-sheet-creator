  // ============ PART H PHASE 16.1 — YOUR STATS UNDER YOUR NAME ============
  // Phase 16 (step 2 after Phase 15, the stats header), unit 16.1. The owner approved it on 10 December 2026 (the step 2
  // board: round 1 cards 1 and 2, round 2 cards 1 and 2): your key stats sit with your name on every page, drawn in the
  // sheet's own materials (its small capitals, its hairlines, the Void card's dots, an ink shield round Armor TN).
  //   Phone (820 px and narrower, the sheet's own phone width): the name and its buttons share one line, a long name
  //   ending in "…"; under it two lines of stats. Laptop: the same stats in the name row's empty middle.
  //   Wounds: the Wound level, red once hurt, with a small copy of the Combat page's wound track. Armor TN: the current
  //   TN. Initiative: the Initiative Score once one is set, otherwise the dice. Void: the Void card's dots and points.
  //   Spell slots (casters only): every slot left, the shared Bonus slots included, out of all of them.
  // Read only. Every value is read from the element the rest of the sheet treats as the authority (the Combat page's
  // Wounds, #f_currentTN, #f_initiative, the Void card's own pips, the Spell Slots' own fields), and from the
  // Initiative Score of Feature 4.5.35 (Part I) when that is present; nothing is computed for the rules or saved here.
  // Screen only. Other units add to the header from their own fragments: SH161.onRender is a list of functions called
  // after every refresh, and SH161.wrap / band / stats are its elements. The header itself names none of them.
  const STATS_HEADER_ENABLED = true;

  const SH161 = (function(){
    const api = {installed: false, onRender: [], wrap: null, band: null, stats: null, cells: {}};
    const $ = function(id){ return document.getElementById(id); };
    api.PHONE = '(max-width: 820px)';
    api.STATS = [
      {key: 'wounds', label: 'Wounds'},
      {key: 'armor', label: 'Armor TN'},
      {key: 'initiative', label: 'Initiative'},
      {key: 'void', label: 'Void'},
      {key: 'slots', label: 'Spell slots'}
    ];
    // Device-round fix (owner's board, 10 December 2026, card 1): the outline stretches to the shield's box, which is wider
    // for a two-digit number, and its line keeps its weight while it does.
    api.SHIELD = '<svg viewBox="0 0 24 27" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">' +
      '<path vector-effect="non-scaling-stroke" d="M12 1.2 22.6 4.8v7.6c0 6.6-4.7 10.9-10.6 13.4C6.1 23.3 1.4 19 1.4 12.4V4.8Z"/></svg>';
    // Device-round fix (card 2): a name too long for its place shrinks in half-pixel steps down to this share of its size,
    // and only then is cut with "…".
    api.NAME_FLOOR = 0.75;
    api.nameSize = null;
    api.nameWidth = null;
    api.enabled = function(){
      return STATS_HEADER_ENABLED === true && !!document.body && !!document.querySelector('#carTopbar .titlebar') && !!$('headerName');
    };
    api.phone = function(){
      return !!(window.matchMedia && window.matchMedia(api.PHONE).matches);
    };
    function setText(el, text){ if(el && el.textContent !== text) el.textContent = text; }
    function int(id, fallback){
      const el = $(id);
      const n = parseInt(el && el.value, 10);
      return Number.isFinite(n) ? n : fallback;
    }
    // ---- What the header shows (read only) ----
    api.read = function(){
      const out = {};
      // Wounds: the level the Combat page names, and its track as drawn there.
      out.level = (typeof getCurrentWoundLevelName === 'function') ? getCurrentWoundLevelName() : 'Healthy';
      out.track = Array.prototype.map.call(document.querySelectorAll('#woundBar .wound-seg'), function(seg){
        const sev = /\bsev-(\w+)/.exec(seg.className);
        return {sev: sev ? sev[1] : 'ok', current: seg.classList.contains('current')};
      });
      out.armor = String(($('f_currentTN') || {}).value || '');
      // Initiative: the score once one is set (Feature 4.5.35, Part I), otherwise the dice.
      let score = null;
      if(typeof IS4535 === 'object' && IS4535 && typeof IS4535.score === 'function'){
        try { score = IS4535.score(); } catch(e){ score = null; }
      }
      out.initiative = (score && Number.isFinite(score.score)) ? String(score.score) : String(($('f_initiative') || {}).value || '');
      out.initiativeIsScore = !!(score && Number.isFinite(score.score));
      // Void: the Void card's own dots, and its points.
      out.pips = Array.prototype.map.call(document.querySelectorAll('#voidPips .void-pip'), function(p){ return p.classList.contains('filled'); });
      out.voidPoints = Math.max(0, int('void_current', 0));
      out.voidRank = Math.max(0, int('ring_void', 0));
      // Lord Moon's Curse (its fix, LM7): while the moon is full the Void card holds one more point, which Quick
      // Access wrote as "+ the moon’s"; the header says the same.
      out.moon = false;
      if(typeof LM7 === 'object' && LM7 && typeof LM7.full === 'function'){
        try { out.moon = LM7.full() === true; } catch(e){ out.moon = false; }
      }
      // Spell slots, casters only: every slot left (the Bonus pool included) out of all of them.
      out.caster = (typeof characterCasterLock === 'function') && characterCasterLock() === 'shugenja';
      if(out.caster && typeof SPELL_ELEMENTS !== 'undefined' && Array.isArray(SPELL_ELEMENTS)){
        let left = 0, all = 0;
        SPELL_ELEMENTS.forEach(function(el){
          const rank = Math.max(0, int('ring_' + el.key, 0));
          const used = Math.max(0, Math.min(rank, int('spell_used_' + el.key, 0)));
          left += rank - used; all += rank;
        });
        const bonus = Math.max(0, Math.min(10, int('ring_void', 0)));
        const bonusUsed = Math.max(0, Math.min(bonus, int('spell_bonus_used_shared', 0)));
        left += bonus - bonusUsed; all += bonus;
        out.slotsLeft = left; out.slotsAll = all;
      }
      return out;
    };
    // ---- Building it (once) ----
    api.build = function(){
      const wrap = document.createElement('div');
      wrap.id = 'sh161Header';
      wrap.className = 'sh161-wrap print-hide';
      const band = document.createElement('div');
      band.className = 'sh161-band';
      const stats = document.createElement('div');
      stats.className = 'sh161-stats';
      stats.setAttribute('role', 'group');
      stats.setAttribute('aria-label', 'Your key stats');
      api.STATS.forEach(function(s){
        const cell = document.createElement('div');
        cell.className = 'sh161-s';
        cell.dataset.stat = s.key;
        const label = document.createElement('span');
        label.className = 'sh161-l';
        label.textContent = s.label;
        const value = document.createElement('span');
        value.className = 'sh161-v';
        cell.appendChild(label);
        cell.appendChild(value);
        if(s.key === 'wounds'){
          const level = document.createElement('span'); level.className = 'sh161-level'; value.appendChild(level);
          const track = document.createElement('span'); track.className = 'sh161-track'; track.setAttribute('aria-hidden', 'true');
          cell.appendChild(track);
        } else if(s.key === 'armor'){
          const shield = document.createElement('span'); shield.className = 'sh161-shield'; shield.innerHTML = api.SHIELD;
          const tn = document.createElement('span'); tn.className = 'sh161-tn'; shield.appendChild(tn);
          value.appendChild(shield);
        } else if(s.key === 'void'){
          const pips = document.createElement('span'); pips.className = 'sh161-pips'; pips.setAttribute('aria-hidden', 'true');
          const num = document.createElement('span'); num.className = 'sh161-num';
          value.appendChild(pips); value.appendChild(num);
        } else if(s.key === 'slots'){
          const num = document.createElement('span'); num.className = 'sh161-num'; value.appendChild(num);
          cell.hidden = true;
        }
        api.cells[s.key] = cell;
        stats.appendChild(cell);
      });
      band.appendChild(stats);
      wrap.appendChild(band);
      api.wrap = wrap; api.band = band; api.stats = stats;
      return wrap;
    };
    // Phone: under the name row (below its hairline). Laptop: in the name row, after the name.
    api.place = function(){
      const tb = document.querySelector('#carTopbar .titlebar');
      const name = $('headerName') && $('headerName').parentElement;
      const w = api.wrap;
      if(!tb || !name || !w) return;
      const phone = api.phone();
      if(phone){
        if(w.parentElement !== tb.parentElement || w.previousElementSibling !== tb) tb.after(w);
      } else if(w.parentElement !== tb || w.previousElementSibling !== name){
        name.after(w);
      }
      w.classList.toggle('sh161-phone', phone);
      w.classList.toggle('sh161-laptop', !phone);
    };
    // ---- Refreshing (values only; the elements stay) ----
    api.refresh = function(){
      if(!api.installed || !api.wrap) return;
      const v = api.read();
      const c = api.cells;
      // Wounds
      const hurt = v.level !== 'Healthy';
      setText(c.wounds.querySelector('.sh161-level'), v.level);
      c.wounds.querySelector('.sh161-v').classList.toggle('sh161-hurt', hurt);
      const track = c.wounds.querySelector('.sh161-track');
      const want = v.track.map(function(t){ return 'sh161-seg sev-' + t.sev + (t.current ? ' current' : ''); });
      const have = Array.prototype.map.call(track.children, function(s){ return s.className; });
      if(want.join('|') !== have.join('|')){
        track.textContent = '';
        want.forEach(function(cls){ const s = document.createElement('span'); s.className = cls; track.appendChild(s); });
      }
      // Armor TN
      setText(c.armor.querySelector('.sh161-tn'), v.armor);
      c.armor.querySelector('.sh161-shield').classList.toggle('sh161-two', String(v.armor).length >= 2);
      // Initiative
      setText(c.initiative.querySelector('.sh161-v'), v.initiative);
      c.initiative.classList.toggle('sh161-score', v.initiativeIsScore);
      // Void
      const pips = c.void.querySelector('.sh161-pips');
      const pipWant = v.pips.map(function(f){ return f ? '' : 'off'; });
      const pipHave = Array.prototype.map.call(pips.children, function(b){ return b.className; });
      if(pipWant.join('|') !== pipHave.join('|')){
        pips.textContent = '';
        pipWant.forEach(function(cls){ const b = document.createElement('b'); if(cls) b.className = cls; pips.appendChild(b); });
      }
      setText(c.void.querySelector('.sh161-num'), v.voidPoints + '/' + v.voidRank + (v.moon ? ' + the moon’s' : ''));
      // Spell slots
      c.slots.hidden = !v.caster || !Number.isFinite(v.slotsAll);
      if(!c.slots.hidden) setText(c.slots.querySelector('.sh161-num'), v.slotsLeft + ' / ' + v.slotsAll);
      api.onRender.forEach(function(fn){ try { fn(api, v); } catch(e){ /* another unit's hook never breaks the header */ } });
    };
    api.render = function(){ api.place(); api.refresh(); api.fitName(); };
    // Fit the name to its place: from its full size, smaller in half-pixel steps while it overflows, never below
    // NAME_FLOOR of the full size (the CSS cuts it with "…" after that). Only the name's own inline font size is written.
    api.fitName = function(){
      const n = $('headerName');
      if(!n || !api.installed) return;
      n.style.fontSize = '';
      const full = parseFloat(getComputedStyle(n).fontSize) || 0;
      if(!full) return;
      const floor = full * api.NAME_FLOOR;
      let size = full;
      while(n.scrollWidth > n.clientWidth + 0.5 && size - 0.5 >= floor - 0.01){ size -= 0.5; n.style.fontSize = size + 'px'; }
      api.nameSize = size;
      api.nameWidth = Math.round(n.clientWidth);
    };
    // The name is refitted when its text changes (every path that names the character writes #headerName) and when its
    // place changes width (a turned phone, or a button leaving the row). A new size only changes the name's height, so
    // the width check keeps the two observers from feeding each other.
    api.watchName = function(){
      const n = $('headerName');
      if(!n || api.nameWatch) return;
      api.nameWatch = new MutationObserver(function(){ api.fitName(); });
      api.nameWatch.observe(n, {childList: true, characterData: true, subtree: true});
      if(typeof ResizeObserver === 'function'){
        api.nameResize = new ResizeObserver(function(){ if(Math.round(n.clientWidth) !== api.nameWidth) api.fitName(); });
        api.nameResize.observe(n);
      }
    };
    // ---- Installing ----
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      api.build();
      document.body.classList.add('sh161-on');
      api.installed = true;
      api.watchName();
      api.render();
      if(window.matchMedia){
        const mq = window.matchMedia(api.PHONE);
        if(typeof mq.addEventListener === 'function') mq.addEventListener('change', api.render);
        else if(typeof mq.addListener === 'function') mq.addListener(api.render);
      }
      return true;
    };
    return api;
  })();

  if(STATS_HEADER_ENABLED && SH161.install()){
    // The header follows the same render functions the sheet's own controls call: recalcAll() and the Advantage
    // refresh that runs inside it (a few entries change the Armor TN after the Wounds are drawn), renderWounds() (the
    // wound stepper and slider call it directly), renderVoidPips() (a Void dot), renderSpellPips() (a spell slot), the
    // round box, and the Initiative Score's own refresh. The Wounds number box calls the original renderWounds() it
    // was given at load, so the header listens to that box itself.
    const sh161After = function(previous){
      return function(){
        const result = previous.apply(this, arguments);
        SH161.refresh();
        return result;
      };
    };
    if(typeof recalcAll === 'function') recalcAll = sh161After(recalcAll);
    if(typeof refreshAllAdvConfigControls === 'function') refreshAllAdvConfigControls = sh161After(refreshAllAdvConfigControls);
    if(typeof renderWounds === 'function') renderWounds = sh161After(renderWounds);
    if(typeof renderVoidPips === 'function') renderVoidPips = sh161After(renderVoidPips);
    if(typeof renderSpellPips === 'function') renderSpellPips = sh161After(renderSpellPips);
    if(typeof renderCombatRoundUI === 'function') renderCombatRoundUI = sh161After(renderCombatRoundUI);
    if(typeof IS4535UI === 'object' && IS4535UI && typeof IS4535UI.refresh === 'function') IS4535UI.refresh = sh161After(IS4535UI.refresh);
    const sh161Taken = document.getElementById('f_woundsTaken');
    if(sh161Taken){
      sh161Taken.addEventListener('input', function(){ SH161.refresh(); });
      sh161Taken.addEventListener('change', function(){ SH161.refresh(); });
    }
  }
  // ============ END PART H PHASE 16.1 SH161 ============
