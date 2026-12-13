  // ============ PART H PHASE 17.3 — KATA AND KIHO IN THE LIST ============
  // Phase 17 (step 3 after Phase 15, the Combat tab), unit 17.3, approved by the owner on 12 December 2026 (the step 3
  // board, round 1 card 4): Kata and Kiho in the Actions card, under their own kind of action.
  //   A Kata is a Simple action with Activate: it becomes your active Kata (one at a time; Activate on another moves
  //   it, tapping Active again clears it) and its text opens. Leaving the fight clears it.
  //   A Kiho is under Free actions with Use, which opens its ways to activate as the sheet's own Kiho rules give them
  //   (050-kiho-rules.js): a Void Point (a Free action; the Void card's own Activate a Kiho button), or a Meditation /
  //   Void roll against TN 15 (a Complex action) or TN 30 (a Simple action), which opens the Meditation roll (untrained
  //   when the character has no Rank in it: revision 1, 13 December 2026). An
  //   Atemi Kiho activates as part of its attack.
  // What a Kata or Kiho does to your rolls is step 6 (Techniques as modifiers): the row reminds you, nothing more.
  // Entries are read from the Techniques list (the "[Kata — Ring N" / "[Kiho — Ring N, Type" line every library add
  // writes). The active Kata is kept in memory only (unit 17.14 keeps the fight with the character).
  // DEPENDS ON unit 17.1 (AC171). Without it this unit installs nothing.
  const KATA_KIHO_IN_LIST_ENABLED = true;

  const KK173 = (function(){
    const api = {installed: false, active: ''};
    const META = /^\[(Kata|Kiho) — (\w+) (\d+)(?:, ([^\]]*))?\]/;
    api.enabled = function(){
      return KATA_KIHO_IN_LIST_ENABLED === true && typeof AC171 === 'object' && !!AC171 && AC171.installed === true &&
        !!document.getElementById('techList');
    };
    api.parse = function(div){
      const desc = ((div.querySelector('.en-desc') || {}).value || '').trim();
      const m = META.exec(desc);
      if(!m) return null;
      const name = ((div.querySelector('.en-name') || {}).value || '').trim();
      if(!name) return null;
      const text = desc.replace(/^\[[^\]]*\]\s*/, '');
      const rest = m[4] || '';
      const type = m[1] === 'Kiho' ? rest.split(/\(|·|;|, /)[0].trim() : '';
      return {kind: m[1], ring: m[2], mastery: m[3], type: type, atemi: /\(Atemi\)/.test(rest), name: name, text: text, div: div};
    };
    api.entries = function(kind){
      return Array.from(document.querySelectorAll('#techList .entry')).map(api.parse).filter(function(e){
        return e && e.kind === kind;
      });
    };
    api.showKata = function(k){
      if(typeof populateInfoOverlay === 'function') populateInfoOverlay(k.name, 'Your active Kata · ' + k.ring + ' ' + k.mastery, k.text);
    };
    api.activate = function(k){
      api.active = (api.active === k.name) ? '' : k.name;
      AC171.render();
      if(api.active) api.showKata(k);
    };
    api.kataRows = function(){
      const list = api.entries('Kata');
      if(api.active && !list.some(function(k){ return k.name === api.active; })) api.active = '';
      return list.map(function(k, i){
        const on = api.active === k.name;
        return {key: 'kata-' + i + '-' + k.name, kind: 'kata', name: k.name, cls: 'kk173-kata' + (on ? ' kk173-active' : ''),
          sub: (on ? 'Your active Kata · ' : 'Kata · ') + k.ring + ' ' + k.mastery,
          buttons: [{label: 'Kata', value: on ? 'Active' : 'Activate', word: true,
            title: on ? k.name + ' is your active Kata: tap to clear it' : 'Activate ' + k.name, onClick: function(){ api.activate(k); }}]};
      });
    };
    api.voidButton = function(){
      return Array.from(document.querySelectorAll('#voidSpendButtons button')).find(function(b){
        return /activate a kiho/i.test(b.textContent);
      }) || null;
    };
    // Revision 1 (13 December 2026, the 17a revision board card 2): with a Rank in Meditation, that Skill's own roll; with
    // none, the Untrained Skills list's own Unskilled Roll (Void rolled and kept, 10s not rolled again), through unit
    // 17.1's AC171.rollUntrained. Either way the roll window opens over Combat. The Skills page only if neither can roll.
    api.meditation = function(){
      const row = (typeof findSkillRowByName === 'function') ? findSkillRowByName('Meditation') : null;
      const rank = row ? (parseInt((row.querySelector('.sk-rank') || {}).value || '0', 10) || 0) : 0;
      const btn = row ? row.querySelector('.sk-roll-btn, .dice-btn') : null;
      if(btn && rank > 0){ btn.click(); return true; }
      if(typeof AC171 === 'object' && AC171 && typeof AC171.rollUntrained === 'function' && AC171.rollUntrained('Meditation')) return true;
      const C = window.__L5R_CAROUSEL__;
      if(C && typeof C.goToTab === 'function') C.goToTab('Skills');
      return false;
    };
    api.useKiho = function(k){
      if(typeof populateInfoOverlay !== 'function') return;
      populateInfoOverlay(k.name, 'Kiho · ' + k.ring + ' ' + k.mastery + (k.type ? ' · ' + k.type : ''),
        (k.atemi ? 'An Atemi Kiho activates as part of its attack, and is a Free action either way.\n\n' : '') +
        'Activate it with a Void Point (a Free action), or a Meditation / Void roll against TN 15 (a Complex action) or ' +
        'TN 30 (a Simple action).\n\n' + k.text);
      const body = document.getElementById('stanceInfoBody');
      if(!body) return;
      const bar = document.createElement('div');
      bar.className = 'kk173-use';
      const vb = api.voidButton();
      const add = function(text, sub, fn, disabled, why){
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ghost kk173-way';
        b.textContent = text;
        if(sub){ const s = document.createElement('small'); s.textContent = sub; b.appendChild(s); }
        if(disabled){ b.disabled = true; if(why) b.title = why; }
        b.addEventListener('click', function(){ if(typeof closeStanceInfo === 'function') closeStanceInfo(); fn(); });
        bar.appendChild(b);
      };
      add('Spend a Void Point', 'Free action', function(){ if(vb && !vb.disabled) vb.click(); }, !vb || vb.disabled,
        vb ? (document.getElementById('voidDisabledReason') || {}).textContent : '');
      add('Roll Meditation', 'TN 15 Complex · TN 30 Simple', function(){ api.meditation(); }, false);
      body.prepend(bar);
    };
    api.kihoRows = function(){
      return api.entries('Kiho').map(function(k, i){
        return {key: 'kiho-' + i + '-' + k.name, kind: 'kiho', name: k.name, cls: 'kk173-kiho',
          sub: 'Kiho · ' + k.ring + ' ' + k.mastery + (k.type ? ' · ' + k.type : '') + (k.atemi ? ' · part of an attack' : ''),
          buttons: [{label: 'Kiho', value: 'Use', word: true, title: 'Use ' + k.name, onClick: function(){ api.useKiho(k); }}]};
      });
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      AC171.register({id: 'kata', group: 'simple', order: 30, rows: api.kataRows});
      AC171.register({id: 'kiho', group: 'free', order: 30, beforeKey: 'small', rows: api.kihoRows});
      const list = document.getElementById('techList');
      if(typeof MutationObserver === 'function'){
        new MutationObserver(function(){ AC171.schedule(); }).observe(list, {childList: true});
      }
      list.addEventListener('change', function(){ AC171.schedule(); });
      const fight = document.getElementById('combatActiveToggle');
      if(fight) fight.addEventListener('change', function(){
        if(!fight.checked && api.active){ api.active = ''; AC171.render(); }
      });
      document.body.classList.add('kk173-on');
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(KATA_KIHO_IN_LIST_ENABLED) KK173.install();
  // ============ END PART H PHASE 17.3 KK173 ============
