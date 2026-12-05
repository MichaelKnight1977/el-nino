// Formeln des Rechenmodells für die Ansicht „Formeln“. Rein beschreibend, ohne DOM.
// Formeln als MathML (sprachneutral), Erklärungen über Schlüssel in js/texte.js.
// Werte kommen aus FAKTOREN und REGIONEN, damit die Ansicht immer zum Modell passt.
// Gleicher Inhalt für den Vault: docs/Formeln.md (bei Änderungen beide nachführen).
import { FAKTOREN } from './modell.js';
import { REGIONEN } from '../daten/regionen.js';

// ---------- MathML-Bausteine ----------
const mi = (x) => `<mi>${x}</mi>`;
const mn = (x) => `<mn>${x}</mn>`;
const mo = (x) => `<mo>${x}</mo>`;
const row = (...a) => `<mrow>${a.join('')}</mrow>`;
const sub = (a, b) => `<msub>${a}${b}</msub>`;
const sup = (a, b) => `<msup>${a}${b}</msup>`;
const frac = (a, b) => `<mfrac>${a}${b}</mfrac>`;
const kl = (...a) => row(mo('('), ...a, mo(')'));
const quer = (a) => `<mover>${a}<mo>&#x2015;</mo></mover>`;
const delta = `<mi mathvariant="normal">Δ</mi>`;
const fn = (name, ...arg) => row(mi(name), mo('&#x2061;'), kl(...arg));
const fall = (...zeilen) => row(mo('{'), `<mtable columnalign="left">${zeilen.map(([a, b]) => `<mtr><mtd>${a}</mtd><mtd>${b}</mtd></mtr>`).join('')}</mtable>`);
const gl = (...a) => `<math class="gl">${row(...a)}</math>`;
const sym = (...a) => `<math>${row(...a)}</math>`;
const mal = mo('·');

const t_ = mi('t');
const tm1 = row(mi('t'), mo('−'), mn('1'));
const tm2 = row(mi('t'), mo('−'), mn('2'));
const h = (i) => sub(mi('h'), i);
const dTN = sub(row(delta, mi('T')), row(mn('1'), mo('+'), mn('2')));
const dTs = sup(row(delta, mi('T')), mo('*'));
const dT = row(delta, mi('T'));
const Tq = sub(quer(mi('T')), mi('m'));
const Rq = sub(quer(mi('R')), mi('m'));
const S_m = sub(mi('S'), mi('m'));
const S_s = sub(sup(mi('S'), mo('*')), mi('m'));
const L = (x, a, b) => row(sub(mi('L'), row(a, mo(','), b)), kl(x));

