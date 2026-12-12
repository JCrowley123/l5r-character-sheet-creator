  // ============ PART H PHASE 17.4 — MOVE ============
  // Phase 17 (step 3 after Phase 15, the Combat tab), unit 17.4, approved by the owner on 12 December 2026 (the step 3
  // board, round 1 card 5, combat audit question 9, "Show Move with distances"): Move in the Actions card. A Simple
  // Move covers Water × 10 ft, a Free Move Water × 5 ft, and no more than Water × 20 ft in one Round (Core p.86, which
  // calls Move Actions optional). No map and no terrain: the sheet only says how far.
  // The Water Ring counts lower for movement with the sheet's own Disadvantages, as their library text says: Lame (as
  // 1), Blind (2 lower), Small (1 lower); with more than one, the lowest. Never below 0.
  // DEPENDS ON unit 17.1 (AC171). Without it this unit installs nothing.
  const MOVE_IN_LIST_ENABLED = true;

  const MV174 = (function(){
    const api = {installed: false};
    api.enabled = function(){
      return MOVE_IN_LIST_ENABLED === true && typeof AC171 === 'object' && !!AC171 && AC171.installed === true;
    };
    api.water = function(){
      const e = document.getElementById('ring_water');
      const n = parseInt(e ? e.value : '', 10);
      return isNaN(n) ? 0 : n;
    };
    api.has = function(name){
      return Array.from(document.querySelectorAll('#disadvList .entry .en-name')).some(function(e){
        return String(e.value || '').trim().toLowerCase() === name.toLowerCase();
      });
    };
    // {water, counts, why}: the Ring itself, what it counts as for movement, and the Disadvantage that lowered it.
    api.read = function(){
      const water = api.water();
      let counts = water, why = '';
      const lower = function(n, name){ if(n < counts){ counts = n; why = name; } };
      if(api.has('Lame')) lower(Math.min(water, 1), 'Lame');
      if(api.has('Blind')) lower(water - 2, 'Blind');
      if(api.has('Small')) lower(water - 1, 'Small');
      counts = Math.max(0, counts);
      return {water: water, counts: counts, why: why, simple: counts * 10, free: counts * 5, max: counts * 20};
    };
    api.ring = function(r, times){
      return 'Water ' + r.water + (r.why ? ', counted as ' + r.counts + ' for ' + r.why : '') + ' × ' + times;
    };
    api.simpleRows = function(){
      const r = api.read();
      return [{key: 'move-simple', kind: 'move', name: 'Move', cls: 'mv174-move',
        sub: 'Up to ' + r.simple + ' ft (' + api.ring(r, 10) + ')', buttons: []}];
    };
    api.freeRows = function(){
      const r = api.read();
      return [{key: 'move-free', kind: 'move', name: 'Move', cls: 'mv174-move',
        sub: 'Up to ' + r.free + ' ft (' + api.ring(r, 5) + '); at most ' + r.max + ' ft a Round', buttons: []}];
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      AC171.register({id: 'move-simple', group: 'simple', order: 40, rows: api.simpleRows});
      AC171.register({id: 'move-free', group: 'free', order: 40, beforeKey: 'small', rows: api.freeRows});
      const list = document.getElementById('disadvList');
      if(list && typeof MutationObserver === 'function'){
        new MutationObserver(function(){ AC171.schedule(); }).observe(list, {childList: true});
      }
      document.body.classList.add('mv174-on');
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(MOVE_IN_LIST_ENABLED) MV174.install();
  // ============ END PART H PHASE 17.4 MV174 ============
