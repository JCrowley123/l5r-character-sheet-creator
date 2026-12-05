  // ============ PART H PHASE 15.2.17.1 — CLANS OR FAMILIES ============
  // Phase 15, Release 15b, unit B08.1, as the owner answered group 4's board on 5 December 2026: card "b08clans" (Clans &
  // Families can show All, Clans or Families, Approve), with card "b08keep" (filters still combine, count and clear as
  // they do today, Approve). Search's Clans & Families list holds the Clans and the Families together. Three buttons at
  // the start of its filters, All, Clans and Families, each with the number it would show, choose which; it opens on
  // All. The Clan filter still narrows the list, and the buttons' numbers follow it (and the typed text). "Clear
  // filters" goes back to All. The choice is one more of the list's filters (Phase 14.1 holds it, as "kind"), so it
  // lasts as long as they do.
  const CLANS_OR_FAMILIES_ENABLED = true;

  const CF171 = (function(){
    const api = { installed: false };
    const ALL = 1000000;
    // The kinds, by Search's own record type, with the button's word.
    api.KINDS = [['', 'All'], ['Clan', 'Clans'], ['Family', 'Families']];

    api.enabled = function(){
      return CLANS_OR_FAMILIES_ENABLED && typeof FACETS141 === 'object' && !!FACETS141 && FACETS141.enabled() &&
        typeof FACETPAGE141 === 'object' && !!FACETPAGE141 && FACETPAGE141.enabled() &&
        typeof SEARCHPAGE14 === 'object' && !!SEARCHPAGE14 && SEARCHPAGE14.enabled();
    };
    function kinds(filters){
      const v = filters ? filters.kind : null;
      const list = (Array.isArray(v) ? v : v == null || v === '' ? [] : [v]).map(String);
      return list.filter(function(k){ return k === 'Clan' || k === 'Family'; });
    }
    function without(filters, id){
      const out = {};
      Object.keys(filters || {}).forEach(function(k){ if(k !== id && k !== 'kind') out[k] = filters[k]; });
      return out;
    }

    // How many entries each kind would show, with the list's other filters and text: [all, Clans, Families].
    let base = null;
    api.counts = function(text, filters){
      const res = base.call(FACETS141, { text: text, category: 'clans', filters: without(filters, 'kind'), limit: ALL });
      const n = { '': res.total, Clan: 0, Family: 0 };
      res.results.forEach(function(r){ if(r.type in n) n[r.type]++; });
      return n;
    };

    // The data: Clans & Families' answer with a kind chosen keeps only that kind, and each Clan option counts the entries
    // it would leave within it (Phase 14.1's own rule: the other filters kept, its own set aside).
    function query(options){
      const o = options || {};
      const k = o.category === 'clans' ? kinds(o.filters) : [];
      if(!k.length) return base.apply(this, arguments);
      const keep = function(r){ return k.indexOf(r.type) >= 0; };
      const offset = Math.max(0, o.offset | 0), limit = o.limit == null ? 50 : Math.max(0, o.limit | 0);
      const others = without(o.filters, 'kind');
      const all = base.call(this, Object.assign({}, o, { filters: others, offset: 0, limit: ALL }));
      const hits = all.results.filter(keep);
      const facets = all.facets.map(function(f){
        return Object.assign({}, f, { options: f.options.map(function(opt){
          const only = {}; only[f.id] = [opt.value];
          const res = base.call(FACETS141, { text: o.text, category: 'clans', filters: Object.assign(without(others, f.id), only), limit: ALL });
          return Object.assign({}, opt, { count: res.results.filter(keep).length });
        }) });
      });
      return Object.assign({}, all, { total: hits.length, offset: offset, results: hits.slice(offset, offset + limit),
        facets: facets, filters: Object.assign({}, all.filters, { kind: k }) });
    }

    function row(){ return document.getElementById('s141Bar'); }
    function build(r){
      let seg = r.querySelector('.cf171-seg');
      if(!seg){
        seg = document.createElement('div');
        seg.id = 'cf171Seg';
        seg.className = 'cf171-seg';
        seg.setAttribute('role', 'group');
        seg.setAttribute('aria-label', 'Show');
        const select = r.querySelector('select');
        api.KINDS.forEach(function(kind){
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'cf171-kind';
          b.dataset.cf171 = kind[0] || 'all';
          // The buttons take the selects' font (a select has none of the sheet's), as the filters beside them.
          if(select) b.style.fontFamily = getComputedStyle(select).fontFamily;
          b.addEventListener('click', function(){ FACETPAGE141.set('kind', kind[0]); });
          seg.appendChild(b);
        });
      }
      if(r.firstChild !== seg) r.insertBefore(seg, r.firstChild);
      return seg;
    }

    // After every draw of Search's page (outermost, after Phase 14.1 has drawn its row).
    api.sync = function(){
      const r = row(), st = SEARCHPAGE14.state();
      if(!r || r.hidden || st.detailId || st.category !== 'clans') return false;
      const seg = build(r), filters = FACETPAGE141.filters(), chosen = kinds(filters)[0] || '', n = api.counts(st.text, filters);
      [].forEach.call(seg.children, function(b, i){
        const kind = api.KINDS[i], text = kind[1] + ' (' + n[kind[0]] + ')';
        if(b.textContent !== text) b.textContent = text;
        b.setAttribute('aria-pressed', kind[0] === chosen ? 'true' : 'false');
      });
      return true;
    };

    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      // Data hook: Clans & Families' answer reads the chosen kind.
      base = FACETS141.query;
      FACETS141.query = query;
      // UI hook: outermost, so Phase 14.1's row is drawn (or rebuilt) before the buttons are kept in it.
      const previous = SEARCHPAGE14.render;
      SEARCHPAGE14.render = function(){
        const out = previous.apply(this, arguments);
        try { api.sync(); } catch(e){}
        return out;
      };
      api.installed = true;
      try { api.sync(); } catch(e){}
      return true;
    };
    return api;
  })();
  if(CLANS_OR_FAMILIES_ENABLED) CF171.install();
  // ============ END PART H PHASE 15.2.17.1 CF171 ============
