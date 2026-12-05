import { test, gleich, nahe, wahr } from './pruefer.js';
import { simuliere, ZEITFENSTER, erwaermungKueste, FAKTOREN, saisonGewicht, andenZufluss } from '../js/modell.js';
import { REGIONEN } from '../daten/regionen.js';

const BASIS = { pazifik: 0, kueste: 0, dauer: 6, beginn: 6, vorsorge: 'mittel', flussnaehe: null, impulse: [] };
const p = (x) => ({ ...BASIS, ...x });
const summe = (a) => a.reduce((s, x) => s + x, 0);
const einwohnerGesamt = summe(REGIONEN.map((r) => r.einwohner));
const piuraNormal = REGIONEN.find((r) => r.id === 'piura').regenNormal;

test('Zeitfenster Juni J0 bis November J1', () => {
  gleich(ZEITFENSTER.length, 18);
  gleich(ZEITFENSTER[0], 5, 'Index 0 ist Juni');
  gleich(ZEITFENSTER[7], 0, 'Index 7 ist Januar');
});

test('Normaljahr ruhig', () => {
  const e = simuliere(p({}));
  wahr(e.summen.betroffene < 0.01 * einwohnerGesamt, `Betroffene ${e.summen.betroffene}`);
  // Jahr = Indizes 1..12 (Juli J0 bis Juni J1) deckt jeden Kalendermonat genau einmal ab
  const jahr = summe(e.regionen.piura.regen.slice(1, 13));
  const normal = summe(piuraNormal);
  wahr(Math.abs(jahr - normal) <= 0.1 * normal + 1, `Piura-Jahresregen ${jahr} statt ${normal}`);
});

test('Küste wirkt', () => {
  const wenig = summe(simuliere(p({ kueste: 0.2 })).regionen.piura.regen);
  const viel = summe(simuliere(p({ kueste: 0.8 })).regionen.piura.regen);
  wahr(viel > wenig, `kueste 0.8: ${viel}, kueste 0.2: ${wenig}`);
});

test('Vorsorge wirkt', () => {
  const g = simuliere(p({ kueste: 0.9, pazifik: 0.6, vorsorge: 'gering' })).summen.betroffene;
  const h = simuliere(p({ kueste: 0.9, pazifik: 0.6, vorsorge: 'hoch' })).summen.betroffene;
  wahr(h < g, `hoch ${h} nicht kleiner als gering ${g}`);
});

test('Regenzeit zählt', () => {
  const ereignis = { kueste: 0.9, pazifik: 0.5, dauer: 4 };
  // Beginn Juni: auch mit 2 Monaten Pazifik-Verzögerung endet die Wärme vor der Regenzeit
  const jun = simuliere(p({ ...ereignis, beginn: 0 })).summen.betroffene; // Index 0 = Juni J0
  const dez = simuliere(p({ ...ereignis, beginn: 6 })).summen.betroffene; // Index 6 = Dezember J0
  wahr(jun < 0.5 * dez, `Juni ${jun}, Dezember ${dez}`);
});

test('Pazifik später als Küste', () => {
  const spitze = (a) => a.indexOf(Math.max(...a));
  const tp = spitze(simuliere(p({ pazifik: 1, beginn: 2, dauer: 3 })).sstAnomalie);
  const tk = spitze(simuliere(p({ kueste: 1, beginn: 2, dauer: 3 })).sstAnomalie);
  wahr(tp >= tk + 1, `Pazifik-Spitze ${tp}, Küsten-Spitze ${tk}`);
});

test('Impuls wirkt', () => {
  const ohne = simuliere(p({}));
  const mit = simuliere(p({ impulse: [{ monat: 9, regenMm: 300 }] }));
  for (const r of REGIONEN) {
    nahe(mit.regionen[r.id].regen[9] - ohne.regionen[r.id].regen[9], 300, 1e-6, r.id);
  }
});

