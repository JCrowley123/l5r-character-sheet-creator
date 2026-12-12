  // ============ PART H PHASE 17.2 — SPELLS IN THE LIST ============
  // Phase 17 (step 3 after Phase 15, the Combat tab), unit 17.2, approved by the owner on 12 December 2026 (the step 3
  // board, round 1 card 3): a caster's spells in the Actions card, each a Complex action with a Cast button, after the
  // weapons and before Use a Skill. Cast presses the spell's own Cast button on the Techniques page, so the casting is
  // exactly today's (the same slot and Ring questions, Maho and universal spells included).
  // A caster with many spells (more than SP172.MANY) sees the ones marked Memorised, then "All spells ›", which opens
  // the Techniques page. Spells stay on their own pages as today.
  // DEPENDS ON unit 17.1 (AC171). Without it this unit installs nothing.
  const SPELLS_IN_LIST_ENABLED = true;

  const SP172 = (function(){
    const api = {installed: false, MANY: 5};
    api.enabled = function(){
      return SPELLS_IN_LIST_ENABLED === true && typeof AC171 === 'object' && !!AC171 && AC171.installed === true &&
        !!document.getElementById('techList');
    };
    api.entries = function(){
      return Array.from(document.querySelectorAll('#techList .entry')).filter(function(div){
        return !!div.querySelector('.spell-cast-btn');
      });
    };
    const cap = function(s){ return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; };
    api.sub = function(div){
      if(div.dataset.spellIsMaho === 'true') return 'Maho · no spell slot';
      const el = div.dataset.spellElement || '';
      const ring = el === 'universal' ? 'any Element' : cap(el);
      const m = div.dataset.spellMastery;
      return 'Spell · ' + ring + (m !== undefined && m !== '' ? ' · Mastery ' + m : '') + ' · uses a slot';
    };
    api.row = function(div, i){
      const name = ((div.querySelector('.en-name') || {}).value || '').trim() || 'Unnamed spell';
      return {key: 'spell-' + i + '-' + name, kind: 'spell', name: name, sub: api.sub(div), cls: 'sp172-spell',
        buttons: [{label: 'Spell', value: 'Cast', word: true, title: 'Cast ' + name, onClick: function(){
          const b = div.querySelector('.spell-cast-btn');
          if(b) b.click();
        }}]};
    };
    api.rows = function(){
      const all = api.entries();
      if(!all.length) return [];
      const many = all.length > api.MANY;
      const shown = many ? all.filter(function(d){ return d.dataset.isMemorised === 'true'; }) : all;
      const rows = shown.map(api.row);
      if(many){
        rows.push({key: 'all-spells', kind: 'spell', name: 'All spells', cls: 'sp172-all',
          sub: (all.length - shown.length) + ' more on the Techniques page',
          buttons: [{label: 'Spells', value: '›', word: true, title: 'All spells, on the Techniques page', onClick: function(){
            const C = window.__L5R_CAROUSEL__;
            if(C && typeof C.goToTab === 'function') C.goToTab('Techniques');
          }}]});
      }
      return rows;
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      AC171.register({id: 'spells', group: 'complex', order: 20, beforeKey: 'skill', rows: api.rows});
      const list = document.getElementById('techList');
      if(typeof MutationObserver === 'function'){
        new MutationObserver(function(){ AC171.schedule(); }).observe(list, {childList: true});
      }
      list.addEventListener('change', function(){ AC171.schedule(); });
      list.addEventListener('input', function(){ AC171.schedule(); });
      document.body.classList.add('sp172-on');
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(SPELLS_IN_LIST_ENABLED) SP172.install();
  // ============ END PART H PHASE 17.2 SP172 ============
