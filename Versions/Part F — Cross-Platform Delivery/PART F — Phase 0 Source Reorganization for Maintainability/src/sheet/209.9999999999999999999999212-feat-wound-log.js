  // ============ PART H PHASE 17.12 — THE WOUND LOG ============
  // Phase 17 (step 3 after Phase 15, the Combat tab: actions and wounds), release 17b, unit 17.12, approved by the owner
  // on 12 December 2026 (the step 3 board, round 1 cards 14 and 15, with the owner's change to card 15): in the Combat
  // page's Wounds section, unit 17.11's Take damage and Heal buttons replace the slider, and each change to your Wounds
  // is a line: the round (in a fight), what was taken or healed and how it was worked out, and the Wound level it left.
  //   Undo takes back the latest entry only (WD1711.revert: its Wounds, and a Void Point it spent). "Adjust total" (a
  //   link) opens the sheet's own −, slider, number box and + for a correction; pressing Done logs it as one entry.
  //   The log clears itself when you are back to no Wounds: it then keeps only the line that brought you there (so Undo
  //   still covers the latest entry), and your next Wound starts a new log. It keeps no more than the 10 latest entries
  //   (the owner's cap). Opening another character, or a new one, starts with an empty log; unit 17.14 keeps it in the save.
  // DEPENDS ON unit 17.11 (WD1711: its changes, revert and listeners). Without it this unit installs nothing.
  const WOUND_LOG_ENABLED = true;

  const WL1712 = (function(){
    const api = {installed: false, entries: [], MAX: 10, box: null, adjusting: null, renders: 0};
    const $ = function(id){ return document.getElementById(id); };
    api.enabled = function(){
      return WOUND_LOG_ENABLED === true && typeof WD1711 === 'object' && !!WD1711 && WD1711.installed === true &&
        !!document.querySelector('.wound-section .wound-controls');
    };
    const keep = function(e){
      const out = {kind: e.kind, text: String(e.text || ''), before: e.before, after: e.after, level: e.level, round: e.round || 0};
      if(e.void){ out.void = true; out.voidRound = e.voidRound || 0; }
      if(e.restore) out.restore = e.restore;
      return out;
    };
    api.latest = function(){ return api.entries.length ? api.entries[api.entries.length - 1] : null; };
    api.add = function(e){
      const entry = keep(e);
      if(entry.before === 0) api.entries = [];
      api.entries.push(entry);
      if(entry.after === 0) api.entries = [entry];
      while(api.entries.length > api.MAX) api.entries.shift();
      api.render();
      return entry;
    };
    // WD1711 hands every change here; an undo of the latest entry takes it off the log.
    api.listen = function(e){
      if(!e) return;
      if(e.kind === 'undo'){
        let i = api.entries.indexOf(e.of);
        if(i < 0 && e.of){
          const o = e.of, last = api.latest();
          if(last && last.kind === o.kind && last.before === o.before && last.after === o.after && last.text === String(o.text || '')) i = api.entries.length - 1;
        }
        if(i >= 0) api.entries.splice(i, 1);
        api.render();
        return;
      }
      api.add(e);
    };
    api.undo = function(){
      const last = api.latest();
      if(!last) return false;
      api.commit();
      return WD1711.revert(last);
    };
    api.clear = function(){ api.entries = []; api.render(); };
    // For unit 17.14: a saved log, as it was.
    api.load = function(list){
      api.entries = Array.isArray(list) ? list.filter(function(e){ return e && typeof e === 'object' && Number.isFinite(e.before) && Number.isFinite(e.after); })
        .slice(-api.MAX).map(keep) : [];
      api.render();
    };
    api.line = function(e){ return (e.round ? 'Round ' + e.round + ' · ' : '') + e.text + ' → ' + e.level; };

    // ---- Adjust total: the sheet's own controls, logged as one entry on Done ----
    api.adjust = function(open){
      const section = document.querySelector('.wound-section');
      if(open && api.adjusting === null){
        api.adjusting = WD1711.taken();
        section.classList.add('wl1712-adjusting');
      } else if(!open && api.adjusting !== null){
        api.commit();
        api.adjusting = null;
        section.classList.remove('wl1712-adjusting');
      }
      api.render();
      return api.adjusting !== null;
    };
    api.commit = function(){
      if(api.adjusting === null) return null;
      const was = api.adjusting, now = WD1711.taken();
      api.adjusting = now;
      if(now === was) return null;
      return WD1711.record({kind: 'adjust', before: was, after: now, text: 'total set to ' + now + ' (was ' + was + ')'});
    };

    // ---- Drawing ----
    const el = function(tag, cls, text){ const e = document.createElement(tag); if(cls) e.className = cls; if(text !== undefined) e.textContent = text; return e; };
    api.build = function(){
      const box = el('div', 'wl1712-box print-hide');
      box.id = 'wl1712Log';
      const head = el('div', 'wl1712-grp', 'Wound log');
      const em = el('em');
      const link = el('button', 'wl1712-link'); link.type = 'button'; link.id = 'wl1712Adjust';
      link.addEventListener('click', function(){ api.adjust(api.adjusting === null); });
      em.appendChild(link);
      head.appendChild(em);
      const rows = el('div', 'wl1712-rows');
      const note = el('p', 'wl1712-note');
      box.append(head, rows, note);
      const after = $('wd1711Buttons');
      if(after) after.after(box); else document.querySelector('.wound-section').appendChild(box);
      api.box = box;
    };
    api.render = function(){
      if(!api.box) return;
      const link = $('wl1712Adjust');
      const text = api.adjusting === null ? 'Adjust total' : 'Done';
      if(link.textContent !== text) link.textContent = text;
      link.setAttribute('aria-expanded', api.adjusting === null ? 'false' : 'true');
      const rows = api.box.querySelector('.wl1712-rows');
      rows.textContent = '';
      const list = api.entries.slice().reverse();
      list.forEach(function(e, i){
        const row = el('div', 'wl1712-row');
        row.appendChild(el('span', 'wl1712-t', api.line(e)));
        if(i === 0){
          const b = el('button', 'ghost wl1712-undo', 'Undo'); b.type = 'button'; b.id = 'wl1712Undo';
          b.setAttribute('aria-label', 'Undo: ' + api.line(e));
          b.addEventListener('click', function(){ api.undo(); });
          row.appendChild(b);
        }
        rows.appendChild(row);
      });
      const note = api.box.querySelector('.wl1712-note');
      note.textContent = !list.length ? 'No Wounds logged yet.' : list.length > 1 ? 'Only the latest entry can be undone.' : '';
      note.hidden = list.length === 1;
      api.renders++;
    };

    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      api.build();
      document.body.classList.add('wl1712-on');
      api.installed = true;
      WD1711.listeners.push(api.listen);
      // A correction still open is logged before the window makes another change.
      const previousOpen = WD1711.open;
      WD1711.open = function(){ api.commit(); return previousOpen.apply(this, arguments); };
      api.render();
      return true;
    };
    return api;
  })();

  if(WOUND_LOG_ENABLED && WL1712.install()){
    // Another character, or a new one, starts with an empty log (unit 17.14 then puts a kept log back).
    const wl1712Fresh = function(previous){
      return function(){
        const result = previous.apply(this, arguments);
        if(result !== false){ WL1712.adjusting = null; const s = document.querySelector('.wound-section'); if(s) s.classList.remove('wl1712-adjusting'); WL1712.clear(); }
        return result;
      };
    };
    if(typeof applyData === 'function') applyData = wl1712Fresh(applyData);
    if(typeof resetToBaseline === 'function') resetToBaseline = wl1712Fresh(resetToBaseline);
  }
  // ============ END PART H PHASE 17.12 WL1712 ============
