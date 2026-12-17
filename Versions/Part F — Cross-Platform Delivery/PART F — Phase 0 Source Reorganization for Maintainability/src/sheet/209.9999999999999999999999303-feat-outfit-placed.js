  // ============ PART H PHASE 18.3 — THE OUTFIT WHERE IT BELONGS ============
  // Phase 18 (step 3.5 after Phase 15, starting equipment), unit 18.3, from the owner's answers to the step 3.5 board
  // (17 December 2026, cards 5 to 8): Apply School puts the outfit where it belongs.
  //   Weapons go into Weapons you own (a Daisho as a Katana and a Wakizashi), armour into Armour you own, the koku
  //   into Koku and a temple's zeni into Zeni. Card 6, the owner's answer: NOTHING is equipped or worn; the player
  //   equips and wears on Equipped, as for any weapon added since unit 17.5's revision 1.
  //   A bow's arrows are Belongings rows ("Arrow — Willow Leaf", the sheet's own arrow rows, Feature 6 (Part C)).
  //   Clothing, packs, tools and mounts stay in Belongings as "Starting outfit" lines, as before. A line with a choice
  //   ("any 1 weapon", "Light or Heavy Armor") also stays there until it is chosen (units 18.4 to 18.6 choose it);
  //   "any 2 weapons" becomes two lines, one pick each.
  //   Apply School's own status line then says where the outfit went, in place of its "N outfit items added".
  //   What moved is kept in a receipt (hidden field f_outfit183), so applying another School takes back exactly that:
  //   the weapons and armour it added, and its koku and zeni (never below 0). The School's own undo still removes its
  //   Belongings lines, as before.
  // Hooks, by property: saveSchoolApplied (Apply School's last step, so the outfit's rows are on the sheet),
  // revertSchoolApplied (the next Apply School's first), setStatus (its message, once, right after), applyData and
  // resetToBaseline for the receipt.
  // DEPENDS ON units 18.1 (OR181), 17.5 (OE175) and 17.7 (AR177). Without any of them it installs nothing and Apply
  // School works as before.
  const OUTFIT_PLACED_ENABLED = true;

  const OP183 = (function(){
    const api = {installed: false, FIELD: 'f_outfit183'};
    const $ = function(id){ return document.getElementById(id); };
    api.enabled = function(){
      return OUTFIT_PLACED_ENABLED === true && typeof OR181 === 'object' && !!OR181 && OR181.installed === true &&
        typeof OE175 === 'object' && !!OE175 && OE175.installed === true && typeof AR177 === 'object' && !!AR177 &&
        AR177.installed === true && typeof makeWeaponRow === 'function' && typeof makeEquipRow === 'function' &&
        typeof saveSchoolApplied === 'function' && typeof revertSchoolApplied === 'function' &&
        typeof getSchoolApplied === 'function' && !!$('f_koku') && !!$('weaponsBody') && !!$('equipBody');
    };
    const num = function(v){ const n = Number(v); return Number.isFinite(n) ? n : 0; };
    // ---- The receipt ----
    api.field = function(){ return $(api.FIELD); };
    api.receipt = function(){
      const f = api.field();
      let r = null;
      try { r = f && f.value ? JSON.parse(f.value) : null; } catch(e){ r = null; }
      return r && r.v === 1 && typeof r.school === 'string' && Array.isArray(r.lines) ? r : null;
    };
    api.saveReceipt = function(r){
      const f = api.field();
      if(f) f.value = r && r.lines && r.lines.length ? JSON.stringify(r) : '';
    };
    api.school = function(){
      const rec = getSchoolApplied();
      return rec && rec.school ? rec.school : '';
    };
    // ---- Moving things ----
    api.money = function(id, n){
      const f = $(id);
      if(!f || !n) return 0;
      const before = num(f.value);
      const after = Math.max(0, before + n);
      f.value = String(after);
      return after - before;
    };
    api.addWeapon = function(w){
      const lib = w.key ? OR181.weaponLib(w.key) : null;
      const notes = [w.notes, lib && lib.notes].filter(Boolean).join(' · ');
      const data = lib ? {key: lib.name, name: w.name || lib.name, skill: lib.skill, size: lib.size,
        keywords: (lib.keywords || []).join(', '), notes: notes, roll: '', dmg: '', manualAttack: false, manualDamage: false, equipped: false}
        : {key: '', name: w.name, notes: notes, equipped: false};
      const tr = makeWeaponRow(data);
      tr.dataset.oe175 = '0';
      tr.dataset.op183 = '1';
      $('weaponsBody').appendChild(tr);
      return tr;
    };
    api.removeWeapon = function(w){
      const rows = Array.from(document.querySelectorAll('#weaponsBody tr')).filter(function(tr){
        const n = tr.querySelector('.wp-name');
        return n && n.value.trim() === w.name;
      });
      const tr = rows.find(function(r){ return r.dataset.op183 === '1' && r.dataset.oe175 === '0'; }) ||
        rows.find(function(r){ return r.dataset.op183 === '1'; }) || rows.find(function(r){ return r.dataset.oe175 === '0'; }) || rows[0];
      if(tr) tr.remove();
      return !!tr;
    };
    api.addArmour = function(a){
      const type = AR177.TYPES[a.type] ? a.type : 'Other';
      const wornBefore = AR177.state.worn;
      const i = AR177.put(-1, {name: a.name, type: type, tn: a.tn, red: a.red});
      if(wornBefore < 0 && AR177.state.worn === i) AR177.takeOff();
      return i;
    };
    api.removeArmour = function(a){
      const i = AR177.state.owned.findIndex(function(x){ return x.name === a.name; });
      if(i >= 0) AR177.remove(i);
      return i >= 0;
    };
    api.arrowLabel = function(){
      const lib = (typeof ARROW_LIBRARY !== 'undefined' && Array.isArray(ARROW_LIBRARY)) ?
        ARROW_LIBRARY.find(function(x){ return x.name === OR181.ARROW; }) : null;
      return lib && typeof arrowEquipLabel === 'function' ? arrowEquipLabel(lib) : 'Arrow — ' + OR181.ARROW;
    };
    api.addRow = function(name, qty, school){
      const tr = makeEquipRow({name: name, qty: qty, notes: OR181.NOTE, schoolGranted: school || undefined});
      $('equipBody').appendChild(tr);
      return tr;
    };
    const refresh = function(){
      if(typeof refreshAllWeaponRows === 'function') refreshAllWeaponRows();
      OE175.signature = '';
      OE175.render();
    };
    // Gives what one read line holds and returns its record: {line, weapons, armour, koku, zeni, arrows}.
    api.give = function(read, school){
      const rec = {line: read.line, weapons: [], armour: null, koku: 0, zeni: 0, arrows: 0};
      (read.weapons || []).forEach(function(w){ api.addWeapon(w); rec.weapons.push({key: w.key, name: w.name}); });
      if(read.arrows){ api.addRow(api.arrowLabel(), read.arrows, school); rec.arrows = read.arrows; }
      if(read.armour){ api.addArmour(read.armour); rec.armour = {name: read.armour.name, type: read.armour.type}; }
      if(read.kind === 'koku') rec.koku = api.money('f_koku', read.n);
      if(read.kind === 'zeni') rec.zeni = api.money('f_zeni', read.n);
      return rec;
    };
    // Takes back what one record gave. Arrow rows carry the School's tag, so its own undo removes them.
    api.takeBack = function(rec){
      (rec.weapons || []).forEach(api.removeWeapon);
      if(rec.armour) api.removeArmour(rec.armour);
      if(rec.koku) api.money('f_koku', -rec.koku);
      if(rec.zeni) api.money('f_zeni', -rec.zeni);
    };
    api.record = function(school, rec){
      const r = api.receipt();
      const out = r && r.school === school ? r : {v: 1, school: school, lines: []};
      out.lines.push(rec);
      api.saveReceipt(out);
    };
    api.rows = function(school){
      return Array.from(document.querySelectorAll('#equipBody tr')).filter(function(tr){
        const notes = tr.querySelector('.eq-notes');
        return (!school || tr.dataset.schoolGranted === school) && notes && notes.value === OR181.NOTE;
      });
    };
    api.rowName = function(tr){ const n = tr.querySelector('.eq-name'); return n ? n.value.trim() : ''; };
    // Splits a two-pick choice line into two lines, one pick each.
    api.splitTwo = function(tr, read, school){
      if(!read.choice || read.choice.count !== 2) return false;
      const base = read.line.replace(/\s*\(\d of \d\)$/, '');
      tr.querySelector('.eq-name').value = base + ' (1 of 2)';
      const second = makeEquipRow({name: base + ' (2 of 2)', qty: 1, notes: OR181.NOTE, schoolGranted: school || undefined});
      tr.after(second);
      return true;
    };
    // Apply School's status line, said again with where the outfit went.
    api.summary = function(school){
      const r = api.receipt();
      const lines = r && r.school === school ? r.lines : [];
      let weapons = 0, armour = 0, koku = 0, zeni = 0;
      lines.forEach(function(x){ weapons += (x.weapons || []).length; if(x.armour) armour++; koku += x.koku || 0; zeni += x.zeni || 0; });
      const items = api.rows(school).length, open = api.openChoices(school).length;
      const parts = [];
      if(weapons) parts.push(weapons + (weapons === 1 ? ' weapon' : ' weapons'));
      if(armour) parts.push(armour + ' armour');
      if(koku) parts.push(koku + ' koku');
      if(zeni) parts.push(zeni + ' zeni');
      if(items) parts.push(items + (items === 1 ? ' line' : ' lines') + ' in Belongings');
      if(!parts.length) return '';
      return 'outfit placed: ' + parts.join(', ') + (open ? ' (' + open + (open === 1 ? ' choice' : ' choices') + ' still open)' : '') + '.';
    };
    // Every line of the School's outfit still in Belongings that belongs elsewhere moves there.
    api.route = function(school){
      let moved = 0;
      api.rows(school).forEach(function(tr){
        const read = OR181.read(api.rowName(tr));
        if(read.kind === 'choice'){ if(!/\(\d of \d\)$/.test(read.line)) api.splitTwo(tr, read, school); return; }
        if(['weapons', 'armour', 'koku', 'zeni'].indexOf(read.kind) < 0) return;
        api.record(school, api.give(read, school));
        tr.remove();
        moved++;
      });
      if(moved) refresh();
      return moved;
    };
    // One choice made: the line leaves Belongings and what was picked goes where it belongs (units 18.4 to 18.6).
    api.choose = function(tr, value, school){
      const read = OR181.read(api.rowName(tr));
      if(read.kind !== 'choice') return null;
      const pick = OR181.pick(read.choice, value);
      if(!pick) return null;
      school = school || tr.dataset.schoolGranted || api.school();
      const rec = api.give({line: read.line, kind: 'weapons', weapons: pick.weapons, arrows: pick.arrows, armour: pick.armour}, school);
      rec.chose = pick.label;
      api.record(school, rec);
      tr.remove();
      refresh();
      if(typeof recalcAll === 'function') recalcAll();
      return rec;
    };
    api.openChoices = function(school){
      return api.rows(school).filter(function(tr){ return OR181.read(api.rowName(tr)).kind === 'choice'; });
    };

    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      api.pendingStatus = '';
      const field = document.createElement('input');
      field.type = 'hidden';
      field.id = api.FIELD;
      field.value = '';
      ($('f_koku').closest('.grid') || $('f_koku').parentNode).appendChild(field);
      const previousSave = saveSchoolApplied;
      saveSchoolApplied = function(rec){
        const result = previousSave.apply(this, arguments);
        if(rec && rec.school){ api.route(rec.school); api.pendingStatus = api.summary(rec.school); }
        return result;
      };
      // Only Apply School's own message takes the summary: the recalculation Apply School runs between the two can
      // write a status of its own (a Hida Bushi's +1 Stamina does), which must leave the summary waiting.
      const previousStatus = setStatus;
      setStatus = function(msg){
        const said = api.pendingStatus;
        if(said && typeof msg === 'string' && /\d+ outfit items added\.$/.test(msg)){
          api.pendingStatus = '';
          msg = msg.replace(/\d+ outfit items added\.$/, said);
        }
        return previousStatus.call(this, msg);
      };
      const previousRevert = revertSchoolApplied;
      revertSchoolApplied = function(){
        api.pendingStatus = '';
        const prev = getSchoolApplied();
        const r = api.receipt();
        if(prev && r && r.school === prev.school){
          r.lines.slice().reverse().forEach(api.takeBack);
          api.saveReceipt(null);
          refresh();
        }
        return previousRevert.apply(this, arguments);
      };
      const previousApply = applyData;
      applyData = function(data){
        const result = previousApply.apply(this, arguments);
        if(result !== false){
          const has = !!(data && data.fields && Object.prototype.hasOwnProperty.call(data.fields, api.FIELD));
          if(!has) api.saveReceipt(null);
        }
        return result;
      };
      if(typeof resetToBaseline === 'function'){
        const previousReset = resetToBaseline;
        resetToBaseline = function(){
          const result = previousReset.apply(this, arguments);
          api.saveReceipt(null);
          return result;
        };
      }
      document.body.classList.add('op183-on');
      api.installed = true;
      return true;
    };
    return api;
  })();

  if(OUTFIT_PLACED_ENABLED) OP183.install();
  // ============ END PART H PHASE 18.3 OP183 ============
