  // ============ PART H PHASE 17.6 — HAND SLOTS ============
  // Phase 17 (step 3 after Phase 15, the Combat tab), unit 17.6, approved by the owner on 12 December 2026 (the step 3
  // board, round 1 card 7): the two hand slots decide which weapons are held.
  //   The Equipped card shows Main hand and Off hand, each with Change (a window listing the weapons you own, and
  //   Empty hand). At most one weapon is held in each hand. A two-handed weapon takes both: a bow (it uses arrows), or a
  //   weapon the sheet's own weapon list calls two-handed (Dai Tsuchi, Ono, Tetsubo, Yari). Holding one empties the off
  //   hand; choosing an off-hand weapon puts it away.
  //   Equip (unit 17.5's Weapons you own) puts a weapon in a free hand; with both hands full it asks which to replace.
  //   The Weapons table's Hand drop-down is hidden: the slots set it. Something that still sets it (an older harness, a
  //   script) is treated as holding that weapon in that hand.
  //   A save loads as saved: the first weapon in each hand stays held, a later weapon in a hand already taken loads as
  //   owned only, and nothing is moved to the other hand (a character that was not dual-wielding never starts to).
  //   A weapon added later is owned only until you equip it (unit 17.5's revision 1, 13 December 2026; before it, a new
  //   weapon went to a free main hand). One added already equipped (a script's equipped: true) still takes the main hand
  //   only if it is free.
  //   Revision 1 (13 December 2026, the 17a revision board card 4): unit 17.5's Hands window shows these two hand slots,
  //   and its Draw is off with the reason when there is no free hand ("Both hands are full: put one away first"; a bow or
  //   another two-handed weapon needs both hands free), so a third weapon is never drawn until one is put away.
  //   Attacking is unchanged: with two weapons held the sheet asks which hand, as Feature 7 (Part C) always has.
  // DEPENDS ON unit 17.5 (OE175), which owns the equipped flag and the Equipment cards. Without 17.5 it installs nothing.
  const HAND_SLOTS_ENABLED = true;

  const HS176 = (function(){
    const api = {installed: false};
    api.enabled = function(){
      return HAND_SLOTS_ENABLED === true && typeof OE175 === 'object' && !!OE175 && OE175.installed === true &&
        typeof getRowHand === 'function' && typeof applyData === 'function';
    };
    api.entry = function(tr){
      const key = tr ? tr.querySelector('.wp-key') : null;
      return (key && typeof findWeapon === 'function') ? findWeapon(key.value) : null;
    };
    api.twoHanded = function(tr){
      const e = api.entry(tr);
      if(e && typeof weaponUsesAmmo === 'function' && weaponUsesAmmo(e)) return true;
      if(e && /^two-handed\b/i.test(String(e.notes || ''))) return true;
      const skill = tr ? tr.querySelector('.wp-skill') : null;
      return !!skill && /^kyujutsu$/i.test(String(skill.value || '').trim());
    };
    api.held = function(hand){
      return OE175.equipped().find(function(tr){ return getRowHand(tr) === hand; }) || null;
    };
    const setHand = function(tr, hand){ const s = tr.querySelector('.wp-hand'); if(s) s.value = hand; };
    const refresh = function(){
      if(typeof refreshAllWeaponRows === 'function') refreshAllWeaponRows();
      if(typeof recalcAll === 'function') recalcAll();
      OE175.render();
    };
    const say = function(t){ if(typeof setStatus === 'function') setStatus(t); };

    // Hold a weapon in a hand, putting away whatever that leaves no room for.
    api.place = function(tr, hand){
      if(!tr) return false;
      const two = api.twoHanded(tr);
      hand = two ? 'main' : (hand === 'off' ? 'off' : 'main');
      const away = [];
      OE175.equipped().forEach(function(o){
        if(o === tr) return;
        const h = getRowHand(o);
        if(h === hand || (two && h === 'off') || (hand === 'off' && h === 'main' && api.twoHanded(o))){
          o.dataset.oe175 = '0';
          away.push(OE175.name(o));
        }
      });
      setHand(tr, hand);
      tr.dataset.oe175 = '1';
      refresh();
      say(OE175.name(tr) + (two ? ' takes both hands' : ' in your ' + (hand === 'off' ? 'off' : 'main') + ' hand') +
        (away.length ? '; ' + away.join(' and ') + ' put away.' : '.'));
      return true;
    };
    api.empty = function(hand){
      const tr = api.held(hand);
      if(!tr) return false;
      tr.dataset.oe175 = '0';
      refresh();
      say(OE175.name(tr) + ' put away.');
      return true;
    };

    // ---- The windows: the sheet's own information window, with the choices as buttons above a short line ----
    api.window = function(title, sub, text, choices){
      if(typeof populateInfoOverlay !== 'function') return false;
      populateInfoOverlay(title, sub, text);
      const body = document.getElementById('stanceInfoBody');
      if(!body) return false;
      const list = document.createElement('div');
      list.className = 'hs176-pick';
      choices.forEach(function(c){
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ghost hs176-choice' + (c.current ? ' hs176-current' : '');
        b.dataset.choice = c.id;
        b.textContent = c.label;
        if(c.sub){ const s = document.createElement('small'); s.textContent = c.sub; b.appendChild(s); }
        b.addEventListener('click', function(){ if(typeof closeStanceInfo === 'function') closeStanceInfo(); c.fn(); });
        list.appendChild(b);
      });
      body.prepend(list);
      return true;
    };
    api.change = function(hand){
      const now = api.held(hand);
      const mainTwo = hand === 'off' && api.held('main') && api.twoHanded(api.held('main'));
      const choices = OE175.rows().filter(function(tr){ return hand === 'main' || !api.twoHanded(tr); }).map(function(tr, i){
        return {id: 'w' + i, label: OE175.name(tr), current: tr === now,
          sub: [OE175.ownLine(tr), api.twoHanded(tr) ? 'Takes both hands' : ''].filter(Boolean).join(' · '),
          fn: function(){ api.place(tr, hand); }};
      });
      choices.push({id: 'empty', label: 'Empty hand', current: !now && !mainTwo, sub: '', fn: function(){ api.empty(hand); }});
      return api.window(hand === 'off' ? 'Off hand' : 'Main hand', 'Choose what to hold',
        mainTwo ? 'Your ' + OE175.name(api.held('main')) + ' takes both hands: holding something here puts it away.' :
          'One weapon in each hand. A bow, or a weapon the weapon list calls two-handed, takes both hands.', choices);
    };
    // Equip from Weapons you own: a free hand, or ask which to replace.
    api.equip = function(tr){
      if(!tr) return false;
      if(api.twoHanded(tr)) return api.place(tr, 'main');
      const main = api.held('main'), off = api.held('off');
      if(!main) return api.place(tr, 'main');
      if(!off && !api.twoHanded(main)) return api.place(tr, 'off');
      if(api.twoHanded(main)) return api.place(tr, 'main');
      return api.window('Equip ' + OE175.name(tr), 'Both hands are full', 'Choose which weapon to put away.', [
        {id: 'main', label: 'Main hand', sub: 'Puts away ' + OE175.name(main), fn: function(){ api.place(tr, 'main'); }},
        {id: 'off', label: 'Off hand', sub: 'Puts away ' + OE175.name(off), fn: function(){ api.place(tr, 'off'); }}
      ]);
    };

    // ---- Settling: at most one held weapon per hand ----
    // A save loads as saved; a weapon whose hand is already taken loads as owned only. Nothing moves hands.
    api.settleLoad = function(){
      const taken = {main: null, off: null};
      OE175.rows().forEach(function(tr){
        tr.dataset.hs176 = '1';
        if(!OE175.isEquipped(tr)) return;
        const h = getRowHand(tr), two = api.twoHanded(tr);
        const blocked = taken[h] || (two && (h !== 'main' || taken.off)) || (h === 'off' && taken.main && api.twoHanded(taken.main));
        if(blocked){ tr.dataset.oe175 = '0'; return; }
        taken[h] = tr;
        if(two) taken.off = tr;
      });
    };
    // A weapon added later: the main hand if it is free, otherwise owned only.
    api.settleNew = function(tr){
      tr.dataset.hs176 = '1';
      if(!OE175.isEquipped(tr)) return;
      const h = getRowHand(tr), main = api.held('main'), off = api.held('off');
      const others = function(x){ return x && x !== tr ? x : null; };
      const m = others(main), o = others(off);
      const two = api.twoHanded(tr);
      let ok;
      if(two) ok = !m && !o;
      else if(h === 'off') ok = !o && !(m && api.twoHanded(m));
      else ok = !m;
      if(two && ok) setHand(tr, 'main');
      if(!ok) tr.dataset.oe175 = '0';
    };

    // ---- The Equipped card's hand lines (replacing 17.5's plain list) ----
    api.lines = function(){
      const main = api.held('main'), off = api.held('off');
      const line = function(hand, tr){
        const label = hand === 'off' ? 'Off hand' : 'Main hand';
        let name = 'Empty hand', sub = '';
        if(tr){ name = OE175.name(tr); sub = OE175.diceLine(tr); }
        else if(hand === 'off' && main && api.twoHanded(main)){ name = 'Both hands'; sub = OE175.name(main) + ' takes both hands'; }
        return OE175.slotLine(hand, label, name, sub,
          [OE175.button('Change', function(){ api.change(hand); }, 'Change what your ' + label.toLowerCase() + ' holds')]);
      };
      return [line('main', main), line('off', off)];
    };

    // ---- Unit 17.5's Hands window (revision 1): the two hand slots, and Draw only into a free hand ----
    api.handLines = function(){
      const main = api.held('main'), off = api.held('off');
      const mainTwo = !!main && api.twoHanded(main);
      return [{key: 'main', label: 'Main hand', tr: main},
        {key: 'off', label: 'Off hand', tr: off, name: mainTwo ? 'Both hands' : 'Empty hand',
          sub: mainTwo ? OE175.name(main) + ' takes both hands' : ''}];
    };
    api.canDraw = function(tr){
      const main = api.held('main'), off = api.held('off');
      if(api.twoHanded(tr)) return (main || off) ? {ok: false, why: 'Takes both hands: put away what you hold first'} : {ok: true, why: ''};
      if(!main || (!off && !api.twoHanded(main))) return {ok: true, why: ''};
      return {ok: false, why: 'Both hands are full: put one away first'};
    };

    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      OE175.slotLines = api.lines;
      OE175.equip = api.equip;
      OE175.handLines = api.handLines;
      OE175.canDraw = api.canDraw;
      const previousApply = applyData;
      applyData = function(){
        const result = previousApply.apply(this, arguments);
        api.settleLoad();
        refresh();
        return result;
      };
      api.settleLoad();
      const body = document.getElementById('weaponsBody');
      // The hidden Hand drop-down, if something still sets it, holds that weapon in that hand.
      body.addEventListener('change', function(e){
        const t = e.target;
        if(!t || !t.classList || !t.classList.contains('wp-hand')) return;
        const tr = t.closest('tr');
        if(tr) api.place(tr, t.value);
      });
      if(typeof MutationObserver === 'function'){
        new MutationObserver(function(records){
          let any = false;
          records.forEach(function(r){
            Array.prototype.forEach.call(r.addedNodes, function(n){
              if(n.nodeType === 1 && n.tagName === 'TR' && !n.dataset.hs176){ api.settleNew(n); any = true; }
            });
          });
          if(any) refresh();
        }).observe(body, {childList: true});
      }
      document.body.classList.add('hs176-on');
      api.installed = true;
      OE175.signature = '';
      refresh();
      return true;
    };
    return api;
  })();

  if(HAND_SLOTS_ENABLED) HS176.install();
  // ============ END PART H PHASE 17.6 HS176 ============
