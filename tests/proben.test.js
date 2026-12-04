import { test, gleich, wahr } from './pruefer.js';
import { PROBEN } from '../js/proben.js';
import { SZENARIEN } from '../js/szenarien.js';
import { REGIONEN } from '../daten/regionen.js';

const FREI = ['pazifik', 'kueste', 'dauer', 'beginn', 'vorsorge', 'flussnaehe'];
const MESS = ['staerke', 'versatz', 'vorsorge', 'flussnaehe'];

test('Proben verweisen auf vorhandene Szenarien und Regionen', () => {
  wahr(Object.keys(PROBEN).length >= 6, 'zu wenige Proben');
  for (const [id, p] of Object.entries(PROBEN)) {
    const s = SZENARIEN.find((x) => x.id === p.szenario);
    wahr(s, `${id}: Szenario ${p.szenario}`);
    wahr(REGIONEN.some((r) => r.id === p.region), `${id}: Region ${p.region}`);
    wahr(Number.isInteger(p.monat) && p.monat >= 0 && p.monat <= 17, `${id}: Monat`);
    const erlaubt = s.gemessen ? (s.prognose ? [...MESS, 'variante'] : MESS) : FREI;
    for (const k of Object.keys(p.regler || {})) wahr(erlaubt.includes(k), `${id}: Regler ${k} passt nicht zum Szenario`);
  }
});

test('Pazifik-Probe zeigt die Verzögerung', () => {
  gleich(PROBEN.pazifik.szenario, 'normal');
  wahr(PROBEN.pazifik.regler.pazifik > 0 && !PROBEN.pazifik.regler.kueste, 'nur Pazifik');
});
