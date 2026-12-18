  // ============ PART H PHASE 18.16 — BUTTONS BESIDE THE NAME ON WIDER SCREENS ============
  // Phase 18 (step 3.5 after Phase 15, starting equipment), release 18b, unit 18.16, from the owner's answers to the
  // release 18b revision board (18 December 2026): card 4, wider screens, both lists; card 2, both lists.
  // On a screen 768 px wide or more (an iPad held upright, a laptop), each row of Weapons you own and Armour you own has
  // its Edit, Equip (or Wear) and Remove buttons beside the name and its grey line, not on a line of their own, so each
  // row takes one line's height; the three buttons take one width, so they form columns down both lists. On a phone the
  // buttons stay under the line, where the line keeps the row's full width. Its stylesheet does that, under
  // @media screen only.
  // And Armour you own's grey line is drawn fact by fact, as unit 18.13 draws a weapon's: a fact that does not fit moves
  // to the next line whole, only a fact wider than its whole column breaks (and only before a bracket), and each "·"
  // stays with the fact before it.
  // Hooks, by property: AR177.render (unit 17.7's list), to draw each armour line fact by fact after it.
  // DEPENDS ON unit 17.7 (AR177) and unit 17.5 (OE175), Phase 17 (Part H); for the weapons' rows, on unit 18.14 for its
  // look only (its rows carry 17.7's ar177-own and ar177-btns classes; without it the weapons' buttons stay as 17.5
  // draws them).
  const BUTTONS_BESIDE_ENABLED = true;

  const BB1816 = (function(){
    const api = {installed: false};
    api.NB = '\u00a0';
    api.enabled = function(){
      return BUTTONS_BESIDE_ENABLED === true && typeof AR177 === 'object' && !!AR177 && AR177.installed === true &&
        typeof AR177.render === 'function' && typeof OE175 === 'object' && !!OE175 && OE175.installed === true;
    };
    const el = function(tag, cls, text){
      const e = document.createElement(tag);
      if(cls) e.className = cls;
      if(text !== undefined) e.textContent = text;
      return e;
    };
    // One fact as drawn: no-break spaces but for the one before a bracket, and the "·" after it joined on with a no-break
    // space.
    api.piece = function(fact, last){
      return String(fact).replace(/ /g, api.NB).split(api.NB + '(').join(' (') + (last ? '' : api.NB + '·');
    };
    // An armour row's grey line ("Light armour · +5 Armor TN · …"), fact by fact, plain spaces between them.
    api.dress = function(small){
      if(!small || small.dataset.bb1816) return false;
      const facts = small.textContent.split(' · ').map(function(f){ return f.trim(); }).filter(Boolean);
      if(!facts.length) return false;
      small.textContent = '';
      small.classList.add('bb1816-facts');
      small.dataset.bb1816 = '1';
      facts.forEach(function(f, i){
        if(i) small.appendChild(document.createTextNode(' '));
        small.appendChild(el('span', 'bb1816-fact', api.piece(f, i === facts.length - 1)));
      });
      return true;
    };
    api.dressAll = function(){
      const card = document.getElementById('ar177Armour');
      if(!card) return 0;
      let n = 0;
      card.querySelectorAll('.ar177-own .oe175-nm > small:not([class])').forEach(function(s){ if(api.dress(s)) n++; });
      return n;
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      const previousRender = AR177.render;
      AR177.render = function(){
        const result = previousRender.apply(this, arguments);
        api.dressAll();
        return result;
      };
      document.body.classList.add('bb1816-on');
      api.installed = true;
      api.dressAll();
      return true;
    };
    return api;
  })();

  if(BUTTONS_BESIDE_ENABLED) BB1816.install();
  // ============ END PART H PHASE 18.16 BB1816 ============
