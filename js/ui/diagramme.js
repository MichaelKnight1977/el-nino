// Zeitverläufe über das Zeitfenster: Meerestemperatur, Regen, Betroffene. Zeichnet mit D3 (global).
import { t, aktuelleSprache } from '../i18n.js';
import { formatiereZahl } from '../spannen.js';
import { monatsText } from '../zeit.js';
import { REGIONEN } from '../../daten/regionen.js';
import { erzeugeFeder } from '../feder.js';

function inhaltsBreite(el) {
  const cs = getComputedStyle(el);
  return el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
}


const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Legendeneintrag: Symbol und Text bleiben beim Umbruch zusammen
const eintrag = (klasse, text) => `<span class="leg-eintrag"><span class="schluessel ${klasse}"></span>${esc(text)}</span>`;

const d3 = globalThis.d3;
const RAND = { oben: 8, rechts: 12, unten: 24, links: 54 };
const REGENZEIT = [7, 10]; // Januar bis April Jahr 1

export function erzeugeDiagramme(wurzel, { beiMonatWahl } = {}) {
  wurzel.innerHTML = `
    <div class="abschnitt-kopf"><h2 data-t="diagramm.titel"></h2></div>
    <figure class="diagramm" data-art="sst"><figcaption><span data-t="diagramm.sst"></span><span class="legende klein leise"></span></figcaption><svg role="img"></svg></figure>
    <figure class="diagramm" data-art="regen"><figcaption><span data-t="diagramm.regen"></span><span class="legende klein leise"></span></figcaption><svg role="img"></svg></figure>
    <figure class="diagramm" data-art="betroffene"><figcaption><span data-t="diagramm.betroffene"></span><span class="legende klein leise"></span></figcaption><svg role="img"></svg></figure>`;

  let letzte = null;
  let marker = 9;
  const markerFeder = erzeugeFeder({ wert: 9, ansprechzeit: 0.35 });
  let markerLaeuft = false;

  function rahmen(svg, hoehe) {
    const breite = Math.max(260, Math.floor(inhaltsBreite(svg.parentElement)));
    svg.setAttribute('viewBox', `0 0 ${breite} ${hoehe}`);
    svg.setAttribute('width', breite);
    svg.setAttribute('height', hoehe);
    const x = d3.scaleBand().domain(d3.range(18)).range([RAND.links, breite - RAND.rechts]).paddingInner(0.18);
    return { breite, hoehe, x };
  }

  function grundierung(sel, { x, hoehe }, y, jahr0, format) {
    sel.selectAll('*').remove();
    const innen = hoehe - RAND.unten;
    sel.append('rect').attr('class', 'regenzeit')
      .attr('x', x(REGENZEIT[0]) - x.step() * x.paddingInner() / 2)
      .attr('width', x.step() * (REGENZEIT[1] - REGENZEIT[0] + 1))
      .attr('y', RAND.oben).attr('height', innen - RAND.oben);
    const ticks = y.ticks(3);
    sel.append('g').selectAll('line').data(ticks).join('line').attr('class', 'gitter')
      .attr('x1', RAND.links).attr('x2', x.range()[1]).attr('y1', y).attr('y2', y);
    sel.append('g').selectAll('text').data(ticks).join('text').attr('class', 'achse')
      .attr('x', RAND.links - 8).attr('y', y).attr('dy', '0.32em').attr('text-anchor', 'end').text(format);
    const schmal = x.range()[1] < 520;
    sel.append('g').selectAll('text').data(d3.range(18).filter((i) => !schmal || i % 2 === 1)).join('text').attr('class', 'achse')
      .attr('x', (i) => x(i) + x.bandwidth() / 2).attr('y', hoehe - 6).attr('text-anchor', 'middle')
      .text((i) => monatsText(i, null, { kurz: true }));
    sel.append('line').attr('class', 'marker').attr('y1', RAND.oben).attr('y2', innen);
    sel.append('rect').attr('class', 'treffer').attr('x', RAND.links).attr('y', 0)
      .attr('width', x.range()[1] - RAND.links).attr('height', hoehe).attr('fill', 'transparent')
      .on('click', (ev) => {
        if (!beiMonatWahl) return;
        const [px] = d3.pointer(ev);
        const i = Math.max(0, Math.min(17, Math.floor((px - RAND.links) / x.step())));
        beiMonatWahl(i);
      });
    return innen;
  }

  function sst(e, regionId, jahr0, messung) {
    const svg = wurzel.querySelector('[data-art="sst"] svg');
    const g = rahmen(svg, 150);
    const region = REGIONEN.find((r) => r.id === regionId);
    const kueste = e.regionen[regionId].sst.map((v, i) => v - region.sstKlima[e.monate[i]]);
    const gem = messung ? messung.sstAnomalie.map((v, i) => [v, i]).filter(([v]) => v !== null) : [];
    const spannen = messung ? messung.kuesteSst.filter((k) => k.region === regionId) : [];
    const max = Math.max(2, d3.max([...kueste, ...e.sstAnomalie, ...gem.map(([v]) => v), ...spannen.map((k) => (k.max ?? k.min + 1))]));
    const min = Math.min(-0.5, d3.min([...kueste, ...e.sstAnomalie, ...gem.map(([v]) => v)]));
    const y = d3.scaleLinear().domain([min, max]).nice().range([g.hoehe - RAND.unten, RAND.oben]);
    const sel = d3.select(svg);
    const sprache = aktuelleSprache();
    grundierung(sel, g, y, jahr0, (v) => `${v > 0 ? '+' : ''}${formatiereZahl(v, sprache)}°`);
    sel.append('line').attr('class', 'null').attr('x1', RAND.links).attr('x2', g.x.range()[1]).attr('y1', y(0)).attr('y2', y(0));
    const mitte = (i) => g.x(i) + g.x.bandwidth() / 2;
    const linie = d3.line().x((_, i) => mitte(i)).y(y).curve(d3.curveMonotoneX);
    const flaeche = d3.area().x((_, i) => mitte(i)).y0(y(0)).y1((v) => y(Math.max(0, v))).curve(d3.curveMonotoneX);
    sel.insert('path', '.marker').attr('class', 'sst-flaeche').attr('d', flaeche(kueste));
    sel.insert('path', '.marker').attr('class', 'sst-nino').attr('d', linie(e.sstAnomalie));
    sel.insert('path', '.marker').attr('class', 'sst-kueste').attr('d', linie(kueste));
    sel.insert('g', '.treffer').selectAll('circle').data(gem).join('circle').attr('class', 'mess-punkt')
      .attr('cx', ([, i]) => mitte(i)).attr('cy', ([v]) => y(v)).attr('r', 3);
    // Gemessene Spanne der Küstentemperatur: Kasten über die Monate, oben offen bei bloßer Untergrenze
    const spannenText = spannen.map((k) => {
      const a = messung.monate.indexOf(k.von);
      const b = messung.monate.indexOf(k.bis);
      const oben = k.max ?? k.min + 1;
      sel.insert('rect', '.treffer').attr('class', k.max === null ? 'mess-spanne offen' : 'mess-spanne')
        .attr('x', g.x(a)).attr('width', g.x(b) + g.x.bandwidth() - g.x(a))
        .attr('y', y(oben)).attr('height', Math.max(2, y(k.min) - y(oben))).attr('rx', 2);
      const fmt = (v) => `+${formatiereZahl(v, sprache)}`;
      return k.max === null ? t('diagramm.kueste.ab', { min: fmt(k.min) }) : t('diagramm.kueste.spanne', { min: fmt(k.min), max: fmt(k.max) });
    });
    wurzel.querySelector('[data-art="sst"] .legende').innerHTML =
      eintrag('sst-kueste-s', `${t('diagramm.sst.kueste', { region: t(`region.${regionId}`) })}, ${t('ereig.modell')}`) + eintrag('sst-nino-s', messung ? t('diagramm.sst.ninoAntrieb') : `${t('diagramm.sst.nino')}, ${t('ereig.modell')}`)
      + (gem.length ? eintrag('mess-s', `${t('diagramm.sst.nino')} ${t('diagramm.gemessen')}`) : '')
      + spannenText.map((x) => `<span class="mess-zeile"><span class="schluessel mess-spanne-s"></span> ${esc(t('diagramm.sst.kueste', { region: t(`region.${regionId}`) }))} ${esc(t('diagramm.gemessen'))}: ${esc(x)}</span>`).join('');
    svg.setAttribute('aria-label', t('diagramm.alt', { titel: t('diagramm.sst'), region: t(`region.${regionId}`) }));
  }

  function regen(e, regionId, jahr0, messung) {
    const svg = wurzel.querySelector('[data-art="regen"] svg');
    const g = rahmen(svg, 150);
    const region = REGIONEN.find((r) => r.id === regionId);
    const werte = e.regionen[regionId].regen;
    const normal = e.monate.map((m) => region.regenNormal[m]);
    const reihe = messung && messung.regen[regionId];
    const gem = reihe ? reihe.map((v, i) => [v, i]).filter(([v]) => v !== null) : [];
    const summen = messung ? messung.regenSummen.filter((x) => x.region === regionId) : [];
    const y = d3.scaleLinear().domain([0, Math.max(50, d3.max([...werte, ...normal, ...gem.map(([v]) => v)]))]).nice().range([g.hoehe - RAND.unten, RAND.oben]);
    const sel = d3.select(svg);
    const sprache = aktuelleSprache();
    grundierung(sel, g, y, jahr0, (v) => formatiereZahl(v, sprache));
    sel.insert('g', '.marker').selectAll('rect').data(werte).join('rect').attr('class', 'regen-balken')
      .attr('x', (_, i) => g.x(i)).attr('width', g.x.bandwidth())
      .attr('y', (v) => y(v)).attr('height', (v) => Math.max(0, y(0) - y(v))).attr('rx', 2);
    sel.insert('g', '.marker').selectAll('line').data(normal).join('line').attr('class', 'regen-normal')
      .attr('x1', (_, i) => g.x(i) - 1).attr('x2', (_, i) => g.x(i) + g.x.bandwidth() + 1).attr('y1', y).attr('y2', y);
    // Gemessene Monatswerte als Punkte, Summen über mehrere Monate als Klammer mit Text
    sel.insert('g', '.treffer').selectAll('circle').data(gem).join('circle').attr('class', 'mess-punkt')
      .attr('cx', ([, i]) => g.x(i) + g.x.bandwidth() / 2).attr('cy', ([v]) => y(v)).attr('r', 3.5);
    const monate = messung ? messung.monate : [];
    const summenText = summen.map((x) => {
      const a = monate.indexOf(x.von);
      const b = monate.indexOf(x.bis);
      sel.insert('line', '.treffer').attr('class', 'mess-klammer')
        .attr('x1', g.x(a)).attr('x2', g.x(b) + g.x.bandwidth()).attr('y1', RAND.oben + 2).attr('y2', RAND.oben + 2);
      const mod = werte.slice(a, b + 1).reduce((p, q) => p + q, 0);
      return t('diagramm.summe', { von: monatsText(a, jahr0, { kurz: true }), bis: monatsText(b, jahr0, { kurz: true }),
        gem: formatiereZahl(x.mm, sprache), mod: formatiereZahl(mod, sprache) }) + (x.ungefaehr ? ` (${t('diagramm.summe.ungefaehr')})` : '');
    });
    const ohne = messung && !gem.length && !summen.length;
    wurzel.querySelector('[data-art="regen"] .legende').innerHTML =
      eintrag('regen-s', t('ereig.modell')) + eintrag('normal-s', t('diagramm.regen.normal'))
      + (gem.length ? eintrag('mess-s', t('diagramm.gemessen')) : '')
      + summenText.map((x) => `<span class="mess-zeile">${esc(x)}</span>`).join('')
      + (ohne ? `<span class="mess-zeile">${esc(t('diagramm.keineMessung'))}</span>` : '');
    svg.setAttribute('aria-label', t('diagramm.alt', { titel: t('diagramm.regen'), region: t(`region.${regionId}`) }));
  }

  function betroffene(e, regionId, jahr0, messung) {
    const svg = wurzel.querySelector('[data-art="betroffene"] svg');
    const g = rahmen(svg, 130);
    const werte = e.regionen[regionId].betroffene;
    const region = REGIONEN.find((r) => r.id === regionId);
    const gemeldet = messung ? messung.betroffene[regionId] : undefined;
    const obergrenze = Math.max(1000, d3.max(werte) * 2, region.einwohner * 0.02, (gemeldet || 0) * 1.15);
    const y = d3.scaleLinear().domain([0, obergrenze]).nice().range([g.hoehe - RAND.unten, RAND.oben]);
    const sel = d3.select(svg);
    const sprache = aktuelleSprache();
    const kompakt = new Intl.NumberFormat(sprache === 'es' ? 'es-PE' : 'de-DE', { notation: 'compact', maximumFractionDigits: 1 });
    grundierung(sel, g, y, jahr0, (v) => kompakt.format(v));
    const mitte = (i) => g.x(i) + g.x.bandwidth() / 2;
    const band = d3.area().x((_, i) => mitte(i)).y0((v) => y(v / 2)).y1((v) => y(v * 2)).curve(d3.curveMonotoneX);
    const linie = d3.line().x((_, i) => mitte(i)).y(y).curve(d3.curveMonotoneX);
    sel.insert('path', '.marker').attr('class', 'betroffen-band').attr('d', band(werte));
    sel.insert('path', '.marker').attr('class', 'betroffen-linie').attr('d', linie(werte));
    let zusatz = '';
    if (gemeldet) {
      sel.insert('line', '.treffer').attr('class', 'mess-linie')
        .attr('x1', RAND.links).attr('x2', g.x.range()[1]).attr('y1', y(gemeldet)).attr('y2', y(gemeldet));
      const schluessel = messung.untergrenze && messung.untergrenze.includes(regionId) ? 'diagramm.betroffene.untergrenze' : 'diagramm.betroffene.gemeldet';
      zusatz = `<span class="mess-zeile"><span class="schluessel mess-linie-s"></span> ${esc(t(schluessel, { n: formatiereZahl(gemeldet, sprache), mod: formatiereZahl(d3.max(werte), sprache) }))}</span>`;
    } else if (messung) {
      zusatz = `<span class="mess-zeile">${esc(t('diagramm.keineMessung'))}</span>`;
    }
    wurzel.querySelector('[data-art="betroffene"] .legende').innerHTML = esc(t('summe.hinweis')) + zusatz;
    svg.setAttribute('aria-label', t('diagramm.alt', { titel: t('diagramm.betroffene'), region: t(`region.${regionId}`) }));
  }

  function setzeMarker() {
    for (const svg of wurzel.querySelectorAll('svg')) {
      const breite = Number(svg.getAttribute('width'));
      if (!breite) continue;
      const x = d3.scaleBand().domain(d3.range(18)).range([RAND.links, breite - RAND.rechts]).paddingInner(0.18);
      const px = x(0) + markerFeder.wert * x.step() + x.bandwidth() / 2;
      d3.select(svg).select('.marker').attr('x1', px).attr('x2', px);
    }
  }

  function zeichne() {
    if (!letzte) return;
    const [e, regionId, jahr0, messung] = letzte;
    sst(e, regionId, jahr0, messung);
    regen(e, regionId, jahr0, messung);
    betroffene(e, regionId, jahr0, messung);
    setzeMarker();
  }

  if (globalThis.ResizeObserver) {
    let breite = 0;
    new ResizeObserver(([eintrag]) => {
      const neu = Math.round(eintrag.contentRect.width);
      if (neu !== breite) { breite = neu; zeichne(); }
    }).observe(wurzel);
  }

  return {
    zeige(ergebnis, regionId, jahr0, messung = null) { letzte = [ergebnis, regionId, jahr0, messung]; zeichne(); },
    markiere(monat) {
      marker = monat;
      const reduziert = globalThis.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduziert) { markerFeder.setze(monat); setzeMarker(); return; }
      markerFeder.ziel(monat);
      if (markerLaeuft) return;
      markerLaeuft = true;
      let zuletzt = performance.now();
      const schritt = (jetzt) => {
        markerFeder.schritt(Math.min(0.05, (jetzt - zuletzt) / 1000));
        zuletzt = jetzt;
        setzeMarker();
        if (markerFeder.ruht) { markerLaeuft = false; return; }
        requestAnimationFrame(schritt);
      };
      requestAnimationFrame(schritt);
    },
  };
}
