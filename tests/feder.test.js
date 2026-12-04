import { test, nahe, wahr } from './pruefer.js';
import { erzeugeFeder } from '../js/feder.js';

const DT = 1 / 60;

test('Feder erreicht Ziel', () => {
  const f = erzeugeFeder({ wert: 0 });
  f.ziel(1);
  for (let i = 0; i < 120; i++) f.schritt(DT);
  nahe(f.wert, 1, 0.001);
  wahr(f.ruht, 'Feder ruht nicht');
});

test('Feder schwingt nicht über', () => {
  const f = erzeugeFeder({ wert: 0 });
  f.ziel(1);
  for (let i = 0; i < 120; i++) {
    const w = f.schritt(DT);
    wahr(w <= 1 + 1e-9, `Überschwingen auf ${w}`);
  }
});

test('Feder: Unterbrechung ohne Sprung', () => {
  const f = erzeugeFeder({ wert: 0 });
  f.ziel(1);
  let vorher = 0;
  for (let i = 0; i < 6; i++) vorher = f.schritt(DT);
  f.ziel(-1);
  const danach = f.schritt(DT);
  wahr(Math.abs(danach - vorher) < 0.05, `Sprung von ${vorher} auf ${danach}`);
});

test('Feder: neues Ziel startet vom aktuellen Wert', () => {
  const f = erzeugeFeder({ wert: 5 });
  nahe(f.wert, 5, 1e-12);
  wahr(f.ruht, 'ruht am Anfang nicht');
  f.ziel(5);
  wahr(f.ruht, 'gleiches Ziel weckt Feder');
});
