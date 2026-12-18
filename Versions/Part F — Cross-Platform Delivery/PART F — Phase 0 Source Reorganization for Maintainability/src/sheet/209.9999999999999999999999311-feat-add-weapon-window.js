  // ============ PART H PHASE 18.11 — THE ADD WEAPON WINDOW ============
  // Phase 18 (step 3.5 after Phase 15, starting equipment), release 18b, unit 18.11, from the owner's answers to the
  // round 2 board (17 December 2026, card 2: Search and a Skill list): Weapons you own's + Add Weapon opens a window,
  // as Armour you own's + Add Armour does: a Search box (any part of the name), a Skill list (All Skills, then each
  // weapon Skill in the quick add's own order), then the weapons as buttons with their Skill, size and dice. Choosing
  // one adds it through the Weapons card's own quick add, so it arrives exactly as a weapon added there always has:
  // owned, not equipped.
  // Hooks: a capture-phase click on Weapons you own's + Add Weapon (unit 17.5 bound that button to its own function
  // directly), and OE175.addWeapon by property, for anything else that asks to add a weapon. The window is unit 17.7's
  // (ar177-win, ar177-field, ar177-choice, styled while 17.7 is installed); this unit's stylesheet only spaces the list.
  // DEPENDS ON unit 17.5 (OE175) and, for its look, unit 17.7 (Phase 17 (Part H)). Unit 18.12 adds Something else… to
  // the foot of the list through AW1811.extras.
  const ADD_WEAPON_WINDOW_ENABLED = true;

  const AW1811 = (function(){
    const api = {installed: false, extras: [], opened: 0};
    api.ALL = 'All Skills';
    api.enabled = function(){
      return ADD_WEAPON_WINDOW_ENABLED === true && typeof OE175 === 'object' && !!OE175 && OE175.installed === true &&
        !!OE175.owned && typeof populateInfoOverlay === 'function' && !!document.getElementById('weaponQuickAdd') &&
        typeof WEAPON_LIBRARY !== 'undefined' && Array.isArray(WEAPON_LIBRARY) && typeof findWeapon === 'function';
    };
    const $ = function(id){ return document.getElementById(id); };
    const el = function(tag, cls, text){
      const e = document.createElement(tag);
      if(cls) e.className = cls;
      if(text !== undefined) e.textContent = text;
      return e;
    };
    const close = function(){ if(typeof closeStanceInfo === 'function') closeStanceInfo(); };
    // The weapons by Skill, in the quick add's own order (buildWeaponQuickAdd's).
    api.groups = function(){
      const order = (typeof WEAPON_SKILL_ORDER !== 'undefined' && Array.isArray(WEAPON_SKILL_ORDER) ? WEAPON_SKILL_ORDER : [])
        .concat(WEAPON_LIBRARY.map(function(w){ return w.skill; }));
      const seen = new Set();
      const out = [];
      order.forEach(function(skill){
        if(seen.has(skill)) return;
        seen.add(skill);
        const weapons = WEAPON_LIBRARY.filter(function(w){ return w.skill === skill; });
        if(weapons.length) out.push({skill: skill, weapons: weapons});
      });
      return out;
    };
    // The dice as the quick add shows them: a bow's Strength and its arrows, else the weapon's own DR.
    api.dice = function(w){
      if(w.ammo) return 'Str ' + w.bowStrength + ', ' + w.ammo;
      return w.damage ? w.damage.roll + 'k' + w.damage.keep : '';
    };
    api.sub = function(w){ return [w.skill, w.size, api.dice(w)].filter(Boolean).join(' · '); };
    // The weapons a Skill and a search leave: any part of the name, case and spacing ignored.
    api.find = function(skill, search){
      const q = String(search || '').trim().toLowerCase().replace(/\s+/g, ' ');
      const out = [];
      api.groups().forEach(function(g){
        if(skill && skill !== api.ALL && g.skill !== skill) return;
        g.weapons.forEach(function(w){ if(!q || w.name.toLowerCase().indexOf(q) >= 0) out.push(w); });
      });
      return out;
    };
    // Through the Weapons card's own quick add: the row it makes, its status line and its Hand selector, as always.
    api.add = function(name){
      const sel = $('weaponQuickAdd');
      if(!sel || !findWeapon(name)) return false;
      sel.value = name;
      sel.dispatchEvent(new Event('change', {bubbles: true}));
      OE175.render();
      return true;
    };
    api.open = function(skill, search){
      populateInfoOverlay('Add weapon', 'Weapons you own', 'Choose a weapon to add it to Weapons you own. It starts owned, not equipped.');
      const body = $('stanceInfoBody');
      if(!body) return false;
      const box = el('div', 'ar177-win aw1811-win');
      box.id = 'aw1811Win';
      const field = function(label, input){
        const r = el('label', 'ar177-field');
        r.appendChild(el('span', '', label));
        r.appendChild(input);
        box.appendChild(r);
        return input;
      };
      const q = field('Search', el('input', 'aw1811-search'));
      q.type = 'search';
      q.placeholder = 'Weapon name';
      q.autocomplete = 'off';
      q.value = search || '';
      const s = field('Skill', el('select', 'aw1811-skill'));
      [api.ALL].concat(api.groups().map(function(g){ return g.skill; })).forEach(function(t){
        const o = el('option', '', t);
        o.value = t;
        s.appendChild(o);
      });
      s.value = skill || api.ALL;
      const list = el('div', 'aw1811-list');
      const draw = function(){
        list.textContent = '';
        const found = api.find(s.value, q.value);
        found.forEach(function(w){
          const b = el('button', 'ghost ar177-choice aw1811-choice', w.name);
          b.type = 'button';
          b.dataset.weapon = w.name;
          b.appendChild(el('small', '', api.sub(w)));
          b.addEventListener('click', function(){ close(); api.add(w.name); });
          list.appendChild(b);
        });
        if(!found.length) list.appendChild(el('p', 'oe175-note aw1811-none', 'No weapon in the list matches.'));
        api.extras.forEach(function(fn){ try { fn(list, {skill: s.value, search: q.value}); } catch(e){ /* another unit's line never breaks the window */ } });
      };
      q.addEventListener('input', draw);
      s.addEventListener('change', draw);
      draw();
      box.appendChild(list);
      body.prepend(box);
      api.opened++;
      return true;
    };

    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      // Unit 17.5's + Add Weapon calls the function it was built with, so the click is taken before it reaches it.
      OE175.owned.addEventListener('click', function(e){
        const b = e.target && e.target.closest ? e.target.closest('.oe175-add') : null;
        if(!b || !api.installed) return;
        e.preventDefault();
        e.stopPropagation();
        api.open();
      }, true);
      api.previousAddWeapon = OE175.addWeapon;
      OE175.addWeapon = function(){ return api.open(); };
      document.body.classList.add('aw1811-on');
      api.installed = true;
      return true;
    };
    return api;
  })();

  if(ADD_WEAPON_WINDOW_ENABLED) AW1811.install();
  // ============ END PART H PHASE 18.11 AW1811 ============