test('Grenzfälle bleiben endlich', () => {
  const faelle = [
    p({ dauer: 0, kueste: 1, pazifik: 1 }),
    p({}),
    p({ pazifik: 1, kueste: 1, dauer: 18, beginn: 0, vorsorge: 'gering', flussnaehe: 1 }),
  ];
  for (const param of faelle) {
    const e = simuliere(param);
    const reihen = [e.sstAnomalie];
    for (const r of Object.values(e.regionen)) reihen.push(...Object.values(r));
    for (const reihe of reihen) {
      gleich(reihe.length, 18);
      for (const x of reihe) wahr(Number.isFinite(x), `nicht endlich: ${x}`);
    }
    for (const r of Object.values(e.regionen)) {
      for (const k of ['regen', 'abfluss', 'betroffene', 'obdachlose', 'haeuser', 'bruecken', 'dengue']) {
        wahr(r[k].every((x) => x >= 0), `negativ in ${k}`);
      }
      wahr(r.ueberflutung.every((x) => x >= 0 && x <= 1), 'ueberflutung außerhalb 0..1');
    }
    for (const x of Object.values(e.summen)) wahr(Number.isFinite(x) && x >= 0, `Summe ${x}`);
  }
});

test('Wind-Verlauf', () => {
  const e = simuliere(p({ pazifik: 0.8, kueste: 0.4, beginn: 2, dauer: 6 }));
  gleich(e.wind.pazifik.length, 18);
  gleich(e.wind.kueste.length, 18);
  gleich(e.wind.pazifik[0], 0);
  wahr(Math.max(...e.wind.pazifik) <= 0.8 + 1e-9 && Math.max(...e.wind.pazifik) > 0.7, 'pazifik');
  wahr(Math.max(...e.wind.kueste) <= 0.4 + 1e-9 && Math.max(...e.wind.kueste) > 0.35, 'kueste');
});

test('Gradanzeige der Regler passt zum Modell', () => {
  const piura = REGIONEN.find((r) => r.id === 'piura');
  for (const [schluessel, anteil] of [['pazifik', 0.6], ['kueste', 0.5]]) {
    const e = simuliere(p({ [schluessel]: anteil, dauer: 14, beginn: 0 }));
    const anomalie = Math.max(...e.regionen.piura.sst.map((s, i) => s - piura.sstKlima[ZEITFENSTER[i]]));
    const angezeigt = erwaermungKueste(schluessel, anteil);
    wahr(Math.abs(anomalie - angezeigt) <= 0.3, `${schluessel}: Modell ${anomalie.toFixed(2)}, Anzeige ${angezeigt}`);
  }
  gleich(erwaermungKueste('kueste', 0), 0);
});

const KURVE = [0, 0, 0.5, 1, 2, 3, 3, 2, 1, 0.5, 0, 0, 0, 0, 0, 0, null, null];

test('Messkurve treibt das Meer', () => {
  const e = simuliere(p({ messkurve: KURVE }));
  KURVE.forEach((v, i) => nahe(e.sstAnomalie[i], v ?? 0, 1e-9, `Monat ${i}`));
});

test('Stärke skaliert die Messkurve', () => {
  const e = simuliere(p({ messkurve: KURVE, staerke: 0.5 }));
  nahe(e.sstAnomalie[5], 1.5, 1e-9);
});

test('Versatz verschiebt die Messkurve', () => {
  const e = simuliere(p({ messkurve: KURVE, versatz: 2 }));
  nahe(e.sstAnomalie[7], 3, 1e-9, 'Spitze zwei Monate später');
  nahe(e.sstAnomalie[0], 0, 1e-9, 'Anfang mit erstem Messwert aufgefüllt');
  const frueher = simuliere(p({ messkurve: KURVE, versatz: -2 }));
  nahe(frueher.sstAnomalie[3], 3, 1e-9, 'Spitze zwei Monate früher');
});

