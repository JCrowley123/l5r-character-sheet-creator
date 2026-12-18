  // ============ PART H PHASE 18.14 — EDIT ON EACH WEAPON ============
  // Phase 18 (step 3.5 after Phase 15, starting equipment), release 18b, unit 18.14, from the owner's answer to the
  // round 2 board (17 December 2026, card 5: Edit on each weapon, as armour has): each row of Weapons you own gets its
  // buttons on a line under the name, as Armour you own's rows have them (Edit, Equip or Unequip, Remove). Edit opens a
  // window with the weapon's Name, Skill, Attack, Damage, Size and Notes, then Save and Remove. Attack and Damage left
  // empty are worked out by the sheet, as today (the box shows what it works out); a number typed there is used instead.
  // Save writes only the boxes you changed, each with the event the Weapons card's own box answers to. A new Name that
  // is a weapon in the list makes it that weapon, as typing it in the card does; any other name only renames it, so a
  // katana you name stays a katana and its dice are still worked out (the card would have made it a weapon of your
  // own, rolling whatever its boxes last held).
  // Revision 1 (18 December 2026, the owner's answer to the release 18b revision board, card 3): Notes is a box that
  // wraps and grows to show the whole note (one line of text: Enter adds nothing, a line break pasted in becomes a
  // space, as the Weapons card's own Notes box keeps it). Its stylesheet is its own and styles that box only.
  // Hooks, by property: OE175.ownedRow (unit 17.5's row), OE175.askRemove for Remove.
  // DEPENDS ON unit 17.5 (OE175) and, for its look, unit 17.7 (ar177-own, ar177-btns and the window's classes),
  // Phase 17 (Part H). The row and the rest of the window are 17.7's.
  const EDIT_WEAPON_ENABLED = true;

  const EW1814 = (function(){
    const api = {installed: false};
    api.SIZES = ['Small', 'Medium', 'Large'];
    api.enabled = function(){
      return EDIT_WEAPON_ENABLED === true && typeof OE175 === 'object' && !!OE175 && OE175.installed === true &&
        typeof OE175.ownedRow === 'function' && typeof populateInfoOverlay === 'function';
    };
    const $ = function(id){ return document.getElementById(id); };
    const el = function(tag, cls, text){
      const e = document.createElement(tag);
      if(cls) e.className = cls;
      if(text !== undefined) e.textContent = text;
      return e;
    };
    const close = function(){ if(typeof closeStanceInfo === 'function') closeStanceInfo(); };
    const val = function(tr, sel){ const e = tr.querySelector(sel); return e ? String(e.value || '') : ''; };
    // The weapon Skills, in the quick add's order, with the row's own Skill first if it is not one of them.
    api.skills = function(current){
      const order = (typeof WEAPON_SKILL_ORDER !== 'undefined' && Array.isArray(WEAPON_SKILL_ORDER) ? WEAPON_SKILL_ORDER : [])
        .concat(typeof WEAPON_LIBRARY !== 'undefined' && Array.isArray(WEAPON_LIBRARY) ? WEAPON_LIBRARY.map(function(w){ return w.skill; }) : []);
      const out = [];
      order.forEach(function(s){ if(s && out.indexOf(s) < 0) out.push(s); });
      if(current && out.indexOf(current) < 0) out.unshift(current);
      return out;
    };
    // What the sheet works out for a row's Attack and Damage: its box while the box is not typed over, else the
    // same working the box would show.
    api.worked = function(tr){
      const out = {attack: '', damage: ''};
      const manA = tr.dataset.manualAttack === '1', manD = tr.dataset.manualDamage === '1';
      if(!manA) out.attack = val(tr, '.wp-roll').trim();
      if(!manD) out.damage = val(tr, '.wp-dmg').trim();
      if(manA || manD){
        try {
          const key = val(tr, '.wp-key');
          const entry = key && typeof findWeapon === 'function' ? findWeapon(key) : null;
          if(entry){
            const skill = val(tr, '.wp-skill').trim() || entry.skill;
            const atk = getWeaponAttackDice(skill);
            const dmg = getWeaponDamageDice(entry, getCharacterSkillRank(skill), {arrow: getRowArrowType(tr)});
            if(manA && atk.numDice > 0) out.attack = atk.notation;
            if(manD && dmg.numDice > 0) out.damage = dmg.notation;
          }
        } catch(e){ /* a box the sheet cannot work out is left without a hint */ }
      }
      return out;
    };
    // Writes one box of the row with the events it answers to.
    const write = function(tr, sel, value, events){
      const e = tr.querySelector(sel);
      if(!e || e.value === value) return false;
      e.value = value;
      events.forEach(function(t){ e.dispatchEvent(new Event(t, {bubbles: true})); });
      return true;
    };
    // The form's values when it opened, to tell what the player changed.
    api.form = function(tr){
      return {name: val(tr, '.wp-name').trim(), skill: val(tr, '.wp-skill').trim(),
        attack: tr.dataset.manualAttack === '1' ? val(tr, '.wp-roll').trim() : '',
        damage: tr.dataset.manualDamage === '1' ? val(tr, '.wp-dmg').trim() : '',
        size: val(tr, '.wp-size').trim(), notes: val(tr, '.wp-notes')};
    };
    api.save = function(tr, v, was){
      if(!tr || !tr.isConnected) return false;
      was = was || api.form(tr);
      const s = function(k){ return k === 'notes' ? String(v[k] == null ? '' : v[k]) : String(v[k] == null ? '' : v[k]).trim(); };
      const changed = function(k){ return s(k) !== was[k]; };
      if(changed('name') && s('name')){
        const linked = !!val(tr, '.wp-key');
        const lib = typeof findWeapon === 'function' ? findWeapon(s('name')) : null;
        write(tr, '.wp-name', s('name'), lib || !linked ? ['input', 'change'] : ['input']);
      }
      if(changed('skill')) write(tr, '.wp-skill', s('skill'), ['input', 'change']);
      if(changed('attack')) write(tr, '.wp-roll', s('attack'), ['input', 'change']);
      if(changed('damage')) write(tr, '.wp-dmg', s('damage'), ['input', 'change']);
      if(changed('size')) write(tr, '.wp-size', s('size'), ['input', 'change']);
      if(changed('notes')) write(tr, '.wp-notes', s('notes'), ['input', 'change']);
      if(typeof refreshWeaponRow === 'function') refreshWeaponRow(tr);
      if(typeof recalcAll === 'function') recalcAll();
      OE175.render();
      if(typeof setStatus === 'function') setStatus('Saved ' + OE175.name(tr) + '.');
      return true;
    };
    // Revision 1: a Notes box that grows to show its whole note, and keeps it one line of text.
    api.fit = function(box){
      box.style.height = 'auto';
      box.style.height = (box.scrollHeight + 2) + 'px';
    };
    api.notesBox = function(cls, value){
      const box = el('textarea', cls);
      box.rows = 1;
      box.value = String(value == null ? '' : value).replace(/[\r\n]+/g, ' ');
      box.addEventListener('keydown', function(e){ if(e.key === 'Enter' && !e.isComposing) e.preventDefault(); });
      box.addEventListener('input', function(){
        if(/[\r\n]/.test(box.value)){ const at = box.selectionStart; box.value = box.value.replace(/[\r\n]+/g, ' '); box.selectionStart = box.selectionEnd = at; }
        api.fit(box);
      });
      return box;
    };
    api.edit = function(tr){
      if(!tr || !tr.isConnected) return false;
      const linked = !!val(tr, '.wp-key');
      populateInfoOverlay('Edit weapon', OE175.name(tr), linked
        ? 'Attack and Damage left empty are worked out by the sheet, as today; a number you type is used instead.'
        : 'A weapon of your own rolls the Attack and Damage you give it, as today.');
      const body = $('stanceInfoBody');
      if(!body) return false;
      const w = api.worked(tr);
      const was = api.form(tr);
      const box = el('div', 'ar177-win ew1814-win');
      box.id = 'ew1814Win';
      const field = function(label, input){
        const r = el('label', 'ar177-field');
        r.appendChild(el('span', '', label));
        r.appendChild(input);
        box.appendChild(r);
        return input;
      };
      const text = function(label, cls, value, ph){ const i = field(label, el('input', cls)); i.type = 'text'; i.value = value; if(ph) i.placeholder = ph; return i; };
      const name = text('Name', 'ew1814-name', val(tr, '.wp-name'), 'Weapon name');
      const current = val(tr, '.wp-skill').trim();
      const skill = field('Skill', el('select', 'ew1814-skill'));
      api.skills(current).forEach(function(s){ const o = el('option', '', s); o.value = s; skill.appendChild(o); });
      skill.value = current || (skill.options[0] ? skill.options[0].value : '');
      const attack = text('Attack', 'ew1814-attack', tr.dataset.manualAttack === '1' ? val(tr, '.wp-roll') : '', w.attack);
      const damage = text('Damage', 'ew1814-damage', tr.dataset.manualDamage === '1' ? val(tr, '.wp-dmg') : '', w.damage);
      const curSize = val(tr, '.wp-size').trim();
      const size = field('Size', el('select', 'ew1814-size'));
      (api.SIZES.indexOf(curSize) < 0 && curSize ? [curSize] : []).concat(api.SIZES).forEach(function(t){ const o = el('option', '', t); o.value = t; size.appendChild(o); });
      size.value = curSize || 'Medium';
      const notes = field('Notes', api.notesBox('ew1814-notes', val(tr, '.wp-notes')));
      const acts = el('div', 'ar177-acts');
      const ok = el('button', 'ghost ar177-save', 'Save');
      ok.type = 'button';
      ok.addEventListener('click', function(){
        close();
        api.save(tr, {name: name.value, skill: skill.value, attack: attack.value, damage: damage.value, size: size.value, notes: notes.value}, was);
      });
      acts.appendChild(ok);
      const rm = el('button', 'ghost ar177-remove', 'Remove');
      rm.type = 'button';
      rm.addEventListener('click', function(){ close(); OE175.askRemove(tr); });
      acts.appendChild(rm);
      box.appendChild(acts);
      body.prepend(box);
      api.fit(notes);
      return true;
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      const previousRow = OE175.ownedRow;
      OE175.ownedRow = function(tr, i){
        const row = previousRow.apply(this, arguments);
        if(!row) return row;
        const btns = Array.from(row.children).filter(function(c){ return c.tagName === 'BUTTON'; });
        const line = el('div', 'ar177-btns ew1814-btns');
        line.appendChild(OE175.button('Edit', function(){ api.edit(tr); }, 'Edit ' + OE175.name(tr)));
        btns.forEach(function(b){ line.appendChild(b); });
        row.appendChild(line);
        row.classList.add('ar177-own', 'ew1814-own');
        return row;
      };
      document.body.classList.add('ew1814-on');
      api.installed = true;
      OE175.signature = '';
      OE175.render();
      return true;
    };
    return api;
  })();

  if(EDIT_WEAPON_ENABLED) EW1814.install();
  // ============ END PART H PHASE 18.14 EW1814 ============
