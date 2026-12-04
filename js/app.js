// Einstieg: Zustand und Verdrahtung der Module.
import { aktuelleSprache, setzeSprache, beiSprachwechsel, uebersetzeDom, t } from './i18n.js';
import { simuliere } from './modell.js';
import { erzeugeRegler } from './ui/regler.js';
import { erzeugeKette } from './ui/kette.js';
import { erzeugeDiagramme } from './ui/diagramme.js';
import { erzeugeKarte } from './ui/karte.js';
import { erzeugeEreignisse } from './ui/ereignisse.js';
import { erzeugeFormeln } from './ui/formeln.js';
import { REGIONEN } from '../daten/regionen.js';
import { MESSREIHEN } from '../daten/messreihen.js';
import { monatsText } from './zeit.js';
import { PROBEN } from './proben.js';

const zustand = {
  ansicht: 'simulation',
  regionId: 'piura',
  monat: 9,
  regler: null,
  ergebnis: null,
};

let regler;
let kette;
let diagramme;
let karte;
let ereignisse;
let formeln;

// Nach einem Ansichtswechsel an den Anfang oder zu einem Abschnitt springen
function springe(anker) {
  const ziel = anker && document.getElementById(anker);
  if (ziel) ziel.scrollIntoView({ behavior: 'instant', block: 'start' });
  else scrollTo({ top: 0, behavior: 'instant' });
}

function zeigeAnsicht(name) {
  zustand.ansicht = name;
  for (const knopf of document.querySelectorAll('#reiter [data-ansicht]')) {
    const aktiv = knopf.dataset.ansicht === name;
    knopf.setAttribute('aria-selected', String(aktiv));
    document.getElementById(`ansicht-${knopf.dataset.ansicht}`).hidden = !aktiv;
  }
  // erst sichtbar machen, dann zeichnen: verborgene Flächen haben die Breite 0
  if (name === 'ereignisse') ereignisse.zeige();
  if (name === 'simulation') aktualisiere();
}

// Knöpfe der Infoseite: Szenario, Regler, Region und Monat setzen und zum Simulator wechseln
function fuehreProbeAus(id) {
  const p = PROBEN[id];
  if (!p) return;
  setzeSpielt(false);
  zeigeAnsicht('simulation');
  scrollTo({ top: 0, behavior: 'instant' });
  zustand.regionId = p.region;
  zeichneRegionwahl();
  regler.waehleSzenario(p.szenario, p.regler || null);
  waehleMonat(p.abspielen ? 0 : p.monat);
  if (p.abspielen) spiele();
}

function markiereSprache(sprache) {
  for (const knopf of document.querySelectorAll('#sprachwahl [data-sprache]')) {
    knopf.setAttribute('aria-pressed', String(knopf.dataset.sprache === sprache));
  }
}

function zeichneRegionwahl() {
  const wurzel = document.getElementById('regionwahl');
  if (!wurzel.children.length) {
    wurzel.innerHTML = REGIONEN.map((r) => `<button type="button" role="radio" class="chip" data-region="${r.id}"></button>`).join('');
    wurzel.addEventListener('click', (e) => {
      const k = e.target.closest('[data-region]');
      if (k) waehleRegion(k.dataset.region);
    });
  }
  for (const k of wurzel.children) {
    k.textContent = t(`region.${k.dataset.region}`);
    k.setAttribute('aria-checked', String(k.dataset.region === zustand.regionId));
  }
}

function aktualisiere() {
  if (!zustand.regler) return;
  const { param, jahr0, szenarioId } = zustand.regler;
  zustand.ergebnis = simuliere(param);
  kette.zeige(zustand.ergebnis, zustand.monat, zustand.regionId, jahr0, MESSREIHEN[szenarioId] || null, szenarioId);
  karte.zeige(zustand.ergebnis, zustand.monat, zustand.regionId);
  diagramme.zeige(zustand.ergebnis, zustand.regionId, jahr0, MESSREIHEN[szenarioId] || null);
  diagramme.markiere(zustand.monat);
  document.getElementById('zeitwert').textContent = monatsText(zustand.monat, jahr0);
}

export function waehleRegion(id) {
  zustand.regionId = id;
  zeichneRegionwahl();
  aktualisiere();
}

export function waehleMonat(i) {
  zustand.monat = i;
  const zeitregler = document.getElementById('zeitregler');
  zeitregler.value = String(i);
  zeitregler.style.setProperty('--fuellung', `${(i / 17) * 100}%`);
  document.getElementById('monat-zurueck').disabled = i <= 0;
  document.getElementById('monat-vor').disabled = i >= 17;
  document.getElementById('zeitwert').textContent = monatsText(i, zustand.regler ? zustand.regler.jahr0 : null);
  if (!zustand.ergebnis) return;
  kette.zeige(zustand.ergebnis, zustand.monat, zustand.regionId, zustand.regler.jahr0, MESSREIHEN[zustand.regler.szenarioId] || null, zustand.regler.szenarioId);
  karte.zeige(zustand.ergebnis, zustand.monat, zustand.regionId);
  diagramme.markiere(i);
}

