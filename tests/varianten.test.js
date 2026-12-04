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

test('Varianten schließen an die Messung im November an', () => {
  for (const id of ids) wahr(Math.abs(VARIANTEN_2026[id].verlauf[0] - nov) <= 1, id);
});

test('Länger warm über ENFEN über schnellem Ende', () => {
  for (let i = 0; i < 12; i++) {
    const [w, e, s] = ids.map((id) => VARIANTEN_2026[id].verlauf[i]);
    wahr(w >= e && e >= s, `Monat ${i}`);
  }
});

test('ENFEN-Variante: außergewöhnlich bis Februar, stark bis Mai, danach Abklingen', () => {
  // Reihe mit November davor, Index 0 = November 2026, 3 = Februar 2027, 4 = März 2027
  const r = [nov, ...VARIANTEN_2026.enfen.verlauf];
  wahr(icen(r, 3) >= 3.0, 'Februar');
  wahr(icen(r, 4) < 3.0, 'März');
  wahr(icen(r, 6) >= 1.7, 'Mai stark');
  wahr(icen(r, 7) < 1.7, 'Juni nicht mehr stark');
  wahr(icen(r, 8) < 0.4, 'Juli neutral (N° 20: Abklingen bis Juli)');
});

test('Länger warm: zwei Monate länger als ENFEN, außergewöhnlich bis April, stark bis Juli', () => {
  const r = [nov, ...VARIANTEN_2026.warm.verlauf];
  wahr(icen(r, 5) >= 3.0, 'April');
  wahr(icen(r, 6) < 3.0, 'Mai nicht mehr außergewöhnlich');
  wahr(icen(r, 8) >= 1.7, 'Juli stark');
  wahr(icen(r, 9) < 1.7, 'August nicht mehr stark');
});

test('Schnelles Ende: ab Juli neutral', () => {
  const r = [nov, ...VARIANTEN_2026.schnell.verlauf];
  wahr(icen(r, 7) >= 0.4, 'Juni noch schwach');
  wahr(icen(r, 8) < 0.4, 'Juli neutral');
});

test('Schnelles Ende: im Januar höchstens zwei Drittel des Novembers', () => {
  wahr(VARIANTEN_2026.schnell.verlauf[1] <= nov * 2 / 3);
});