test('Messkurve wärmt die Küste und bringt Regen', () => {
  const warm = simuliere(p({ messkurve: KURVE, versatz: 3 }));
  const aus = simuliere(p({ messkurve: KURVE, staerke: 0 }));
  wahr(summe(warm.regionen.piura.regen) > summe(aus.regionen.piura.regen) + 100, 'mehr Regen');
  wahr(Math.abs(summe(aus.regionen.piura.regen.slice(1, 13)) - summe(piuraNormal)) <= 0.1 * summe(piuraNormal) + 1, 'Stärke 0 entspricht Normaljahr');
});

test('Andenzufluss erhöht den Abfluss, nicht den Regen vor Ort', () => {
  const ohne = REGIONEN.map((r) => ({ ...r, andenAnteil: 0 }));
  const mit = REGIONEN.map((r) => ({ ...r, andenAnteil: 1 }));
  const F = { ...FAKTOREN, andenFaktor: 50 };
  const a = simuliere(p({ messkurve: KURVE, versatz: 3 }), ohne, F);
  const b = simuliere(p({ messkurve: KURVE, versatz: 3 }), mit, F);
  nahe(summe(b.regionen.la_libertad.regen), summe(a.regionen.la_libertad.regen), 1e-9, 'Regen gleich');
  wahr(summe(b.regionen.la_libertad.abfluss) > summe(a.regionen.la_libertad.abfluss) + 1, 'mehr Abfluss');
});

test('Küstenverstärkung wirkt nur an der Küste', () => {
  const a = simuliere(p({ messkurve: KURVE }));
  const b = simuliere(p({ messkurve: KURVE, kuestenVerstaerkung: 2 }));
  nahe(b.sstAnomalie[3], a.sstAnomalie[3], 1e-9, 'Niño 1+2 unverändert');
  // Monat 3 (Abweichung 1 °C) liegt unter den Obergrenzen, dort wirkt die Verstärkung voll
  wahr(b.regionen.piura.sst[3] > a.regionen.piura.sst[3] + 0.5, 'Küste wärmer');
});

test('Messfaktor der Region ersetzt den Küstenfaktor', () => {
  const a = simuliere(p({ messkurve: KURVE }), REGIONEN.map((r) => ({ ...r, messFaktor: 1 })));
  const b = simuliere(p({ messkurve: KURVE }), REGIONEN.map((r) => ({ ...r, messFaktor: 2 })));
  const klima = REGIONEN.find((r) => r.id === 'piura').sstKlima[ZEITFENSTER[5]];
  nahe(b.regionen.piura.sst[5] - klima, 2 * (a.regionen.piura.sst[5] - klima), 1e-9);
});

test('Regen sättigt bei extremer Wärme', () => {
  const e = simuliere(p({ messkurve: new Array(18).fill(10) }));
  for (const r of REGIONEN) {
    e.regionen[r.id].regen.forEach((v, i) => wahr(v <= r.regenNormal[ZEITFENSTER[i]] + FAKTOREN.regenMax + 1e-6, `${r.id} Monat ${i}: ${v.toFixed(0)} mm`));
  }
});

test('Kälte wird an der Küste nicht verstärkt', () => {
  const e = simuliere(p({ messkurve: new Array(18).fill(-1) }));
  const r = REGIONEN.find((x) => x.id === 'piura');
  nahe(e.regionen.piura.sst[3] - r.sstKlima[ZEITFENSTER[3]], -1, 1e-9);
});

test('Küstenmeer bleibt unter der physikalischen Obergrenze', () => {
  const e = simuliere(p({ messkurve: new Array(18).fill(8), staerke: 2 }));
  for (const r of REGIONEN) wahr(Math.max(...e.regionen[r.id].sst) <= FAKTOREN.sstGrenze + 1e-9, r.id);
  // unterhalb des weichen Übergangs bleibt alles unverändert
  const ruhig = simuliere(p({}));
  for (const r of REGIONEN) ruhig.regionen[r.id].sst.forEach((v, i) => nahe(v, r.sstKlima[ZEITFENSTER[i]], 1e-9, r.id));
});