// ---------- Abschnitte ----------
// symbole: s = Symbol (MathML), k = Text-Schlüssel, f = Name in FAKTOREN, e = Einheit,
//          r = regionaler Wert (Spalte der Regionentabelle), w = Text-Schlüssel statt eines Werts
export const ABSCHNITTE = [
  {
    id: 'kette',
    formeln: [],
    symbole: [
      { s: sym(t_), k: 'formeln.sym.t' },
      { s: sym(mi('m')), k: 'formeln.sym.m' },
    ],
    links: [
      { de: ['El Niño', 'https://de.wikipedia.org/wiki/El_Ni%C3%B1o'], es: ['El Niño', 'https://es.wikipedia.org/wiki/El_Ni%C3%B1o'] },
      { de: ['Walker-Zirkulation', 'https://de.wikipedia.org/wiki/Walker-Zirkulation'], es: ['Vientos alisios', 'https://es.wikipedia.org/wiki/Vientos_alisios'] },
    ],
  },
  {
    id: 'huelle',
    formeln: [
      gl(h(t_), mo('='), mi('γ'), mal, h(tm1), mo('+'), kl(mn('1'), mo('−'), mi('γ')), mal, sub(mi('a'), t_)),
      gl(sub(mi('a'), t_), mo('='), fall([mn('1'), row(mtext('formeln.wenn'), mi('b'), mo('≤'), t_, mo('&lt;'), mi('b'), mo('+'), mi('n'))], [mn('0'), mtext('formeln.sonst')])),
    ],
    symbole: [
      { s: sym(h(t_)), k: 'formeln.sym.h' },
      { s: sym(mi('γ')), k: 'formeln.sym.gamma', f: 'glaettung' },
      { s: sym(mi('b'), mo(','), mi('n')), k: 'formeln.sym.bn', w: 'formeln.wert.regler' },
    ],
    links: [
      { de: ['Exponentielle Glättung', 'https://de.wikipedia.org/wiki/Exponentielle_Gl%C3%A4ttung'], es: ['Suavizamiento exponencial', 'https://es.wikipedia.org/wiki/Suavizamiento_exponencial'] },
    ],
  },
  {
    id: 'antrieb',
    formeln: [
      gl(mtext('formeln.frei'), dTN, mo('='), sub(mi('k'), mi('P')), mal, mi('P'), mal, h(row(mi('t'), mo('−'), mi('d'))), mo('+'), sub(mi('k'), mi('K')), mal, mi('K'), mal, h(t_)),
      gl(mtext('formeln.gemessen'), dTN, mo('='), mi('s'), mal, sub(mi('M'), row(mi('t'), mo('−'), mi('τ')))),
      gl(mtext('formeln.frei'), sub(mi('w'), mi('P')), mo('='), mi('P'), mal, h(t_), '<mspace width="1.5em"/>', sub(mi('w'), mi('K')), mo('='), mi('K'), mal, h(t_)),
      gl(mtext('formeln.gemessen'), sub(mi('w'), t_), mo('='), fn('min', mn('1'), mo(','), fn('max', mn('0'), mo(','), frac(dTN, sub(mi('k'), mi('P')))))),
    ],
    symbole: [
      { s: sym(dTN), k: 'formeln.sym.dTN', e: '°C' },
      { s: sym(mi('P'), mo(','), mi('K')), k: 'formeln.sym.PK', w: 'formeln.wert.regler' },
      { s: sym(sub(mi('k'), mi('P'))), k: 'formeln.sym.kP', f: 'pazifikNino12', e: '°C' },
      { s: sym(sub(mi('k'), mi('K'))), k: 'formeln.sym.kK', f: 'kuesteNino12', e: '°C' },
      { s: sym(mi('d')), k: 'formeln.sym.d', f: 'verzoegerungPazifik', e: 'formeln.einheit.monate' },
      { s: sym(sub(mi('M'), t_)), k: 'formeln.sym.M', e: '°C' },
      { s: sym(mi('s'), mo(','), mi('τ')), k: 'formeln.sym.stau', w: 'formeln.wert.regler' },
      { s: sym(sub(mi('w'), t_)), k: 'formeln.sym.w' },
    ],
    links: [
      { de: ['Niño-Regionen und Messreihe (NOAA)', 'https://www.ncei.noaa.gov/access/monitoring/enso/sst'], es: ['Regiones Niño y serie medida (NOAA)', 'https://www.ncei.noaa.gov/access/monitoring/enso/sst'] },
      { de: ['Monatswerte Niño 1+2 (NOAA CPC)', 'https://www.cpc.ncep.noaa.gov/data/indices/sstoi.indices'], es: ['Valores mensuales Niño 1+2 (NOAA CPC)', 'https://www.cpc.ncep.noaa.gov/data/indices/sstoi.indices'] },
      { de: ['Passat', 'https://de.wikipedia.org/wiki/Passat'], es: ['Vientos alisios', 'https://es.wikipedia.org/wiki/Vientos_alisios'] },
    ],
  },
  {
    id: 'kueste',
    formeln: [
      gl(mtext('formeln.frei'), dTs, mo('='), frac(mi('μ'), sub(mi('μ'), mi('P'))), mal, sub(mi('c'), mi('P')), mal, mi('P'), mal, h(row(mi('t'), mo('−'), mi('d'))), mo('+'), mi('κ'), mal, sub(mi('c'), mi('K')), mal, mi('K'), mal, h(t_)),
      gl(mtext('formeln.gemessen'), dTs, mo('='), fall([row(mi('μ'), mal, sub(mi('c'), mi('M')), mal, mi('β'), mal, dTN), row(mtext('formeln.wenn'), dTN, mo('&gt;'), mn('0'))], [dTN, mtext('formeln.sonst')])),
      gl(sub(mi('L'), row(mi('a'), mo(','), mi('b'))), kl(mi('x')), mo('='), fall([mi('x'), row(mtext('formeln.wenn'), mi('x'), mo('≤'), mi('a'))], [row(mi('a'), mo('+'), kl(mi('b'), mo('−'), mi('a')), mal, fn('tanh', frac(row(mi('x'), mo('−'), mi('a')), row(mi('b'), mo('−'), mi('a'))))), mtext('formeln.sonst')])),
      gl(mi('T'), mo('='), L(row(Tq, mo('+'), L(dTs, sub(dT, mn('1')), sub(dT, mn('2')))), sub(mi('T'), mn('1')), sub(mi('T'), mn('2')))),
      gl(mi('μ'), mo('='), sub(mi('μ'), mn('0')), mo('+'), kl(mn('1'), mo('−'), sub(mi('μ'), mn('0'))), mal, mi('κ'), mtext('formeln.ohneMu')),
    ],
    symbole: [
      { s: sym(mi('T')), k: 'formeln.sym.T', e: '°C' },
      { s: sym(Tq), k: 'formeln.sym.Tq', e: '°C', w: 'formeln.wert.region' },
      { s: sym(dTs), k: 'formeln.sym.dTs', e: '°C' },
      { s: sym(sub(mi('c'), mi('P'))), k: 'formeln.sym.cP', f: 'pazifikKueste', e: '°C' },
      { s: sym(sub(mi('c'), mi('K'))), k: 'formeln.sym.cK', f: 'kuesteKueste', e: '°C' },
      { s: sym(mi('μ')), k: 'formeln.sym.mu', r: 'messFaktor' },
      { s: sym(sub(mi('μ'), mi('P'))), k: 'formeln.sym.muP', f: 'messBezug' },
      { s: sym(sub(mi('μ'), mn('0'))), k: 'formeln.sym.mu0', f: 'messBasis' },
      { s: sym(mi('κ')), k: 'formeln.sym.kappa', r: 'kuestenFaktor' },
      { s: sym(sub(mi('c'), mi('M'))), k: 'formeln.sym.cM', f: 'messKueste' },
      { s: sym(mi('β')), k: 'formeln.sym.beta', w: 'formeln.wert.beta' },
      { s: sym(sub(dT, mn('1')), mo(','), sub(dT, mn('2'))), k: 'formeln.sym.dT12', f: ['anomalieWeich', 'anomalieGrenze'], e: '°C' },
      { s: sym(sub(mi('T'), mn('1')), mo(','), sub(mi('T'), mn('2'))), k: 'formeln.sym.T12', f: ['sstWeich', 'sstGrenze'], e: '°C' },
    ],
    links: [
      { de: ['Meeresoberflächentemperatur', 'https://de.wikipedia.org/wiki/Meeresoberfl%C3%A4chentemperatur'], es: ['Temperatura superficial del mar', 'https://es.wikipedia.org/wiki/Temperatura_superficial_del_mar'] },
      { de: ['Humboldtstrom', 'https://de.wikipedia.org/wiki/Humboldtstrom'], es: ['Corriente de Humboldt', 'https://es.wikipedia.org/wiki/Corriente_de_Humboldt'] },
      { de: ['Tangens hyperbolicus', 'https://de.wikipedia.org/wiki/Tangens_hyperbolicus_und_Kotangens_hyperbolicus'], es: ['Tangente hiperbólica', 'https://es.wikipedia.org/wiki/Tangente_hiperb%C3%B3lica'] },
      { de: ['El Niño Costero (spanisch)', 'https://es.wikipedia.org/wiki/El_Ni%C3%B1o_costero'], es: ['El Niño costero', 'https://es.wikipedia.org/wiki/El_Ni%C3%B1o_costero'] },
    ],
  },
  {
    id: 'regen',
    formeln: [
      gl(fn('g', mi('T')), mo('='), sup(fn('max', mn('0'), mo(','), mi('T'), mo('−'), mi('θ')), mi('p'))),
      gl(S_s, mo('='), fn('max', S_m, mo(','), fn('min', mn('1'), mo(','), fn('max', mn('0'), mo(','), frac(row(mi('T'), mo('−'), sub(mi('T'), mi('S'))), sub(mi('b'), mi('S'))))))),
      gl(sub(mi('R'), mtext('formeln.idx.roh')), mo('='), sub(mi('c'), mi('R')), mal, S_s, mal, kl(fn('g', mi('T')), mo('−'), fn('g', Tq))),
      gl(sub(mi('R'), mo('+')), mo('='), fall([row(sub(mi('R'), mi('max')), mal, kl(mn('1'), mo('−'), sup(mi('e'), row(mo('−'), frac(sub(mi('R'), mtext('formeln.idx.roh')), sub(mi('R'), mi('max'))))))), row(mtext('formeln.wenn'), sub(mi('R'), mtext('formeln.idx.roh')), mo('&gt;'), mn('0'))], [sub(mi('R'), mtext('formeln.idx.roh')), mtext('formeln.sonst')])),
      gl(sub(mi('R'), t_), mo('='), fn('max', mn('0'), mo(','), Rq, mo('+'), sub(mi('R'), mo('+')), mo('+'), sub(mi('I'), t_))),
    ],
    symbole: [
      { s: sym(sub(mi('R'), t_)), k: 'formeln.sym.R', e: 'mm' },
      { s: sym(Rq), k: 'formeln.sym.Rq', e: 'mm', w: 'formeln.wert.region' },
      { s: sym(mi('θ')), k: 'formeln.sym.theta', f: 'regenSchwelle', e: '°C' },
      { s: sym(mi('p')), k: 'formeln.sym.p', f: 'regenExponent' },
      { s: sym(sub(mi('c'), mi('R'))), k: 'formeln.sym.cR', f: 'regenFaktor', e: 'formeln.einheit.mmGrad' },
      { s: sym(S_m), k: 'formeln.sym.S', f: 'saison' },
      { s: sym(S_s), k: 'formeln.sym.Ss' },
      { s: sym(sub(mi('T'), mi('S'))), k: 'formeln.sym.TS', f: 'saisonFreiAb', e: '°C' },
      { s: sym(sub(mi('b'), mi('S'))), k: 'formeln.sym.bS', f: 'saisonFreiBreite', e: '°C' },
      { s: sym(sub(mi('R'), mi('max'))), k: 'formeln.sym.Rmax', f: 'regenMax', e: 'mm' },
      { s: sym(sub(mi('I'), t_)), k: 'formeln.sym.I', e: 'mm', w: 'formeln.wert.szenario' },
    ],
    links: [
      { de: ['Konvektion', 'https://de.wikipedia.org/wiki/Konvektion'], es: ['Convección atmosférica', 'https://es.wikipedia.org/wiki/Convecci%C3%B3n_atmosf%C3%A9rica'] },
      { de: ['Clausius-Clapeyron-Gleichung', 'https://de.wikipedia.org/wiki/Clausius-Clapeyron-Gleichung'], es: ['Relación de Clausius-Clapeyron', 'https://es.wikipedia.org/wiki/Relaci%C3%B3n_de_Clausius-Clapeyron'] },
      { de: ['Beschränktes Wachstum', 'https://de.wikipedia.org/wiki/Beschr%C3%A4nktes_Wachstum'], es: ['Función exponencial', 'https://es.wikipedia.org/wiki/Funci%C3%B3n_exponencial'] },
    ],
  },
  {
    id: 'abfluss',
    formeln: [
      gl(sub(mi('W'), t_), mo('='), mi('r'), mal, sub(mi('W'), tm1), mo('+'), sub(mi('R'), t_)),
      gl(sub(mi('α'), t_), mo('='), fn('min', sub(mi('α'), mi('max')), mo(','), sub(mi('α'), mn('0')), mo('+'), frac(sub(mi('W'), t_), sub(mi('W'), mn('0'))))),
      gl(sub(mi('A'), t_), mo('='), sub(mi('c'), mi('A')), mal, mi('λ'), mal, S_s, mal, fn('max', mn('0'), mo(','), dTN)),
      gl(sub(mi('Q'), t_), mo('='), sub(mi('α'), t_), mal, sub(mi('R'), t_), mo('+'), sub(mi('A'), t_), mo('+'), mi('q'), mal, sub(mi('Q'), tm1)),
    ],
    symbole: [
      { s: sym(sub(mi('W'), t_)), k: 'formeln.sym.W', e: 'mm' },
      { s: sym(mi('r')), k: 'formeln.sym.r', f: 'speicherRest' },
      { s: sym(sub(mi('α'), t_)), k: 'formeln.sym.alpha' },
      { s: sym(sub(mi('α'), mn('0')), mo(','), sub(mi('α'), mi('max'))), k: 'formeln.sym.alpha0', f: ['abflussBasis', 'abflussMax'] },
      { s: sym(sub(mi('W'), mn('0'))), k: 'formeln.sym.W0', f: 'abflussSpeicher', e: 'mm' },
      { s: sym(sub(mi('A'), t_)), k: 'formeln.sym.A', e: 'mm' },
      { s: sym(sub(mi('c'), mi('A'))), k: 'formeln.sym.cA', f: 'andenFaktor', e: 'formeln.einheit.mmGrad' },
      { s: sym(mi('λ')), k: 'formeln.sym.lambda', r: 'andenAnteil' },
      { s: sym(sub(mi('Q'), t_)), k: 'formeln.sym.Q', e: 'mm' },
      { s: sym(mi('q')), k: 'formeln.sym.q', f: 'abflussRest' },
    ],
    links: [
      { de: ['Abflussbeiwert', 'https://de.wikipedia.org/wiki/Abflussbeiwert'], es: ['Coeficiente de escorrentía', 'https://es.wikipedia.org/wiki/Coeficiente_de_escorrent%C3%ADa'] },
      { de: ['Oberflächenabfluss', 'https://de.wikipedia.org/wiki/Oberfl%C3%A4chenabfluss'], es: ['Escorrentía', 'https://es.wikipedia.org/wiki/Escorrent%C3%ADa'] },
      { de: ['Bodenwasser', 'https://de.wikipedia.org/wiki/Bodenwasser'], es: ['Caudal', 'https://es.wikipedia.org/wiki/Caudal_(fluido)'] },
    ],
  },
  {
    id: 'flut',
    formeln: [
      gl(mi('G'), mo('='), sub(mi('G'), mi('r')), mal, sub(mi('v'), mi('V'))),
      gl(sub(mi('U'), t_), mo('='), mn('1'), mo('−'), sup(mi('e'), row(mo('−'), frac(fn('max', mn('0'), mo(','), sub(mi('Q'), t_), mo('−'), mi('G')), mi('G'))))),
    ],
    symbole: [
      { s: sym(sub(mi('U'), t_)), k: 'formeln.sym.U' },
      { s: sym(sub(mi('G'), mi('r'))), k: 'formeln.sym.Gr', e: 'mm', r: 'abflussGrenze' },
      { s: sym(sub(mi('v'), mi('V'))), k: 'formeln.sym.vV', f: 'vorsorgeGrenze' },
    ],
    links: [
      { de: ['Hochwasser', 'https://de.wikipedia.org/wiki/Hochwasser'], es: ['Inundación', 'https://es.wikipedia.org/wiki/Inundaci%C3%B3n'] },
      { de: ['Mure (in Peru: Huaico)', 'https://de.wikipedia.org/wiki/Mure'], es: ['Huaico', 'https://es.wikipedia.org/wiki/Huaico'] },
    ],
  },
  {
    id: 'menschen',
    formeln: [
      gl(sub(mi('B'), t_), mo('='), mi('E'), mal, mi('φ'), mal, sub(mi('U'), t_)),
      gl(sub(mi('O'), t_), mo('='), sub(mi('o'), mi('V')), mal, sub(mi('B'), t_), '<mspace width="2em"/>', mtext('formeln.ernte'), mo('='), mi('ε'), mal, sub(mi('U'), t_)),
      gl(sub(mi('H'), t_), mo('='), frac(sub(mi('O'), t_), mi('η')), mal, mi('ζ')),
      gl(sub(mi('N'), t_), mo('='), mi('ρ'), mal, frac(mi('ℓ'), mn('1000')), mal, sub(mi('max'), row(mi('s'), mo('≤'), mi('t'))), sub(mi('U'), mi('s'))),
      gl(sub(row(delta, mi('R')), t_), mo('='), fn('max', mn('0'), mo(','), sub(mi('R'), t_), mo('−'), Rq)),
      gl(sub(mi('D'), t_), mo('='), mi('E'), mal, mi('δ'), mal, fn('min', mn('1'), mo(','), frac(row(sub(row(delta, mi('R')), tm1), mo('+'), sub(row(delta, mi('R')), tm2)), sub(mi('R'), mi('D')))), mal, fall([mn('1'), row(mtext('formeln.wenn'), mi('T'), mo('&gt;'), sub(mi('T'), mi('D')))], [mn('0.3'), mtext('formeln.sonst')])),
    ],
    symbole: [
      { s: sym(sub(mi('B'), t_)), k: 'formeln.sym.B' },
      { s: sym(mi('E')), k: 'formeln.sym.E', r: 'einwohner' },
      { s: sym(mi('φ')), k: 'formeln.sym.phi', r: 'anteilFlussnaehe' },
      { s: sym(sub(mi('o'), mi('V'))), k: 'formeln.sym.oV', f: 'vorsorgeObdachlos' },
      { s: sym(sub(mi('H'), t_)), k: 'formeln.sym.H' },
      { s: sym(mi('η')), k: 'formeln.sym.eta', r: 'haushalt' },
      { s: sym(mi('ζ')), k: 'formeln.sym.zeta', f: 'hausZerstoert' },
      { s: sym(sub(mi('N'), t_)), k: 'formeln.sym.N' },
      { s: sym(mi('ρ')), k: 'formeln.sym.rho', f: 'brueckenDichte' },
      { s: sym(mi('ℓ')), k: 'formeln.sym.ell', e: 'km', r: 'strassenKm' },
      { s: sym(mi('ε')), k: 'formeln.sym.eps', f: 'ernteAnteil' },
      { s: sym(mi('δ')), k: 'formeln.sym.delta', f: 'dengueRate' },
      { s: sym(sub(mi('R'), mi('D'))), k: 'formeln.sym.RD', f: 'dengueRegen', e: 'mm' },
      { s: sym(sub(mi('T'), mi('D'))), k: 'formeln.sym.TD', f: 'dengueWaerme', e: '°C' },
    ],
    links: [
      { de: ['Denguefieber', 'https://de.wikipedia.org/wiki/Denguefieber'], es: ['Dengue', 'https://es.wikipedia.org/wiki/Dengue'] },
      { de: ['Gelbfiebermücke', 'https://de.wikipedia.org/wiki/Gelbfieberm%C3%BCcke'], es: ['Aedes aegypti', 'https://es.wikipedia.org/wiki/Aedes_aegypti'] },
    ],
  },
  {
    id: 'einordnung',
    formeln: [
      gl(sub(mi('B'), mtext('formeln.idx.ges')), mo('='), row(`<munder><mo>∑</mo><mi>r</mi></munder>`), sub(mi('max'), t_), sub(mi('B'), row(mi('r'), mo(','), t_)), '<mspace width="2em"/>', sub(mi('D'), mtext('formeln.idx.ges')), mo('='), row(`<munder><mo>∑</mo><mi>r</mi></munder>`), row(`<munder><mo>∑</mo><mi>t</mi></munder>`), sub(mi('D'), row(mi('r'), mo(','), t_))),
      gl(sub(mi('H'), mtext('formeln.idx.ges')), mo('='), row(`<munder><mo>∑</mo><mi>r</mi></munder>`), sub(mi('max'), t_), sub(mi('H'), row(mi('r'), mo(','), t_)), '<mspace width="2em"/>', sub(mi('N'), mtext('formeln.idx.ges')), mo('='), row(`<munder><mo>∑</mo><mi>r</mi></munder>`), sub(mi('max'), t_), sub(mi('N'), row(mi('r'), mo(','), t_))),
      gl(fn('S', mi('x')), mo('='), row(mo('['), frac(mi('x'), mn('2')), mo(','), mn('2'), mi('x'), mo(']'))),
      gl(sub(mi('ICEN'), t_), mo('='), frac(row(sub(dTN, tm1), mo('+'), sub(dTN, t_), mo('+'), sub(dTN, row(mi('t'), mo('+'), mn('1')))), mn('3'))),
    ],
    symbole: [
      { s: sym(sub(mi('B'), mtext('formeln.idx.ges'))), k: 'formeln.sym.Bges' },
      { s: sym(sub(mi('D'), mtext('formeln.idx.ges'))), k: 'formeln.sym.Dges' },
      { s: sym(sub(mi('H'), mtext('formeln.idx.ges'))), k: 'formeln.sym.Hges' },
      { s: sym(sub(mi('N'), mtext('formeln.idx.ges'))), k: 'formeln.sym.Nges' },
      { s: sym(fn('S', mi('x'))), k: 'formeln.sym.Spanne' },
      { s: sym(mi('ICEN')), k: 'formeln.sym.ICEN', e: '°C' },
    ],
    links: [
      { de: ['Gleitender Mittelwert', 'https://de.wikipedia.org/wiki/Gleitender_Mittelwert'], es: ['Media móvil', 'https://es.wikipedia.org/wiki/Media_m%C3%B3vil'] },
      { de: ['Niño Costero und ICEN (spanisch)', 'https://es.wikipedia.org/wiki/Ni%C3%B1o_costero'], es: ['Niño costero e ICEN', 'https://es.wikipedia.org/wiki/Ni%C3%B1o_costero'] },
    ],
  },
  {
    id: 'kalibrierung',
    formeln: [
      gl(mi('Z'), mo('='), row(`<munder><mo>∑</mo><mi>i</mi></munder>`), sub(mi('g'), mi('i')), mal, sup(mi('ln'), mn('2')), kl(frac(row(sub(mi('y'), mi('i')), mo('+'), sub(mi('c'), mi('i'))), row(sub(mi('ŷ'), mi('i')), mo('+'), sub(mi('c'), mi('i')))))),
    ],
    symbole: [
      { s: sym(sub(mi('y'), mi('i')), mo(','), sub(mi('ŷ'), mi('i'))), k: 'formeln.sym.y' },
      { s: sym(sub(mi('g'), mi('i'))), k: 'formeln.sym.gi' },
      { s: sym(sub(mi('c'), mi('i'))), k: 'formeln.sym.c' },
    ],
    links: [
      { de: ['Methode der kleinsten Quadrate', 'https://de.wikipedia.org/wiki/Methode_der_kleinsten_Quadrate'], es: ['Mínimos cuadrados', 'https://es.wikipedia.org/wiki/M%C3%ADnimos_cuadrados'] },
      { de: ['Logarithmus', 'https://de.wikipedia.org/wiki/Logarithmus'], es: ['Logaritmo', 'https://es.wikipedia.org/wiki/Logaritmo'] },
      { de: ['Mustersuche', 'https://de.wikipedia.org/wiki/Mustersuche'], es: ['Búsqueda de patrones', 'https://es.wikipedia.org/wiki/B%C3%BAsqueda_de_patrones_(optimizaci%C3%B3n)'] },
    ],
  },
];

