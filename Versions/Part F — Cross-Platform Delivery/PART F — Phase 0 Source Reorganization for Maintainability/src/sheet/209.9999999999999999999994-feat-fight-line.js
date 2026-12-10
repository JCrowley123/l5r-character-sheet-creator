  // ============ PART H PHASE 16.4 — IN A FIGHT ============
  // Phase 16 (step 2 after Phase 15, the stats header), unit 16.4, approved by the owner on 10 December 2026 (the step
  // 2 board, round 1 card 5 and round 2 card 3): while the Combat page's "Combat active" is ticked, the header adds one
  // line under the stats, "In a fight · Round N · {Stance} stance", read from the sheet's own round counter and
  // stance. Out of a fight the line is not there and the header is its usual height. Step 4 adds conditions to it.
  // The line refreshes with the header (unit 16.1's SH161.onRender list): ticking Combat active and changing the
  // stance both run recalcAll(), and the round box runs renderCombatRoundUI(), which the header follows.
  // DEPENDS ON unit 16.1 (SH161). Without it this unit installs nothing.
  const FIGHT_LINE_ENABLED = true;

  const IF164 = (function(){
    const api = {installed: false, line: null};
    api.enabled = function(){
      return FIGHT_LINE_ENABLED === true && typeof SH161 === 'object' && !!SH161 && SH161.installed === true && !!SH161.wrap;
    };
    api.read = function(){
      const active = (typeof isCombatActive === 'function') ? isCombatActive() : false;
      const round = (typeof getCombatRound === 'function') ? getCombatRound() : 1;
      const stance = (typeof getCurrentStance === 'function') ? getCurrentStance() : '';
      return {active: active, round: round, stance: stance};
    };
    api.text = function(s){
      return 'In a fight · Round ' + s.round + (s.stance ? ' · ' + s.stance + ' stance' : '');
    };
    api.build = function(){
      const line = document.createElement('div');
      line.className = 'if164-fight';
      line.setAttribute('role', 'status');
      const b = document.createElement('b'); b.textContent = 'In a fight';
      const round = document.createElement('span'); round.className = 'if164-round';
      const stance = document.createElement('span'); stance.className = 'if164-stance';
      line.append(b, round, stance);
      line.hidden = true;
      SH161.wrap.appendChild(line);
      api.line = line;
    };
    api.render = function(){
      if(!api.line) return;
      const s = api.read();
      api.line.hidden = !s.active;
      if(!s.active) return;
      const r = ' · Round ' + s.round;
      const st = s.stance ? ' · ' + s.stance + ' stance' : '';
      const round = api.line.querySelector('.if164-round');
      const stance = api.line.querySelector('.if164-stance');
      if(round.textContent !== r) round.textContent = r;
      if(stance.textContent !== st) stance.textContent = st;
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      api.build();
      SH161.onRender.push(api.render);
      document.body.classList.add('if164-on');
      api.installed = true;
      api.render();
      return true;
    };
    return api;
  })();
  if(FIGHT_LINE_ENABLED) IF164.install();
  // ============ END PART H PHASE 16.4 IF164 ============
