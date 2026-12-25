import { test, gleich, wahr } from './pruefer.js';
import { VARIANTEN_2026, STANDARD_2026 } from '../daten/varianten2026.js';
import { MESSREIHEN } from '../daten/messreihen.js';

const ids = ['warm', 'enfen', 'schnell'];
const nov = MESSREIHEN['2026'].sstAnomalie[5];
const icen = (r, i) => (r[i - 1] + r[i] + r[i + 1]) / 3;   // gleitendes Dreimonatsmittel wie der ICEN

test('Drei Varianten mit je zwölf Monaten ab Dezember 2026', () => {
  gleich(JSON.stringify(Object.keys(VARIANTEN_2026)), JSON.stringify(ids));
  gleich(STANDARD_2026, 'enfen');
  for (const id of ids) {
    gleich(VARIANTEN_2026[id].verlauf.length, 12, id);
    wahr(VARIANTEN_2026[id].verlauf.every(Number.isFinite), id);
  }
});

test('Varianten schließen an die Messung an, Dezember nahe den Wochenwerten (+6,0 bis +6,4 °C)', () => {
  for (const id of ids) {
    const dez = VARIANTEN_2026[id].verlauf[0];
    wahr(Math.abs(dez - nov) <= 1, id);
    wahr(dez >= 6.0 && dez <= 6.4, `${id} Dezember ${dez}`);
  }
});

test('Länger warm über ENFEN über schnellem Ende', () => {
  for (let i = 0; i < 12; i++) {
    const [w, e, s] = ids.map((id) => VARIANTEN_2026[id].verlauf[i]);
    wahr(w >= e && e >= s, `Monat ${i}`);
  }
});

// Reihe mit November davor, Index 0 = November 2026, 4 = März 2027, 9 = August 2027
test('ENFEN-Variante (N° 22): außergewöhnlich bis März, stark bis Mai, Ende zwischen Juli und August', () => {
  const r = [nov, ...VARIANTEN_2026.enfen.verlauf];
  wahr(icen(r, 4) >= 3.0, 'März');
  wahr(icen(r, 5) < 3.0, 'April nicht mehr außergewöhnlich');
  wahr(icen(r, 6) >= 1.7, 'Mai stark');
  wahr(icen(r, 7) < 1.7, 'Juni nicht mehr stark');
  wahr(icen(r, 8) >= 0.4, 'Juli noch Niño Costero');
  wahr(icen(r, 9) < 0.4, 'August neutral');
});

test('Länger warm: zwei Monate länger als ENFEN, außergewöhnlich bis Mai, stark bis Juli', () => {
  const r = [nov, ...VARIANTEN_2026.warm.verlauf];
  wahr(icen(r, 6) >= 3.0, 'Mai');
  wahr(icen(r, 7) < 3.0, 'Juni nicht mehr außergewöhnlich');
  wahr(icen(r, 8) >= 1.7, 'Juli stark');
  wahr(icen(r, 9) < 1.7, 'August nicht mehr stark');
});

test('Schnelles Ende: ab Juli neutral', () => {
  const r = [nov, ...VARIANTEN_2026.schnell.verlauf];
  wahr(icen(r, 7) >= 0.4, 'Juni noch schwach');
  wahr(icen(r, 8) < 0.4, 'Juli neutral');
});

test('Schnelles Ende: zwei Monate nach dem Dezember höchstens zwei Drittel davon', () => {
  const v = VARIANTEN_2026.schnell.verlauf;
  wahr(v[2] <= v[0] * 2 / 3);
});
