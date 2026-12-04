// Karte Nordperu/Ecuador: Meer nach Temperatur, Regionen nach Regen oder Überflutung.
import { t, aktuelleSprache } from '../i18n.js';
import { KARTE } from '../../daten/karte.js';
import { REGIONEN } from '../../daten/regionen.js';

function inhaltsBreite(el) {
  const cs = getComputedStyle(el);
  return el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
}


const d3 = globalThis.d3;

// geoBoundaries nutzt die GeoJSON-Wicklung (gegen den Uhrzeigersinn), d3-geo erwartet die andere.
function richteAus(feature) {
  if (d3.geoArea(feature) <= 2 * Math.PI) return feature;
  const umgedreht = (ringe) => ringe.map((r) => r.slice().reverse());
  const g = feature.geometry;
  const coords = g.type === 'Polygon' ? umgedreht(g.coordinates) : g.coordinates.map(umgedreht);
  return { ...feature, geometry: { ...g, coordinates: coords } };
}

const FLAECHEN = KARTE.features.map(richteAus);
// Lage der Beschriftung je Region: rechts (1) oder links (-1) vom Punkt
const SEITE = { tumbes: -1, manabi: -1, piura: 1, lambayeque: 1, la_libertad: 1, el_oro: 1, guayas: 1 };
const MEER = FLAECHEN.find((f) => f.properties.id === 'meer');
const LAND = FLAECHEN.filter((f) => f.properties.id !== 'meer');

