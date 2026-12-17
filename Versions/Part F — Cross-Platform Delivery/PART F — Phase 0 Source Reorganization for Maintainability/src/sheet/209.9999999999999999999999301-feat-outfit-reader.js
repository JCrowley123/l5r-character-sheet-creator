  // ============ PART H PHASE 18.1 — THE OUTFIT READER ============
  // Phase 18 (step 3.5 after Phase 15, starting equipment), unit 18.1, from the owner's answers to the step 3.5 board
  // (17 December 2026, cards 7 and 9 to 12, 14): one reader turns a School's outfit into what it holds.
  //   A line is a weapon (or two), armour, koku, zeni, a choice, or a belonging. The readings the owner chose:
  //   a Daisho is a Katana and a Wakizashi; "Knife" is a Tanto; "Bow" is a Yumi, and its "20 arrows" are counted as
  //   Willow Leaf arrows; a count ("ten nage-yari", "6 Shuriken") is one weapon with the count in its Notes; a pair
  //   ("pair of jo", "2 Knives") is two weapons; "spear (magari-yari)" is a Yari named Magari-yari; Ashigaru Armor is
  //   +3 Armor TN, Reduction 1 and Riding Armor +4, Reduction 4 (Core p.198).
  //   A choice is "X or Y", a kind ("any Spear", "Heavy Weapon or Polearm"), "any 1 weapon" (every weapon of the
  //   + Add Weapon list but Unarmed, by Skill, and "Something else…"), or "any 2 weapons" (two such picks).
  // Nothing here changes the sheet: it reads. Unit 18.3 puts what it reads where it belongs.
  const OUTFIT_READER_ENABLED = true;

  const OR181 = (function(){
    const api = {installed: false};
    api.NOTE = 'Starting outfit';
    // The book's numbers for the four armours an outfit names (Core p.198). Light and Heavy match unit 17.7's types.
    api.ARMOUR = {
      Light: {tn: 5, red: 3}, Heavy: {tn: 10, red: 5}, Ashigaru: {tn: 3, red: 1}, Riding: {tn: 4, red: 4}
    };
    api.ARROW = 'Willow Leaf';
    const WORDS = {one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twenty: 20};
    // Kinds of weapon an outfit names, to the + Add Weapon list's Skills.
    const KINDS = [
      [/^heavy( weapons?)?$/i, 'Heavy Weapons'], [/^polearms?$/i, 'Polearms'], [/^spears?$/i, 'Spears']
    ];
    api.enabled = function(){
      return OUTFIT_READER_ENABLED === true && typeof WEAPON_LIBRARY !== 'undefined' && Array.isArray(WEAPON_LIBRARY);
    };
    const clean = function(s){ return String(s || '').replace(/\s+/g, ' ').trim(); };
    const low = function(s){ return clean(s).toLowerCase(); };
    const lib = function(name){
      const n = low(name);
      return WEAPON_LIBRARY.find(function(w){ return low(w.name) === n; }) || null;
    };
    api.weaponLib = lib;
    // Commas outside brackets split a School's outfit into lines.
    api.split = function(outfit){
      const out = [];
      let depth = 0, cur = '';
      String(outfit || '').split('').forEach(function(ch){
        if(ch === '(') depth++;
        if(ch === ')') depth = Math.max(0, depth - 1);
        if(ch === ',' && depth === 0){ if(clean(cur)) out.push(clean(cur)); cur = ''; }
        else cur += ch;
      });
      if(clean(cur)) out.push(clean(cur));
      return out;
    };
    const count = function(s){
      const m = /^(\d+|one|two|three|four|five|six|seven|eight|nine|ten|twenty)\s+(.+)$/i.exec(clean(s));
      if(!m) return null;
      const n = /^\d+$/.test(m[1]) ? parseInt(m[1], 10) : WORDS[m[1].toLowerCase()];
      return {n: n, rest: m[2]};
    };
    const weapon = function(name, notes, label){
      const w = lib(name);
      return w ? {key: w.name, name: label || w.name, notes: notes || ''} : null;
    };
    // One weapon name as an outfit writes it, to the library's.
    const named = function(s){
      s = clean(s);
      if(/^knife$|^knives$/i.test(s)) return 'Tanto';
      if(/^bows?$/i.test(s)) return 'Yumi';
      if(/^war fans?$/i.test(s)) return 'War Fan (Tessen)';
      const w = lib(s) || (/s$/i.test(s) ? lib(s.slice(0, -1)) : null);
      return w ? w.name : '';
    };
    // A line that is one weapon, a pair, a count, a Daisho or a bow with arrows: {weapons:[...], arrows:n} or null.
    api.weapons = function(line){
      let s = clean(line);
      if(/^daisho$/i.test(s)) return {weapons: [weapon('Katana'), weapon('Wakizashi')], arrows: 0};
      if(/^spear \(magari-yari\)$/i.test(s)) return {weapons: [weapon('Yari', '', 'Magari-yari')], arrows: 0};
      let arrows = 0;
      const bow = /^bow\s*(?:\(?\s*(?:with|and)\s+(\d+|twenty)\s+arrows\s*\)?)?$/i.exec(s);
      if(bow){
        if(bow[1]) arrows = /^\d+$/.test(bow[1]) ? parseInt(bow[1], 10) : WORDS[bow[1].toLowerCase()];
        return {weapons: [weapon('Yumi')], arrows: arrows};
      }
      const pair = /^(?:a\s+)?pair of\s+(.+)$/i.exec(s);
      if(pair){
        const n = named(pair[1]);
        return n ? {weapons: [weapon(n), weapon(n)], arrows: 0} : null;
      }
      const c = count(s);
      if(c){
        const n = named(c.rest);
        if(!n) return null;
        if(c.n === 2 && /knives|knife/i.test(c.rest)) return {weapons: [weapon(n), weapon(n)], arrows: 0};
        if(c.n === 1) return {weapons: [weapon(n)], arrows: 0};
        return {weapons: [weapon(n, c.n + ' carried')], arrows: 0};
      }
      const n = named(s);
      return n ? {weapons: [weapon(n)], arrows: 0} : null;
    };
    const armourName = function(type){ return type + ' Armor'; };
    api.armour = function(type){
      const t = api.ARMOUR[type];
      return t ? {name: armourName(type), type: type, tn: t.tn, red: t.red} : null;
    };
    const titled = function(w){ return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); };
    const kindOf = function(s){
      s = clean(s).replace(/^(?:any\s+)?(?:one\s+|1\s+)?(?:other\s+)?/i, '');
      for(let i = 0; i < KINDS.length; i++) if(KINDS[i][0].test(s)) return KINDS[i][1];
      return '';
    };
    // A choice: {count, skills (null: every weapon; [] none), other (Something else…), fixed: [{label, weapons, arrows}]}.
    const choice = function(n, skills, other, fixed){ return {count: n, skills: skills, other: !!other, fixed: fixed || []}; };
    const option = function(label, read){ return {label: label, weapons: read.weapons, arrows: read.arrows || 0}; };
    api.choice = function(line){
      const s = clean(line).replace(/\s*\(\d of \d\)$/, '');
      if(/^any (1|one) weapon$/i.test(s)) return choice(1, null, true);
      let m = /^any (?:1|one) weapon \((?:or )?(?:2|two|pair of) knives\)$/i.exec(s);
      if(m) return choice(1, null, true, [option('Two Knives (Tanto)', api.weapons('pair of Knives'))]);
      if(/^any (2|two) weapons$|^two other weapons$/i.test(s)) return choice(2, null, true);
      // "any Spear", "any one spear or polearm", "any Heavy Weapon or Polearm", "any Heavy or Polearm"
      m = /^any\s+(.+)$/i.exec(s);
      if(m){
        const kinds = m[1].split(/\s+or\s+/i).map(kindOf);
        if(kinds.length && kinds.every(Boolean)) return choice(1, kinds, false);
      }
      // "X or Y" and "X (or Y)": each side is a kind, a weapon (or two), or a bow with arrows.
      const alt = /^(.+?)\s*\(or\s+(.+)\)$/i.exec(s) || /^(.+?)\s+or\s+(.+)$/i.exec(s);
      if(!alt || /armou?r/i.test(s)) return null;
      const sides = [alt[1], alt[2]];
      const c = count(sides[0]);
      if(c && !count(sides[1])) sides[1] = c.n + ' ' + sides[1];
      const skills = [], fixed = [];
      for(let i = 0; i < sides.length; i++){
        const k = kindOf(sides[i]);
        if(k){ skills.push(k); continue; }
        const r = api.weapons(sides[i]);
        if(!r) return null;
        fixed.push(option(r.weapons.length === 2 && r.weapons[0].key === r.weapons[1].key ? 'Two ' + r.weapons[0].name + (r.weapons[0].name === 'Tanto' ? ' (Knives)' : '') :
          r.weapons.map(function(w){ return w.name; }).join(' and ') + (r.arrows ? ' with ' + r.arrows + ' arrows' : '') +
          (r.weapons[0].notes ? ' (' + r.weapons[0].notes + ')' : ''), r));
      }
      return choice(1, skills.length ? skills : [], false, fixed);
    };
    // One line: {line, kind: 'koku'|'zeni'|'weapons'|'armour'|'choice'|'item', ...}.
    api.read = function(line){
      const s = clean(line);
      const out = {line: s, kind: 'item'};
      if(!s) return out;
      let m = /^(\d+(?:\.\d+)?)\s*koku$/i.exec(s);
      if(m) return Object.assign(out, {kind: 'koku', n: Number(m[1])});
      m = /^(\d+)\s*zeni$/i.exec(s);
      if(m) return Object.assign(out, {kind: 'zeni', n: Number(m[1])});
      if(/\barmou?r\b/i.test(s)){
        const types = (s.match(/\b(light|heavy|ashigaru|riding)\b/gi) || []).map(titled);
        if(types.length === 1) return Object.assign(out, {kind: 'armour', armour: api.armour(types[0])});
        if(types.length > 1){
          return Object.assign(out, {kind: 'choice', choice: choice(1, [], false, types.map(function(t){
            return {label: armourName(t), weapons: [], arrows: 0, armour: api.armour(t)};
          }))});
        }
        return out;
      }
      const c = api.choice(s);
      if(c) return Object.assign(out, {kind: 'choice', choice: c});
      const w = api.weapons(s);
      if(w) return Object.assign(out, {kind: 'weapons', weapons: w.weapons, arrows: w.arrows});
      return out;
    };
    api.readOutfit = function(outfit){ return api.split(outfit).map(api.read); };
    // The weapons a choice offers, by Skill in the + Add Weapon list's order: [{skill, weapons:[name]}].
    api.pool = function(ch){
      if(!ch || (Array.isArray(ch.skills) && !ch.skills.length)) return [];
      const order = (typeof WEAPON_SKILL_ORDER !== 'undefined' && Array.isArray(WEAPON_SKILL_ORDER)) ? WEAPON_SKILL_ORDER.slice() : [];
      WEAPON_LIBRARY.forEach(function(w){ if(order.indexOf(w.skill) < 0) order.push(w.skill); });
      return order.filter(function(skill){ return !ch.skills || ch.skills.indexOf(skill) >= 0; }).map(function(skill){
        return {skill: skill, weapons: WEAPON_LIBRARY.filter(function(w){ return w.skill === skill && !/^unarmed$/i.test(w.name); })
          .map(function(w){ return w.name; })};
      }).filter(function(g){ return g.weapons.length; });
    };
    // What one pick gives: 'f:<i>' a fixed option, 'w:<name>' a weapon from the pool, 'o:<text>' something else.
    api.pick = function(ch, value){
      value = String(value || '');
      if(value.indexOf('f:') === 0){
        const f = ch.fixed[parseInt(value.slice(2), 10)];
        return f ? {weapons: f.weapons.slice(), arrows: f.arrows || 0, armour: f.armour || null, label: f.label} : null;
      }
      if(value.indexOf('w:') === 0){
        const w = weapon(value.slice(2));
        const ok = w && api.pool(ch).some(function(g){ return g.weapons.indexOf(w.key) >= 0; });
        return ok ? {weapons: [w], arrows: 0, armour: null, label: w.name} : null;
      }
      if(value.indexOf('o:') === 0 && ch.other){
        const name = clean(value.slice(2));
        if(!name) return null;
        const w = lib(name);
        return {weapons: [w ? {key: w.name, name: w.name, notes: ''} : {key: '', name: name, notes: ''}], arrows: 0, armour: null, label: name};
      }
      return null;
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      api.installed = true;
      return true;
    };
    return api;
  })();

  if(OUTFIT_READER_ENABLED) OR181.install();
  // ============ END PART H PHASE 18.1 OR181 ============