// Abspielen: Monat für Monat durch das Zeitfenster. Regler bleiben bedienbar.
const MONATSDAUER = 0.8;
let spielt = false;
function setzeSpielt(an) {
  spielt = an;
  const knopf = document.getElementById('abspielen');
  knopf.setAttribute('aria-pressed', String(an));
  knopf.querySelector('[data-t]').dataset.t = an ? 'zeit.anhalten' : 'zeit.abspielen';
  knopf.querySelector('[data-t]').textContent = t(an ? 'zeit.anhalten' : 'zeit.abspielen');
}
function spiele() {
  if (zustand.monat >= 17) waehleMonat(0);
  setzeSpielt(true);
  let zuletzt = performance.now();
  let rest = 0;
  const schritt = (jetzt) => {
    if (!spielt) return;
    rest += (jetzt - zuletzt) / 1000;
    zuletzt = jetzt;
    if (rest >= MONATSDAUER) {
      rest = 0;
      if (zustand.monat >= 17) { setzeSpielt(false); return; }
      waehleMonat(zustand.monat + 1);
    }
    requestAnimationFrame(schritt);
  };
  requestAnimationFrame(schritt);
}

function texteAktualisieren() {
  uebersetzeDom(document);
  document.title = t('seite.titel');
  markiereSprache(aktuelleSprache());
  zeichneRegionwahl();
  regler.aktualisiereTexte();
  aktualisiere();
  if (zustand.ansicht === 'ereignisse') ereignisse.zeige();
  formeln.zeichne();
}

function start() {
  document.documentElement.lang = aktuelleSprache();
  kette = erzeugeKette(document.getElementById('kette'));
  ereignisse = erzeugeEreignisse(document.getElementById('ereignisse'));
  formeln = erzeugeFormeln(document.getElementById('formeln'));
  karte = erzeugeKarte(document.getElementById('karte'), { beiRegionWahl: waehleRegion });
  diagramme = erzeugeDiagramme(document.getElementById('diagramme'), { beiMonatWahl: waehleMonat });
  regler = erzeugeRegler(document.getElementById('regler'), {
    beiAenderung(z) { zustand.regler = z; aktualisiere(); },
  });
  zustand.regler = regler.zustand;
  texteAktualisieren();
  regler.waehleSzenario('2017');
  waehleMonat(zustand.monat);

  document.getElementById('abspielen').addEventListener('click', () => (spielt ? setzeSpielt(false) : spiele()));
  document.getElementById('zeitregler').addEventListener('input', (e) => waehleMonat(Number(e.target.value)));
  // Monat für Monat von Hand: hält das Abspielen an
  const schritt = (d) => { setzeSpielt(false); waehleMonat(Math.max(0, Math.min(17, zustand.monat + d))); };
  document.getElementById('monat-zurueck').addEventListener('click', () => schritt(-1));
  document.getElementById('monat-vor').addEventListener('click', () => schritt(1));
  // Pfeiltasten links und rechts wechseln den Monat, solange kein Eingabefeld den Fokus hat
  document.addEventListener('keydown', (e) => {
    if (zustand.ansicht !== 'simulation' || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    if (e.target.closest('input, select, textarea, [contenteditable], [role="radiogroup"], [role="tablist"]')) return;
    e.preventDefault();
    schritt(e.key === 'ArrowLeft' ? -1 : 1);
  });

  document.getElementById('reiter').addEventListener('click', (e) => {
    const knopf = e.target.closest('[data-ansicht]');
    if (knopf) zeigeAnsicht(knopf.dataset.ansicht);
  });
  document.getElementById('ansicht-info').addEventListener('click', (e) => {
    const probe = e.target.closest('[data-probe]');
    if (probe) return fuehreProbeAus(probe.dataset.probe);
    const ziel = e.target.closest('[data-ziel]');
    if (ziel) { setzeSpielt(false); zeigeAnsicht(ziel.dataset.ziel); springe(ziel.dataset.anker); }
  });
  document.getElementById('kette').addEventListener('click', (e) => {
    const ziel = e.target.closest('[data-ziel]');
    if (!ziel) return;
    setzeSpielt(false);
    zeigeAnsicht(ziel.dataset.ziel);
    if (ziel.dataset.ereignis) ereignisse.zeige(ziel.dataset.ereignis);
    springe(ziel.dataset.anker);
  });
  document.getElementById('erklaerung').addEventListener('click', (e) => {
    const ziel = e.target.closest('[data-ziel]');
    if (ziel) { setzeSpielt(false); zeigeAnsicht(ziel.dataset.ziel); springe(ziel.dataset.anker); }
  });
  document.getElementById('sprachwahl').addEventListener('click', (e) => {
    const knopf = e.target.closest('[data-sprache]');
    if (knopf) setzeSprache(knopf.dataset.sprache);
  });
  beiSprachwechsel(texteAktualisieren);
}

start();
