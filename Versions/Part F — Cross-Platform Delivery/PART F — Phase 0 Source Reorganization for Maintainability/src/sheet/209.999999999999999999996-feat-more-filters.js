  // ============ PART H PHASE 15.2.17 — MORE FILTERS ============
  // Phase 15, Release 15b, unit B08, as the owner answered group 4's board on 5 December 2026: card "b08cost" (Cost
  // moves into "More filters", Approve), card "b08item" (Weapon or Arrow becomes "Item type", in More filters, Approve)
  // and card "b08keep" (filters still combine, count and clear as they do today, Approve). Card "b08skill" was answered
  // "Keep Skill’s names as they are", so the Skill filter is not touched.
  // In four lists, one filter moves out of the first row into a box under it: Advantages' Cost, Disadvantages' Value,
  // Ancestors' Cost and Weapons' Type, which is renamed "Item type". In its place stands "More filters ▾", drawn like a
  // select; tapped, the box opens under the row ("▴") with the filter in it, the same select (moved, not copied) with
  // the same counts. While a filter in the box is on, the button says how many ("More filters · 1"). The box starts
  // closed in each list, and stays as it was while the list is redrawn. Phase 14.1's own row (#s141Bar) holds it all,
  // so it goes wherever that row goes (B07 moves it into Search's bar).
  const MORE_FILTERS_ENABLED = true;

  const MF17 = (function(){
    const api = { installed: false };
    // The filters that go into More filters, per list, by Phase 14.1's facet id.
    api.MORE = { advantages: ['cost'], disadvantages: ['cost'], ancestors: ['cost'], weapons: ['type'] };
    // A filter's new name, where it has one (its first option reads "<name>: any").
    api.NAMES = { weapons: { type: 'Item type' } };
    let open = false, place = null;

    api.enabled = function(){
      return MORE_FILTERS_ENABLED && typeof SEARCHPAGE14 === 'object' && !!SEARCHPAGE14 && SEARCHPAGE14.enabled() &&
        typeof FACETPAGE141 === 'object' && !!FACETPAGE141 && FACETPAGE141.enabled();
    };
    api.isOpen = function(){ return open; };
    function row(){ return document.getElementById('s141Bar'); }
    function category(){
      const st = SEARCHPAGE14.state();
      return st.detailId ? null : (st.category || null);
    }
    // How many of this list's More filters are on (Phase 14.1 holds the filters).
    function active(cat){
      let on = {};
      try { on = FACETPAGE141.filters(); } catch(e){}
      return (api.MORE[cat] || []).filter(function(id){ return !!on[id]; }).length;
    }

    function label(button, n){
      const text = button.querySelector('.mf17-text'), arrow = button.querySelector('.mf17-arrow');
      text.textContent = n ? 'More filters · ' + n : 'More filters';
      arrow.textContent = open ? ' ▴' : ' ▾';
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
      button.setAttribute('aria-label', n ? 'More filters, ' + n + ' on' : 'More filters');
      // Outlined like a select that is on while the box is shut, so a filter on in there is not missed.
      button.classList.toggle('mf17-on', !!n && !open);
    }

    api.toggle = function(){
      const r = row(), button = r && r.querySelector('.mf17-more'), box = r && r.querySelector('.mf17-box');
      if(!button || !box) return false;
      open = !open;
      box.hidden = !open;
      label(button, active(category()));
      return open;
    };

    // Phase 14.1 rebuilds its row when the list changes, which takes the button and the box with it: both come back here.
    function build(r, ids){
      let button = r.querySelector('.mf17-more'), box = r.querySelector('.mf17-box');
      if(!button){
        button = document.createElement('button');
        button.type = 'button';
        button.id = 'mf17More';
        button.className = 'mf17-more';
        button.dataset.mf17 = 'more';
        button.setAttribute('aria-controls', 'mf17Box');
        const text = document.createElement('span'), arrow = document.createElement('span');
        text.className = 'mf17-text';
        arrow.className = 'mf17-arrow';
        arrow.setAttribute('aria-hidden', 'true');
        button.appendChild(text);
        button.appendChild(arrow);
        button.addEventListener('click', function(){ api.toggle(); });
        box = document.createElement('div');
        box.id = 'mf17Box';
        box.className = 'mf17-box';
        box.setAttribute('role', 'group');
        box.setAttribute('aria-label', 'More filters');
        box.hidden = true;
        // In the first moved filter's place.
        const first = r.querySelector('select[data-facet="' + ids[0] + '"]');
        const at = first || r.querySelector('.s141-clear');
        r.insertBefore(button, at);
        r.insertBefore(box, at);
        // The selects take the device's own font (a select has none of the sheet's); the button takes theirs.
        const select = r.querySelector('select');
        if(select) button.style.fontFamily = getComputedStyle(select).fontFamily;
      }
      ids.forEach(function(id){
        const s = r.querySelector('select[data-facet="' + id + '"]');
        if(s && s.parentNode !== box) box.appendChild(s);
      });
      return { button: button, box: box };
    }

    function rename(r, cat){
      const names = api.NAMES[cat] || {};
      Object.keys(names).forEach(function(id){
        const s = r.querySelector('select[data-facet="' + id + '"]');
        if(!s) return;
        if(s.options[0] && s.options[0].textContent !== names[id] + ': any') s.options[0].textContent = names[id] + ': any';
        if(s.getAttribute('aria-label') !== names[id]) s.setAttribute('aria-label', names[id]);
      });
    }

    // After every draw of Search's page (outermost, after Phase 14.1 has drawn its row). The box shuts when the list
    // changes (another list, Search's start, a search across lists); an entry opened from the list and closed keeps it.
    api.sync = function(){
      const st = SEARCHPAGE14.state();
      if(!st.detailId && (st.category || null) !== place){ open = false; place = st.category || null; }
      const r = row(), cat = category(), ids = cat ? api.MORE[cat] : null;
      if(!r || r.hidden || !ids) return false;
      rename(r, cat);
      const parts = build(r, ids);
      parts.box.hidden = !open;
      label(parts.button, active(cat));
      return true;
    };

    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      // UI hook: outermost, so Phase 14.1's row is drawn (or rebuilt) before the filters move.
      const previous = SEARCHPAGE14.render;
      SEARCHPAGE14.render = function(){
        const out = previous.apply(this, arguments);
        try { api.sync(); } catch(e){}
        return out;
      };
      // UI hook: open() with options starts a list afresh (Phase 14.1 clears its filters then), so the box shuts too.
      const previousOpen = SEARCHPAGE14.open;
      SEARCHPAGE14.open = function(options){
        if(options) open = false;
        return previousOpen.apply(this, arguments);
      };
      api.installed = true;
      try { api.sync(); } catch(e){}
      return true;
    };
    return api;
  })();
  if(MORE_FILTERS_ENABLED) MF17.install();
  // ============ END PART H PHASE 15.2.17 MF17 ============
