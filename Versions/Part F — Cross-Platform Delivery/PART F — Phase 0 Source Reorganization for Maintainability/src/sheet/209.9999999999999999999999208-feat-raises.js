  // ============ PART H PHASE 17.8 — RAISES IN THE ROLL WINDOW ============
  // Phase 17 (step 3 after Phase 15, the Combat tab), unit 17.8, approved by the owner on 12 December 2026 (the step 3
  // board, round 1 card 9): before a weapon attack, the roll window offers the manoeuvres a Raise buys.
  //   Knockdown 2 (4 against four legs), Feint 2, Called Shot 1 to 4 (limb, hand or foot, head, eye), Increased Damage
  //   1 or more (+1k0 each), Disarm 3, Extra Attack 5 (Core pp.89-90, as the step 1 rules read records them). At most
  //   your Void Ring in Raises; one that does not fit is greyed with the reason. Guard is a Simple action in the
  //   Actions card, not a Raise.
  //   Each Raise adds 5 to the TN, so by the TN-reporting convention (Feature 4.5.9, Part I) the result shows -5 for
  //   each one called. The called Raises are kept on the attack's roll context (context.raises178, and RA178.last),
  //   which unit 17.9 reads for Hit and damage and the duel (FT-53) will read later. Free Raises from Techniques are
  //   step 6's.
  //   Built as a provider of Feature 4.5.15's (Part I) declaration registry: it adds nothing to the roll window's own
  //   code. Its options are drawn as their own section (the registry's plain list is told not to show them), with the
  //   registry's own data-rd4515-key inputs, so the registry arms, disarms, resets and routes them to the dice.
  // DEPENDS ON Feature 4.5.15 (Part I), the declaration registry. Without it this unit installs nothing.
  const RAISES_ENABLED = true;

  const RA178 = (function(){
    const api = {installed: false, hiding: false, last: null, ID: 'raises'};
    api.MOVES = [
      {id: 'knockdown', name: 'Knockdown', fx: 'If it hits: normal damage, then a contested Strength roll; if you win they fall Prone',
        seg: [{key: 'knockdown', label: 'Two legs', cost: 2}, {key: 'knockdown4', label: 'Four legs', cost: 4}]},
      {id: 'feint', name: 'Feint', fx: 'If it hits, half of what you beat the TN by is added to damage (at most Insight Rank × 5)',
        seg: [{key: 'feint', label: '', cost: 2}]},
      {id: 'called', name: 'Called Shot', fx: 'Aim at one part of the body; the GM decides any effect',
        seg: [{key: 'called-1', label: 'Limb', part: 'a limb', cost: 1}, {key: 'called-2', label: 'Hand or foot', part: 'a hand or foot', cost: 2},
              {key: 'called-3', label: 'Head', part: 'the head', cost: 3}, {key: 'called-4', label: 'Eye', part: 'an eye', cost: 4}]},
      {id: 'damage', name: 'Increased Damage', fx: '+1k0 damage for each Raise', seg: []},
      {id: 'disarm', name: 'Disarm', fx: 'Deals 2k1, then a contested Strength roll; if you win they drop their weapon',
        seg: [{key: 'disarm', label: '', cost: 3}]},
      {id: 'extra', name: 'Extra Attack', fx: 'If it hits, you may make another attack at once',
        seg: [{key: 'extra', label: '', cost: 5}]}
    ];
    api.voidRing = function(){
      const e = document.getElementById('ring_void');
      const n = parseInt(e && e.value, 10);
      return Number.isFinite(n) && n > 0 ? n : 0;
    };
    api.applies = function(context){
      return !!context && typeof ROLL_KINDS === 'object' && !!ROLL_KINDS && context.kind === ROLL_KINDS.ATTACK && !!context.weaponEntry;
    };
    // Every option's key and cost for this roll; Increased Damage offers 1 up to the Void Ring.
    api.options = function(){
      const out = [];
      api.MOVES.forEach(function(m){
        const seg = m.id === 'damage' ? Array.from({length: Math.max(1, api.voidRing())}, function(_, i){
          return {key: 'damage-' + (i + 1), label: '+' + (i + 1) + 'k0', cost: i + 1};
        }) : m.seg;
        seg.forEach(function(s){ out.push({move: m, key: s.key, label: s.label, cost: s.cost, part: s.part}); });
      });
      return out;
    };
    api.cost = function(key){
      const o = api.options().find(function(x){ return x.key === key; });
      return o ? o.cost : 0;
    };
    // A move is one choice: picking another of its segments replaces the first.
    api.moveOf = function(key){ const o = api.options().find(function(x){ return x.key === key; }); return o ? o.move.id : ''; };
    api.armedKeys = function(context){
      if(typeof RD4515 !== 'object' || !RD4515) return [];
      return RD4515.armed(context).filter(function(k){ return k.indexOf(api.ID + ':') === 0; }).map(function(k){ return k.slice(api.ID.length + 1); });
    };
    // What was called, for the result (17.9) and the duel.
    api.summary = function(keys){
      const opts = api.options();
      const s = {total: 0, names: [], keys: keys.slice(), knockdown: 0, feint: false, called: '', damage: 0, disarm: false, extra: false};
      keys.forEach(function(k){
        const o = opts.find(function(x){ return x.key === k; });
        if(!o) return;
        s.total += o.cost;
        const id = o.move.id;
        if(id === 'knockdown'){ s.knockdown = o.cost; s.names.push(o.cost === 4 ? 'Knockdown, four legs' : 'Knockdown'); }
        else if(id === 'feint'){ s.feint = true; s.names.push('Feint'); }
        else if(id === 'called'){ s.called = o.part; s.names.push('Called Shot, ' + o.label.toLowerCase()); }
        else if(id === 'damage'){ s.damage = o.cost; s.names.push('Increased Damage +' + o.cost + 'k0'); }
        else if(id === 'disarm'){ s.disarm = true; s.names.push('Disarm'); }
        else if(id === 'extra'){ s.extra = true; s.names.push('Extra Attack'); }
      });
      return s;
    };

    api.provider = {
      label: 'Raises',
      offers: function(context){
        if(api.hiding || !api.applies(context)) return [];
        return api.options().map(function(o){ return {key: o.key, label: o.move.name + (o.label ? ' ' + o.label : '')}; });
      },
      modifiers: function(context, keys){
        const s = api.summary(keys);
        if(!s.total) return [];
        context.raises178 = s;
        api.last = {context: context, raises: s};
        return [{label: s.total + (s.total === 1 ? ' Raise' : ' Raises') + ' called', totalDelta: -5 * s.total,
          note: s.names.join(', ') + ' (TN +' + (5 * s.total) + ')'}];
      }
    };

    // ---- The section in the roll window ----
    const esc = function(t){ return (typeof escHtml === 'function') ? escHtml(String(t)) : String(t).replace(/[&<>"]/g, function(c){ return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); };
    api.html = function(context){
      if(!api.applies(context) || typeof RD4515 !== 'object' || !RD4515) return '';
      const cap = api.voidRing();
      const armed = api.armedKeys(context);
      const used = armed.reduce(function(n, k){ return n + api.cost(k); }, 0);
      const opts = api.options();
      let h = '<div class="ra178-raises"><div class="ra178-head">Raises<em>' + used + ' of ' + cap + ' called · your Void Ring is ' + cap + '</em></div>';
      api.MOVES.forEach(function(m){
        const mine = opts.filter(function(o){ return o.move === m; });
        const held = armed.filter(function(k){ return api.moveOf(k) === m.id; });
        const others = used - held.reduce(function(n, k){ return n + api.cost(k); }, 0);
        const room = cap - others;
        const cheapest = Math.min.apply(null, mine.map(function(o){ return o.cost; }));
        const off = cheapest > room && !held.length;
        const why = off ? ' Needs ' + cheapest + (cheapest === 1 ? ' Raise' : ' Raises') + '; you can call ' + Math.max(0, room) + '.' : '';
        const single = mine.length === 1 && !mine[0].label;
        h += '<div class="ra178-mv' + (off ? ' ra178-off' : '') + (held.length ? ' ra178-on' : '') + '" data-move="' + m.id + '">';
        if(single){
          const o = mine[0];
          h += '<label class="ra178-one"><input type="checkbox" data-rd4515-key="' + api.ID + ':' + o.key + '"' + (held.length ? ' checked' : '') +
            (off ? ' disabled' : '') + '><span class="ra178-nm">' + esc(m.name) + '<small>' + esc(m.fx + '.' + why) + '</small></span>' +
            '<span class="ra178-cost">' + o.cost + '</span></label>';
        } else {
          const range = m.id === 'damage' ? '1+' : mine.map(function(o){ return o.cost; }).join('/');
          h += '<div class="ra178-one"><span class="ra178-nm">' + esc(m.name) + '<small>' + esc(m.fx + '.' + why) + '</small></span>' +
            '<span class="ra178-cost">' + range + '</span></div><div class="ra178-seg">';
          mine.forEach(function(o){
            const on = held.indexOf(o.key) !== -1;
            const no = !on && o.cost > room;
            h += '<label class="ra178-s' + (on ? ' ra178-son' : '') + (no ? ' ra178-sno' : '') + '"><input type="checkbox" data-rd4515-key="' + api.ID + ':' + o.key + '"' +
              (on ? ' checked' : '') + (no ? ' disabled' : '') + '><span>' + esc(o.label) + ' <b>' + o.cost + '</b></span></label>';
          });
          h += '</div>';
        }
        h += '</div>';
      });
      h += '<p class="ra178-note">' + (used ? 'The result will show −' + (5 * used) + ' for ' + used + (used === 1 ? ' Raise' : ' Raises') + '. ' :
        'Each Raise adds 5 to the TN; the result shows −5 for each. ') + 'Guard is a Simple action in the Actions card, not a Raise.</p></div>';
      return h;
    };

    api.install = function(){
      if(api.installed || RAISES_ENABLED !== true || typeof RD4515 !== 'object' || !RD4515 || !RD4515.enabled() ||
         typeof rd4515PreviewHtml !== 'function') return false;
      if(!RD4515.register(api.ID, api.provider)) return false;
      // The registry's plain list leaves these out; this section draws them, then the rest of the window follows.
      const previousList = RD4515.html;
      RD4515.html = function(context){
        api.hiding = true;
        try { return previousList.apply(this, arguments); } finally { api.hiding = false; }
      };
      const previousHtml = rd4515PreviewHtml;
      rd4515PreviewHtml = function(context){ return api.html(context) + (previousHtml(context) || ''); };
      // One choice per manoeuvre: before the registry arms a segment, the move's other segment is disarmed.
      const body = document.getElementById('rollPreviewBody');
      if(body) body.addEventListener('change', function(e){
        const t = e.target;
        const key = t && t.getAttribute ? t.getAttribute('data-rd4515-key') : null;
        if(!key || key.indexOf(api.ID + ':') !== 0 || !t.checked) return;
        const mine = key.slice(api.ID.length + 1), move = api.moveOf(mine);
        api.options().forEach(function(o){
          if(o.move.id === move && o.key !== mine) RD4515.toggle(api.ID + ':' + o.key, false);
        });
      }, true);
      document.body.classList.add('ra178-on');
      api.installed = true;
      return true;
    };
    return api;
  })();

  if(RAISES_ENABLED) RA178.install();
  // ============ END PART H PHASE 17.8 RA178 ============
