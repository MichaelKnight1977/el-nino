import { test, gleich } from './pruefer.js';
import { KARTE } from '../daten/karte.js';
import { REGIONEN } from '../daten/regionen.js';

test('Karte passt zu Regionen', () => {
  const ids = KARTE.features.map((f) => f.properties.id).filter(Boolean);
  for (const r of REGIONEN) gleich(ids.filter((i) => i === r.id).length, 1, r.id);
  gleich(ids.filter((i) => i === 'meer').length, 1, 'meer');
});