// Textbausteine in Formeln: Platzhalter, die beim Zeichnen übersetzt werden
function mtext(schluessel) {
  return `<mtext data-t="${schluessel}"></mtext>`;
}

// Spalten der Regionentabelle
export const REGIONEN_SPALTEN = [
  { r: 'einwohner', k: 'formeln.sym.E', s: sym(mi('E')) },
  { r: 'anteilFlussnaehe', k: 'formeln.sym.phi', s: sym(mi('φ')) },
  { r: 'haushalt', k: 'formeln.sym.eta', s: sym(mi('η')) },
  { r: 'strassenKm', k: 'formeln.sym.ell', s: sym(mi('ℓ')), nurPeru: true },
  { r: 'kuestenFaktor', k: 'formeln.sym.kappa', s: sym(mi('κ')) },
  { r: 'messFaktor', k: 'formeln.sym.mu', s: sym(mi('μ')) },
  { r: 'andenAnteil', k: 'formeln.sym.lambda', s: sym(mi('λ')) },
  { r: 'abflussGrenze', k: 'formeln.sym.Gr', s: sym(sub(mi('G'), mi('r'))) },
];

const FORMAT = { de: 'de-DE', es: 'es-PE' };
export function zahlText(x, sprache, stellen = 3) {
  return new Intl.NumberFormat(FORMAT[sprache] || 'de-DE', { maximumFractionDigits: stellen }).format(x);
}