test('Abweichung an der Küste bleibt unter der Obergrenze', () => {
  const e = simuliere(p({ messkurve: new Array(18).fill(8), staerke: 2 }));
  for (const r of REGIONEN) e.regionen[r.id].sst.forEach((v, i) => wahr(v - r.sstKlima[ZEITFENSTER[i]] <= FAKTOREN.anomalieGrenze + 1e-9, `${r.id} ${i}`));
});

test('Zeitpunkt nutzt gemessene Werte vor und nach dem Fenster', () => {
  const vor = [0.1, 0.2, 0.3, 0.4];
  const nach = [-0.5, -0.6, -0.7, -0.8];
  const spaeter = simuliere(p({ messkurve: KURVE, messVor: vor, messNach: nach, versatz: 2 }));
  nahe(spaeter.sstAnomalie[0], 0.3, 1e-9, 'Monat 0 = vorletzter Wert vor dem Fenster');
  nahe(spaeter.sstAnomalie[1], 0.4, 1e-9, 'Monat 1 = letzter Wert vor dem Fenster');
  const frueher = simuliere(p({ messkurve: KURVE.map((v) => v ?? 0), messVor: vor, messNach: nach, versatz: -2 }));
  nahe(frueher.sstAnomalie[16], -0.5, 1e-9, 'erster Wert nach dem Fenster');
  nahe(frueher.sstAnomalie[17], -0.6, 1e-9);
});

test('Abkühlung wird an der Küste nicht verstärkt', () => {
  const kalt = new Array(18).fill(-1);
  const a = simuliere(p({ messkurve: kalt, kuestenVerstaerkung: 1 }));
  const b = simuliere(p({ messkurve: kalt, kuestenVerstaerkung: 1.35 }));
  for (const r of REGIONEN) nahe(b.regionen[r.id].sst[3], a.regionen[r.id].sst[3], 1e-9, r.id);
});

test('Zerstörte Häuser: Obdachlose geteilt durch Haushaltsgröße mal Anteil zerstört', () => {
  const e = simuliere(p({ pazifik: 0.9, kueste: 0.6, dauer: 10, beginn: 4 }));
  let summeMax = 0;
  for (const r of REGIONEN) {
    wahr(r.haushalt > 2 && r.haushalt < 6, `${r.id} Haushalt ${r.haushalt}`);
    const z = e.regionen[r.id];
    z.haeuser.forEach((h, i) => nahe(h, z.obdachlose[i] / r.haushalt * FAKTOREN.hausZerstoert, 1e-6));
    summeMax += Math.max(...z.haeuser);
  }
  nahe(e.summen.haeuser, summeMax, 1e-6);
  wahr(e.summen.haeuser > 0, 'Häuser > 0');
});

test('Mehr Vorsorge, weniger zerstörte Häuser', () => {
  const wenig = simuliere(p({ pazifik: 0.9, kueste: 0.6, dauer: 10, beginn: 4, vorsorge: 'gering' }));
  const viel = simuliere(p({ pazifik: 0.9, kueste: 0.6, dauer: 10, beginn: 4, vorsorge: 'hoch' }));
  wahr(viel.summen.haeuser < wenig.summen.haeuser);
});

