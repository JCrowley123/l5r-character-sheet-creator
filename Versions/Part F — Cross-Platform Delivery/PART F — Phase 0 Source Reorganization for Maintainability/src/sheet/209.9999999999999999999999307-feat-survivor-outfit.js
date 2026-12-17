  // ============ PART H PHASE 18.7 — RUINED CITY SURVIVOR FOLLOWS THE OUTFIT ============
  // Phase 18 (step 3.5 after Phase 15, starting equipment), unit 18.7, from the owner's answer to the step 3.5 board
  // (17 December 2026, card 17: every outfit line): Ruined City Survivor (Strongholds p.92) loses two outfit items and
  // the outfit's koku. Feature 4.5.40 (Part I) marks Belongings lines Missing and sets the "10 koku" line to 0; since
  // unit 18.3 a weapon, armour or the koku is no longer a Belongings line, so this follows the line wherever it went:
  //   a lost weapon or armour leaves Weapons you own or Armour you own, the outfit's koku comes off Koku (no further
  //   than 0), and removing the entry, or choosing again, puts back what it took. A line still in Belongings is
  //   marked Missing as before; "any 2 weapons (1 of 2)" counts as its line. The two choices show what a choice line
  //   became ("any 1 weapon: Naginata").
  //   While a line is lost, applying another School does not take it back a second time (unit 18.3's takeBack).
  // Hooks, by property: SUPP4540.markMissing, restoreMissing and survivor.steps; OP183.takeBack.
  // DEPENDS ON units 18.3 (OP183) and 18.1, and Feature 4.5.40 (Part I, SUPP4540). Without them it installs nothing
  // and Feature 4.5.40 works as before.
  const SURVIVOR_OUTFIT_ENABLED = true;

  const RS187 = (function(){
    const api = {installed: false};
    api.enabled = function(){
      return SURVIVOR_OUTFIT_ENABLED === true && typeof OP183 === 'object' && !!OP183 && OP183.installed === true &&
        typeof SUPP4540 === 'object' && !!SUPP4540 && typeof SUPP4540.markMissing === 'function' &&
        typeof SUPP4540.restoreMissing === 'function' && !!SUPP4540.survivor;
    };
    const norm = function(s){ return String(s == null ? '' : s).trim().replace(/\s+/g, ' ').toLowerCase(); };
    const base = function(s){ return norm(s).replace(/\s*\(\d of \d\)$/, ''); };
    const free = function(tr){ return SUPP4540.cell(tr, 'eq-notes').value !== SUPP4540.MISSING_NOTE; };
    // A receipt line not yet lost whose line is this outfit line.
    api.receiptLine = function(name, r){
      return r ? r.lines.find(function(x){ return !x.rs187 && base(x.line) === base(name) && ((x.weapons || []).length || x.armour); }) || null : null;
    };
    // Takes what a receipt line gave: [{name, notes, qty, rs187: {...}}], as Feature 4.5.40 records a mark.
    api.take = function(rec){
      const gone = {line: rec.line, weapons: [], armour: null};
      (rec.weapons || []).forEach(function(w){ if(OP183.removeWeapon(w)) gone.weapons.push(w); });
      if(rec.armour){
        const i = AR177.state.owned.findIndex(function(x){ return x.name === rec.armour.name; });
        if(i >= 0){ gone.armour = Object.assign({}, AR177.state.owned[i]); gone.worn = AR177.state.worn === i; AR177.remove(i); }
      }
      rec.rs187 = true;
      return {name: rec.line, notes: OR181.NOTE, qty: '1', rs187: gone};
    };
    api.kokuLine = function(r){
      return r ? r.lines.find(function(x){ return !x.rs187 && x.koku > 0; }) || null : null;
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      const S = SUPP4540;
      const previousMark = S.markMissing;
      S.markMissing = function(names){
        const passOn = [], mine = [];
        const r = OP183.receipt();
        let receiptChanged = false;
        (Array.isArray(names) ? names : []).forEach(function(name){
          const rows = S.equipRows().filter(free);
          if(rows.some(function(r){ return norm(S.cell(r, 'eq-name').value) === norm(name); })){ passOn.push(name); return; }
          const rec = api.receiptLine(name, r);
          if(rec){ mine.push(api.take(rec)); receiptChanged = true; return; }
          const tr = rows.find(function(r){ return base(S.cell(r, 'eq-name').value) === base(name); });
          if(tr){
            mine.push({name: S.cell(tr, 'eq-name').value, notes: S.cell(tr, 'eq-notes').value, qty: String(S.cell(tr, 'eq-qty').value)});
            S.cell(tr, 'eq-notes').value = S.MISSING_NOTE;
            S.cell(tr, 'eq-qty').value = '0';
            return;
          }
          passOn.push(name);
        });
        const marked = previousMark.call(this, passOn).concat(mine);
        const k = api.kokuLine(r);
        if(k){
          const taken = -OP183.money('f_koku', -k.koku);
          k.rs187 = true; receiptChanged = true;
          marked.push({name: k.line, notes: OR181.NOTE, qty: '1', rs187: {koku: taken}});
        }
        if(receiptChanged) OP183.saveReceipt(r);
        if(mine.some(function(m){ return m.rs187; })){ if(typeof refreshAllWeaponRows === 'function') refreshAllWeaponRows(); OE175.signature = ''; OE175.render(); }
        return marked;
      };
      // OP183.receipt() reads the field afresh each time, so a flag is written back through saveReceipt.
      const flagged = function(line, on){
        const r = OP183.receipt();
        if(!r) return;
        const x = r.lines.find(function(l){ return l.line === line && !!l.rs187 !== on; });
        if(x){ if(on) x.rs187 = true; else delete x.rs187; OP183.saveReceipt(r); }
      };
      const previousRestore = S.restoreMissing;
      S.restoreMissing = function(marked){
        const list = Array.isArray(marked) ? marked : [];
        const result = previousRestore.call(this, list.filter(function(m){ return !(m && m.rs187); }));
        let any = false;
        list.filter(function(m){ return m && m.rs187; }).forEach(function(m){
          const g = m.rs187;
          if(g.koku) OP183.money('f_koku', g.koku);
          (g.weapons || []).forEach(function(w){ OP183.addWeapon(w); });
          if(g.armour){
            const wornBefore = AR177.state.worn;
            const i = AR177.put(-1, g.armour);
            if(!g.worn && wornBefore < 0 && AR177.state.worn === i) AR177.takeOff();
          }
          flagged(m.name, false);
          any = true;
        });
        if(any){ if(typeof refreshAllWeaponRows === 'function') refreshAllWeaponRows(); OE175.signature = ''; OE175.render(); }
        return result;
      };
      // A lost line is gone already: applying another School does not take it back a second time.
      const previousTakeBack = OP183.takeBack;
      OP183.takeBack = function(rec){
        if(rec && rec.rs187) return;
        return previousTakeBack.apply(this, arguments);
      };
      const previousSteps = S.survivor.steps;
      S.survivor.steps = function(c){
        const steps = previousSteps.apply(this, arguments);
        const r = OP183.receipt();
        if(!r || !Array.isArray(steps)) return steps;
        steps.forEach(function(step){
          (step.options || []).forEach(function(o){
            const x = r.lines.find(function(l){ return base(l.line) === base(o.value) && l.chose; });
            if(x) o.label = o.value + ': ' + x.chose;
          });
        });
        return steps;
      };
      api.installed = true;
      return true;
    };
    return api;
  })();

  if(SURVIVOR_OUTFIT_ENABLED) RS187.install();
  // ============ END PART H PHASE 18.7 RS187 ============
