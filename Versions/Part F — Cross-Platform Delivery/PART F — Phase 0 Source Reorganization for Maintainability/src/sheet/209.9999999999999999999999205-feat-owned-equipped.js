  // ============ PART H PHASE 17.5 — OWNED AND EQUIPPED ============
  // Phase 17 (step 3 after Phase 15, the Combat tab), unit 17.5, approved by the owner on 12 December 2026 (the step 3
  // board, round 1 card 6): the Equipment page shows what you own and what you have equipped, and only equipped
  // weapons reach the Combat page.
  //   Equipment opens with an Equipped card (each equipped weapon, by hand, with its dice and size), then Weapons you
  //   own (each with its Skill and size, a hand badge when equipped, and Equip or Unequip; + Add Weapon), then the
  //   Weapons card itself, moved here from Combat and closed, where a weapon's name, Skill and notes are changed.
  //   Belongings and money stay below as today.
  //   Each weapon row keeps a flag (data-oe175: 1 equipped, 0 owned only), saved as "equipped" on the row in the save.
  //   A save from before this unit has no flag: every weapon loads equipped, exactly as today. A new weapon starts
  //   equipped. An owned-only weapon is left out of the Actions card (unit 17.1's weaponFilter) and of everything that
  //   reads which weapons are held: dual-wielding (Feature 7 (Part C)'s weaponRows) and Phase 16.8's Polearms bonus
  //   "while held" (its polearmListed, wrapped by property). Unit 17.6 adds the hand slots.
  // DEPENDS ON unit 17.1 (AC171): "Hands" there opens this page. Without 17.1 this unit installs nothing.
  const OWNED_EQUIPPED_ENABLED = true;

  const OE175 = (function(){
    const api = {installed: false, box: null, owned: null, slotDecorators: [], renders: 0, scheduled: false, signature: ''};
    api.enabled = function(){
      return OWNED_EQUIPPED_ENABLED === true && typeof AC171 === 'object' && !!AC171 && AC171.installed === true &&
        !!document.getElementById('weaponsDetails') && !!document.getElementById('equipTable') &&
        typeof makeWeaponRow === 'function' && typeof collectData === 'function' && typeof applyData === 'function';
    };
    api.rows = function(){ return Array.from(document.querySelectorAll('#weaponsBody tr')); };
    api.isEquipped = function(tr){ return !!tr && tr.dataset.oe175 !== '0'; };
    api.equipped = function(){ return api.rows().filter(api.isEquipped); };
    const val = function(tr, sel){ const e = tr.querySelector(sel); return e ? String(e.value || '').trim() : ''; };
    const dice = function(tr, sel){
      const e = tr.querySelector(sel);
      if(!e) return '';
      const v = String(e.value || '').trim();
      if(v) return v;
      const ph = String(e.placeholder || '').trim();
      return /^auto$/i.test(ph) ? '' : ph;
    };
    api.name = function(tr){ return val(tr, '.wp-name') || 'Unnamed weapon'; };
    api.hand = function(tr){ return (typeof getRowHand === 'function') ? getRowHand(tr) : 'main'; };
    api.handLabel = function(tr){ return api.hand(tr) === 'off' ? 'Off hand' : 'Main hand'; };
    // "6k3 attack · 6k2 damage · Medium" (Equipped) and "Kenjutsu · Medium" (Weapons you own).
    api.diceLine = function(tr){
      return [dice(tr, '.wp-roll') ? dice(tr, '.wp-roll') + ' attack' : '', dice(tr, '.wp-dmg') ? dice(tr, '.wp-dmg') + ' damage' : '',
        val(tr, '.wp-size')].filter(Boolean).join(' · ');
    };
    api.ownLine = function(tr){ return [val(tr, '.wp-skill'), val(tr, '.wp-size')].filter(Boolean).join(' · '); };

    api.set = function(tr, on){
      if(!tr) return false;
      tr.dataset.oe175 = on ? '1' : '0';
      if(typeof refreshAllWeaponRows === 'function') refreshAllWeaponRows();
      if(typeof recalcAll === 'function') recalcAll();
      api.render();
      return true;
    };
    api.equip = function(tr){ return api.set(tr, true); };
    api.unequip = function(tr){ return api.set(tr, false); };

    // ---- Drawing ----
    const el = function(tag, cls, text){
      const e = document.createElement(tag);
      if(cls) e.className = cls;
      if(text !== undefined) e.textContent = text;
      return e;
    };
    api.button = function(text, fn, label){
      const b = el('button', 'ghost oe175-btn', text);
      b.type = 'button';
      if(label) b.setAttribute('aria-label', label);
      b.addEventListener('click', function(e){ e.preventDefault(); fn(); });
      return b;
    };
    // One Equipped line: a small-capitals label, the item (name and a grey line), and the line's own buttons.
    api.slotLine = function(key, label, name, sub, buttons){
      const line = el('div', 'oe175-slot');
      line.dataset.slot = key;
      line.appendChild(el('span', 'oe175-k', label));
      const nm = el('div', 'oe175-nm', name);
      if(sub) nm.appendChild(el('small', '', sub));
      line.appendChild(nm);
      (buttons || []).forEach(function(b){ line.appendChild(b); });
      return line;
    };
    // The Equipped card's lines. Unit 17.6 replaces the weapon lines with its two hand slots; unit 17.7 adds Worn.
    api.slotLines = function(){
      const eq = api.equipped();
      if(!eq.length) return [api.slotLine('none', 'Weapons', 'Nothing equipped', 'Equip a weapon below to use it on Combat', [])];
      return eq.map(function(tr, i){
        return api.slotLine('weapon-' + i, api.handLabel(tr), api.name(tr), api.diceLine(tr),
          [api.button('Unequip', function(){ api.unequip(tr); }, 'Unequip ' + api.name(tr))]);
      });
    };
    api.notes = function(){
      const out = [];
      const eq = api.equipped();
      if(eq.length >= 2 && typeof isDualWieldActive === 'function' && isDualWieldActive()){
        const off = eq.find(function(tr){ return api.hand(tr) === 'off'; });
        const ex = off ? off.querySelector('.wp-link-note .wp-note-exempt') : null;
        const m = ex ? /waived by (.+)$/.exec(ex.textContent.trim()) : null;
        out.push('Two weapons equipped: the sheet works out dual-wielding from them' + (m ? ' (' + m[1] + ' applies).' : '.'));
      }
      out.push('Only what is equipped appears on Combat.');
      return out;
    };
    api.ownedRow = function(tr, i){
      const on = api.isEquipped(tr);
      const row = el('div', 'oe175-own' + (on ? ' oe175-on' : ''));
      row.dataset.index = String(i);
      const nm = el('div', 'oe175-nm', api.name(tr));
      if(on) nm.appendChild(el('span', 'oe175-badge', api.handLabel(tr)));
      const sub = api.ownLine(tr);
      if(sub) nm.appendChild(el('small', '', sub));
      row.appendChild(nm);
      row.appendChild(on ? api.button('Unequip', function(){ api.unequip(tr); }, 'Unequip ' + api.name(tr))
                         : api.button('Equip', function(){ api.equip(tr); }, 'Equip ' + api.name(tr)));
      return row;
    };
    api.addWeapon = function(){
      const card = document.getElementById('weaponsDetails');
      if(card) card.open = true;
      const q = document.getElementById('weaponQuickAdd');
      if(q){ q.scrollIntoView({block: 'center', behavior: 'smooth'}); try { q.focus({preventScroll: true}); } catch(e){ q.focus(); } }
    };
    api.render = function(){
      if(!api.installed) return false;
      const rows = api.rows();
      const s = rows.map(function(tr){
        return [api.name(tr), api.isEquipped(tr) ? 1 : 0, api.hand(tr), api.diceLine(tr), api.ownLine(tr),
          (tr.querySelector('.wp-link-note .wp-note-exempt') || {}).textContent || ''].join('~');
      }).join('|') + '#' + api.slotDecorators.map(function(d){ try { return d.signature ? d.signature() : ''; } catch(e){ return ''; } }).join('|') +
        '#' + ((typeof isDualWieldActive === 'function' && isDualWieldActive()) ? 1 : 0);
      if(s === api.signature) return false;
      api.signature = s;
      const slots = api.box.querySelector('.oe175-slots');
      slots.textContent = '';
      api.slotLines().forEach(function(l){ slots.appendChild(l); });
      api.slotDecorators.forEach(function(d){ try { d.lines(slots); } catch(e){ /* another unit's line never breaks the card */ } });
      const notes = api.box.querySelector('.oe175-notes');
      notes.textContent = '';
      api.notes().forEach(function(t){ notes.appendChild(el('p', 'oe175-note', t)); });
      const list = api.owned.querySelector('.oe175-list');
      list.textContent = '';
      rows.forEach(function(tr, i){ list.appendChild(api.ownedRow(tr, i)); });
      if(!rows.length) list.appendChild(el('p', 'oe175-note', 'No weapons yet.'));
      api.renders++;
      return true;
    };
    api.schedule = function(){
      if(api.scheduled) return;
      api.scheduled = true;
      requestAnimationFrame(function(){ api.scheduled = false; api.render(); });
    };

    api.build = function(){
      const page = document.querySelector('.car-page[data-tab-label="Equipment"]:not([data-clone]) .section') ||
        document.getElementById('equipTable').closest('.section');
      const h2 = page.querySelector('h2');
      const card = function(id, title){
        const c = el('div', 'oe175-card');
        c.id = id;
        c.appendChild(el('div', 'oe175-head', title));
        return c;
      };
      const box = card('oe175Equipped', 'Equipped');
      box.appendChild(el('div', 'oe175-slots'));
      box.appendChild(el('div', 'oe175-notes'));
      const owned = card('oe175Owned', 'Weapons you own');
      owned.appendChild(el('div', 'oe175-list'));
      const add = api.button('+ Add Weapon', api.addWeapon, 'Add a weapon');
      add.classList.add('add-row-btn', 'oe175-add');
      owned.appendChild(add);
      h2.after(box);
      box.after(owned);
      // The Weapons card, moved from Combat as it is (quick add, table, + Add Weapon), closed under Weapons you own.
      const weapons = document.getElementById('weaponsDetails');
      weapons.open = false;
      weapons.classList.add('oe175-weapons');
      owned.after(weapons);
      api.box = box;
      api.owned = owned;
    };

    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      api.build();
      // Saved with each weapon; a save from before this unit loads every weapon equipped (no flag means equipped).
      const previousCollect = collectData;
      collectData = function(){
        const data = previousCollect.apply(this, arguments);
        if(data && Array.isArray(data.weapons)){
          const rows = api.rows();
          data.weapons.forEach(function(w, i){ if(w && rows[i]) w.equipped = api.isEquipped(rows[i]); });
        }
        return data;
      };
      const previousMake = makeWeaponRow;
      makeWeaponRow = function(data){
        const tr = previousMake.apply(this, arguments);
        if(tr) tr.dataset.oe175 = (data && data.equipped === false) ? '0' : '1';
        return tr;
      };
      // Held weapons only: Feature 7 (Part C)'s pair, its Armor TN bonus and its penalties never count an owned-only one.
      if(typeof weaponRows === 'function'){
        const previousRows = weaponRows;
        weaponRows = function(){ return previousRows.apply(this, arguments).filter(api.isEquipped); };
      }
      // Phase 16.8's Polearms bonus asks whether a polearm is listed; with this unit that means equipped. Its own test, a
      // row's Skill box or else its library weapon's Skill, over the equipped rows only.
      if(typeof IB168 === 'object' && IB168 && typeof IB168.polearmListed === 'function'){
        IB168.polearmListed = function(){
          return api.equipped().some(function(tr){
            const box = tr.querySelector('.wp-skill'), key = tr.querySelector('.wp-key');
            let skill = box ? String(box.value || '').trim() : '';
            if(!skill && key && typeof findWeapon === 'function'){ const lib = findWeapon(key.value); skill = lib ? lib.skill : ''; }
            return skill.toLowerCase() === 'polearms';
          });
        };
      }
      AC171.weaponFilter = api.isEquipped;
      AC171.handsTarget = function(){
        const C = window.__L5R_CAROUSEL__;
        if(C && typeof C.goToTab === 'function') C.goToTab('Equipment');
        if(api.box) setTimeout(function(){ api.box.scrollIntoView({block: 'start', behavior: 'smooth'}); }, 350);
      };
      api.rows().forEach(function(tr){ if(!tr.dataset.oe175) tr.dataset.oe175 = '1'; });
      document.body.classList.add('oe175-on');
      api.installed = true;
      api.render();
      AC171.signature = '';
      AC171.render();
      return true;
    };
    return api;
  })();

  if(OWNED_EQUIPPED_ENABLED && OE175.install()){
    // The cards follow the sheet's refreshes and the Weapons table itself, as the Actions card does (unit 17.1).
    const oe175After = function(previous){
      return function(){
        const result = previous.apply(this, arguments);
        OE175.render();
        return result;
      };
    };
    if(typeof recalcAll === 'function') recalcAll = oe175After(recalcAll);
    const oe175Table = document.getElementById('weaponsTable');
    if(oe175Table){
      oe175Table.addEventListener('input', function(){ OE175.schedule(); });
      oe175Table.addEventListener('change', function(){ OE175.schedule(); });
    }
    if(typeof MutationObserver === 'function'){
      new MutationObserver(function(){ OE175.schedule(); }).observe(document.getElementById('weaponsBody'), {childList: true});
    }
  }
  // ============ END PART H PHASE 17.5 OE175 ============
