  // ============ PART H PHASE 18.12 — A WEAPON OF YOUR OWN ============
  // Phase 18 (step 3.5 after Phase 15, starting equipment), release 18b, unit 18.12, from the owner's answer to the
  // round 2 board (17 December 2026, card 3): at the foot of the Add weapon window's list, Something else… asks for a
  // weapon the list does not have: Name, Skill, Attack, Damage, Size and Notes, then Save, as Add armour asks for its
  // Other armour's own numbers. It is the Weapons card's own kind of row for such a weapon (a row with no library key),
  // so it rolls what you give it, exactly as a blank row typed in always has, and it starts owned, not equipped.
  // Hooks: AW1811.extras (unit 18.11's list), makeWeaponRow and refreshAllWeaponRows (the Weapons card's own row
  // factory, as its + Add Weapon uses it).
  // DEPENDS ON unit 18.11 (AW1811), and on unit 17.5 (OE175) through it. Its window is unit 17.7's (Phase 17 (Part H)).
  const OWN_WEAPON_ENABLED = true;

  const OW1812 = (function(){
    const api = {installed: false};
    api.SIZES = ['Small', 'Medium', 'Large'];
    api.enabled = function(){
      return OWN_WEAPON_ENABLED === true && typeof AW1811 === 'object' && !!AW1811 && AW1811.installed === true &&
        typeof makeWeaponRow === 'function' && !!document.getElementById('weaponsBody');
    };
    const $ = function(id){ return document.getElementById(id); };
    const el = function(tag, cls, text){
      const e = document.createElement(tag);
      if(cls) e.className = cls;
      if(text !== undefined) e.textContent = text;
      return e;
    };
    const close = function(){ if(typeof closeStanceInfo === 'function') closeStanceInfo(); };
    const clean = function(s){ return String(s == null ? '' : s).trim().replace(/\s+/g, ' '); };
    // The weapon as a row of the Weapons card with no library key: what is typed is what is rolled.
    api.put = function(v){
      const name = clean(v.name);
      if(!name) return null;
      const roll = clean(v.attack), dmg = clean(v.damage);
      const tr = makeWeaponRow({key: '', name: name, skill: clean(v.skill), size: clean(v.size), notes: clean(v.notes),
        roll: roll, dmg: dmg, manualAttack: !!roll, manualDamage: !!dmg});
      $('weaponsBody').appendChild(tr);
      if(typeof refreshAllWeaponRows === 'function') refreshAllWeaponRows();
      if(typeof recalcAll === 'function') recalcAll();
      if(typeof OE175 === 'object' && OE175 && OE175.installed) OE175.render();
      if(typeof setStatus === 'function') setStatus('Added ' + name + '.');
      return tr;
    };
    api.form = function(){
      if(typeof populateInfoOverlay !== 'function') return false;
      populateInfoOverlay('Add weapon', 'A weapon of your own', 'A weapon of your own rolls the Attack and Damage you give it, as today.');
      const body = $('stanceInfoBody');
      if(!body) return false;
      const box = el('div', 'ar177-win ow1812-win');
      box.id = 'ow1812Win';
      const field = function(label, input){
        const r = el('label', 'ar177-field');
        r.appendChild(el('span', '', label));
        r.appendChild(input);
        box.appendChild(r);
        return input;
      };
      const text = function(label, cls, ph){ const i = field(label, el('input', cls)); i.type = 'text'; if(ph) i.placeholder = ph; return i; };
      const name = text('Name', 'ow1812-name', 'Weapon name');
      const skill = field('Skill', el('select', 'ow1812-skill'));
      AW1811.groups().forEach(function(g){ const o = el('option', '', g.skill); o.value = g.skill; skill.appendChild(o); });
      const attack = text('Attack', 'ow1812-attack', 'e.g. 4k3');
      const damage = text('Damage', 'ow1812-damage', 'e.g. 3k2');
      const size = field('Size', el('select', 'ow1812-size'));
      api.SIZES.forEach(function(t){ const o = el('option', '', t); o.value = t; size.appendChild(o); });
      size.value = 'Medium';
      const notes = text('Notes', 'ow1812-notes', '');
      const need = el('p', 'oe175-note ow1812-need', 'Give it a name.');
      need.hidden = true;
      box.appendChild(need);
      const acts = el('div', 'ar177-acts');
      const ok = el('button', 'ghost ar177-save', 'Save');
      ok.type = 'button';
      ok.addEventListener('click', function(){
        if(!clean(name.value)){ need.hidden = false; name.focus(); return; }
        close();
        api.put({name: name.value, skill: skill.value, attack: attack.value, damage: damage.value, size: size.value, notes: notes.value});
      });
      acts.appendChild(ok);
      box.appendChild(acts);
      body.prepend(box);
      return true;
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      AW1811.extras.push(function(list){
        const b = el('button', 'ghost ar177-choice ow1812-other', 'Something else…');
        b.type = 'button';
        b.appendChild(el('small', '', 'A weapon of your own: you give its Skill, dice and size'));
        b.addEventListener('click', function(){ api.form(); });
        list.appendChild(b);
      });
      document.body.classList.add('ow1812-on');
      api.installed = true;
      return true;
    };
    return api;
  })();

  if(OWN_WEAPON_ENABLED) OW1812.install();
  // ============ END PART H PHASE 18.12 OW1812 ============
