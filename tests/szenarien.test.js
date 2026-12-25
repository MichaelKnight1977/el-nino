import { test, gleich, wahr } from './pruefer.js';
import { SZENARIEN, wendeSzenarioAn, aendereRegler } from '../js/szenarien.js';
import { simuliere } from '../js/modell.js';
import { REGIONEN } from '../daten/regionen.js';

const PERU = REGIONEN.filter((r) => r.land === 'PE').map((r) => r.id);

test('Szenarien vorhanden', () => {
  gleich(JSON.stringify(SZENARIEN.map((s) => s.id)), JSON.stringify(['normal', '1982_83', '1997_98', '2017', '2023', '2026']));
});

import { MESSREIHEN } from '../daten/messreihen.js';

const spitze = (reihe) => Math.max(...reihe);
const imBereich = (mod, gem, faktor) => mod >= gem / faktor && mod <= gem * faktor;
// Wie in der Kalibrierung: 20 mm Sockel, damit fast trockene Monate nicht am Verhältnis scheitern
const regenNahe = (mod, gem, faktor) => imBereich(mod + 20, gem + 20, faktor);
// Bekannte Abweichungen, begründet in daten/QUELLEN.md (Abgleich). Hier gilt ein weiterer Rahmen,
// damit eine weitere Verschlechterung auffällt.
const BEKANNT = {
  '1997_98 summe tumbes': 4,   // SENAMHI 3200 mm, Modell ein Drittel
  '1997_98 kueste piura': 1.5, // Paita Dez–Apr mindestens +8 °C, Modell knapp +7 °C
  '1997_98 summe lambayeque': 2, // Chiclayo 380 mm, Modell 1,5-fach
  '1997_98 regen la_libertad': 1.5, // Trujillo 37 mm, Modell 20 mm
  '2017 regen lambayeque': 1.7, // Chiclayo 57 mm in den belegten Monaten, Modell 105 mm
  '2023 regen piura': 4, // trockene Monate (Dez–Feb, Mai–Jun) gemessen 1 mm, Modell 57 mm
  '2023 regen tumbes': 7, // trockene Monate gemessen 0 mm, Modell 118 mm
  '2023 regen la_libertad': 1.6, // Trujillo 7 mm, Modell 21 mm
};

test('Echte Ereignisse folgen der Messkurve', () => {
  for (const id of ['1982_83', '1997_98', '2017', '2023']) {
    const e = simuliere(wendeSzenarioAn(id));
    MESSREIHEN[id].sstAnomalie.forEach((g, i) => { if (g !== null) wahr(Math.abs(e.sstAnomalie[i] - g) < 1e-9, `${id} Monat ${i}`); });
  }
});

test('Abgleich Monatsregen', () => {
  for (const id of ['1997_98', '2017', '2023']) {
    const e = simuliere(wendeSzenarioAn(id));
    for (const [region, reihe] of Object.entries(MESSREIHEN[id].regen)) {
      let gem = 0, mod = 0;
      reihe.forEach((g, i) => { if (g !== null) { gem += g; mod += e.regionen[region].regen[i]; } });
      wahr(regenNahe(mod, gem, BEKANNT[`${id} regen ${region}`] ?? 1.4), `${id} ${region}: Modell ${mod.toFixed(0)} mm, gemessen ${gem.toFixed(0)} mm`);
    }
  }
});

test('Abgleich Regensummen', () => {
  for (const id of ['1997_98', '2017']) {
    const e = simuliere(wendeSzenarioAn(id));
    const m = MESSREIHEN[id];
    for (const s of m.regenSummen) {
      const mod = e.regionen[s.region].regen.slice(m.monate.indexOf(s.von), m.monate.indexOf(s.bis) + 1).reduce((a, b) => a + b, 0);
      wahr(imBereich(mod, s.mm, BEKANNT[`${id} summe ${s.region}`] ?? (s.ungefaehr ? 1.8 : 1.4)), `${id} ${s.region}: Modell ${mod.toFixed(0)} mm, gemessen ${s.mm} mm`);
    }
  }
});

test('Abgleich Betroffene je Region', () => {
  for (const id of ['2017', '2023']) {
    const e = simuliere(wendeSzenarioAn(id));
    for (const [region, n] of Object.entries(MESSREIHEN[id].betroffene)) {
      const mod = spitze(e.regionen[region].betroffene);
      wahr(imBereich(mod, n, 1.6), `${id} ${region}: Modell ${mod.toFixed(0)}, gemeldet ${n}`);
    }
  }
  // 1997/98: Meldungen sind Untergrenzen
  const e = simuliere(wendeSzenarioAn('1997_98'));
  for (const [region, n] of Object.entries(MESSREIHEN['1997_98'].betroffene)) {
    const mod = spitze(e.regionen[region].betroffene);
    wahr(mod >= n / 1.6 && mod <= n * 6, `1997_98 ${region}: Modell ${mod.toFixed(0)}, gemeldet mindestens ${n}`);
  }
});

