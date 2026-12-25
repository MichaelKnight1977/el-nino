import { test, gleich } from './pruefer.js';
import { herkunft, gemessenerRegen, gemesseneSpitze } from '../js/herkunft.js';
import { MESSREIHEN } from '../daten/messreihen.js';

test('Herkunft: gemessene Ereignisse treiben Wind und Meer, der Rest ist Modell', () => {
  gleich(herkunft('wind', true), 'messung');
  gleich(herkunft('meer', true), 'messung');
  for (const g of ['regen', 'fluesse', 'menschen']) gleich(herkunft(g, true), 'modell', g);
});

test('Herkunft: im Normaljahr ist alles Modell', () => {
  for (const g of ['wind', 'meer', 'regen', 'fluesse', 'menschen']) gleich(herkunft(g, false), 'modell', g);
});

test('Gemessener Regen je Region und Monat, sonst null', () => {
  gleich(gemessenerRegen(MESSREIHEN['2017'], 'piura', 9), 481.0, 'Piura März 2017');
  gleich(gemessenerRegen(MESSREIHEN['2017'], 'piura', 0), null, 'Juni ohne Messung');
  gleich(gemessenerRegen(MESSREIHEN['2017'], 'manabi', 9), null, 'Region ohne Reihe');
  gleich(gemessenerRegen(null, 'piura', 9), null, 'Normaljahr');
});

test('Gemessene Spitze: nur Messwerte, nicht die Annahme ab Dezember 2026', () => {
  gleich(gemesseneSpitze(MESSREIHEN['2026']), 5.68);
  gleich(gemesseneSpitze(MESSREIHEN['2017']), 1.83);
  gleich(gemesseneSpitze(null), null);
});
