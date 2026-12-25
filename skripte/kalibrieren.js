// Kalibrierung der Modellfaktoren an allen Messwerten in daten/messreihen.js.
// Aufruf (im Ordner skripte): /System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc -m kalibrieren.js
// Gibt die gefundenen Werte und den Abgleich je Messwert aus. Übernommen werden sie von Hand in js/modell.js, daten/regionen.js und js/szenarien.js.

import { simuliere, FAKTOREN } from '../js/modell.js';
import { wendeSzenarioAn } from '../js/szenarien.js';
import { MESSREIHEN } from '../daten/messreihen.js';
import { REGIONEN } from '../daten/regionen.js';
const EV = ['1997_98', '2017', '2023'];
const lg = (a, b) => Math.log((a + 20) / (b + 20));
// Parameter: [name, start, min, max]
const ANDEN = { tumbes: 0.3, piura: 0.5, lambayeque: 0.6, la_libertad: 1, el_oro: 0.5, guayas: 0.5, manabi: 0.2 };
// Die Grenzen halten die Faktoren im plausiblen Bereich. Liegt ein Ergebnis am Rand, ist es zu verwerfen.
// s1011: Gewicht November (nicht unter dem Oktober), s12: Gewicht Dezember. anomalieGrenze ist nicht frei, sie folgt der Messung.
const P = [
  ['regenFaktor', 234, 40, 1300], ['regenMax', 1000, 200, 2000], ['regenSchwelle', 24.1, 22, 29],
  ['s4', 0.5, 0.2, 1], ['s1011', 0.3, 0.05, 1], ['s12', 0.18, 0.05, 1], ['anden', 20, 0.5, 500],
  ['kv2017', 1.2, 0.5, 5], ['a_la_libertad', 1, 0.05, 15], ['a_piura', 0.5, 0.05, 20], ['a_lambayeque', 0.6, 0.05, 15], ['kv2023', 1, 1, 1],
  ['saisonFreiAb', 27, 25, 29.5],
  ...REGIONEN.map((r) => [`m_${r.id}`, 1.5, 0.2, 3]),
  ...REGIONEN.map((r) => [`g_${r.id}`, r.abflussGrenze, 10, 3000]),
];
function baue(x) {
  const v = Object.fromEntries(P.map(([n], i) => [n, x[i]]));
  const F = { ...FAKTOREN, regenMax: v.regenMax, messKueste: 1, andenFaktor: v.anden, regenFaktor: v.regenFaktor, regenSchwelle: v.regenSchwelle, saisonFreiAb: v.saisonFreiAb,
    saison: FAKTOREN.saison.map((s, m) => (m === 4 ? v.s4 : m === 10 ? v.s1011 : m === 11 ? v.s12 : s)) };
  const R = REGIONEN.map((r) => ({ ...r, abflussGrenze: v[`g_${r.id}`], messFaktor: v[`m_${r.id}`], andenAnteil: r.id === 'la_libertad' ? v.a_la_libertad : r.id === 'piura' ? v.a_piura : r.id === 'lambayeque' ? v.a_lambayeque : ANDEN[r.id] }));
  return { F, R, v };
}
export function bewerte(x, ausgabe = false) {
  const { F, R, v } = baue(x);
  let f = 0; const zeilen = [];
  for (const id of EV) {
    const param = wendeSzenarioAn(id);
    if (id === '2017') param.kuestenVerstaerkung = v.kv2017;
    if (id === '2023') param.kuestenVerstaerkung = v.kv2023;
    const e = simuliere(param, R, F);
    const m = MESSREIHEN[id];
    for (const [reg, reihe] of Object.entries(m.regen)) reihe.forEach((g, i) => {
      if (g == null) return; const mod = e.regionen[reg].regen[i]; f += 3 * lg(mod, g) ** 2;
      zeilen.push(`${id} regen ${reg} ${m.monate[i]} gem ${g} mod ${mod.toFixed(0)}`);
    });
    for (const s of m.regenSummen) {
      const a = m.monate.indexOf(s.von), b = m.monate.indexOf(s.bis);
      const mod = e.regionen[s.region].regen.slice(a, b + 1).reduce((p, q) => p + q, 0);
      f += (s.ungefaehr ? 1 : 2) * lg(mod, s.mm) ** 2; zeilen.push(`${id} summe ${s.region} gem ${s.mm} mod ${mod.toFixed(0)}`);
    }
    for (const k of m.kuesteSst) {
      const reg = R.find((r) => r.id === k.region);
      const a = m.monate.indexOf(k.von), b = m.monate.indexOf(k.bis);
      let su = 0; for (let i = a; i <= b; i++) su += e.regionen[k.region].sst[i] - reg.sstKlima[e.monate[i]];
      const mittel = su / (b - a + 1);
      const d = mittel < k.min ? k.min - mittel : k.max !== null && mittel > k.max ? mittel - k.max : 0;
      f += 1.5 * d * d; zeilen.push(`${id} kueste ${k.region} gem ${k.min}–${k.max} mod ${mittel.toFixed(2)}`);
    }
    for (const [reg, n] of Object.entries(m.betroffene)) {
      const mod = Math.max(...e.regionen[reg].betroffene);
      const pe = ['tumbes', 'piura', 'lambayeque', 'la_libertad'].includes(reg);
      const d = Math.log((mod + 1000) / (n + 1000));
      if (id === '1997_98' && pe) f += d < 0 ? d * d : Math.max(0, d - Math.log(4)) ** 2;
      else f += (id === '1997_98' ? 0.5 : 1) * d * d; zeilen.push(`${id} betroffen ${reg} gem ${n} mod ${mod.toFixed(0)}`);
    }
    if (id === '2023') {
      const pe = ['tumbes', 'piura', 'lambayeque', 'la_libertad'].reduce((q, r) => q + Math.max(...e.regionen[r].betroffene), 0);
      f += 2 * Math.log(pe / 301000) ** 2; zeilen.push(`2023 betroffen Peru-4 Ziel ~301000 mod ${pe.toFixed(0)}`);
    }
  }
  if (ausgabe) print(zeilen.join('\n'));
  return f;
}
const START = {"regenFaktor":1081.439,"regenMax":541.317,"regenSchwelle":26.938,"s4":0.458,"s1011":0.05,"s12":0.117,"anden":41.425,"kv2017":1.671,"a_la_libertad":0.378,"a_piura":0.978,"a_lambayeque":3.611,"kv2023":1,"saisonFreiAb":28.837,"m_tumbes":0.365,"m_piura":2.736,"m_lambayeque":2.57,"m_la_libertad":2.798,"m_el_oro":1.43,"m_guayas":1.769,"m_manabi":1.203,"g_tumbes":198.422,"g_piura":329.257,"g_lambayeque":446.89,"g_la_libertad":27.108,"g_el_oro":856.901,"g_guayas":1088.163,"g_manabi":780.348};
let x = P.map((p) => START[p[0]] ?? p[1]);
let best = bewerte(x);
print('start', best.toFixed(3));
function abstieg(x0) {
  let x = x0.slice(), best = bewerte(x), schritt = 0.3;
  for (let runde = 0; runde < 80; runde++) {
    let besser = false;
    for (let i = 0; i < P.length; i++) for (const s of [1 + schritt, 1 / (1 + schritt)]) {
      const y = x.slice(); const [, , lo, hi] = P[i];
      y[i] = P[i][0] === 'regenSchwelle' ? Math.min(hi, Math.max(lo, x[i] + (s > 1 ? 1 : -1) * schritt)) : Math.min(hi, Math.max(lo, x[i] * s));
      const f = bewerte(y); if (f < best - 1e-9) { best = f; x = y; besser = true; }
    }
    if (!besser) { schritt /= 2; if (schritt < 0.005) break; }
  }
  return [x, best];
}
let zufall = 12345; const rnd = () => ((zufall = (zufall * 1103515245 + 12345) % 2147483648) / 2147483648);
[x, best] = abstieg(x);
for (let k = 0; k < 40; k++) {
  const y = x.map((v, i) => { const [n, , lo, hi] = P[i]; return n === 'regenSchwelle' ? Math.min(hi, Math.max(lo, v + (rnd() - 0.5))) : Math.min(hi, Math.max(lo, v * Math.exp((rnd() - 0.5) * 0.6))); });
  const [z, f] = abstieg(y);
  if (f < best) { x = z; best = f; }
}
print('ende', best.toFixed(3));
print(JSON.stringify(Object.fromEntries(P.map(([n], i) => [n, +x[i].toFixed(3)]))));
bewerte(x, true);