test('Zerstörte Brücken: Dichte mal Straßennetz mal stärkste Überflutung', () => {
  const e = simuliere(p({ pazifik: 0.9, kueste: 0.6, dauer: 10, beginn: 4 }));
  let summe = 0;
  for (const r of REGIONEN) {
    const z = e.regionen[r.id];
    const erwartet = Number.isFinite(r.strassenKm) ? FAKTOREN.brueckenDichte * r.strassenKm / 1000 * Math.max(...z.ueberflutung) : 0;
    nahe(z.bruecken[z.bruecken.length - 1], erwartet, 1e-9, r.id);
    z.bruecken.forEach((x, i) => wahr(i === 0 || x >= z.bruecken[i - 1], `${r.id} steigt nicht ab`));
    summe += erwartet;
  }
  wahr(REGIONEN.filter((r) => r.land === 'PE').every((r) => r.strassenKm > 500), 'Straßennetz Peru belegt');
  nahe(e.summen.bruecken, summe, 1e-9);
  wahr(e.summen.bruecken > 0, 'Brücken > 0');
});

test('Mehr Vorsorge, weniger zerstörte Brücken', () => {
  const wenig = simuliere(p({ pazifik: 0.9, kueste: 0.6, dauer: 10, beginn: 4, vorsorge: 'gering' }));
  const viel = simuliere(p({ pazifik: 0.9, kueste: 0.6, dauer: 10, beginn: 4, vorsorge: 'hoch' }));
  wahr(viel.summen.bruecken < wenig.summen.bruecken);
});

test('Saison: bei normalem Meer das Monatsgewicht, bei sehr warmem Meer volle Regenzeit', () => {
  const F = FAKTOREN;
  for (let m = 0; m < 12; m++) {
    nahe(saisonGewicht(m, F.saisonFreiAb - 1, F), F.saison[m], 1e-12, `Monat ${m} kühl`);
    nahe(saisonGewicht(m, F.saisonFreiAb + F.saisonFreiBreite + 0.1, F), 1, 1e-12, `Monat ${m} sehr warm`);
  }
  // Mai: steigt mit der Temperatur, nie unter das Monatsgewicht
  let vorher = 0;
  for (let sst = 20; sst <= 32; sst += 0.25) {
    const w = saisonGewicht(4, sst, F);
    wahr(w >= F.saison[4] - 1e-12 && w >= vorher - 1e-12 && w <= 1, `Mai bei ${sst} °C: ${w}`);
    vorher = w;
  }
});

test('Andenzufluss: proportional zur Erwärmung in Niño 1+2, null bei Abkühlung', () => {
  const F = FAKTOREN;
  nahe(andenZufluss(1, 1, 2, F), 2 * andenZufluss(1, 1, 1, F), 1e-12);
  nahe(andenZufluss(1, 0.5, 2, F), 0.5 * andenZufluss(1, 1, 2, F), 1e-12);
  gleich(andenZufluss(1, 1, -1.5, F), 0);
  gleich(andenZufluss(0, 1, 3, F), 0);
});

test('Andenzufluss hängt nicht am Messfaktor der Region', () => {
  const kurve = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3, 3, 3, 3, 2.5, 2, 1, 0.5, 0, 0, 0];
  const lib = REGIONEN.find((r) => r.id === 'la_libertad');
  const kalt = { ...lib, messFaktor: 0.3, regenNormal: new Array(12).fill(0), sstKlima: new Array(12).fill(10) };
  const warm = { ...kalt, messFaktor: 3 };
  const a = simuliere(p({ messkurve: kurve }), [kalt]).regionen.la_libertad.abfluss;
  const b = simuliere(p({ messkurve: kurve }), [warm]).regionen.la_libertad.abfluss;
  a.forEach((x, i) => nahe(x, b[i], 1e-9, `Monat ${i}`));
});

test('Regenstoß wirkt nur in den genannten Regionen', () => {
  const ohne = simuliere(p({}));
  const mit = simuliere(p({ impulse: [{ monat: 9, regenMm: 150, regionen: ['piura'] }] }));
  nahe(mit.regionen.piura.regen[9] - ohne.regionen.piura.regen[9], 150, 1e-9);
  nahe(mit.regionen.la_libertad.regen[9], ohne.regionen.la_libertad.regen[9], 1e-9);
});
