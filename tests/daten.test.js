import { test, gleich, wahr } from './pruefer.js';
import { REGIONEN } from '../daten/regionen.js';
import { KENNZAHLEN } from '../daten/kennzahlen.js';
import { TEXTE } from '../js/texte.js';

const IDS = ['tumbes', 'piura', 'lambayeque', 'la_libertad', 'el_oro', 'guayas', 'manabi'];
const endlich = (x) => typeof x === 'number' && Number.isFinite(x);

test('Regionen vollständig', () => {
  gleich(REGIONEN.length, 7, 'Anzahl');
  gleich(JSON.stringify(REGIONEN.map((r) => r.id).sort()), JSON.stringify([...IDS].sort()), 'ids');
  for (const r of REGIONEN) {
    wahr(r.sstKlima.length === 12 && r.sstKlima.every(endlich), `${r.id}.sstKlima`);
    wahr(r.regenNormal.length === 12 && r.regenNormal.every((x) => endlich(x) && x >= 0), `${r.id}.regenNormal`);
    wahr(r.einwohner > 0, `${r.id}.einwohner`);
    wahr(r.anteilFlussnaehe > 0 && r.anteilFlussnaehe < 1, `${r.id}.anteilFlussnaehe`);
    wahr(r.abflussGrenze > 0, `${r.id}.abflussGrenze`);
    wahr(TEXTE.de[`region.${r.id}`] && TEXTE.es[`region.${r.id}`], `Name region.${r.id}`);
  }
});

test('Regenzeit sichtbar', () => {
  const p = REGIONEN.find((r) => r.id === 'piura').regenNormal;
  const janApr = p[0] + p[1] + p[2] + p[3];
  const junSep = p[5] + p[6] + p[7] + p[8];
  wahr(janApr > junSep, `Jan–Apr ${janApr} nicht größer als Jun–Sep ${junSep}`);
});

test('Kennzahlen vorhanden', () => {
  for (const e of ['1997_98', '2017', '2023']) {
    const k = KENNZAHLEN[e];
    wahr(k, `Ereignis ${e} fehlt`);
    for (const feld of ['sstSpitze', 'regenPiuraJanApr', 'betroffenePeru']) {
      wahr(endlich(k[feld]), `${e}.${feld}`);
    }
    wahr(typeof k.quelle === 'string' && k.quelle.trim().length > 0, `${e}.quelle`);
  }
  wahr(KENNZAHLEN['2026'], 'Ereignis 2026 fehlt');
});
