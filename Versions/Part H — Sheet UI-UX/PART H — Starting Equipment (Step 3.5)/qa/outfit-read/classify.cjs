// Splits every School's outfit into lines (commas outside brackets) and sorts each line into a form.
// Input: outfits.json from dump-outfits.cjs. Output: classified.json and a printed summary.
const fs = require('fs');
const d = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const W = d.weapons.map(w => w.name);
const wl = s => s.toLowerCase();
const known = n => W.find(w => wl(w) === wl(n));
const split = s => { const out = []; let depth = 0, cur = ''; for (const ch of s) { if (ch === '(') depth++; if (ch === ')') depth--; if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; } else cur += ch; } if (cur.trim()) out.push(cur.trim()); return out; };
const WEAPONISH = /\b(weapon|weapons|katana|wakizashi|daisho|knife|knives|tanto|bo|jo|kama|bow|arrows|ninja-to|shuriken|tsubute|nage-yari|spear|polearm|war fan|heavy)\b/i;
function classify(line) {
  const l = line.trim();
  if (/^\d+(\.\d+)?\s*koku$/i.test(l)) return { form: 'money-koku', amount: Number(l.match(/[\d.]+/)[0]) };
  if (/^\d+\s*zeni$/i.test(l)) return { form: 'money-zeni', amount: Number(l.match(/\d+/)[0]) };
  if (/^daisho$/i.test(l)) return { form: 'daisho' };
  if (/armou?r/i.test(l)) {
    const types = (l.match(/\b(light|heavy|ashigaru|riding)\b/gi) || []).map(t => t[0].toUpperCase() + t.slice(1).toLowerCase());
    return { form: types.length > 1 ? 'armour-choice' : 'armour', types };
  }
  if (/^any (1|one) weapon$/i.test(l)) return { form: 'any-weapon' };
  if (/^any (1|one) weapon \((or )?(2|pair of) knives\)$/i.test(l)) return { form: 'any-weapon-or-2-knives' };
  if (/^any 2 weapons$|^two other weapons$/i.test(l)) return { form: 'any-two-weapons' };
  if (/^any (one )?(other )?(heavy( weapon)?|spear|spear or polearm|heavy weapon or polearm|heavy or polearm)$/i.test(l) || /^any (one )?(other )?spear or polearm$/i.test(l)) return { form: 'any-of-skill' };
  if (/ or /i.test(l) || /\(or /i.test(l)) return { form: WEAPONISH.test(l) ? 'weapon-or' : 'item-or' };
  if (/^(ten|\d+)\s+/i.test(l) && WEAPONISH.test(l)) return { form: 'weapon-count' };
  if (/^bow\b/i.test(l)) return { form: 'bow' };
  if (/^knife$/i.test(l)) return { form: 'knife' };
  const k = known(l);
  if (k) return { form: 'weapon-known', weapon: k, caseDiffers: k !== l };
  if (/\(magari-yari\)/i.test(l)) return { form: 'weapon-unknown' };
  if (/^(horse|steed|riding horse)|\bhorse\b|pony/i.test(l)) return { form: 'mount' };
  return { form: 'item' };
}
const rows = [];
d.schools.forEach(s => {
  const lines = s.outfit ? split(s.outfit) : [];
  lines.forEach(line => rows.push({ school: s.name, group: s.where.replace(/\[\d+\]$/, ''), line, ...classify(line) }));
  if (!lines.length) rows.push({ school: s.name, group: s.where.replace(/\[\d+\]$/, ''), line: '', form: 'empty-outfit' });
});
const byForm = {};
rows.forEach(r => { (byForm[r.form] = byForm[r.form] || { count: 0, schools: new Set(), lines: new Set() }); byForm[r.form].count++; byForm[r.form].schools.add(r.school); byForm[r.form].lines.add(r.line); });
Object.keys(byForm).sort().forEach(f => { const b = byForm[f]; console.log(`\n== ${f}: ${b.count} lines, ${b.schools.size} Schools`); console.log('   ' + [...b.lines].join(' | ')); });
// Per School: does it have any choice line?
const choiceForms = new Set(['armour-choice', 'any-weapon', 'any-weapon-or-2-knives', 'any-two-weapons', 'any-of-skill', 'weapon-or', 'item-or']);
const schools = {};
// Toritaka Bushi is listed twice (Crab and Falcon) with one outfit: count each School's distinct choice lines once.
rows.forEach(r => { schools[r.school] = schools[r.school] || { choices: [], group: r.group }; if (choiceForms.has(r.form) && !schools[r.school].choices.includes(r.line)) schools[r.school].choices.push(r.line); });
const withChoice = Object.entries(schools).filter(([n, s]) => s.choices.length);
console.log(`\nSchools (distinct names): ${Object.keys(schools).length}; with at least one choice: ${withChoice.length}`);
const counts = {}; withChoice.forEach(([n, s]) => { counts[s.choices.length] = (counts[s.choices.length] || 0) + 1; });
console.log('choices per School:', JSON.stringify(counts));
fs.writeFileSync(process.argv[3], JSON.stringify({ rows, byForm: Object.fromEntries(Object.entries(byForm).map(([k, v]) => [k, { count: v.count, schools: [...v.schools], lines: [...v.lines] }])) }, null, 2));