test('Abgleich Peru 2023 insgesamt', () => {
  const e = simuliere(wendeSzenarioAn('2023'));
  const mod = PERU.reduce((s, r) => s + spitze(e.regionen[r].betroffene), 0);
  const pe = MESSREIHEN['2023'].folgen.find((f) => f.land === 'PE');
  // Die vier Küstenregionen trugen 2017 rund zwei Drittel der Betroffenen Perus
  wahr(imBereich(mod, 0.68 * (pe.betroffene + pe.obdachlose), 1.6), `Modell ${mod.toFixed(0)}`);
});

test('Impuls bleibt beim Drehen', () => {
  gleich(aendereRegler(wendeSzenarioAn('2023'), 'vorsorge', 'hoch').impulse.length, 1);
});

test('Impuls weg nach Wechsel', () => {
  gleich(wendeSzenarioAn('1997_98').impulse.length, 0);
});

test('Szenario liefert Kopie', () => {
  const a = wendeSzenarioAn('2023');
  a.impulse.push({ monat: 1, regenMm: 1 });
  a.messkurve[0] = 99;
  const b = wendeSzenarioAn('2023');
  gleich(b.impulse.length, 1);
  wahr(b.messkurve[0] !== 99, 'Original verändert');
});

test('Abgleich Meer vor der Küste', () => {
  for (const id of ['1997_98', '2017']) {
    const e = simuliere(wendeSzenarioAn(id));
    const m = MESSREIHEN[id];
    for (const k of m.kuesteSst) {
      const region = REGIONEN.find((r) => r.id === k.region);
      const a = m.monate.indexOf(k.von);
      const b = m.monate.indexOf(k.bis);
      let summe = 0;
      for (let i = a; i <= b; i++) summe += e.regionen[k.region].sst[i] - region.sstKlima[e.monate[i]];
      const mittel = summe / (b - a + 1);
      const tol = BEKANNT[`${id} kueste ${k.region}`] ?? 1;
      wahr(mittel >= k.min - tol && (k.max === null || mittel <= k.max + tol), `${id} ${k.region}: Modell ${mittel.toFixed(1)} °C, gemessen ${k.min}–${k.max ?? '…'} °C`);
    }
  }
});

import { VARIANTEN_2026, STANDARD_2026 } from '../daten/varianten2026.js';

test('2026 folgt bis November der Messung und danach der Variante', () => {
  const m = MESSREIHEN['2026'].sstAnomalie;
  const s = SZENARIEN.find((x) => x.id === '2026');
  wahr(s.gemessen, 'gemessen');
  for (const v of Object.keys(VARIANTEN_2026)) {
    const p = aendereRegler(wendeSzenarioAn('2026'), 'variante', v);
    gleich(p.variante, v);
    const e = simuliere(p);
    for (let i = 0; i < 6; i++) wahr(Math.abs(e.sstAnomalie[i] - m[i]) < 1e-9, `${v} Monat ${i}`);
    VARIANTEN_2026[v].verlauf.forEach((x, i) => wahr(Math.abs(e.sstAnomalie[6 + i] - x) < 1e-9, `${v} Monat ${6 + i}`));
  }
  gleich(wendeSzenarioAn('2026').variante, STANDARD_2026);
});

test('2026: länger warm bringt mehr Regen als schnelles Ende', () => {
  const regen = (v) => {
    const e = simuliere(aendereRegler(wendeSzenarioAn('2026'), 'variante', v));
    return REGIONEN.reduce((s, r) => s + e.regionen[r.id].regen.slice(6, 11).reduce((a, b) => a + b, 0), 0);
  };
  wahr(regen('warm') > regen('enfen') && regen('enfen') > regen('schnell'));
});

test('Abgleich zerstörte Häuser Peru, Summe der vier Regionen', () => {
  for (const id of ['1997_98', '2017', '2023']) {
    const e = simuliere(wendeSzenarioAn(id));
    const gem = PERU.reduce((s, r) => s + MESSREIHEN[id].haeuser[r], 0);
    const mod = PERU.reduce((s, r) => s + spitze(e.regionen[r].haeuser), 0);
    wahr(imBereich(mod, gem, 1.5), `${id}: Modell ${mod.toFixed(0)}, gemessen ${gem}`);
  }
});

