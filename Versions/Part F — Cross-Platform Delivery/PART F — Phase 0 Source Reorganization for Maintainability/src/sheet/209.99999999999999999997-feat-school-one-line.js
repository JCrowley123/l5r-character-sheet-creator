  // ============ PART H PHASE 15.2.11 — THE SCHOOL IN ONE LINE ============
  // Phase 15, Release 15b, unit B06 (the audit's "Reduce repeated Clan and School prose"). Approved as shown on the
  // group 3 board, 30 November 2026: "The page's instructions become one line, shown only in Manage" and "The School's
  // details move behind an i at the end of its line".
  // On screen, the Clan & School card's two-sentence instruction gives way to one line, shown in Manage only (Play has
  // nothing to apply); and the School paragraph (080's renderSchoolInfo, with Phase 9.1's description) gives way to one
  // line, "<School> — <Benefit> · <Honor>", with the sheet's ring i at its right end. The i opens the sheet's
  // information window with the rest of the paragraph: Skills, Outfit, Techniques, any monk notes and the description,
  // under the description's page. The paragraph itself is left as it is and is only hidden on screen (this unit's
  // stylesheet, 1159-school-one-line.css), so print, the template PDF export and every reader of it are unchanged; the
  // line is drawn from it each time it is drawn, so it follows the School picked before Apply. Nothing is saved.
  const SCHOOL_ONE_LINE_ENABLED = true;

  const SL15 = (function(){
    const api = {installed: false, drawn: 0};
    api.HINT = 'Choose, then Apply each. Apply fills in Traits, Honor, Skills and Outfit, and asks before it replaces anything.';
    const $ = function(id){ return document.getElementById(id); };
    const clean = function(s){ return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); };
    api.enabled = function(){
      return SCHOOL_ONE_LINE_ENABLED === true && !!document.body && !!$('cfsSection') && !!$('cfs_schoolInfo');
    };
    // The paragraph, line by line (it breaks its lines with <br>): [{text, kind}] where kind is 'about' for a line
    // drawn as its own span (the School's description and page, when a later layer adds one), 'em' for an italic note
    // (a monk School's), else ''.
    function lines(info){
      const out = [];
      let cur = {text: '', kind: ''};
      Array.prototype.forEach.call(info.childNodes, function(node){
        if(node.nodeType === 1 && node.tagName === 'BR'){ out.push(cur); cur = {text: '', kind: ''}; return; }
        if(node.nodeType === 1 && node.tagName === 'SPAN' && !clean(cur.text)) cur.kind = 'about';
        else if(node.nodeType === 1 && node.tagName === 'EM' && !clean(cur.text)) cur.kind = 'em';
        cur.text += node.textContent;
      });
      out.push(cur);
      return out.map(function(l){ return {text: clean(l.text), kind: l.kind}; }).filter(function(l){ return l.text; });
    }
    // What the line and the window show, from the paragraph as drawn; null when it names no School.
    api.read = function(){
      const info = $('cfs_schoolInfo');
      const strong = info && info.querySelector('strong');
      if(!strong || !clean(strong.textContent)) return null;
      const name = clean(strong.textContent), all = lines(info);
      const first = all.length ? all[0].text : '';
      const lead = first.indexOf(name + ' — ') === 0 ? first.slice(name.length + 3) : first;
      const cut = lead.indexOf(' · Skills: ');
      const head = cut >= 0 ? lead.slice(0, cut) : lead;
      const body = head.split(' · ').map(function(part){
        return part.replace(/^Benefit /, 'Benefit: ').replace(/^Honor /, 'Honor: ');
      });
      if(cut >= 0) body.push('Skills: ' + lead.slice(cut + ' · Skills: '.length));
      let page = '', about = '';
      all.slice(1).forEach(function(l){
        if(l.kind === 'about'){
          // "<description> (<book> p.<n>)": the page goes under the window's heading.
          const m = l.text.match(/^(.*) \(([^()]*\bpp?\.\s?\d[^()]*)\)$/);
          about = m ? m[1] : l.text; page = m ? m[2] : '';
          return;
        }
        body.push(l.text.replace(/^Techniques \(names only\): /, 'Techniques: '));
      });
      return {name: name, head: head, line: name + ' — ' + head, title: name, page: page,
        body: body.join('\n') + (about ? '\n\n' + about : '')};
    };
    // The one line and its i, after the paragraph.
    function row(){
      let r = $('sl15School');
      if(r) return r;
      r = document.createElement('div');
      r.id = 'sl15School';
      r.className = 'sl15-row print-hide';
      const text = document.createElement('span');
      text.className = 'sl15-text';
      const i = document.createElement('button');
      i.type = 'button';
      i.className = 'adv-config-info';
      i.id = 'sl15Info';
      i.addEventListener('click', function(){ api.show(); });
      r.append(text, i);
      $('cfs_schoolInfo').insertAdjacentElement('afterend', r);
      return r;
    }
    api.draw = function(){
      const r = row(), d = api.read();
      r.hidden = !d;
      const text = r.querySelector('.sl15-text');
      text.textContent = '';
      if(d){
        const strong = document.createElement('strong');
        strong.textContent = d.name;
        text.append(strong, document.createTextNode(' — ' + d.head));
        r.querySelector('button').setAttribute('aria-label', d.name + ' information');
      }
      api.drawn++;
      return !!d;
    };
    api.show = function(){
      const d = api.read();
      if(!d || typeof populateInfoOverlay !== 'function') return false;
      populateInfoOverlay(d.title, d.page, d.body);
      return true;
    };
    // The instruction: one line, after the card's own (hidden on screen by the stylesheet), shown only while the card's
    // own Apply School button is shown: in Play there is nothing to apply.
    api.syncHint = function(){
      const h = $('sl15Hint'), apply = $('cfs_applySchool');
      if(!h) return false;
      h.hidden = !apply || getComputedStyle(apply).display === 'none';
      return !h.hidden;
    };
    function hint(){
      if($('sl15Hint')) return;
      const own = $('cfsSection').querySelector(':scope > .hint');
      const h = document.createElement('div');
      h.id = 'sl15Hint';
      h.className = 'hint sl15-hint print-hide';
      h.textContent = api.HINT;
      if(own){ own.classList.add('sl15-own-hint'); own.insertAdjacentElement('afterend', h); }
      else $('cfsSection').querySelector('h2').insertAdjacentElement('afterend', h);
    }
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      hint();
      api.draw();
      // UI hook: 080's renderSchoolInfo() rewrites the paragraph whenever the picked School changes, and after loads;
      // the line is drawn again each time. It writes only outside the paragraph, so it cannot feed itself.
      // UI hook: a change of mode sets a class on the page or an attribute on the Apply button; the instruction follows
      // the button. It writes only the instruction's own hidden attribute.
      if(typeof MutationObserver === 'function'){
        new MutationObserver(function(){ try { api.draw(); } catch(e){} })
          .observe($('cfs_schoolInfo'), {childList: true, subtree: true, characterData: true});
        const follow = new MutationObserver(function(){ try { api.syncHint(); } catch(e){} });
        follow.observe(document.body, {attributes: true, attributeFilter: ['class']});
        if($('cfs_applySchool')) follow.observe($('cfs_applySchool'), {attributes: true});
      }
      document.body.classList.add('sl15-on');
      api.syncHint();
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(SCHOOL_ONE_LINE_ENABLED) SL15.install();
  // ============ END PART H PHASE 15.2.11 SL15 ============
