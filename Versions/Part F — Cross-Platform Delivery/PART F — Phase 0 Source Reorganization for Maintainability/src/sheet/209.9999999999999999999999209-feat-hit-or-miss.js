  // ============ PART H PHASE 17.9 — HIT OR MISS ============
  // Phase 17 (step 3 after Phase 15, the Combat tab), unit 17.9, approved by the owner on 12 December 2026 (the step 3
  // board, round 1 card 10): a weapon attack's result says what the number means and asks what happened.
  //   The big number already has the called Raises off (unit 17.8, -5 each) and wound penalties in it, as today. Under
  //   it: "N rolled, -X for k Raises (names)".
  //   "What did the GM say?": Hit rolls the weapon's damage at once, with Increased Damage's +1k0 a Raise in the dice;
  //   Feint adds half of what the attack beat the TN by (at most Insight Rank × 5) when the target's Armor TN is typed in
  //   the box Feint shows, otherwise it says how; Disarm rolls only 2k1 (no Strength), Increased Damage's dice added; and
  //   Knockdown, Disarm, Extra Attack and a Called Shot each leave one line saying what comes next (Core pp.85-87, as
  //   the step 1 rules read records them). Miss closes the result. The sheet never decides a hit.
  //   The damage dice are added inside getWeaponDamageDice() for that one roll, because rollWeaponDamage() rolls that
  //   function's numbers directly and asks the pre-roll pipeline nothing (Feature 4.5.12, Part I, found this).
  // Reads unit 17.8's RA178.last for what was called (soft: without 17.8 it still asks Hit or Miss). Wraps Part C
  // Feature 7's performWeaponAttack(), which every attack from the sheet goes through.
  const HIT_OR_MISS_ENABLED = true;

  const HM179 = (function(){
    const api = {installed: false, pending: null, last: null};
    const $ = function(id){ return document.getElementById(id); };
    const el = function(tag, cls, text){
      const e = document.createElement(tag);
      if(cls) e.className = cls;
      if(text !== undefined) e.textContent = text;
      return e;
    };
    const int = function(v){ const n = parseInt(v, 10); return Number.isFinite(n) ? n : 0; };
    api.total = function(){ const t = $('rollTotalDisplay'); return t ? int(t.textContent) : 0; };
    api.insight = function(){ return int(($('f_insightRank') || {}).value); };
    api.raisesFor = function(){
      const last = (typeof RA178 === 'object' && RA178) ? RA178.last : null;
      return last && last.raises && last.raises.total ? last.raises : null;
    };
    api.damageText = function(ctx, raises){
      if(raises && raises.disarm) return (2 + (raises.damage || 0)) + 'k1';
      if(!ctx || !ctx.entry || typeof getWeaponDamageDice !== 'function') return '';
      try {
        const d = getWeaponDamageDice(ctx.entry, ctx.skillRank, {arrow: ctx.arrow});
        return d && d.numDice > 0 ? (d.numDice + (raises ? raises.damage || 0 : 0)) + 'k' + d.keepDice : '';
      } catch(e){ return ''; }
    };
    // The sheet lets a player keep or drop dice after the roll, which rewrites the total. Follow it: redraw the line under
    // it, and for Feint add the bonus back on. Only text that differs from what this unit last wrote counts, so its own
    // write never sets itself off again.
    api.follow = function(totalEl, add, redraw){
      let mine = null;
      const apply = function(){
        const now = int(totalEl.textContent);
        if(mine !== null && now === mine) return;
        const rolled = now;
        mine = rolled + add;
        if(add) totalEl.textContent = String(mine);
        redraw(rolled);
      };
      apply();
      if(typeof MutationObserver === 'function'){
        new MutationObserver(apply).observe(totalEl, {childList: true, characterData: true, subtree: true});
      }
    };
    api.after = function(raises){
      const out = [];
      if(!raises) return out;
      if(raises.knockdown) out.push('Knockdown: now a contested Strength roll; if you win they fall Prone.');
      if(raises.disarm) out.push('Disarm: now a contested Strength roll; if you win they drop their weapon.');
      if(raises.extra) out.push('Extra Attack: you may make a second attack at once.');
      if(raises.called) out.push('Called Shot to ' + raises.called + ': the GM decides any effect.');
      return out;
    };

    // ---- Under the attack's big number, then the question ----
    api.decorate = function(ctx, raises){
      const body = $('rollModalBody'), totalEl = $('rollTotalDisplay');
      if(!body || !totalEl) return false;
      api.last = {ctx: ctx, raises: raises};
      if(raises){
        const sub = el('div', 'hm179-sub');
        totalEl.after(sub);
        api.follow(totalEl, 0, function(total){
          sub.textContent = (total + 5 * raises.total) + ' rolled, −' + (5 * raises.total) + ' for ' + raises.total +
            (raises.total === 1 ? ' Raise' : ' Raises') + ' (' + raises.names.join(', ') + ')';
        });
      }
      const box = el('div', 'hm179-ask');
      box.id = 'hm179Ask';
      box.appendChild(el('div', 'hm179-q', 'What did the GM say?'));
      const dmg = api.damageText(ctx, raises);
      const what = [];
      if(raises && raises.knockdown) what.push('Knockdown\'s contest');
      if(raises && raises.disarm) what.push('Disarm\'s contest');
      const two = el('div', 'hm179-two');
      const hit = el('button', 'ghost hm179-hit', 'Hit');
      hit.type = 'button';
      hit.appendChild(el('small', '', dmg ? 'Roll damage ' + dmg + (what.length ? ', then ' + what.join(' and ') : '') : 'Roll damage'));
      const miss = el('button', 'ghost hm179-miss', 'Miss');
      miss.type = 'button';
      two.appendChild(hit);
      two.appendChild(miss);
      if(raises && raises.feint){
        const f = el('label', 'hm179-feint');
        f.appendChild(el('span', '', 'Feint: their Armor TN'));
        const tn = el('input', 'hm179-tn');
        tn.type = 'number';
        tn.inputMode = 'numeric';
        tn.placeholder = 'TN';
        f.appendChild(tn);
        box.appendChild(f);
      }
      box.appendChild(two);
      hit.addEventListener('click', function(){
        const tnBox = box.querySelector('.hm179-tn');
        api.hit(ctx, raises, api.total(), tnBox && tnBox.value !== '' ? int(tnBox.value) : null);
      });
      miss.addEventListener('click', function(){
        if(typeof closeRollModal === 'function') closeRollModal();
        else { const x = $('rollModalClose'); if(x) x.click(); }
      });
      const anchor = body.querySelector('.hm179-sub') || totalEl;
      const block = anchor.closest('#rollModalBody > *') || anchor;
      block.after(box);
      return true;
    };

    // ---- Hit: the damage, with what the Raises bought ----
    api.hit = function(ctx, raises, attackTotal, tn){
      const extra = raises ? raises.damage || 0 : 0;
      if(raises && raises.disarm){
        if(typeof rollDicePool !== 'function' || typeof showRollResult !== 'function') return false;
        showRollResult((ctx.label || 'Weapon') + ' — Disarm damage (2k1' + (extra ? ' +' + extra + 'k0' : '') + ')', rollDicePool(2 + extra, 1));
      } else {
        if(typeof rollWeaponDamage !== 'function') return false;
        api.pending = extra ? {dice: extra} : null;
        try { rollWeaponDamage(ctx.row || ctx.key); } finally { api.pending = null; }
      }
      const body = $('rollModalBody'), totalEl = $('rollTotalDisplay');
      if(!body || !totalEl) return true;
      const lines = [];
      if(extra) lines.push('Increased Damage: +' + extra + 'k0 for ' + extra + (extra === 1 ? ' Raise' : ' Raises') + ', in the dice above.');
      if(raises && raises.feint){
        const cap = api.insight() * 5;
        if(tn === null){
          lines.push('Feint: add half of what you beat their Armor TN by, at most ' + cap + ' (Insight Rank × 5).');
        } else {
          const bonus = Math.max(0, Math.min(Math.floor((attackTotal - tn) / 2), cap));
          const sub = el('div', 'hm179-sub');
          totalEl.after(sub);
          api.follow(totalEl, bonus, function(rolled){
            sub.textContent = rolled + ' rolled, +' + bonus + ' for Feint (beat TN ' + tn + ' by ' + Math.max(0, attackTotal - tn) +
              '; at most ' + cap + ')';
          });
        }
      }
      api.after(raises).forEach(function(t){ lines.push(t); });
      if(lines.length){
        const box = el('div', 'hm179-next');
        box.id = 'hm179Next';
        lines.forEach(function(t){ box.appendChild(el('p', 'hm179-line', t)); });
        const anchor = body.querySelector('.hm179-sub') || totalEl;
        (anchor.closest('#rollModalBody > *') || anchor).after(box);
      }
      return true;
    };

    api.install = function(){
      if(api.installed || HIT_OR_MISS_ENABLED !== true || typeof performWeaponAttack !== 'function' ||
         typeof getWeaponDamageDice !== 'function') return false;
      const previousDice = getWeaponDamageDice;
      getWeaponDamageDice = function(){
        const d = previousDice.apply(this, arguments);
        if(api.pending && d && d.numDice > 0){
          d.numDice += api.pending.dice;
          if(Array.isArray(d.breakdown)) d.breakdown.push('Increased Damage: +' + api.pending.dice + 'k0 (' + api.pending.dice + ' Raises)');
        }
        return d;
      };
      const previousAttack = performWeaponAttack;
      performWeaponAttack = async function(ctx){
        if(typeof RA178 === 'object' && RA178) RA178.last = null;
        const rolled = await previousAttack.apply(this, arguments);
        if(rolled === true){ try { api.decorate(ctx, api.raisesFor()); } catch(e){ /* the result stands without the question */ } }
        return rolled;
      };
      document.body.classList.add('hm179-on');
      api.installed = true;
      return true;
    };
    return api;
  })();

  if(HIT_OR_MISS_ENABLED) HM179.install();
  // ============ END PART H PHASE 17.9 HM179 ============
