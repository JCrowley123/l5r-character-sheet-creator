  // ============ PART H PHASE 16.8 — ALWAYS-ON INITIATIVE BONUSES ============
  // Phase 16 (step 2 after Phase 15, the stats header), unit 16.8: the owner's answer to the combat groundwork audit's
  // question 7 (9 December 2026, option 1; audit rows I11-I13), with the owner's ruling of 10 December 2026 ("Build
  // what it can see"): the Initiative roll, the Combat card's Initiative and the header add the always-on bonuses the
  // sheet can see, each with a line saying why (its name, what it adds, and its book and page):
  //   Kakita Bushi (Rank 1 Technique): twice your Iaijutsu Rank (Core p.109).
  //   Bayushi Bushi (Rank 1 Technique): +1k1 (Core p.126).
  //   Tsuruchi Archer (Rank 1 Technique): +3 to the Initiative Score (Core p.122).
  //   Battle mastery at Rank 5: your Battle Rank to the Initiative Score in a skirmish (Core p.139); every fight this
  //     sheet runs is a skirmish (mass battle is not modelled).
  //   Hiruma Scout (Technique): your Stealth Rank, not when you are surprised (Imperial Histories p.147); the sheet
  //     cannot see surprise, so its line says so.
  //   Utaku Mounted Infantry (Technique): +1k0 (Imperial Histories 2 p.169).
  //   Polearms mastery at Rank 3: +5 to the Initiative Score in Round 1 with a polearm (Core p.142); the sheet has no
  //     "held" state, so it counts while a Polearms weapon is in the Weapons list. It is a Round 1 bonus, so it joins
  //     the Initiative Score's re-read bonuses (Feature 4.5.35 (Part I), IS4535.SOURCES) and leaves the score after
  //     Round 1, as Center's +10 does in its Round.
  // Waiting for step 6 (choices made in play), by the same ruling: Inner Gift: Foresight (free text on its Advantage
  // row), Swift weapons (no Swift quality in the weapons library), Kata Striking as Void being active (no state), and
  // Ox Bushi mounted, Ujina, Yotsu.
  // How: the bonuses reach the dice through the existing adv-config registry seat, by wrapping
  // advConfigExtendedRollModifiers() (the route of Feature 4.5.15 (Part I)); the registry keeps its seven seats. Only an
  // Initiative roll gets them. The Combat card's Initiative (#f_initiative, which the header shows until a Score is
  // set) is rewritten to include them only when at least one applies, so every other character's sheet is unchanged.
  const INITIATIVE_BONUSES_ENABLED = true;

  const IB168 = (function(){
    const api = {installed: false};
    const $ = function(id){ return document.getElementById(id); };
    const schools = function(){
      try { return (typeof getSchoolsList === 'function' ? getSchoolsList() : []).map(function(s){ return String(s && s.name || ''); }); }
      catch(e){ return []; }
    };
    const hasSchool = function(re){ return schools().some(function(n){ return re.test(n); }); };
    const rank = function(skill){ return (typeof getCharacterSkillRank === 'function') ? (getCharacterSkillRank(skill) || 0) : 0; };
    const round = function(){ return (typeof getCombatRound === 'function') ? getCombatRound() : 1; };
    // A weapon's Skill as the Weapons card itself reads it: the row's Skill box, else its linked library weapon's.
    api.polearmListed = function(){
      return Array.prototype.some.call(document.querySelectorAll('#weaponsBody tr'), function(tr){
        const box = tr.querySelector('.wp-skill'), key = tr.querySelector('.wp-key');
        let skill = box ? String(box.value || '').trim() : '';
        if (!skill && key && typeof findWeapon === 'function') { const lib = findWeapon(key.value); skill = lib ? lib.skill : ''; }
        return skill.toLowerCase() === 'polearms';
      });
    };
    // Each bonus: when it applies, what it adds, and its line. The words are the device-round fix's shorter ones (owner's
    // board, 10 December 2026, card 4): the amount is shown beside the name, so the note does not repeat it.
    api.BONUSES = [
      {id: 'kakita', label: 'Kakita Bushi Technique', applies: function(){ return hasSchool(/\bKakita Bushi\b/i) && rank('Iaijutsu') > 0; },
        add: function(){ return {total: 2 * rank('Iaijutsu')}; },
        note: function(){ return 'twice your Iaijutsu Rank (' + rank('Iaijutsu') + '), Core p.109'; }},
      {id: 'bayushi', label: 'Bayushi Bushi Technique', applies: function(){ return hasSchool(/\bBayushi Bushi\b/i); },
        add: function(){ return {rolled: 1, kept: 1}; }, note: function(){ return 'Core p.126'; }},
      {id: 'tsuruchi', label: 'Tsuruchi Archer Technique', applies: function(){ return hasSchool(/\bTsuruchi Archer\b/i); },
        add: function(){ return {total: 3}; }, note: function(){ return 'to your Initiative Score, Core p.122'; }},
      {id: 'battle', label: 'Battle mastery', applies: function(){ return rank('Battle') >= 5; },
        add: function(){ return {total: rank('Battle')}; },
        note: function(){ return 'your Battle Rank (' + rank('Battle') + '), in a skirmish, Core p.139'; }},
      {id: 'hiruma', label: 'Hiruma Scout Technique', applies: function(){ return hasSchool(/\bHiruma Scout\b/i) && rank('Stealth') > 0; },
        add: function(){ return {total: rank('Stealth')}; },
        note: function(){ return 'your Stealth Rank (' + rank('Stealth') + '), not when surprised, Imperial Histories p.147'; }},
      {id: 'utaku', label: 'Utaku Mounted Infantry Technique', applies: function(){ return hasSchool(/\bUtaku Mounted Infantry\b/i); },
        add: function(){ return {rolled: 1, kept: 0}; }, note: function(){ return 'Imperial Histories 2 p.169'; }},
      {id: 'polearms', source: 'polearms', label: 'Polearms mastery',
        applies: function(){ return rank('Polearms') >= 3 && api.polearmListed() && round() === 1; },
        add: function(){ return {total: 5}; },
        note: function(){ return 'Round 1, with a polearm listed, Core p.142'; }}
    ];
    api.enabled = function(){
      return INITIATIVE_BONUSES_ENABLED === true && typeof ROLL_KINDS === 'object' && !!ROLL_KINDS &&
        typeof advConfigExtendedRollModifiers === 'function';
    };
    // The bonuses that apply now, as roll modifiers.
    api.active = function(){
      const out = [];
      api.BONUSES.forEach(function(b){
        let on = false;
        try { on = b.applies() === true; } catch(e){ on = false; }
        if(!on) return;
        const a = b.add();
        out.push({source: b.source || ('ib168-' + b.id), label: b.label, rolledDelta: a.rolled || 0, keptDelta: a.kept || 0,
          totalDelta: a.total || 0, note: b.note()});
      });
      return out;
    };
    api.modifiers = function(ctx){
      if(!ctx || ctx.kind !== ROLL_KINDS.INITIATIVE) return [];
      return api.active();
    };
    api.signed = function(m){
      if(m.rolledDelta || m.keptDelta) return '+' + m.rolledDelta + 'k' + m.keptDelta + (m.totalDelta ? ' +' + m.totalDelta : '');
      return '+' + m.totalDelta;
    };
    // The Combat card's Initiative, with the bonuses in it, and a line naming them. Rebuilt from the same parts
    // recalcAll() uses (Reflexes, after Weakness (Feature 4.5.36, Part I) where present; Insight Rank; Center and Void
    // bonuses), only when a bonus applies.
    api.display = function(){
      const field = $('f_initiative');
      if(!field) return;
      const mods = api.active();
      let line = $('ib168Line');
      if(!mods.length){ if(line) line.hidden = true; return; }
      let reflexes = (typeof getTraitValueByName === 'function') ? getTraitValueByName('Reflexes') : 0;
      if(typeof weakness4536Reflexes === 'function') reflexes = weakness4536Reflexes(reflexes);
      const insight = parseInt(($('f_insightRank') || {}).value || '0', 10) || 0;
      const stanceInit = (typeof getStanceInitiativeBonus === 'function') ? getStanceInitiativeBonus() : 0;
      const voidInit = (typeof getVoidInitiativeBonus === 'function') ? getVoidInitiativeBonus() : 0;
      let rolled = reflexes + insight, kept = reflexes, flat = stanceInit + voidInit;
      mods.forEach(function(m){ rolled += m.rolledDelta; kept += m.keptDelta; flat += m.totalDelta; });
      const text = formatRollNotation(rolled, kept) + (flat ? ' +' + flat : '');
      if(field.value !== text) field.value = text;
      // Under the row that holds the box and its die, never inside it: inside, the line squeezed the box to an empty
      // square on a phone (device-round fix, card 4).
      const row = field.parentElement;
      if(!line){
        line = document.createElement('div');
        line.id = 'ib168Line';
        line.className = 'ib168-line';
      }
      if(line.previousElementSibling !== row) row.after(line);
      line.hidden = false;
      // A small "Always on" label, then one bonus per line: its name and amount in bold, then its note.
      const key = JSON.stringify(mods.map(function(m){ return [m.label, api.signed(m), m.note]; }));
      if(line.dataset.ib168 !== key){
        line.dataset.ib168 = key;
        line.textContent = '';
        const label = document.createElement('span');
        label.className = 'ib168-k';
        label.textContent = 'Always on';
        const list = document.createElement('ul');
        mods.forEach(function(m){
          const li = document.createElement('li');
          const b = document.createElement('b');
          b.textContent = m.label + ' ' + api.signed(m);
          li.append(b, ': ' + m.note);
          list.appendChild(li);
        });
        line.append(label, list);
      }
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      const previousModifiers = advConfigExtendedRollModifiers;
      advConfigExtendedRollModifiers = function(context){
        return (previousModifiers.apply(this, arguments) || []).concat(api.modifiers(context));
      };
      // Polearms' Round 1 bonus is re-read by the Initiative Score each Round, like Center's.
      if(typeof IS4535 === 'object' && IS4535 && IS4535.SOURCES) IS4535.SOURCES.polearms = 'Polearms mastery';
      // recalcAll() ends with renderWounds(); the round box runs renderCombatRoundUI(). The display is fixed first,
      // so whatever those functions then draw (the header, unit 16.1) reads it.
      const before = function(previous){
        return function(){ api.display(); return previous.apply(this, arguments); };
      };
      if(typeof renderWounds === 'function') renderWounds = before(renderWounds);
      if(typeof renderCombatRoundUI === 'function') renderCombatRoundUI = before(renderCombatRoundUI);
      document.body.classList.add('ib168-on');
      api.installed = true;
      api.display();
      return true;
    };
    return api;
  })();
  if(INITIATIVE_BONUSES_ENABLED) IB168.install();
  // ============ END PART H PHASE 16.8 IB168 ============
