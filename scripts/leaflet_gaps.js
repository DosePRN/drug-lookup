#!/usr/bin/env node
/* Lists drugs that have no patient leaflet yet, most important first.
   Ranking: ODB-covered community products (oral, inhaled, topical, eye, injectable pens…) count most.
   Usage: node scripts/leaflet_gaps.js [N]   (default 25) */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
global.window = {};
for (const f of ['handouts.js', 'handouts2.js', 'handouts-auto.js']) {
  const p = path.join(root, f); if (fs.existsSync(p)) eval(fs.readFileSync(p, 'utf8'));
}
const H = window.HANDOUTS;
if (process.argv.includes('--unverified')) {
  const u = H.filter(h => !h.verified);
  console.log(`${u.length} of ${H.length} leaflets not yet verified against monograph + guideline:`);
  for (const h of u) console.log(`- ${h.id}: ${h.title}  [${(h.mol || h.combo || h.contains || []).slice(0, 4).join(', ')}]`);
  process.exit(0);
}
const P = JSON.parse(fs.readFileSync(path.join(root, 'data/products.json')));
const O = JSON.parse(fs.readFileSync(path.join(root, 'data/odb.json')));
const HOSP = /^(Intravenous|Intra-Arterial|Epidural|Intrathecal|Haemodialysis|Intravitreal|Intra-Articular|Intravesical|Block\/Infiltration|Intramuscular)$/;

function matches(p) {   // same rules as matchHandouts() in index.html
  const S = new Set(p.m.split(' + ')), routes = (p.r || []).map(r => r.toLowerCase()), forms = (p.f || []).join(' ');
  const ok = h => (!h.route || !routes.length || h.route.some(r => routes.includes(r.toLowerCase()))) && (!h.form || h.form.test(forms));
  const same = a => a.length === S.size && a.every(x => S.has(x));
  if (H.some(h => ok(h) && ((h.combo && same(h.combo)) || (h.also && h.also.some(same)) || (h.contains && S.size > 1 && h.contains.every(x => S.has(x)))))) return true;
  return [...S].some(x => H.some(h => ok(h) && h.mol && h.mol.includes(x)));
}
const gap = {};
for (const p of P) {
  if (/NUTRITIONAL|TEST STRIP|GLUCOSE|NEEDLE|LANCET|SYRINGE|CHAMBER|SENSOR|REAGENT|DIABETIC|AVOBENZONE|OCTOCRYLENE|OCTINOXATE|HOMOSALATE|TITANIUM DIOXIDE|ZINC OXIDE|BENZALKONIUM|ALCOHOL|TRICLOSAN|HYDROGEN PEROXIDE|CHLORHEXIDINE|PIPERACILLIN/.test(p.m)) continue;
  if ((p.r || []).some(r => /Household|Commercial|Dental/.test(r))) continue;
  if ((p.r || []).length && p.r.every(r => HOSP.test(r))) continue;
  if (matches(p)) continue;
  const o = O.odb[p.d];
  const w = o && !(o.a || {}).notABenefit ? 3 : O.eap[p.d] ? 2 : (p.s || []).some(s => /PRESCRIPTION|NARCOTIC|CONTROLLED|TARGETED/.test(s)) ? 1 : 0.05;
  const g = gap[p.m] || (gap[p.m] = { m: p.m, score: 0, routes: new Set(), brands: new Set(), odb: 0 });
  g.score += w; (p.r || []).forEach(r => g.routes.add(r)); g.brands.add(p.b); if (o) g.odb++;
}
const N = +process.argv.find(a => /^\d+$/.test(a)) || 25;
const list = Object.values(gap).filter(g => g.score >= 0.5).sort((a, b) => b.score - a.score);
console.log(`${list.length} drugs without a leaflet. Top ${N}:`);
for (const g of list.slice(0, N))
  console.log(`- ${g.m}  [score ${g.score.toFixed(1)}; ODB DINs ${g.odb}; routes ${[...g.routes].join('/') || '?'}; e.g. ${[...g.brands].slice(0, 3).join(', ')}]`);
