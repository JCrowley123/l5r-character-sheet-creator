  // ============ PART H PHASE 18.4 — THE OUTFIT STEP IN THE WIZARD ============
  // Phase 18 (step 3.5 after Phase 15, starting equipment), unit 18.4, from the owner's answers to the step 3.5 board
  // (17 December 2026, cards 1 to 3 and 13): the creation wizard gets an Outfit step, for every School, just before
  // Review.
  //   "To choose": each choice the outfit leaves (unit 18.3 keeps it as a Belongings line until chosen), in the same
  //   box as a Skill choice, with Leave for later. "any 1 weapon" offers every weapon of the + Add Weapon list but
  //   Unarmed, by Skill, then "Something else…" to name one the list lacks; a narrower line offers only its kind.
  //   "Already on your sheet": where the rest went (Weapons you own, Armour you own, Koku, Zeni, Belongings).
  //   Next asks once before leaving a choice open, and Review lists it, through Phase 11.2.2's (Part K) own machinery
  //   (CW1122.openFor and allOpen, wrapped by property). A choice left open is then the character check's (unit 18.5).
  // WO184.slot() draws one choice's box; units 18.5 and 18.6 reuse it.
  // DEPENDS ON units 18.3 (OP183) and 18.1, and on Phase 11.2's (Part K) wizard (CW112); Phase 11.2.2's (CW1122)
  // softly. Without 18.3 or the wizard it installs nothing.
  const WIZARD_OUTFIT_ENABLED = true;

  const WO184 = (function(){
    const api = {installed: false, skipped: new Set(), other: ''};
    const $ = function(id){ return document.getElementById(id); };
    api.enabled = function(){
      return WIZARD_OUTFIT_ENABLED === true && typeof OP183 === 'object' && !!OP183 && OP183.installed === true &&
        typeof CW112 === 'object' && !!CW112 && Array.isArray(CW112.steps);
    };
    const el = function(tag, cls, text){
      const e = document.createElement(tag);
      if(cls) e.className = cls;
      if(text !== undefined) e.textContent = text;
      return e;
    };
    api.school = function(){
      const s = (typeof CW112.appliedSchool === 'function' ? CW112.appliedSchool() : '') || OP183.school();
      return s || '';
    };
    api.entry = function(school){
      return school && typeof findAnySchoolLibraryEntry === 'function' ? findAnySchoolLibraryEntry(school) : null;
    };
    const key = function(school, line){ return school + '|' + line; };
    api.open = function(school){ return OP183.openChoices(school); };
    api.openLines = function(school, skipped){
      return api.open(school).map(OP183.rowName).filter(function(line){ return skipped === api.skipped.has(key(school, line)); });
    };
    // One choice's box: the line, a select (fixed options, then the pool by Skill, then Something else…) and, when
    // asked, Leave for later. onChange runs after a pick is made.
    api.slot = function(tr, school, onChange, withLater){
      const line = OP183.rowName(tr);
      const read = OR181.read(line);
      const box = el('div', 'cw1121-slot wo184-slot');
      box.dataset.line = line;
      const label = el('label', 'cw1121-slot-label', line);
      box.appendChild(label);
      const sel = el('select', 'cw1121-select wo184-select');
      const id = 'wo184s' + Math.random().toString(36).slice(2, 8);
      sel.id = id;
      label.htmlFor = id;
      const first = el('option', '', 'Choose…');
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
      const otherRow = el('div', 'wo184-other');
      otherRow.hidden = true;
      const other = el('input', 'cw112-input wo184-other-name');
      other.type = 'text';
      other.placeholder = 'Name the weapon';
      other.setAttribute('aria-label', 'Name the weapon');
      const add = el('button', 'ghost wo184-other-add', 'Add');
      add.type = 'button';
      otherRow.append(other, add);
      box.appendChild(otherRow);
      const done = function(value){
        const rec = OP183.choose(tr, value, school);
        if(rec && onChange) onChange(rec);
      };
      sel.addEventListener('change', function(){
        if(sel.value === 'o:'){ otherRow.hidden = false; other.focus(); return; }
        otherRow.hidden = true;
        if(sel.value) done(sel.value);
      });
      add.addEventListener('click', function(){ if(other.value.trim()) done('o:' + other.value.trim()); });
      other.addEventListener('keydown', function(e){ if(e.key === 'Enter' && other.value.trim()){ e.preventDefault(); done('o:' + other.value.trim()); } });
      if(withLater){
        const later = el('button', 'ghost wo184-later', 'Leave for later');
        later.type = 'button';
        later.addEventListener('click', function(){ api.skipped.add(key(school, line)); if(onChange) onChange(null); });
        box.appendChild(later);
      }
      return box;
    };
    // Where the rest of the outfit went, from unit 18.3's receipt and the School's Belongings lines.
    api.placed = function(school){
      const r = OP183.receipt();
      const lines = r && r.school === school ? r.lines : [];
      const weapons = [], armour = [];
      let koku = 0, zeni = 0;
      lines.forEach(function(x){
        (x.weapons || []).forEach(function(w){ weapons.push(w.name); });
        if(x.armour) armour.push(x.armour.name);
        koku += x.koku || 0; zeni += x.zeni || 0;
      });
      const items = OP183.rows(school).map(function(tr){
        const q = tr.querySelector('.eq-qty');
        const n = OP183.rowName(tr);
        return OR181.read(n).kind === 'choice' ? '' : n + (q && Number(q.value) > 1 ? ' × ' + q.value : '');
      }).filter(Boolean);
      const out = [];
      if(weapons.length) out.push(['Weapons you own', weapons.join(', ')]);
      if(armour.length) out.push(['Armour you own', armour.join(', ')]);
      if(koku) out.push(['Koku', String(koku)]);
      if(zeni) out.push(['Zeni', String(zeni)]);
      if(items.length) out.push(['Belongings', items.join(', ')]);
      return out;
    };
    api.list = function(pairs){
      const ul = el('ul', 'wo184-list');
      pairs.forEach(function(p){
        const li = el('li');
        li.appendChild(el('strong', '', p[0] + ': '));
        li.appendChild(document.createTextNode(p[1]));
        ul.appendChild(li);
      });
      return ul;
    };
    api.step = {
      id: 'outfit', title: 'Outfit',
      intro: 'What your School gives you. Choose what the outfit leaves to you; the rest is already on your sheet.',
      render: function(body){
        const school = api.school();
        if(!school){ body.appendChild(el('p', 'cw112-note', 'Choose a School first: its outfit comes with it.')); return; }
        const entry = api.entry(school);
        if(entry && !String(entry.outfit || '').trim()){
          body.appendChild(el('p', 'cw112-note', 'Your School’s book gives it no outfit, so there is nothing to choose or place.'));
          return;
        }
        if(typeof CW1122 === 'object' && CW1122 && typeof CW1122.openBox === 'function') CW1122.openBox(body, 'outfit');
        const open = api.open(school);
        if(open.length){
          body.appendChild(el('h3', 'cw112-sub', 'To choose'));
          open.forEach(function(tr){
            const line = OP183.rowName(tr);
            if(api.skipped.has(key(school, line))){
              const box = el('div', 'cw1121-slot wo184-slot wo184-left');
              box.dataset.line = line;
              box.appendChild(el('span', 'cw1121-slot-label', line));
              box.appendChild(el('p', 'cw112-note', 'Left for later: the character check on Identity reminds you.'));
              const again = el('button', 'ghost wo184-again', 'Choose now');
              again.type = 'button';
              again.addEventListener('click', function(){ api.skipped.delete(key(school, line)); CW112.render(); });
              box.appendChild(again);
              body.appendChild(box);
            } else body.appendChild(api.slot(tr, school, function(){ CW112.render(); }, true));
          });
        } else body.appendChild(el('p', 'cw112-done', 'Nothing to choose: your whole outfit is on your sheet.'));
        const placed = api.placed(school);
        if(placed.length){
          body.appendChild(el('h3', 'cw112-sub', 'Already on your sheet'));
          body.appendChild(api.list(placed));
          body.appendChild(el('p', 'cw112-note', 'Nothing is equipped yet: choose what you hold and wear on the Equipment page.'));
        }
      },
      check: function(){ return ''; }
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      const steps = CW112.steps;
      const review = steps.findIndex(function(s){ return s.id === 'review'; });
      steps.splice(review < 0 ? steps.length : review, 0, api.step);
      if(typeof CW1122 === 'object' && CW1122 && typeof CW1122.openFor === 'function'){
        const previousOpenFor = CW1122.openFor;
        CW1122.openFor = function(id){
          if(id === 'outfit') return api.openLines(api.school(), false);
          return previousOpenFor.apply(this, arguments);
        };
        if(typeof CW1122.allOpen === 'function'){
          const previousAllOpen = CW1122.allOpen;
          CW1122.allOpen = function(){
            const out = previousAllOpen.apply(this, arguments);
            api.openLines(api.school(), true).forEach(function(t){ out.push({step: api.step.title, text: t}); });
            return out;
          };
        }
      }
      if(typeof CW112.start === 'function'){
        const previousStart = CW112.start;
        CW112.start = function(){ api.skipped.clear(); return previousStart.apply(this, arguments); };
      }
      document.body.classList.add('wo184-on');
      api.installed = true;
      return true;
    };
    return api;
  })();

  if(WIZARD_OUTFIT_ENABLED) WO184.install();
  // ============ END PART H PHASE 18.4 WO184 ============