// Anteil zerstörter Häuser (hausZerstoert): mit den aktuellen Modellwerten, geometrisches Mittel
// über die drei Ereignisse. Verglichen wird je Ereignis die Summe der vier Regionen Perus.
{
  const PERU = REGIONEN.filter((r) => r.land === 'PE');
  const logs = EV.map((id) => {
    const e = simuliere(wendeSzenarioAn(id));
    const gem = PERU.reduce((s, r) => s + MESSREIHEN[id].haeuser[r.id], 0);
    const haushalte = PERU.reduce((s, r) => s + Math.max(...e.regionen[r.id].obdachlose) / r.haushalt, 0);
    print(`Häuser ${id}: gemessen ${gem}, Haushalte ohne Obdach im Modell ${haushalte.toFixed(0)}, Verhältnis ${(gem / haushalte).toFixed(3)}`);
    return Math.log(gem / haushalte);
  });
  print('hausZerstoert', Math.exp(logs.reduce((s, x) => s + x, 0) / logs.length).toFixed(3));
}

// Dichte zerstörter Brücken (brueckenDichte): je 1000 km Straßennetz bei voller Überflutung.
// Geometrisches Mittel über die drei Ereignisse, verglichen wird die Summe der vier Regionen Perus.
{
  const PERU = REGIONEN.filter((r) => r.land === 'PE');
  const logs = EV.map((id) => {
    const e = simuliere(wendeSzenarioAn(id));
    const gem = PERU.reduce((s, r) => s + MESSREIHEN[id].bruecken[r.id], 0);
    const basis = PERU.reduce((s, r) => s + r.strassenKm / 1000 * Math.max(...e.regionen[r.id].ueberflutung), 0);
    print(`Brücken ${id}: gemessen ${gem}, 1000 km mal Überflutung ${basis.toFixed(2)}, Verhältnis ${(gem / basis).toFixed(2)}`);
    return Math.log(gem / basis);
  });
  print('brueckenDichte', Math.exp(logs.reduce((s, x) => s + x, 0) / logs.length).toFixed(2));
}
