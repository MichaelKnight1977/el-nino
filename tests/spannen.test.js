import { test, gleich, wahr } from './pruefer.js';
import { zuSpanne, formatiereSpanne, formatiereGrad, staerkeStufe } from '../js/spannen.js';

test('Spanne 200.000', () => {
  gleich(JSON.stringify(zuSpanne(200000)), JSON.stringify([100000, 400000]));
});

test('Spanne 0', () => {
  gleich(JSON.stringify(zuSpanne(0)), JSON.stringify([0, 0]));
});

test('Spanne gerundet auf zwei Stellen', () => {
  const [u, o] = zuSpanne(123456);
  gleich(u, 62000);
  gleich(o, 250000);
});

test('Spanne kleiner Werte', () => {
  const [u, o] = zuSpanne(0.4);
  gleich(u, 0);
  gleich(o, 0);
});

test('Format Deutsch', () => {
  const s = formatiereSpanne([100000, 400000], 'de');
  wahr(s.includes('100.000') && s.includes('400.000'), s);
});

test('Format Spanisch', () => {
  const s = formatiereSpanne([100000, 400000], 'es');
  wahr(!s.includes('100.000') && /100\D?000/.test(s), s);
});

test('Format null', () => {
  gleich(formatiereSpanne([0, 0], 'de'), '0');
});

test('Grad mit Vorzeichen und Gebietsschema', () => {
  gleich(formatiereGrad(2.7, 'de'), '+2,7 °C');
  gleich(formatiereGrad(2.7, 'es'), '+2.7 °C');
  gleich(formatiereGrad(0, 'de'), '0,0 °C');
});

test('Stärkestufen der Regler', () => {
  gleich(staerkeStufe(0), 'aus');
  gleich(staerkeStufe(0.1), 'schwach');
  gleich(staerkeStufe(0.4), 'maessig');
  gleich(staerkeStufe(0.6), 'stark');
  gleich(staerkeStufe(0.8), 'sehrStark');
  gleich(staerkeStufe(1), 'sehrStark');
});
