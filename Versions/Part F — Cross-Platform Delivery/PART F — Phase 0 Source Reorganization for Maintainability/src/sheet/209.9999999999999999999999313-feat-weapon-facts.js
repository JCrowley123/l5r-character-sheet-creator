  // ============ PART H PHASE 18.13 — EACH WEAPON'S FACTS ON ITS ROW ============
  // Phase 18 (step 3.5 after Phase 15, starting equipment), release 18b, unit 18.13, from the owner's answers to the
  // round 3 board (18 December 2026: B, Attack and Damage on the row; one line, as Armour you own shows its numbers).
  // In place of an i beside each weapon, the grey line under each name in Weapons you own reads
  //   Skill · Attack 4k3 · Damage 5k2 · Medium
  // with, for a bow, the arrow it is loaded with ("Damage 4k2 (Willow Leaf)"), for a ranged weapon its range
  // ("Range 250 ft"), and for a weapon with no damage dice (the Blowgun) "Damage flat". The figures are the ones the
  // Weapons card's own Attack and Damage boxes hold, which are what its dice roll; a weapon of your own shows what you
  // typed. Each fact is kept whole (no-break spaces), so a long line wraps between facts, never inside one.
  // Revision 1 (18 December 2026, the owner's answer to the release 18b revision board, card 2: both lists): in Weapons
  // you own each fact is drawn as a piece of its own, so a fact that does not fit moves to the next line whole; only a
  // fact wider than its whole column may break, and only before its bracket ("Damage 4k2", then "(Willow Leaf)"); each
  // "·" stays with the fact before it, so no line starts with one. (Device round check 13: with this unit alone the
  // facts sit beside Equip and Remove, and "(Willow Leaf" broke from its ")".)
  // The Attack & Damage window (the i with the sums) also gives each weapon's own rule after them (the Katana's Void,
  // the Wakizashi's throw), as each weapon's window gives it today.
  // Hooks, by property: OE175.ownLine (unit 17.5's grey line, also the Hands window's "Also yours"), OE175.ownedRow
  // (each row of Weapons you own, to draw its line fact by fact), and showCombatFormulaInfo (as Phase 16's Armor TN
  // breakdown already rebinds it).
  // DEPENDS ON unit 17.5 (OE175), Phase 17 (Part H).
  const WEAPON_FACTS_ENABLED = true;

  const WF1813 = (function(){
    const api = {installed: false};
    api.NB = ' ';
    api.enabled = function(){
      return WEAPON_FACTS_ENABLED === true && typeof OE175 === 'object' && !!OE175 && OE175.installed === true &&
        typeof findWeapon === 'function' && typeof showCombatFormulaInfo === 'function';
    };
    const el = function(tag, cls, text){
      const e = document.createElement(tag);
      if(cls) e.className = cls;
      if(text !== undefined) e.textContent = text;
      return e;
    };
    const val = function(tr, sel){ const e = tr.querySelector(sel); return e ? String(e.value || '').trim() : ''; };
    api.whole = function(s){ return String(s).replace(/ /g, api.NB); };
    // The library weapon a row is linked to, if any (a weapon of your own has none).
    api.entry = function(tr){
      const k = tr.querySelector('.wp-key');
      return k && k.value ? findWeapon(k.value) : null;
    };
    // The arrow a bow is loaded with, by name, as its window reads it (the row's, else the default arrow).
    api.arrow = function(tr, entry){
      if(!entry || typeof weaponUsesAmmo !== 'function' || !weaponUsesAmmo(entry)) return '';
      const t = (typeof getRowArrowType === 'function' ? getRowArrowType(tr) : '') || (typeof DEFAULT_ARROW !== 'undefined' ? DEFAULT_ARROW : '');
      const a = t && typeof findArrow === 'function' ? findArrow(t) : null;
      return a ? a.name : (t || '');
    };
    api.facts = function(tr){
      const entry = api.entry(tr);
      const atk = val(tr, '.wp-roll'), dmg = val(tr, '.wp-dmg');
      const arrow = api.arrow(tr, entry);
      const out = [val(tr, '.wp-skill') || (entry ? entry.skill : '')];
      if(atk) out.push('Attack ' + atk);
      if(dmg) out.push('Damage ' + dmg + (arrow ? ' (' + arrow + ')' : ''));
      else if(entry) out.push('Damage flat');
      if(entry && entry.range) out.push('Range ' + entry.range + ' ft');
      out.push(val(tr, '.wp-size'));
      return out.filter(Boolean);
    };
    api.line = function(tr){ return api.facts(tr).map(api.whole).join(' · '); };
    // Revision 1: one fact as drawn in a row: no-break spaces but for the one before a bracket, and the "·" after it
    // joined on with a no-break space.
    api.piece = function(fact, last){ return api.whole(fact).split(api.NB + '(').join(' (') + (last ? '' : api.NB + '·'); };
    // Revision 1: a row's grey line, fact by fact (each a span kept whole by the stylesheet), plain spaces between them.
    api.dress = function(small, facts){
      if(!small || !facts.length) return false;
      small.textContent = '';
      small.classList.add('wf1813-facts');
      facts.forEach(function(f, i){
        if(i) small.appendChild(document.createTextNode(' '));
        small.appendChild(el('span', 'wf1813-fact', api.piece(f, i === facts.length - 1)));
      });
      return true;
    };
    // Each owned weapon's own rule, once per weapon and text.
    api.rules = function(){
      const seen = new Set();
      const out = [];
      OE175.rows().forEach(function(tr){
        const e = api.entry(tr);
        if(!e || !e.notes) return;
        const name = OE175.name(tr), key = name + '|' + e.notes;
        if(seen.has(key)) return;
        seen.add(key);
        out.push({name: name, text: e.notes});
      });
      return out;
    };
    api.addRules = function(){
      const body = document.getElementById('stanceInfoBody');
      const rules = api.rules();
      if(!body || !rules.length) return false;
      const box = el('div', 'wf1813-rules');
      box.id = 'wf1813Rules';
      box.appendChild(el('p', 'wf1813-head', 'Your weapons’ own rules'));
      rules.forEach(function(r){
        box.appendChild(el('p', 'wf1813-name', r.name));
        box.appendChild(el('p', 'wf1813-text', r.text));
      });
      body.appendChild(box);
      return true;
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      api.previousOwnLine = OE175.ownLine;
      OE175.ownLine = function(tr){ return api.line(tr); };
      const previousRow = OE175.ownedRow;
      OE175.ownedRow = function(tr, i){
        const row = previousRow.apply(this, arguments);
        const small = row && row.querySelector('.oe175-nm > small:not([class])');
        if(small) api.dress(small, api.facts(tr));
        return row;
      };
      const previousFormula = showCombatFormulaInfo;
      showCombatFormulaInfo = function(which){
        const result = previousFormula.apply(this, arguments);
        if(which === 'attack') api.addRules();
        return result;
      };
      document.body.classList.add('wf1813-on');
      api.installed = true;
      OE175.signature = '';
      OE175.render();
      return true;
    };
    return api;
  })();

  if(WEAPON_FACTS_ENABLED) WF1813.install();
  // ============ END PART H PHASE 18.13 WF1813 ============