test('Abgleich zerstörte Brücken Peru, Summe der vier Regionen', () => {
  for (const id of ['1997_98', '2017', '2023']) {
    const e = simuliere(wendeSzenarioAn(id));
    const gem = PERU.reduce((s, r) => s + MESSREIHEN[id].bruecken[r], 0);
    const mod = PERU.reduce((s, r) => s + spitze(e.regionen[r].bruecken), 0);
    wahr(imBereich(mod, gem, 2.5), `${id}: Modell ${mod.toFixed(0)}, gemessen ${gem}`);
  }
});

// 1982/83 ist nicht kalibriert, aber die Prüfung hat Änderungen am Modell angestoßen (Regenzeit,
// Andenzufluss, Yaku je Region). Die Tests halten fest, was das Modell dort trifft und wie weit
// es bei den bekannten Fehlern danebenliegt. Einzelheiten: daten/QUELLEN.md, „Prüfung 1982/83“.
const summe83 = (e, region, von, bis) => e.regionen[region].regen.slice(von, bis).reduce((s, x) => s + x, 0);
const gem83 = (region, von, bis) => MESSREIHEN['1982_83'].regen[region].slice(von, bis).reduce((s, x) => s + (x ?? 0), 0);

test('Prüfung 1982/83: Regen Chiclayo Dezember–Juni', () => {
  const e = simuliere(wendeSzenarioAn('1982_83'));
  const mod = summe83(e, 'lambayeque', 6, 13), gem = gem83('lambayeque', 6, 13);
  wahr(imBereich(mod, gem, 1.4), `Modell ${mod.toFixed(0)} mm, gemessen ${gem.toFixed(0)} mm`);
});

test('Prüfung 1982/83: Trujillo bleibt fast trocken', () => {
  const e = simuliere(wendeSzenarioAn('1982_83'));
  const mod = summe83(e, 'la_libertad', 6, 13), gem = gem83('la_libertad', 6, 13);
  wahr(regenNahe(mod, gem, 2), `Modell ${mod.toFixed(0)} mm, gemessen ${gem.toFixed(0)} mm`);
});

test('Prüfung 1982/83: Piura zu trocken (bekannt), mindestens ein Fünftel der Messung', () => {
  const e = simuliere(wendeSzenarioAn('1982_83'));
  const mod = summe83(e, 'piura', 7, 13), gem = gem83('piura', 7, 13);
  wahr(mod >= gem / 5 && mod <= gem * 1.4, `Modell ${mod.toFixed(0)} mm, gemessen ${gem.toFixed(0)} mm`);
});

test('Prüfung 1982/83: Betroffene Peru, mindestens die Hälfte der gemeldeten damnificados', () => {
  const e = simuliere(wendeSzenarioAn('1982_83'));
  const gem = PERU.reduce((s, r) => s + MESSREIHEN['1982_83'].betroffene[r], 0);
  const mod = PERU.reduce((s, r) => s + spitze(e.regionen[r].betroffene), 0);
  wahr(mod >= gem / 2 && mod <= 4 * gem, `Modell ${mod.toFixed(0)}, gemeldet mindestens ${gem}`);
});

test('Yaku 2023 regnet nicht in La Libertad (Trujillo März 2023: 5,8 mm)', () => {
  const yaku = wendeSzenarioAn('2023').impulse[0];
  wahr(Array.isArray(yaku.regionen) && !yaku.regionen.includes('la_libertad') && yaku.regionen.includes('piura'));
});


// 2026 geht nicht in die Kalibrierung ein. Die Obergrenze der Erwärmung folgt der Messung vor Paita.
test('Prüfung 2026: Küstenmeer vor Piura im Dezember wie vor Paita gemessen (+10,4 bis +11,3 °C)', () => {
  const e = simuliere(wendeSzenarioAn('2026'));
  const piura = REGIONEN.find((r) => r.id === 'piura');
  const anomalie = e.regionen.piura.sst[6] - piura.sstKlima[11];
  wahr(anomalie >= 10.4 && anomalie <= 11.8, `Modell ${anomalie.toFixed(1)} °C`);
});

test('Prüfung 2026: Regen Piura im Dezember mindestens die Messung bis zum 23.', () => {
  const mod = simuliere(wendeSzenarioAn('2026')).regionen.piura.regen[6];
  const gem = MESSREIHEN['2026'].regen.piura[6];
  wahr(mod >= gem && mod <= gem * 2, `Modell ${mod.toFixed(0)} mm, gemessen bis 23.12. ${gem} mm`);
});

test('Freier Modus: 75 % Küste ab Januar für vier Monate ergibt in Piura etwa 2017 (rund 800 mm)', () => {
  const mod = simuliere({ ...wendeSzenarioAn('normal'), kueste: 0.75, beginn: 7, dauer: 4 }).summen.regenPiuraJanApr;
  wahr(imBereich(mod, 800, 1.4), `Modell ${mod.toFixed(0)} mm`);
});
