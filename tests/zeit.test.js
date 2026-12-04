import { test, gleich } from './pruefer.js';
import { monatsText } from '../js/zeit.js';
import { setzeSprache } from '../js/i18n.js';

test('Monatstext mit Jahr', () => {
  setzeSprache('de');
  gleich(monatsText(0, 1997), 'Juni 1997');
  gleich(monatsText(9, 1997), 'März 1998');
});

test('Monatstext ohne Jahr', () => {
  setzeSprache('de');
  gleich(monatsText(0, null), 'Juni, Jahr 1');
  gleich(monatsText(7, null), 'Januar, Jahr 2');
});

test('Monatstext kurz und Spanisch', () => {
  setzeSprache('es');
  gleich(monatsText(9, 2016, { kurz: true }), 'mar 2017');
  gleich(monatsText(9, null, { kurz: true }), 'mar');
  setzeSprache('de');
});
