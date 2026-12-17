  // ============ PART H PHASE 18.2 — ASHIGARU AND RIDING ARMOUR ============
  // Phase 18 (step 3.5 after Phase 15, starting equipment), unit 18.2, from the owner's answer to the step 3.5 board
  // (17 December 2026, card 14: two new types): Ashigaru and Riding armour join unit 17.7's Light, Heavy and Other, with
  // the book's numbers (Core p.198), and the sheet applies them as it applies Light and Heavy.
  //   Ashigaru Armor: +3 Armor TN, Reduction 1, no TN rule.
  //   Riding Armor: +4 Armor TN, Reduction 4; it counts as heavy armour, so Agility and Reflexes Skill rolls are TN +5
  //   (unit 17.7's Heavy rule, under its own name). Its +12 on horseback, and the TN rule lifted when mounted, wait
  //   for mounted combat (FT-54): the sheet has no mount.
  // Added to 17.7 from outside, by property: its TYPES table, typeOf (a 3/1 or 4/4 armour typed into the Armor & TN
  // fields reads as these), modifiers (the Riding rule) and the Edit window's Type list.
  // DEPENDS ON unit 17.7 (AR177). Without 17.7 it installs nothing.
  const MORE_ARMOUR_TYPES_ENABLED = true;

  const AT182 = (function(){
    const api = {installed: false};
    api.TYPES = {
      Ashigaru: {tn: 3, red: 1, rule: ''},
      Riding: {tn: 4, red: 4, rule: 'counts as heavy armour: Agility and Reflexes Skill rolls TN +5'}
    };
    api.enabled = function(){
      return MORE_ARMOUR_TYPES_ENABLED === true && typeof AR177 === 'object' && !!AR177 && AR177.installed === true &&
        !!AR177.TYPES;
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      Object.keys(api.TYPES).forEach(function(k){ AR177.TYPES[k] = api.TYPES[k]; });
      const previousTypeOf = AR177.typeOf;
      AR177.typeOf = function(tn, red){
        const t = previousTypeOf.apply(this, arguments);
        if(t !== 'Other') return t;
        const n = parseInt(tn, 10), r = parseInt(red, 10);
        if(n === 3 && r === 1) return 'Ashigaru';
        if(n === 4 && r === 4) return 'Riding';
        return t;
      };
      const previousModifiers = AR177.modifiers;
      AR177.modifiers = function(context){
        const out = previousModifiers.apply(this, arguments) || [];
        const a = AR177.worn();
        if(!a || a.type !== 'Riding' || !context || typeof ROLL_KINDS !== 'object' || !ROLL_KINDS) return out;
        if(context.kind === ROLL_KINDS.DAMAGE) return out;
        if((context.kind === ROLL_KINDS.SKILL || context.kind === ROLL_KINDS.ATTACK) &&
           /^(agility|reflexes)$/i.test(String(context.traitName || '').trim())){
          out.push({source: 'adv-config', label: 'Riding armour', rolledDelta: 0, keptDelta: 0, totalDelta: -5,
            note: String(context.traitName).trim() + ' Skill roll (TN +5)'});
        }
        return out;
      };
      // The Edit window builds its Type list from three fixed names: the two new ones go before Other.
      const previousEdit = AR177.edit;
      AR177.edit = function(i){
        const result = previousEdit.apply(this, arguments);
        const body = document.getElementById('stanceInfoBody');
        const type = body && body.querySelector('select.ar177-type');
        if(type && !type.querySelector('option[value="Ashigaru"]')){
          const other = type.querySelector('option[value="Other"]');
          ['Ashigaru', 'Riding'].forEach(function(t){
            const o = document.createElement('option');
            o.value = t; o.textContent = t;
            type.insertBefore(o, other);
          });
          const a = i >= 0 ? AR177.state.owned[i] : null;
          if(a && api.TYPES[a.type]){ type.value = a.type; type.dispatchEvent(new Event('change')); }
          Array.from(body.childNodes).forEach(function(n){
            if(n.nodeType === 3 && /^Light and Heavy use/.test(n.data)) n.data = n.data.replace(/^Light and Heavy use/, 'Light, Heavy, Ashigaru and Riding use');
          });
        }
        return result;
      };
      api.installed = true;
      AR177.render();
      return true;
    };
    return api;
  })();

  if(MORE_ARMOUR_TYPES_ENABLED) AT182.install();
  // ============ END PART H PHASE 18.2 AT182 ============
