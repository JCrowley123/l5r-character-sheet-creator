  // ============ PART H PHASE 15.2.13 — BLACKMAIL ON FOUR DIFFERENT PEOPLE IN SEARCH ============
  // Phase 15, Release 15b, unit B11 (the audit's "Search must say four different Blackmail targets"). Approved as shown
  // on the group 3 board, 30 November 2026: "Search says the Scorpion Instigator needs Blackmail on 4 different people".
  // Search's entry for the Scorpion Instigator says "Blackmail on 4 different people (Advantage)" in its Requirements,
  // the words the School picker's check uses (the owner's ruling R17, 23 October 2026; Core p.249, and p.146: one
  // Blackmail is bought per person). The entry keeps its citation, Core Rulebook pp.249-250. Who can join, the count and
  // the picker are untouched; only the entry Search shows changes (an outermost wrap of SEARCH14.get, Phase 14, Part K).
  // The words are this unit's own table, as approved. Nothing is saved.
  const BLACKMAIL_FOUR_PEOPLE_ENABLED = true;

  const IB15 = (function(){
    const api = {installed: false, applied: 0};
    // Search record (category, name) -> [the words in its Requirements, the words that replace them].
    api.ENTRIES = {
      'advanced:Scorpion Instigator': ['Blackmail (Advantage)', 'Blackmail on 4 different people (Advantage)'],
    };
    const own = Object.prototype.hasOwnProperty;
    api.enabled = function(){
      return BLACKMAIL_FOUR_PEOPLE_ENABLED === true && !!document.body && typeof SEARCH14 === 'object' && !!SEARCH14 &&
        typeof SEARCH14.get === 'function';
    };
    // A copy of a record as Search gives it, with the approved words in place; any other record unchanged.
    api.apply = function(rec){
      const key = rec && rec.category + ':' + rec.name;
      if(!rec || !own.call(api.ENTRIES, key) || !Array.isArray(rec.fields)) return rec;
      const from = api.ENTRIES[key][0], to = api.ENTRIES[key][1];
      rec.fields.forEach(function(f){
        if(f && f.label === 'Requirements' && f.value.indexOf(to) < 0 && f.value.indexOf(from) >= 0){ f.value = f.value.replace(from, to); api.applied++; }
      });
      return rec;
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      // UI hook: Search's entry page reads each record through SEARCH14.get, which returns a fresh copy each time.
      const previous = SEARCH14.get;
      SEARCH14.get = function(){ return api.apply(previous.apply(this, arguments)); };
      document.body.classList.add('ib15-on');
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(BLACKMAIL_FOUR_PEOPLE_ENABLED) IB15.install();
  // ============ END PART H PHASE 15.2.13 IB15 ============
