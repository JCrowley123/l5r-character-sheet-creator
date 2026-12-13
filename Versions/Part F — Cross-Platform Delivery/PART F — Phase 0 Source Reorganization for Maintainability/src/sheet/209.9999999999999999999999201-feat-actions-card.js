  // ============ PART H PHASE 17.1 — THE ACTIONS CARD ============
  // Phase 17 (step 3 after Phase 15, the Combat tab: actions and wounds), unit 17.1, approved by the owner on 12 December
  // 2026 (the step 3 board, round 1 cards 1 and 2): one Actions card, second on the Combat page under Armor & TN, with
  // everything you can do in a fight grouped by kind of action.
  //   Top line: In a fight (the Void card's own Combat active box, moved and renamed), the round, Next Round and Reset
  //   (the Void card's own round box, moved as it is). Then "This turn: 1 Complex action, or 2 Simple, and any Free
  //   actions" with one i explaining the three kinds in our own words.
  //   Complex: each weapon (its Attack and Damage d10s call the sheet's own rollWeaponAttack / rollWeaponDamage), then
  //   Use a Skill (a Skills window over Combat: revision 1 below). Simple: draw or put away a weapon, and Guard as a
  //   reminder. Free: the Void card's own
  //   spend buttons, reason line, damage box and note, moved as they are; then draw a small weapon or drop something.
  //   No filter buttons (card 2). The emptied Void card is hidden.
  // Other units add rows from their own fragments: AC171.register({id, group: 'complex'|'simple'|'free', order, rows})
  // where rows() returns row specs ({name, sub, why, buttons: [{label, value, word, title, disabled, onClick}], cls,
  // key}); AC171.weaponFilter decides which weapon rows are listed (unit 17.5: only equipped ones); AC171.weaponSub and
  // AC171.weaponDecorators change a weapon row's spec (unit 17.10: arrows, Full Attack); AC171.handsTarget is where
  // "Hands" goes (unit 17.5: the Equipment page). The list redraws only when what it shows has changed.
  // Weapons stay in the Weapons card (its own table); unit 17.5 moves that card to the Equipment page.
  // Revision 1 (13 December 2026, the 17a revision board cards 1 and 5, from the owner's device round): Next Round and
  // Reset fit one row on a phone (this unit's stylesheet); "Use a Skill" opens a "Use a Skill" window over Combat, so a
  // fight never leaves the page: your Skills, each with its dice and the Skills table's own roll; then the sheet's own
  // Untrained Skills list, each rolled by that list's own Unskilled Roll (AC171.rollUntrained, which unit 17.3's Roll
  // Meditation also uses). The Skills page only when the window cannot open.
  const ACTIONS_CARD_ENABLED = true;

  const AC171 = (function(){
    const api = {installed: false, card: null, list: null, providers: [], weaponFilter: null, weaponDecorators: [],
      handsTarget: null, signature: '', renders: 0, scheduled: false};
    const GROUPS = [
      {key: 'complex', title: 'Complex actions', note: 'one a turn'},
      {key: 'simple', title: 'Simple actions', note: 'two a turn'},
      {key: 'free', title: 'Free actions', note: 'each once a Round'}
    ];
    api.GROUPS = GROUPS;
    api.INFO = 'Each turn of a fight you may take one Complex action, or two Simple actions, and Free actions as ' +
      'well.\n\nA Complex action takes most of your turn: an attack, casting a spell, most Skill rolls.\n\n' +
      'A Simple action is quick: drawing or putting away a weapon, guarding someone, moving.\n\n' +
      'A Free action takes almost no time: a few words, dropping something, drawing a small weapon, spending a Void ' +
      'Point. You may take as many different Free actions as you like, but each one only once a Round unless its ' +
      'own rule says otherwise (Core p.85).';
    api.enabled = function(){
      return ACTIONS_CARD_ENABLED === true && !!document.getElementById('armorTnDetails') &&
        !!document.getElementById('voidDetails') && !!document.getElementById('weaponsBody') &&
        !!document.getElementById('combatActiveToggle') && typeof rollWeaponAttack === 'function' &&
        typeof rollWeaponDamage === 'function';
    };

    // ---- Rows ----
    api.register = function(p){
      if(!p || !p.id || typeof p.rows !== 'function') return false;
      api.providers = api.providers.filter(function(x){ return x.id !== p.id; });
      api.providers.push(p);
      api.providers.sort(function(a, b){ return (a.order || 0) - (b.order || 0); });
      api.render();
      return true;
    };
    api.weapons = function(){
      const rows = Array.from(document.querySelectorAll('#weaponsBody tr'));
      return typeof api.weaponFilter === 'function' ? rows.filter(function(r){ return api.weaponFilter(r); }) : rows;
    };
    const val = function(tr, sel){
      const e = tr.querySelector(sel);
      if(!e) return '';
      const v = String(e.value || '').trim();
      if(v) return v;
      // The computed dice, where the Weapons table shows them as the box's placeholder; never its "auto" hint.
      const ph = String(e.placeholder || '').trim();
      return /^auto$/i.test(ph) ? '' : ph;
    };
    // "Main hand · Kenjutsu". While two weapons are held, the hand's cost from the note the Weapons table already writes
    // under each name: "Off hand · Way of the Dragon: no penalty", "Off hand · -5 to attack", "Main hand · Kenjutsu ·
    // -5 to attack (two weapons)".
    api.weaponSub = function(tr){
      const hand = (typeof getRowHand === 'function') ? getRowHand(tr) : 'main';
      const handTxt = hand === 'off' ? 'Off hand' : 'Main hand';
      const skill = val(tr, '.wp-skill');
      const plain = handTxt + (skill ? ' · ' + skill : '');
      const note = tr.querySelector('.wp-link-note .wp-note-hand');
      const cost = note ? /(-\d+) to attack/.exec(note.textContent) : null;
      if(hand === 'off'){
        const exempt = tr.querySelector('.wp-link-note .wp-note-exempt');
        const m = exempt ? /waived by (.+)$/.exec(exempt.textContent.trim()) : null;
        if(m) return handTxt + ' · ' + m[1] + ': no penalty';
        if(cost) return handTxt + ' · ' + cost[1] + ' to attack';
        return plain;
      }
      return cost ? plain + ' · ' + cost[1] + ' to attack (two weapons)' : plain;
    };
    api.weaponRow = function(tr, i){
      const name = val(tr, '.wp-name') || 'Unnamed weapon';
      const spec = {key: 'weapon-' + i, kind: 'weapon', row: tr, name: name, sub: api.weaponSub(tr), why: '', cls: 'ac171-weapon',
        buttons: [
          {label: 'Attack', value: val(tr, '.wp-roll') || '—', onClick: function(){ rollWeaponAttack(tr); }},
          {label: 'Damage', value: val(tr, '.wp-dmg') || '—', onClick: function(){ rollWeaponDamage(tr); }}
        ]};
      api.weaponDecorators.forEach(function(fn){ try { fn(spec, tr); } catch(e){ /* a decorator never breaks the list */ } });
      return spec;
    };
    const go = function(label){
      const C = window.__L5R_CAROUSEL__;
      if(C && typeof C.goToTab === 'function') C.goToTab(label);
    };
    api.hands = function(){
      if(typeof api.handsTarget === 'function') return api.handsTarget();
      const card = document.getElementById('weaponsDetails');
      if(!card) return;
      card.open = true;
      card.scrollIntoView({block: 'start', behavior: 'smooth'});
    };
    // ---- Use a Skill: a window over Combat (revision 1) ----
    // The Untrained Skills list's own Unskilled Roll: its list filled as it fills it, and its own chip pressed, whose
    // handler closes that list and rolls (the Trait rolled and kept, 10s not rolled again). False if it has no such Skill.
    api.rollUntrained = function(name){
      const body = document.getElementById('untrainedSkillsBody');
      const overlay = document.getElementById('untrainedSkillsModalOverlay');
      if(!body || !overlay || typeof showUntrainedSkillsModal !== 'function') return false;
      showUntrainedSkillsModal();
      const want = String(name || '').trim().toLowerCase();
      const chip = Array.from(body.querySelectorAll('.untrained-chip')).find(function(c){
        return String(c.dataset.skillName || '').trim().toLowerCase() === want;
      });
      if(chip){ chip.click(); return true; }
      overlay.style.display = 'none';
      return false;
    };
    // The Skills with a Rank, as the Skills table holds them.
    api.trainedSkills = function(){
      return Array.from(document.querySelectorAll('#skillsBody tr')).map(function(tr){
        const name = String((tr.querySelector('.sk-name') || {}).value || '').trim();
        const rank = parseInt((tr.querySelector('.sk-rank') || {}).value || '0', 10) || 0;
        const trait = String((tr.querySelector('.sk-trait') || {}).value || '').trim();
        return {tr: tr, name: name, rank: rank, trait: trait};
      }).filter(function(s){ return s.name && s.rank > 0; });
    };
    api.SKILLS_NOTE = 'Rolled on the Trait alone: 10s are not rolled again, and no Raises.';
    api.skillsWindow = function(){
      const body = document.getElementById('stanceInfoBody');
      if(typeof populateInfoOverlay !== 'function' || !body){ go('Skills'); return false; }
      populateInfoOverlay('Use a Skill', 'Pick a Skill: its roll window opens', '');
      const close = function(){ if(typeof closeStanceInfo === 'function') closeStanceInfo(); };
      const win = document.createElement('div');
      win.className = 'ac171-win';
      const head = function(t){ const h = document.createElement('div'); h.className = 'ac171-grp'; h.textContent = t; return h; };
      win.appendChild(head('Your Skills'));
      const trained = api.trainedSkills();
      trained.forEach(function(s, i){
        const tv = (typeof getTraitValueByName === 'function' ? getTraitValueByName(s.trait) : 0) || 0;
        const roll = s.tr.querySelector('.sk-roll, .sk-roll-btn, .dice-btn');
        const row = api.drawRow({key: 'skill-' + i, name: s.name, sub: (s.trait ? s.trait + ' · ' : '') + 'Rank ' + s.rank,
          buttons: [{label: 'Roll', value: (s.rank + tv) + 'k' + tv, title: 'Roll ' + s.name, disabled: !roll,
            onClick: function(){ close(); if(roll) roll.click(); }}]});
        win.appendChild(row);
      });
      if(!trained.length){ const p = document.createElement('p'); p.className = 'ac171-wnote'; p.textContent = 'No Skills with a Rank yet.'; win.appendChild(p); }
      // The sheet's own Untrained Skills list, filled by its own function and shown here; a chip rolls it untrained.
      const listBody = document.getElementById('untrainedSkillsBody');
      const overlay = document.getElementById('untrainedSkillsModalOverlay');
      if(listBody && overlay && typeof showUntrainedSkillsModal === 'function'){
        showUntrainedSkillsModal();
        overlay.style.display = 'none';
        win.appendChild(head('Untrained'));
        const note = document.createElement('p'); note.className = 'ac171-wnote'; note.textContent = api.SKILLS_NOTE;
        win.appendChild(note);
        const copy = document.createElement('div');
        copy.className = 'ac171-untrained';
        copy.innerHTML = listBody.innerHTML;
        copy.addEventListener('click', function(e){
          const chip = e.target.closest('.untrained-chip');
          if(!chip) return;
          e.preventDefault();
          close();
          api.rollUntrained(chip.dataset.skillName);
        });
        win.appendChild(copy);
      }
      body.textContent = '';
      body.appendChild(win);
      return true;
    };
    api.ownRows = function(group){
      const stance = (typeof getCurrentStance === 'function') ? getCurrentStance() : '';
      if(group === 'complex'){
        return api.weapons().map(api.weaponRow).concat([
          {key: 'skill', name: 'Use a Skill', sub: 'Any other Skill roll', cls: 'ac171-skill',
            buttons: [{label: 'Skills', value: '›', word: true, onClick: function(){ api.skillsWindow(); }}]}
        ]);
      }
      if(group === 'simple'){
        return [
          {key: 'draw', name: 'Draw or put away a weapon', sub: 'Medium or large; small ones are Free', cls: 'ac171-draw',
            buttons: [{label: 'Hands', value: '›', word: true, onClick: function(){ api.hands(); }}]},
          {key: 'guard', name: 'Guard someone', sub: 'An ally within 5 ft: their Armor TN +10, yours −5, until your next turn',
            why: stance === 'Full Attack' ? 'Not in Full Attack stance' : '', cls: 'ac171-guard', buttons: []}
        ];
      }
      return [{key: 'small', name: 'Draw a small weapon, or drop something', sub: '', cls: 'ac171-small', buttons: []}];
    };
    api.rowsFor = function(group){
      let rows = api.ownRows(group);
      api.providers.filter(function(p){ return p.group === group; }).forEach(function(p){
        let more = [];
        try { more = p.rows() || []; } catch(e){ more = []; }
        if(p.before) rows = more.concat(rows);
        else if(typeof p.at === 'number') rows = rows.slice(0, p.at).concat(more, rows.slice(p.at));
        else if(p.beforeKey){
          const i = rows.findIndex(function(r){ return r.key === p.beforeKey; });
          rows = i < 0 ? rows.concat(more) : rows.slice(0, i).concat(more, rows.slice(i));
        } else rows = rows.concat(more);
      });
      return rows;
    };

    // ---- Drawing ----
    const sig = function(rows){
      return rows.map(function(r){
        return [r.key, r.name, r.sub, r.why, r.cls, (r.buttons || []).map(function(b){
          return [b.label, b.value, b.word ? 1 : 0, b.disabled ? 1 : 0, b.title || ''].join('~');
        }).join('|')].join('^');
      }).join('\n');
    };
    api.drawRow = function(r){
      const row = document.createElement('div');
      row.className = 'ac171-row' + (r.cls ? ' ' + r.cls : '') + (r.off ? ' ac171-off' : '');
      row.dataset.key = r.key || '';
      const nm = document.createElement('div');
      nm.className = 'ac171-nm';
      nm.textContent = r.name;
      if(r.sub){
        const s = document.createElement('small');
        s.textContent = r.sub;
        nm.appendChild(s);
      }
      if(r.why){
        const w = document.createElement('small');
        w.className = 'ac171-why';
        w.textContent = r.why;
        nm.appendChild(w);
      }
      row.appendChild(nm);
      (r.buttons || []).forEach(function(b){
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ac171-d' + (b.word ? ' ac171-word' : '');
        const l = document.createElement('span'); l.textContent = b.label;
        const v = document.createElement('b'); v.textContent = b.value;
        btn.append(l, v);
        btn.setAttribute('aria-label', b.title || (b.label + ' ' + r.name));
        if(b.disabled) btn.disabled = true;
        btn.addEventListener('click', function(e){
          e.preventDefault();
          if(btn.disabled || typeof b.onClick !== 'function') return;
          b.onClick(e);
        });
        row.appendChild(btn);
      });
      return row;
    };
    api.render = function(){
      if(!api.installed || !api.list) return false;
      const all = GROUPS.map(function(g){ return api.rowsFor(g.key); });
      const s = all.map(sig).join('\n##\n');
      if(s === api.signature) return false;
      api.signature = s;
      GROUPS.forEach(function(g, i){
        const box = api.list.querySelector('.ac171-rows[data-group="' + g.key + '"]');
        if(!box) return;
        box.textContent = '';
        all[i].forEach(function(r){ box.appendChild(api.drawRow(r)); });
      });
      api.renders++;
      return true;
    };
    api.schedule = function(){
      if(api.scheduled) return;
      api.scheduled = true;
      requestAnimationFrame(function(){ api.scheduled = false; api.render(); });
    };

    api.build = function(){
      const card = document.createElement('details');
      card.className = 'combat-details ac171-card';
      card.id = 'ac171Actions';
      card.open = true;
      const summary = document.createElement('summary');
      summary.className = 'combat-summary';
      summary.textContent = 'Actions';
      const body = document.createElement('div');
      body.className = 'combat-details-body';
      card.append(summary, body);

      // The top line: In a fight, the round, Next Round and Reset (the Void card's own controls, moved).
      const turn = document.createElement('div');
      turn.className = 'ac171-turn';
      const toggle = document.getElementById('combatActiveToggle');
      const label = toggle.closest('label');
      if(label){
        Array.from(label.childNodes).forEach(function(n){ if(n.nodeType === 3) n.remove(); });
        label.appendChild(document.createTextNode(' In a fight'));
        label.classList.add('ac171-fight');
        turn.appendChild(label);
      }
      const roundBox = document.querySelector('#voidDetails .combat-round-box');
      if(roundBox) turn.appendChild(roundBox);
      body.appendChild(turn);

      const each = document.createElement('p');
      each.className = 'ac171-this';
      each.appendChild(document.createTextNode('This turn: 1 Complex action, or 2 Simple, and any Free actions'));
      const proto = document.getElementById('combatTnInfoBtn');
      const info = proto ? proto.cloneNode(true) : document.createElement('button');
      info.id = 'ac171Info';
      info.type = 'button';
      info.removeAttribute('title');
      info.textContent = '';
      info.className = 'sk-info-btn combat-formula-info ac171-i';
      info.setAttribute('aria-label', 'Kinds of action: information');
      // The ring i of Release 15b B18 where that is in; otherwise this unit's stylesheet draws the glyph.
      if(typeof BN15 === 'object' && BN15 && typeof BN15.ringI === 'function') BN15.ringI(info);
      info.addEventListener('click', function(e){
        e.preventDefault(); e.stopPropagation();
        if(typeof populateInfoOverlay === 'function') populateInfoOverlay('Kinds of action', 'Complex, Simple and Free', api.INFO);
      });
      each.appendChild(info);
      body.appendChild(each);

      const list = document.createElement('div');
      list.className = 'ac171-list';
      GROUPS.forEach(function(g){
        const h = document.createElement('div');
        h.className = 'ac171-grp ac171-g-' + g.key;
        h.textContent = g.title;
        const em = document.createElement('em'); em.textContent = g.note;
        h.appendChild(em);
        const rows = document.createElement('div');
        rows.className = 'ac171-rows';
        rows.dataset.group = g.key;
        list.append(h, rows);
        if(g.key === 'free'){
          // The Void card's own spend list, reason line, damage box and note, moved as they are, above the other Free rows.
          const v = document.createElement('div');
          v.className = 'ac171-void';
          ['voidDisabledReason', 'voidSpendButtons', 'voidDamageRow', 'voidPanelNote'].forEach(function(id){
            const e = document.getElementById(id);
            if(e) v.appendChild(e);
          });
          list.insertBefore(v, rows);
        }
      });
      body.appendChild(list);
      api.card = card;
      api.list = list;
      document.getElementById('armorTnDetails').after(card);
    };

    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      api.build();
      document.body.classList.add('ac171-on');
      api.installed = true;
      api.render();
      return true;
    };
    return api;
  })();

  if(ACTIONS_CARD_ENABLED && AC171.install()){
    // The list follows the sheet's own refreshes: recalcAll() (a Trait, a stance, a weapon's hand), the round box, and
    // the Weapons table itself (a name, a Skill or typed dice change without a recalc; rows added or removed).
    const ac171After = function(previous){
      return function(){
        const result = previous.apply(this, arguments);
        AC171.render();
        return result;
      };
    };
    if(typeof recalcAll === 'function') recalcAll = ac171After(recalcAll);
    if(typeof renderCombatRoundUI === 'function') renderCombatRoundUI = ac171After(renderCombatRoundUI);
    const ac171Table = document.getElementById('weaponsTable') || document.getElementById('weaponsBody');
    if(ac171Table){
      ac171Table.addEventListener('input', function(){ AC171.schedule(); });
      ac171Table.addEventListener('change', function(){ AC171.schedule(); });
    }
    if(typeof MutationObserver === 'function'){
      new MutationObserver(function(){ AC171.schedule(); }).observe(document.getElementById('weaponsBody'), {childList: true});
    }
  }
  // ============ END PART H PHASE 17.1 AC171 ============
