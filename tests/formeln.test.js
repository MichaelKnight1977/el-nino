import { test, gleich, wahr } from './pruefer.js';
import { ABSCHNITTE, genutzteFaktoren, textSchluessel, faktorText, REGIONEN_SPALTEN } from '../js/formeln.js';
import { FAKTOREN } from '../js/modell.js';
import { REGIONEN } from '../daten/regionen.js';
import { TEXTE } from '../js/texte.js';

test('Formeln: jeder Faktor des Modells ist erklärt', () => {
  const genutzt = genutzteFaktoren();
  for (const k of Object.keys(FAKTOREN)) wahr(genutzt.has(k), k);
  for (const k of genutzt) wahr(k in FAKTOREN, `unbekannt: ${k}`);
});

test('Formeln: alle Texte in beiden Sprachen', () => {
  for (const k of textSchluessel()) {
    wahr(typeof TEXTE.de[k] === 'string' && TEXTE.de[k].length > 0, `de ${k}`);
    wahr(typeof TEXTE.es[k] === 'string' && TEXTE.es[k].length > 0, `es ${k}`);
  }
});

test('Formeln: Links mit Titel und https in beiden Sprachen', () => {
  for (const a of ABSCHNITTE) {
    wahr(a.links.length > 0, a.id);
    for (const l of a.links) for (const sp of ['de', 'es']) {
      wahr(l[sp][0].length > 0, `${a.id} ${sp}`);
      wahr(/^https:\/\//.test(l[sp][1]), `${a.id} ${sp} ${l[sp][1]}`);
    }
  }
});

test('Formeln: MathML-Elemente sind geschlossen', () => {
  for (const a of ABSCHNITTE) for (const f of [...a.formeln, ...a.symbole.map((s) => s.s)]) {
    const auf = (f.match(/<m[a-z]+[\s>]/g) || []).length - (f.match(/<m[a-z]+[^>]*\/>/g) || []).length;
    const zu = (f.match(/<\/m[a-z]+>/g) || []).length;
    gleich(auf, zu, `${a.id}: ${f.slice(0, 60)}`);
  }
});

test('Formeln: Werte mit Dezimaltrenner der Sprache', () => {
  gleich(faktorText('regenSchwelle', 'de'), '26,94');
  gleich(faktorText('regenSchwelle', 'es'), '26.94');
  gleich(faktorText('vorsorgeGrenze', 'de'), '0,7 / 1 / 1,5');
  gleich(faktorText('saison', 'es').split(' · ').length, 12);
});

test('Formeln: regionale Werte gibt es für jede Region', () => {
  for (const r of REGIONEN) for (const sp of REGIONEN_SPALTEN) {
    if (sp.nurPeru && r.land !== 'PE') continue;
    wahr(Number.isFinite(r[sp.r]), `${r.id} ${sp.r}`);
  }
});
