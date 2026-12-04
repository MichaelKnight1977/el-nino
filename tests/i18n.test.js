import { test, gleich, wahr } from './pruefer.js';
import { t, aktuelleSprache, setzeSprache, _zuruecksetzen } from '../js/i18n.js';
import { TEXTE } from '../js/texte.js';

test('Texte vollständig', () => {
  const de = Object.keys(TEXTE.de).sort();
  const es = Object.keys(TEXTE.es).sort();
  gleich(JSON.stringify(es), JSON.stringify(de), 'Schlüssel es/de');
  for (const sprache of ['de', 'es']) {
    for (const [k, v] of Object.entries(TEXTE[sprache])) {
      wahr(typeof v === 'string' && v.trim().length > 0, `leerer Text ${sprache}.${k}`);
    }
  }
});

test('Voreinstellung Deutsch', () => {
  localStorage.removeItem('elnino.sprache');
  _zuruecksetzen();
  gleich(aktuelleSprache(), 'de');
});

test('Umschalten', () => {
  _zuruecksetzen();
  setzeSprache('es');
  gleich(t('reiter.simulation'), TEXTE.es['reiter.simulation']);
  gleich(document.documentElement.lang, 'es');
  setzeSprache('de');
});

test('Platzhalter', () => {
  wahr(t('test.platzhalter', { n: 3 }).includes('3'), 'Platzhalter nicht ersetzt');
});

test('Fehlender Schlüssel', () => {
  gleich(t('gibt.es.nicht'), 'gibt.es.nicht');
});

test('Speicher gesperrt', () => {
  const wirf = () => { throw new Error('gesperrt'); };
  const gesperrt = { getItem: wirf, setItem: wirf, removeItem: wirf };
  const hatteEigenes = Object.prototype.hasOwnProperty.call(globalThis, 'localStorage');
  const alt = globalThis.localStorage;
  Object.defineProperty(globalThis, 'localStorage', { value: gesperrt, configurable: true, writable: true });
  try {
    _zuruecksetzen();
    setzeSprache('es');
    gleich(aktuelleSprache(), 'es');
  } finally {
    if (hatteEigenes) Object.defineProperty(globalThis, 'localStorage', { value: alt, configurable: true, writable: true });
    else delete globalThis.localStorage;
    setzeSprache('de');
  }
});

test('Spanisch nutzt Punkt als Dezimaltrenner', () => {
  for (const [k, v] of Object.entries(TEXTE.es)) {
    wahr(!/\d,\d\s?°C/.test(v), `es.${k}: ${v}`);
  }
});