// Wert eines Faktors als Text. Zahlenreihen (saison) und Stufen (Vorsorge) werden aufgelistet.
export function faktorText(name, sprache, F = FAKTOREN) {
  const w = F[name];
  if (Array.isArray(w)) return w.map((x) => zahlText(x, sprache, 2)).join(' · ');
  if (w && typeof w === 'object') return Object.values(w).map((x) => zahlText(x, sprache, 2)).join(' / ');
  return zahlText(w, sprache);
}

// Alle Namen aus FAKTOREN, die in den Abschnitten vorkommen
export function genutzteFaktoren() {
  const namen = new Set();
  for (const a of ABSCHNITTE) for (const s of a.symbole) for (const f of [].concat(s.f ?? [])) namen.add(f);
  return namen;
}

// Alle Text-Schlüssel der Ansicht
export function textSchluessel() {
  const k = new Set(['formeln.titel', 'formeln.einleitung', 'formeln.symbole', 'formeln.mehr', 'formeln.regionen.titel', 'formeln.regionen.text', 'formeln.region', 'formeln.wert.regional', 'formeln.stufen', 'formeln.monate']);
  for (const a of ABSCHNITTE) {
    k.add(`formeln.${a.id}.titel`);
    k.add(`formeln.${a.id}.text`);
    for (const f of a.formeln) for (const [, x] of f.matchAll(/data-t="([^"]+)"/g)) k.add(x);
    for (const s of a.symbole) {
      k.add(s.k);
      if (s.w) k.add(s.w);
      if (typeof s.e === 'string' && s.e.startsWith('formeln.')) k.add(s.e);
    }
  }
  return k;
}

export { REGIONEN };
