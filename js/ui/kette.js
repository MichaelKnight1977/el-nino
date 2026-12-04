// Wirkungskette: Wind -> Meer -> Regen -> Flüsse -> Menschen, für eine Region und einen Monat.
import { t, aktuelleSprache } from '../i18n.js';
import { zuSpanne, formatiereSpanne, formatiereZahl } from '../spannen.js';
import { erzeugeFeder } from '../feder.js';
import { monatsText } from '../zeit.js';
import { REGIONEN } from '../../daten/regionen.js';
import { herkunft, gemessenerRegen } from '../herkunft.js';

const GLIEDER = ['wind', 'meer', 'regen', 'fluesse', 'menschen'];
const begrenze = (x) => Math.max(0, Math.min(1, x));
const eineStelle = (x, sprache) => new Intl.NumberFormat(sprache === 'es' ? 'es-PE' : 'de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(x);
const vorzeichen = (x, sprache) => `${x >= 0 ? '+' : '−'}${eineStelle(Math.abs(x), sprache)}`;

export function erzeugeKette(wurzel) {
  wurzel.innerHTML = `
    <div class="abschnitt-kopf">
      <h2 data-t="kette.titel"></h2>
      <p class="leise klein" id="kette-monat"></p>
    </div>
    <ol class="glieder">
      ${GLIEDER.map((g) => `
        <li class="glied" data-glied="${g}">
          <span class="glied-name"><span data-t="kette.${g}"></span><span class="glied-herkunft"></span></span>
          <span class="glied-wert"></span>
          <span class="glied-detail klein leise"></span>
          <span class="pegel" aria-hidden="true"><span></span></span>
        </li>`).join('')}
    </ol>
    <div class="summen">
      <p class="klein leise summen-titel" data-t="summe.titel"></p>
      <dl>
        <div><dt data-t="summe.betroffene"></dt><dd id="s-betroffene"></dd></div>
        <div><dt data-t="summe.obdachlose"></dt><dd id="s-obdachlose"></dd></div>
        <div><dt data-t="summe.haeuser"></dt><dd id="s-haeuser"></dd></div>
        <div><dt data-t="summe.bruecken"></dt><dd id="s-bruecken"></dd></div>
        <div><dt data-t="summe.dengue"></dt><dd id="s-dengue"></dd></div>
      </dl>
      <p class="klein leise" data-t="summe.hinweis"></p>
      <p class="klein" id="s-vergleich" hidden><button type="button" class="textknopf" data-ziel="ereignisse" data-t="summe.vergleich"></button></p>
    </div>`;

  const federn = Object.fromEntries(GLIEDER.map((g) => [g, erzeugeFeder({ wert: 0, ansprechzeit: 0.4 })]));
  const pegel = Object.fromEntries(GLIEDER.map((g) => [g, wurzel.querySelector(`[data-glied="${g}"] .pegel > span`)]));
  let laeuft = false;

  function animiere() {
    if (laeuft) return;
    laeuft = true;
    let zuletzt = performance.now();
    const schritt = (jetzt) => {
      const dt = Math.min(0.05, (jetzt - zuletzt) / 1000);
      zuletzt = jetzt;
      let ruhig = true;
      for (const g of GLIEDER) {
        federn[g].schritt(dt);
        if (!federn[g].ruht) ruhig = false;
        pegel[g].style.transform = `scaleX(${begrenze(federn[g].wert)})`;
      }
      if (ruhig) { laeuft = false; return; }
      requestAnimationFrame(schritt);
    };
    requestAnimationFrame(schritt);
  }

  function setze(glied, wert, detail, stufe) {
    const li = wurzel.querySelector(`[data-glied="${glied}"]`);
    li.querySelector('.glied-wert').textContent = wert;
    li.querySelector('.glied-detail').textContent = detail;
    federn[glied].ziel(begrenze(stufe));
  }

  return {
    zeige(ergebnis, monat, regionId, jahr0, messung = null, ereignisId = null) {
      const sprache = aktuelleSprache();
      const region = REGIONEN.find((r) => r.id === regionId);
      const z = ergebnis.regionen[regionId];
      const m = ergebnis.monate[monat];
      wurzel.querySelector('#kette-monat').textContent = `${t(`region.${regionId}`)} · ${t('kette.monat', { monat: monatsText(monat, jahr0) })}`;

      // Herkunft je Glied: gemessen (Punkt wie in den Diagrammen) oder Modell
      for (const g of GLIEDER) {
        const art = herkunft(g, Boolean(messung));
        wurzel.querySelector(`[data-glied="${g}"] .glied-herkunft`).innerHTML = art === 'messung'
          ? `<span class="schluessel mess-s"></span>${t('kette.herkunft.messung')}` : t('kette.herkunft.modell');
      }
      const vergleich = wurzel.querySelector('#s-vergleich');
      vergleich.hidden = !(messung && messung.folgen && messung.folgen.length);
      vergleich.querySelector('button').dataset.ereignis = ereignisId || '';

      const wp = ergebnis.wind.pazifik[monat];
      const wk = ergebnis.wind.kueste[monat];
      setze('wind', t('kette.wind.wert', { n: Math.round(Math.max(wp, wk) * 100) }),
        t('kette.wind.detail', { p: Math.round(wp * 100), k: Math.round(wk * 100) }), Math.max(wp, wk));

      const anomalie = z.sst[monat] - region.sstKlima[m];
      setze('meer', `${eineStelle(z.sst[monat], sprache)} °C`,
        t('kette.meer.detail', { d: vorzeichen(anomalie, sprache) }), anomalie / 6);

      const normal = region.regenNormal[m];
      const regenGem = gemessenerRegen(messung, regionId, monat);
      setze('regen', `${formatiereZahl(Math.round(z.regen[monat]), sprache)} mm`,
        t('kette.regen.detail', { n: formatiereZahl(Math.round(normal), sprache) })
          + (regenGem === null ? '' : ` · ${t('kette.regen.gemessen', { n: formatiereZahl(Math.round(regenGem), sprache) })}`), Math.log1p(z.regen[monat]) / Math.log1p(800));

      const u = z.ueberflutung[monat];
      const stufe = u < 0.02 ? 0 : u < 0.25 ? 1 : u < 0.65 ? 2 : 3;
      setze('fluesse', t(`kette.fluesse.${stufe}`), t('kette.fluesse.detail', { n: Math.round(u * 100) }), u);

      const b = z.betroffene[monat];
      const spanne = zuSpanne(b);
      setze('menschen', spanne[1] === 0 ? t('kette.menschen.keine') : t('kette.menschen.wert', { s: formatiereSpanne(spanne, sprache) }),
        t(spanne[1] === 0 ? 'kette.menschen.detailOhne' : 'kette.menschen.detail', { s: Math.round(z.strassen[monat] * 100), e: Math.round(z.ernte[monat] * 100) }), u);

      wurzel.querySelector('#s-betroffene').textContent = formatiereSpanne(zuSpanne(ergebnis.summen.betroffene), sprache);
      wurzel.querySelector('#s-obdachlose').textContent = formatiereSpanne(zuSpanne(ergebnis.summen.obdachlose), sprache);
      wurzel.querySelector('#s-haeuser').textContent = formatiereSpanne(zuSpanne(ergebnis.summen.haeuser), sprache);
      wurzel.querySelector('#s-bruecken').textContent = formatiereSpanne(zuSpanne(ergebnis.summen.bruecken), sprache);
      wurzel.querySelector('#s-dengue').textContent = formatiereSpanne(zuSpanne(ergebnis.summen.dengue), sprache);
      animiere();
    },
  };
}