function farbe(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

export function erzeugeKarte(wurzel, { beiRegionWahl }) {
  let ebene = 'regen';
  let letzte = null;

  wurzel.innerHTML = `
    <div class="karte-kopf">
      <div class="segment segment-klein" role="radiogroup" data-t-aria="karte.ebene">
        <button type="button" role="radio" data-ebene="regen" data-t="karte.ebene.regen"></button>
        <button type="button" role="radio" data-ebene="ueberflutung" data-t="karte.ebene.ueberflutung"></button>
      </div>
    </div>
    <svg class="karte-svg" role="img"></svg>
    <div class="karte-legende klein leise">
      <span class="leg-zeile"><span class="leg-balken leg-meer"></span><span data-t="karte.legende.meer"></span></span>
      <span class="leg-zeile"><span class="leg-balken leg-land"></span><span class="leg-land-text"></span></span>
      <span class="leg-zeile" data-t="karte.legende.modell"></span>
    </div>`;

  const svg = wurzel.querySelector('svg');
  const sel = d3.select(svg);

  wurzel.addEventListener('click', (e) => {
    const k = e.target.closest('button[data-ebene]');
    if (k) { ebene = k.dataset.ebene; zeichne(); }
  });

  function zeichne() {
    if (!letzte) return;
    const [ergebnis, monat, regionId] = letzte;
    for (const k of wurzel.querySelectorAll('button[data-ebene]')) {
      k.textContent = t(`karte.ebene.${k.dataset.ebene}`);
      k.setAttribute('aria-checked', String(k.dataset.ebene === ebene));
    }
    wurzel.querySelector('[data-t="karte.legende.meer"]').textContent = t('karte.legende.meer');
    wurzel.querySelector('[data-t="karte.legende.modell"]').textContent = t('karte.legende.modell');
    wurzel.querySelector('.leg-land-text').textContent = t(`karte.legende.${ebene}`);
    wurzel.querySelector('.leg-land').dataset.ebene = ebene;

    const breite = Math.max(220, Math.floor(inhaltsBreite(svg.parentElement)));
    const hoehe = Math.round(Math.min(620, Math.max(400, breite * 1.25)));
    svg.setAttribute('viewBox', `0 0 ${breite} ${hoehe}`);
    svg.setAttribute('width', breite);
    svg.setAttribute('height', hoehe);
    // Land füllt die Höhe, das Meer füllt den Rest der Fläche
    const projektion = d3.geoMercator().fitExtent([[breite * 0.18, 12], [breite - 8, hoehe - 12]], MEER);
    const pfad = d3.geoPath(projektion);

    const region = REGIONEN.find((r) => r.id === regionId);
    const anomalie = ergebnis.regionen[regionId].sst[monat] - region.sstKlima[ergebnis.monate[monat]];
    const meerSkala = d3.scaleLinear().domain([-1.5, 0, 6]).range([farbe('--sst-kalt'), farbe('--sst-neutral'), farbe('--sst-warm')]).clamp(true);
    const regenSkala = d3.scaleLog().domain([1, 600]).range([farbe('--regen-trocken'), farbe('--regen-nass')]).clamp(true).interpolate(d3.interpolateLab);
    const flutSkala = d3.scaleLinear().domain([0, 1]).range([farbe('--land'), farbe('--warn')]).interpolate(d3.interpolateLab);

    const fuellung = (f) => {
      const id = f.properties.id;
      if (!id) return farbe('--land');
      const z = ergebnis.regionen[id];
      return ebene === 'regen' ? regenSkala(Math.max(1, z.regen[monat])) : flutSkala(z.ueberflutung[monat]);
    };

    sel.selectAll('*').remove();
    const defs = sel.append('defs');
    defs.append('clipPath').attr('id', 'karte-rahmen').append('rect').attr('width', breite).attr('height', hoehe).attr('rx', 12);
    const g = sel.append('g').attr('clip-path', 'url(#karte-rahmen)');
    g.append('rect').attr('class', 'meer').attr('width', breite).attr('height', hoehe).attr('fill', meerSkala(anomalie));
    g.append('g').selectAll('path').data(LAND).join('path')
      .attr('class', (f) => (f.properties.id ? 'region' : 'nachbar') + (f.properties.id === regionId ? ' gewaehlt' : ''))
      .attr('d', pfad)
      .attr('fill', fuellung)
      .on('click', (_, f) => { if (f.properties.id) beiRegionWahl(f.properties.id); })
      .append('title').text((f) => (f.properties.id ? t(`region.${f.properties.id}`) : f.properties.name));
    const gewaehlt = LAND.find((f) => f.properties.id === regionId);
    if (gewaehlt) g.append('path').attr('class', 'umriss-gewaehlt').attr('d', pfad(gewaehlt));

    const sprache = aktuelleSprache();
    const zahl = new Intl.NumberFormat(sprache === 'es' ? 'es-PE' : 'de-DE', { maximumFractionDigits: 0 });
    const schmal = breite < 300;
    const beschriftung = g.append('g').attr('class', 'beschriftung');
    for (const r of REGIONEN) {
      const [x, y] = projektion(r.lage);
      const z = ergebnis.regionen[r.id];
      const wert = ebene === 'regen' ? `${zahl.format(z.regen[monat])} mm` : `${Math.round(z.ueberflutung[monat] * 100)} %`;
      const seite = SEITE[r.id] || 1;
      const tx = x + seite * 7;
      const gt = beschriftung.append('text').attr('x', tx).attr('y', y).attr('text-anchor', seite > 0 ? 'start' : 'end').attr('class', r.id === regionId ? 'gewaehlt' : '');
      gt.append('tspan').attr('class', 'b-name').text(t(`region.${r.id}`));
      if (!schmal || r.id === regionId) gt.append('tspan').attr('class', 'b-wert').attr('x', tx).attr('dy', '1.15em').text(wert);
      beschriftung.append('circle').attr('cx', x).attr('cy', y).attr('r', 2.25);
    }
    const [mx, my] = [16, hoehe - 28];
    g.append('text').attr('class', 'meer-text').attr('x', mx).attr('y', my)
      .text(`${anomalie >= 0 ? '+' : '−'}${new Intl.NumberFormat(sprache === 'es' ? 'es-PE' : 'de-DE', { maximumFractionDigits: 1, minimumFractionDigits: 1 }).format(Math.abs(anomalie))} °C`);
    g.append('text').attr('class', 'land-text').attr('x', projektion([-78.4, -4.6])[0]).attr('y', projektion([-78.4, -4.6])[1]).text(t('karte.anden'));
    svg.setAttribute('aria-label', t('karte.alt'));
  }

  if (globalThis.ResizeObserver) {
    let b = 0;
    new ResizeObserver(([e]) => { const n = Math.round(e.contentRect.width); if (n !== b) { b = n; zeichne(); } }).observe(wurzel);
  }

  return {
    zeige(ergebnis, monat, regionId) { letzte = [ergebnis, monat, regionId]; zeichne(); },
  };
}
