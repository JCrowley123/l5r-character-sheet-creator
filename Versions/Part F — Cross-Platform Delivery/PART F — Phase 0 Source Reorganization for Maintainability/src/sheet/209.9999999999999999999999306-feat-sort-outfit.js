  // ============ PART H PHASE 18.6 — SORT MY OUTFIT ============
  // Phase 18 (step 3.5 after Phase 15, starting equipment), unit 18.6, from the owner's answer to the step 3.5 board
  // (17 December 2026, card 15: offer to sort, from the check) and the owner's note 1 (an imported character's Light
  // Armor was missed): a character made before this phase has its whole outfit as "Starting outfit" lines in
  // Belongings. The character check says so, and in Manage its line has Sort my outfit. The window shows each line
  // and where it belongs, ticked; a weapon or armour already owned is shown as already there and is not added twice;
  // the koku asks Add, or Already in my Koku (Add is picked when Koku is 0, Already when it is not); a choice can be
  // made there, from the wizard's own list, or left for later. Nothing moves until Done; Cancel
  // leaves everything as it was. What moves is recorded in unit 18.3's receipt, as Apply School's own moves are.
  // One reminder per thing (Release 15a's A01): while Sort my outfit is offered, the window holds the outfit's choices
  // too, so unit 18.5's "outfit choice still open" line waits until the outfit is sorted (OC185.findings, by property).
  // DEPENDS ON units 18.3 (OP183) and 18.1 (OR181), on Phase 5's (Part J) check and Phase 12's (Part K) modes. Without
  // them it installs nothing.
  const SORT_OUTFIT_ENABLED = true;

  const SO186 = (function(){
    const api = {installed: false, dialog: null, returnFocus: null};
    const $ = function(id){ return document.getElementById(id); };
    api.enabled = function(){
      return SORT_OUTFIT_ENABLED === true && typeof OP183 === 'object' && !!OP183 && OP183.installed === true &&
        typeof CHARACTER_VALIDATOR_RULES !== 'undefined' && Array.isArray(CHARACTER_VALIDATOR_RULES) &&
        typeof validationFinding === 'function' && typeof renderValidationReport === 'function' &&
        typeof MODES12 === 'object' && !!MODES12 && typeof MODES12.set === 'function';
    };
    const wizardOpen = function(){ return typeof CW112 === 'object' && !!CW112 && typeof CW112.isOpen === 'function' && CW112.isOpen(); };
    const el = function(tag, cls, text){
      const e = document.createElement(tag);
      if(cls) e.className = cls;
      if(text !== undefined) e.textContent = text;
      return e;
    };
    const MOVES = ['weapons', 'armour', 'koku', 'zeni'];
    // The School's "Starting outfit" lines (an untagged one too, from a save older than the tag), with their reading.
    api.lines = function(){
      const school = OP183.school();
      return OP183.rows(null).filter(function(tr){
        return !tr.dataset.schoolGranted || tr.dataset.schoolGranted === school;
      }).map(function(tr){ return {tr: tr, read: OR181.read(OP183.rowName(tr))}; });
    };
    api.movable = function(){ return api.lines().filter(function(x){ return MOVES.indexOf(x.read.kind) >= 0; }); };
    const ownedWeapons = function(){
      return Array.from(document.querySelectorAll('#weaponsBody tr .wp-name')).map(function(n){ return n.value.trim().toLowerCase(); });
    };
    // What one line would add: the weapons not already owned, the armour if no armour of its type or name is owned.
    api.plan = function(read){
      const owned = ownedWeapons();
      const out = {add: [], have: [], armour: null, haveArmour: null};
      (read.weapons || []).forEach(function(w){
        const i = owned.indexOf(w.name.toLowerCase());
        if(i >= 0){ out.have.push(w.name); owned.splice(i, 1); } else out.add.push(w);
      });
      if(read.armour){
        const a = AR177.state.owned.find(function(x){ return x.name === read.armour.name || x.type === read.armour.type; });
        if(a) out.haveArmour = a.name; else out.armour = read.armour;
      }
      return out;
    };
    api.findings = function(){
      if(wizardOpen()) return [];
      const n = api.movable().length;
      if(!n) return [];
      const f = validationFinding('outfit-sort', 'info', 'Your starting outfit is in Belongings as plain lines',
        'Sort it: weapons into Weapons you own, armour into Armour you own, koku into Koku.');
      f.so186 = true;
      return [f];
    };
    api.decorate = function(){
      const host = $('validationReport');
      if(!host) return;
      host.querySelectorAll('.so186-open').forEach(function(b){ b.remove(); });
      if(MODES12.isPlay() || wizardOpen() || typeof validateCharacter !== 'function') return;
      const findings = validateCharacter().findings;
      Array.from(host.querySelectorAll('.vr-row')).forEach(function(row, index){
        const f = findings[index];
        if(!f || !f.so186) return;
        const button = el('button', 'ghost so186-open', 'Sort my outfit');
        button.type = 'button';
        button.addEventListener('click', api.open);
        (row.querySelector('.vr-text') || row).appendChild(button);
      });
    };
    const names = function(list){
      return list.length === 1 ? 'a ' + list[0] : list.slice(0, -1).map(function(n){ return 'a ' + n; }).join(', ') + ' and a ' + list[list.length - 1];
    };
    // One line's box in the window; its control's value says what Done does with it.
    api.box = function(x, i){
      const box = el('div', 'cw1121-slot so186-line');
      box.dataset.line = x.read.line;
      box.appendChild(el('p', 'cw1121-slot-label', x.read.line));
      const tick = function(text, checked){
        const label = el('label', 'so186-tick');
        const input = el('input');
        input.type = 'checkbox'; input.checked = checked !== false; input.className = 'so186-move';
        label.append(input, document.createTextNode(' ' + text));
        box.appendChild(label);
      };
      const read = x.read;
      if(read.kind === 'koku' || read.kind === 'zeni'){
        const field = read.kind === 'koku' ? 'f_koku' : 'f_zeni';
        const word = read.kind === 'koku' ? 'Koku' : 'Zeni';
        const now = Number(($(field) || {}).value) || 0;
        [['add', 'Add ' + read.n + ' to your ' + word + ' (now ' + now + ')'], ['have', 'Already in my ' + word]].forEach(function(o, k){
          const label = el('label', 'so186-tick');
          const input = el('input');
          input.type = 'radio'; input.name = 'so186money' + i; input.value = o[0]; input.className = 'so186-money';
          input.checked = (o[0] === 'add') === (now === 0);
          label.append(input, document.createTextNode(' ' + o[1]));
          box.appendChild(label);
        });
        return box;
      }
      const plan = api.plan(read);
      const added = plan.add.map(function(w){ return w.name; });
      if(added.length) tick('Move to Weapons you own as ' + names(added) + (read.arrows ? ', with ' + read.arrows + ' arrows in Belongings' : ''));
      else if(plan.armour) tick('Move to Armour you own');
      if(plan.have.length || plan.haveArmour){
        const have = plan.have.concat(plan.haveArmour ? [plan.haveArmour] : []);
        box.appendChild(el('p', 'cw112-note so186-have', 'Already ' + (plan.haveArmour && !plan.have.length ? 'in Armour you own' : 'owned') + ': ' + have.join(', ') + '.'));
        if(!added.length && !plan.armour) tick('Take the line off Belongings');
      }
      return box;
    };
    // A choice's box: the same options as the wizard's Outfit step (unit 18.4), applied at Done; left at Choose…, it
    // stays open.
    api.choiceBox = function(x){
      const read = x.read;
      const box = el('div', 'cw1121-slot so186-line so186-choice');
      box.dataset.line = read.line;
      box.appendChild(el('p', 'cw1121-slot-label', read.line));
      const sel = el('select', 'cw1121-select so186-select');
      sel.setAttribute('aria-label', read.line);
      const first = el('option', '', 'Choose later');
      first.value = '';
      sel.appendChild(first);
      read.choice.fixed.forEach(function(f, i){ const o = el('option', '', f.label); o.value = 'f:' + i; sel.appendChild(o); });
      OR181.pool(read.choice).forEach(function(g){
        const og = document.createElement('optgroup');
        og.label = g.skill;
        g.weapons.forEach(function(w){ const o = el('option', '', w); o.value = 'w:' + w; og.appendChild(o); });
        sel.appendChild(og);
      });
      if(read.choice.other){ const o = el('option', '', 'Something else…'); o.value = 'o:'; sel.appendChild(o); }
      box.appendChild(sel);
      const other = el('input', 'cw112-input so186-other');
      other.type = 'text'; other.placeholder = 'Name the weapon'; other.setAttribute('aria-label', 'Name the weapon');
      other.hidden = true;
      box.appendChild(other);
      sel.addEventListener('change', function(){ other.hidden = sel.value !== 'o:'; if(!other.hidden) other.focus(); });
      return box;
    };
    api.close = function(){
      if(!api.dialog) return;
      const dialog = api.dialog;
      api.dialog = null;
      if(dialog.open) dialog.close();
      dialog.remove();
      if(typeof recalcAll === 'function') recalcAll();
      if(api.returnFocus && api.returnFocus.isConnected) api.returnFocus.focus();
      api.returnFocus = null;
    };
    // Done: each ticked line moves as Apply School would have moved it, recorded in the receipt.
    api.apply = function(){
      if(!api.dialog) return 0;
      const school = OP183.school();
      let moved = 0;
      Array.from(api.dialog.querySelectorAll('.so186-line')).forEach(function(box){
        const x = api.boxes.get(box);
        if(!x || !x.tr.isConnected) return;
        const read = x.read;
        if(read.kind === 'choice'){
          const sel = box.querySelector('.so186-select'), other = box.querySelector('.so186-other');
          const value = sel.value === 'o:' ? (other.value.trim() ? 'o:' + other.value.trim() : '') : sel.value;
          if(value && OP183.choose(x.tr, value, school)) moved++;
          return;
        }
        if(read.kind === 'koku' || read.kind === 'zeni'){
          const pick = box.querySelector('.so186-money:checked');
          if(!pick) return;
          const rec = {line: read.line, weapons: [], armour: null, koku: 0, zeni: 0, arrows: 0, sorted: pick.value};
          if(pick.value === 'add') rec[read.kind] = OP183.money(read.kind === 'koku' ? 'f_koku' : 'f_zeni', read.n);
          OP183.record(school, rec);
          x.tr.remove(); moved++;
          return;
        }
        const tick = box.querySelector('.so186-move');
        if(!tick || !tick.checked) return;
        const plan = api.plan(read);
        const rec = OP183.give({line: read.line, kind: 'weapons', weapons: plan.add, arrows: plan.add.length ? read.arrows : 0, armour: plan.armour}, school);
        rec.sorted = 'move';
        OP183.record(school, rec);
        x.tr.remove(); moved++;
      });
      if(typeof refreshAllWeaponRows === 'function') refreshAllWeaponRows();
      OE175.signature = ''; OE175.render();
      return moved;
    };
    api.open = function(){
      if(!api.enabled() || MODES12.isPlay() || wizardOpen()) return false;
      api.close();
      api.returnFocus = document.activeElement;
      api.boxes = new Map();
      const dialog = el('dialog', 'so186-dialog');
      dialog.id = 'so186Dialog';
      dialog.setAttribute('aria-labelledby', 'so186Title');
      const title = el('h2', '', 'Sort your starting outfit');
      title.id = 'so186Title';
      const intro = el('p', 'cw112-note', 'Your School’s outfit is in Belongings as plain lines. Each line below shows where it belongs. Nothing changes until you press Done.');
      const body = el('div');
      body.id = 'so186Body';
      const lines = api.lines();
      lines.filter(function(x){ return MOVES.indexOf(x.read.kind) >= 0; }).forEach(function(x, i){
        const box = api.box(x, i);
        api.boxes.set(box, x);
        body.appendChild(box);
      });
      lines.filter(function(x){ return x.read.kind === 'choice'; }).forEach(function(x){
        const box = api.choiceBox(x);
        api.boxes.set(box, x);
        body.appendChild(box);
      });
      const stay = lines.filter(function(x){ return x.read.kind === 'item'; }).map(function(x){ return x.read.line; });
      if(stay.length){
        const box = el('div', 'cw1121-slot so186-stay');
        box.appendChild(el('p', 'cw1121-slot-label', stay.join(', ')));
        box.appendChild(el('span', '', 'Stay in Belongings'));
        body.appendChild(box);
      }
      const row = el('div', 'so186-buttons');
      const done = el('button', '', 'Done');
      done.type = 'button'; done.id = 'so186Done';
      done.addEventListener('click', function(){ api.apply(); api.close(); });
      const cancel = el('button', 'ghost', 'Cancel');
      cancel.type = 'button'; cancel.id = 'so186Cancel';
      cancel.addEventListener('click', api.close);
      row.append(done, cancel);
      dialog.addEventListener('cancel', function(e){ e.preventDefault(); api.close(); });
      dialog.append(title, intro, body, row);
      document.body.appendChild(dialog);
      api.dialog = dialog;
      if(typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
      return true;
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      CHARACTER_VALIDATOR_RULES.push({id: 'outfit-sort', fn: api.findings});
      if(typeof OC185 === 'object' && OC185 && typeof OC185.findings === 'function'){
        const previousChoices = OC185.findings;
        OC185.findings = function(){ return api.movable().length ? [] : previousChoices.apply(this, arguments); };
      }
      const previousReport = renderValidationReport;
      renderValidationReport = function(){ const result = previousReport.apply(this, arguments); api.decorate(); return result; };
      const previousSet = MODES12.set;
      MODES12.set = function(){ const result = previousSet.apply(this, arguments); if(MODES12.isPlay()) api.close(); api.decorate(); return result; };
      document.body.classList.add('so186-on');
      api.installed = true;
      return true;
    };
    return api;
  })();

  if(SORT_OUTFIT_ENABLED) SO186.install();
  // ============ END PART H PHASE 18.6 SO186 ============
