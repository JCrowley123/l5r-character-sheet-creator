  // ============ PART H PHASE 17.7 — ARMOUR AS AN ITEM WITH A TYPE ============
  // Phase 17 (step 3 after Phase 15, the Combat tab), unit 17.7, approved by the owner on 12 December 2026 (the step 3
  // board, round 1 card 8 and question 8): armour is something you own, with a type, and one piece is worn.
  //   Types (Core p.198): Light, +5 Armor TN, Reduction 3, and the TN of Athletics and Stealth rolls +5; Heavy, +10,
  //   Reduction 5, and the TN of every Skill roll using Agility or Reflexes +5 (weapon attacks are such rolls); Other,
  //   with its own numbers and no TN rule (Ashigaru, Riding and the books' other armour wait for a rules read).
  //   The Equipped card gains Worn (with Change); Armour you own follows Weapons you own: each piece with Edit and Wear
  //   or Take off, and + Add Armour. Edit and Add open a window with its name, type and, for Other, its numbers.
  //   Wearing armour writes the Armor & TN card's three fields (name, Armor TN bonus, Reduction), which the sheet's own
  //   Armor TN and every later reader keep using. Typing in those fields changes the worn armour to match (its type
  //   follows the numbers: 5 and 3 are Light, 10 and 5 Heavy, anything else Other). Nothing writes them otherwise.
  //   The TN rule uses the project's TN-reporting convention (Feature 4.5.9, Part I): TN +5 is shown as -5 to the
  //   reported total, on Skill and attack rolls only, never on damage, through the adv-config seat as Feature 4.5.15
  //   (Part I) does; the registry keeps its seven seats.
  //   Saved as one hidden field, f_armour177 (JSON), so the sheet's own save, load and reset carry it. A save from
  //   before this unit has no field: its armour fields become one owned, worn armour when it loads.
  //   Revision 1 (13 December 2026, the 17a revision board card 6, from the owner's device round): each piece of Armour
  //   you own has Remove on its row (before, only inside Edit's window, easy to miss). Remove asks first, wherever it is
  //   pressed; removing the worn piece also takes it off. With three buttons the buttons sit on a line under the name,
  //   so the name and its numbers keep the row's full width.
  // DEPENDS ON unit 17.5 (OE175) for the Equipment cards. Without 17.5 it installs nothing.
  const ARMOUR_TYPE_ENABLED = true;

  const AR177 = (function(){
    const api = {installed: false, FIELD: 'f_armour177', state: {owned: [], worn: -1}, card: null};
    api.TYPES = {
      Light: {tn: 5, red: 3, rule: 'Athletics and Stealth TN +5'},
      Heavy: {tn: 10, red: 5, rule: 'Agility and Reflexes Skill rolls TN +5'},
      Other: {tn: 0, red: 0, rule: ''}
    };
    api.enabled = function(){
      return ARMOUR_TYPE_ENABLED === true && typeof OE175 === 'object' && !!OE175 && OE175.installed === true &&
        !!document.getElementById('f_armorTN') && typeof applyData === 'function';
    };
    const $ = function(id){ return document.getElementById(id); };
    const num = function(v){ const n = parseInt(v, 10); return Number.isFinite(n) ? n : 0; };
    api.field = function(){ return $(api.FIELD); };
    api.typeOf = function(tn, red){
      tn = num(tn); red = num(red);
      if(tn === 5 && red === 3) return 'Light';
      if(tn === 10 && red === 5) return 'Heavy';
      return 'Other';
    };
    api.clean = function(a){
      const type = api.TYPES[a && a.type] ? a.type : 'Other';
      const t = api.TYPES[type];
      return {name: String((a && a.name) || '').trim() || (type === 'Other' ? 'Armour' : type + ' Armor'), type: type,
        tn: type === 'Other' ? num(a && a.tn) : t.tn, red: type === 'Other' ? num(a && a.red) : t.red};
    };
    api.worn = function(){ return api.state.owned[api.state.worn] || null; };
    api.save = function(){
      const f = api.field();
      if(f) f.value = api.state.owned.length ? JSON.stringify({owned: api.state.owned, worn: api.state.worn}) : '';
    };
    api.read = function(){
      const f = api.field();
      let s = null;
      try { s = f && f.value ? JSON.parse(f.value) : null; } catch(e){ s = null; }
      const owned = (s && Array.isArray(s.owned) ? s.owned : []).map(api.clean);
      const worn = s && Number.isInteger(s.worn) && s.worn >= 0 && s.worn < owned.length ? s.worn : -1;
      api.state = {owned: owned, worn: worn};
    };
    // An older save: today's three armour fields become one owned, worn armour.
    api.fromFields = function(){
      const name = String(($('f_armorName') || {}).value || '').trim();
      const tn = num(($('f_armorTN') || {}).value), red = num(($('f_armorRed') || {}).value);
      api.state = (name || tn || red) ? {owned: [{name: name || 'Armour', type: api.typeOf(tn, red), tn: tn, red: red}], worn: 0} :
        {owned: [], worn: -1};
      api.save();
    };
    // Only on an explicit action: the worn armour's numbers go into the Armor & TN card's fields.
    api.writeFields = function(){
      const a = api.worn();
      const set = function(id, v){ const e = $(id); if(e) e.value = String(v); };
      set('f_armorName', a ? a.name : '');
      set('f_armorTN', a ? a.tn : 0);
      set('f_armorRed', a ? a.red : 0);
    };
    const changed = function(){
      api.save();
      api.writeFields();
      if(typeof recalcAll === 'function') recalcAll();
      api.render();
      OE175.signature = '';
      OE175.render();
    };
    api.wear = function(i){ if(!api.state.owned[i]) return false; api.state.worn = i; changed(); return true; };
    api.takeOff = function(){ api.state.worn = -1; changed(); return true; };
    api.put = function(i, a){
      a = api.clean(a);
      if(i >= 0 && api.state.owned[i]) api.state.owned[i] = a;
      else { api.state.owned.push(a); i = api.state.owned.length - 1; if(api.state.worn < 0) api.state.worn = i; }
      changed();
      return i;
    };
    api.remove = function(i){
      if(!api.state.owned[i]) return false;
      api.state.owned.splice(i, 1);
      if(api.state.worn === i) api.state.worn = -1;
      else if(api.state.worn > i) api.state.worn--;
      changed();
      return true;
    };
    // Remove, asking first (revision 1): the row's button and Edit's window both come here.
    api.askRemove = async function(i){
      const a = api.state.owned[i];
      if(!a) return false;
      const ok = (typeof appConfirm === 'function')
        ? await appConfirm('Remove ' + a.name + '?' + (i === api.state.worn ? ' You are wearing it: it is taken off too.' : ''), 'Remove', 'danger') : true;
      if(!ok || api.state.owned[i] !== a) return false;
      return api.remove(i);
    };
    // Typing in the Armor & TN card's fields changes the worn armour (or starts one).
    api.syncFromFields = function(){
      const name = String(($('f_armorName') || {}).value || '').trim();
      const tn = num(($('f_armorTN') || {}).value), red = num(($('f_armorRed') || {}).value);
      let a = api.worn();
      if(!a){
        if(!name && !tn && !red) return;
        api.state.owned.push({name: name || 'Armour', type: 'Other', tn: 0, red: 0});
        api.state.worn = api.state.owned.length - 1;
        a = api.worn();
      }
      a.name = name || a.name;
      a.tn = tn; a.red = red; a.type = api.typeOf(tn, red);
      api.save();
      api.render();
      OE175.signature = '';
      OE175.render();
    };

    api.sub = function(a){
      const t = api.TYPES[a.type];
      return [a.type === 'Other' ? 'Other armour' : a.type + ' armour', '+' + a.tn + ' Armor TN', 'Reduction ' + a.red,
        t && t.rule ? t.rule : ''].filter(Boolean).join(' · ');
    };

    // ---- The TN rule, by the TN-reporting convention ----
    api.modifiers = function(context){
      const a = api.worn();
      if(!a || !context || typeof ROLL_KINDS !== 'object' || !ROLL_KINDS) return [];
      if(context.kind === ROLL_KINDS.DAMAGE) return [];
      if(a.type === 'Light' && context.kind === ROLL_KINDS.SKILL && /^(athletics|stealth)$/i.test(String(context.skillName || '').trim())){
        return [{source: 'adv-config', label: 'Light armour', rolledDelta: 0, keptDelta: 0, totalDelta: -5,
          note: String(context.skillName).trim() + ' roll (TN +5)'}];
      }
      if(a.type === 'Heavy' && (context.kind === ROLL_KINDS.SKILL || context.kind === ROLL_KINDS.ATTACK) &&
         /^(agility|reflexes)$/i.test(String(context.traitName || '').trim())){
        return [{source: 'adv-config', label: 'Heavy armour', rolledDelta: 0, keptDelta: 0, totalDelta: -5,
          note: String(context.traitName).trim() + ' Skill roll (TN +5)'}];
      }
      return [];
    };

    // ---- Drawing ----
    const el = function(tag, cls, text){
      const e = document.createElement(tag);
      if(cls) e.className = cls;
      if(text !== undefined) e.textContent = text;
      return e;
    };
    api.window = function(title, sub, text, fill){
      if(typeof populateInfoOverlay !== 'function') return false;
      populateInfoOverlay(title, sub, text);
      const body = $('stanceInfoBody');
      if(!body) return false;
      const box = el('div', 'ar177-win');
      fill(box);
      body.prepend(box);
      return true;
    };
    const close = function(){ if(typeof closeStanceInfo === 'function') closeStanceInfo(); };
    api.change = function(){
      return api.window('Worn', 'Choose what to wear', 'One piece of armour is worn at a time.', function(box){
        api.state.owned.forEach(function(a, i){
          const b = el('button', 'ghost ar177-choice' + (i === api.state.worn ? ' ar177-current' : ''), a.name);
          b.type = 'button';
          b.dataset.choice = 'a' + i;
          b.appendChild(el('small', '', api.sub(a)));
          b.addEventListener('click', function(){ close(); api.wear(i); });
          box.appendChild(b);
        });
        const n = el('button', 'ghost ar177-choice' + (api.state.worn < 0 ? ' ar177-current' : ''), 'No armour');
        n.type = 'button';
        n.dataset.choice = 'none';
        n.addEventListener('click', function(){ close(); api.takeOff(); });
        box.appendChild(n);
      });
    };
    // Edit (i >= 0) or add (i < 0): name, type, and for Other its own numbers.
    api.edit = function(i){
      const a = i >= 0 ? api.state.owned[i] : {name: '', type: 'Light', tn: 5, red: 3};
      if(!a) return false;
      return api.window(i >= 0 ? 'Edit armour' : 'Add armour', i >= 0 ? a.name : 'Armour you own',
        'Light and Heavy use the book\'s numbers (Core p.198). Other takes its own numbers and no TN rule.', function(box){
        const row = function(label, input){ const r = el('label', 'ar177-field'); r.appendChild(el('span', '', label)); r.appendChild(input); box.appendChild(r); return input; };
        const name = row('Name', el('input', 'ar177-name'));
        name.type = 'text';
        name.value = a.name;
        name.placeholder = 'Light Armor';
        const type = row('Type', el('select', 'ar177-type'));
        ['Light', 'Heavy', 'Other'].forEach(function(t){ const o = el('option', '', t); o.value = t; type.appendChild(o); });
        type.value = a.type;
        const tn = row('Armor TN bonus', el('input', 'ar177-tn'));
        tn.type = 'number';
        const red = row('Reduction', el('input', 'ar177-red'));
        red.type = 'number';
        const fit = function(){
          const t = api.TYPES[type.value];
          const other = type.value === 'Other';
          tn.disabled = !other; red.disabled = !other;
          if(!other){ tn.value = String(t.tn); red.value = String(t.red); }
        };
        tn.value = String(a.tn); red.value = String(a.red);
        type.addEventListener('change', function(){ if(type.value === 'Other'){ tn.value = tn.value || '0'; red.value = red.value || '0'; } fit(); });
        fit();
        const acts = el('div', 'ar177-acts');
        const ok = el('button', 'ghost ar177-save', 'Save');
        ok.type = 'button';
        ok.addEventListener('click', function(){ close(); api.put(i, {name: name.value, type: type.value, tn: tn.value, red: red.value}); });
        acts.appendChild(ok);
        if(i >= 0){
          const rm = el('button', 'ghost ar177-remove', 'Remove');
          rm.type = 'button';
          rm.addEventListener('click', function(){ close(); api.askRemove(i); });
          acts.appendChild(rm);
        }
        box.appendChild(acts);
      });
    };
    api.render = function(){
      if(!api.card) return false;
      const list = api.card.querySelector('.ar177-list');
      list.textContent = '';
      api.state.owned.forEach(function(a, i){
        const on = i === api.state.worn;
        const row = el('div', 'oe175-own ar177-own' + (on ? ' oe175-on' : ''));
        row.dataset.index = String(i);
        const nm = el('div', 'oe175-nm', a.name);
        if(on) nm.appendChild(el('span', 'oe175-badge', 'Worn'));
        nm.appendChild(el('small', '', api.sub(a)));
        row.appendChild(nm);
        const btns = el('div', 'ar177-btns');
        btns.appendChild(OE175.button('Edit', function(){ api.edit(i); }, 'Edit ' + a.name));
        btns.appendChild(on ? OE175.button('Take off', function(){ api.takeOff(); }, 'Take off ' + a.name)
                            : OE175.button('Wear', function(){ api.wear(i); }, 'Wear ' + a.name));
        btns.appendChild(OE175.button('Remove', function(){ api.askRemove(i); }, 'Remove ' + a.name));
        row.appendChild(btns);
        list.appendChild(row);
      });
      if(!api.state.owned.length) list.appendChild(el('p', 'oe175-note', 'No armour yet.'));
      return true;
    };
    // The Worn line in the Equipped card (unit 17.5's slot decorators): its numbers only, as the board drew it; the type
    // and its TN rule are on the Armour you own line.
    api.slot = {
      signature: function(){ const a = api.worn(); return a ? [a.name, a.type, a.tn, a.red].join('/') : '-'; },
      lines: function(slots){
        const a = api.worn();
        slots.appendChild(OE175.slotLine('worn', 'Worn', a ? a.name : 'No armour', a ? '+' + a.tn + ' Armor TN · Reduction ' + a.red : '',
          [OE175.button('Change', api.change, 'Change what you wear')]));
      }
    };

    api.build = function(){
      const card = el('div', 'oe175-card');
      card.id = 'ar177Armour';
      card.appendChild(el('div', 'oe175-head', 'Armour you own'));
      const field = document.createElement('input');
      field.type = 'hidden';
      field.id = api.FIELD;
      field.value = '';
      card.appendChild(field);
      card.appendChild(el('div', 'ar177-list'));
      const add = OE175.button('+ Add Armour', function(){ api.edit(-1); }, 'Add armour');
      add.classList.add('add-row-btn', 'oe175-add');
      card.appendChild(add);
      OE175.owned.after(card);
      api.card = card;
    };

    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      api.build();
      api.fromFields();
      const previousApply = applyData;
      applyData = function(data){
        const result = previousApply.apply(this, arguments);
        if(result !== false){
          const has = !!(data && data.fields && Object.prototype.hasOwnProperty.call(data.fields, api.FIELD) && data.fields[api.FIELD]);
          if(has) api.read(); else api.fromFields();
          api.render();
          OE175.signature = '';
          OE175.render();
        }
        return result;
      };
      if(typeof resetToBaseline === 'function'){
        const previousReset = resetToBaseline;
        resetToBaseline = function(){
          const result = previousReset.apply(this, arguments);
          api.state = {owned: [], worn: -1};
          api.save();
          api.render();
          OE175.signature = '';
          OE175.render();
          return result;
        };
      }
      ['f_armorName', 'f_armorTN', 'f_armorRed'].forEach(function(id){
        const f = $(id);
        if(f) f.addEventListener('change', api.syncFromFields);
      });
      if(typeof advConfigExtendedRollModifiers === 'function'){
        const previousModifiers = advConfigExtendedRollModifiers;
        advConfigExtendedRollModifiers = function(context){
          return (previousModifiers(context) || []).concat(api.modifiers(context));
        };
      }
      OE175.slotDecorators.push(api.slot);
      document.body.classList.add('ar177-on');
      api.installed = true;
      api.render();
      OE175.signature = '';
      OE175.render();
      return true;
    };
    return api;
  })();

  if(ARMOUR_TYPE_ENABLED) AR177.install();
  // ============ END PART H PHASE 17.7 AR177 ============
