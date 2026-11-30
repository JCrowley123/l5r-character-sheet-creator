  // ============ PART H PHASE 15.2.14 — ONE LINK FOR A PAGE RANGE ============
  // Phase 15, Release 15b, unit B16 (the audit's "Keep a citation range together"). Approved as shown on the group 3
  // board, 30 November 2026: "The whole page range is one link, with the Library badge after it".
  // Search's citations are linked by the Library (Phase 13, Part K): its parser found "Core Rulebook pp.249" and left
  // "-250" after the link, so the "not in Library" badge, drawn inside the link, split the range. The parser's answer now
  // takes in the rest of a "pp." range ("-250", "–243"), so the whole range is the link and the badge follows it. The
  // page a tap opens (the first), the book, and what the tap offers are unchanged: only the citation's end and its text
  // grow (an outermost wrap of LIB13.citations, whose one caller is Search's linking). Nothing is saved.
  const PAGE_RANGE_LINK_ENABLED = true;

  const PR15 = (function(){
    const api = {installed: false, joined: 0};
    // What may follow a citation's first page to end its range: a hyphen or dash, then a later page.
    api.RANGE = /^ ?[-–—] ?(\d{1,3})(?!\d)/;
    api.enabled = function(){
      return PAGE_RANGE_LINK_ENABLED === true && !!document.body && typeof LIB13 === 'object' && !!LIB13 &&
        typeof LIB13.citations === 'function';
    };
    // The parser's citations for `text`, each "pp." one carried to the end of its range.
    api.extend = function(text, cites){
      const s = String(text == null ? '' : text);
      if(!Array.isArray(cites)) return cites;
      return cites.map(function(c, i){
        if(!c || !/\bpp\./.test(c.text || '')) return c;
        const m = s.slice(c.end).match(api.RANGE);
        const next = cites[i + 1];
        if(!m || Number(m[1]) <= c.page || (next && next.start < c.end + m[0].length)) return c;
        api.joined++;
        return Object.assign({}, c, {end: c.end + m[0].length, text: c.text + m[0]});
      });
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      // UI hook: Search's linking asks the parser for each citation it draws; the wider citation is what it links.
      const previous = LIB13.citations;
      LIB13.citations = function(text){ return api.extend(text, previous.apply(this, arguments)); };
      document.body.classList.add('pr15-on');
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(PAGE_RANGE_LINK_ENABLED) PR15.install();
  // ============ END PART H PHASE 15.2.14 PR15 ============
