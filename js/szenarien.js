import { MESSREIHEN } from '../daten/messreihen.js';
import { VARIANTEN_2026, STANDARD_2026 } from '../daten/varianten2026.js';

// 2026: Messung bis November, danach der gewählte Verlauf
export function kurve2026(variante) {
  const v = VARIANTEN_2026[variante] || VARIANTEN_2026[STANDARD_2026];
  return [...MESSREIHEN['2026'].sstAnomalie.slice(0, 6), ...v.verlauf];
}

// Gemessene Werte vor und nach dem Zeitfenster, für den Regler „Zeitpunkt“
const rand = (id) => ({ messVor: MESSREIHEN[id].sstVor, messNach: MESSREIHEN[id].sstNach });

// Voreingestellte Szenarien. Index 0 im Zeitfenster ist jeweils Juni des ersten Ereignisjahres.
const BASIS = { pazifik: 0, kueste: 0, dauer: 6, beginn: 6, vorsorge: 'mittel', flussnaehe: null, impulse: [] };

export const SZENARIEN = [
  { id: 'normal', jahr0: null, param: { ...BASIS } },
  // Gemessene Werte: angetrieben von der gemessenen Niño-1+2-Abweichung. Regler wirken relativ dazu.
  // 1982/83: nicht in die Kalibrierung einbezogen, dient als Prüfung des Modells (siehe daten/QUELLEN.md)
  { id: '1982_83', jahr0: 1982, gemessen: true, test: true, param: { ...BASIS, messkurve: MESSREIHEN['1982_83'].sstAnomalie, ...rand('1982_83'), staerke: 1, versatz: 0 } },
  { id: '1997_98', jahr0: 1997, gemessen: true, param: { ...BASIS, messkurve: MESSREIHEN['1997_98'].sstAnomalie, ...rand('1997_98'), staerke: 1, versatz: 0 } },
  { id: '2017', jahr0: 2016, gemessen: true, param: { ...BASIS, messkurve: MESSREIHEN['2017'].sstAnomalie, ...rand('2017'), staerke: 1, versatz: 0, kuestenVerstaerkung: 1.67 } },
  { id: '2023', jahr0: 2022, gemessen: true, param: { ...BASIS, messkurve: MESSREIHEN['2023'].sstAnomalie, ...rand('2023'), staerke: 1, versatz: 0, impulse: [{ monat: 9, regenMm: 150, regionen: ['tumbes', 'piura', 'lambayeque', 'el_oro', 'guayas', 'manabi'] }] } },
  // 2026: Messung bis November 2026, danach eine von drei Annahmen (daten/varianten2026.js)
  { id: '2026', jahr0: 2026, gemessen: true, prognose: true, param: { ...BASIS, messkurve: kurve2026(STANDARD_2026), ...rand('2026'), variante: STANDARD_2026, staerke: 1, versatz: 0 } },
];

const kopie = (p) => ({ ...p, impulse: p.impulse.map((i) => ({ ...i, ...(i.regionen ? { regionen: i.regionen.slice() } : {}) })), ...(p.messkurve ? { messkurve: p.messkurve.slice() } : {}) });

export function wendeSzenarioAn(id) {
  const s = SZENARIEN.find((x) => x.id === id) || SZENARIEN[0];
  return kopie(s.param);
}

export function aendereRegler(param, schluessel, wert) {
  if (schluessel === 'variante') return { ...kopie(param), variante: wert, messkurve: kurve2026(wert) };
  return { ...kopie(param), [schluessel]: wert };
}
