// Ansicht „Gemessene Werte“: Messwerte neben dem Modell.
import { t, aktuelleSprache } from '../i18n.js';
import { simuliere } from '../modell.js';
import { wendeSzenarioAn, aendereRegler, SZENARIEN } from '../szenarien.js';
import { VARIANTEN_2026 } from '../../daten/varianten2026.js';
import { zuSpanne, formatiereSpanne, formatiereZahl } from '../spannen.js';
import { monatsText } from '../zeit.js';
import { MESSREIHEN } from '../../daten/messreihen.js';

function inhaltsBreite(el) {
  const cs = getComputedStyle(el);
  return el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
}


const d3 = globalThis.d3;
const EREIGNISSE = ['1982_83', '1997_98', '2017', '2023', '2026'];
const RAND = { oben: 10, rechts: 12, unten: 24, links: 48 };
const ZEILEN = ['betroffene', 'obdachlose', 'haeuser', 'bruecken', 'tote', 'dengue'];

const esc = (x) => String(x).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Legendeneintrag: Symbol und Text bleiben beim Umbruch zusammen
const eintrag = (klasse, text) => `<span class="leg-eintrag"><span class="schluessel ${klasse}"></span>${esc(text)}</span>`;

export function erzeugeEreignisse(wurzel) {
  let ereignis = '2017';

  wurzel.innerHTML = `
    <header class="ereig-kopf">
      <h2 data-t="ereig.titel"></h2>
      <p class="einleitung" data-t="ereig.einleitung"></p>
      <div class="chips" role="radiogroup" id="ereig-wahl">
        ${EREIGNISSE.map((e) => `<button type="button" role="radio" class="chip" data-ereignis="${e}"></button>`).join('')}
      </div>
      <p class="hinweis klein" id="ereig-hinweis"></p>
    </header>
    <div class="ereig-diagramme">
      <figure class="diagramm" data-art="sst"><figcaption><span data-t="ereig.sst"></span><span class="legende klein leise"></span></figcaption><svg role="img"></svg></figure>
      <figure class="diagramm" data-art="regen"><figcaption><span data-t="ereig.regen"></span><span class="legende klein leise"></span></figcaption><svg role="img"></svg><p class="klein leise ereig-leer" hidden data-t="ereig.keineRegendaten"></p></figure>
    </div>
    <section class="ereig-folgen">
      <h3 data-t="ereig.folgen"></h3>
      <div class="tabelle-rahmen"><table class="folgen stack"><thead></thead><tbody></tbody></table></div>
      <p class="klein leise" data-t="ereig.folgenHinweis"></p>
    </section>
    <section class="ereig-quellen">
      <h3 class="klein" data-t="ereig.quellen"></h3>
      <ul class="klein leise" id="ereig-quellen"></ul>
    </section>`;

  wurzel.addEventListener('click', (e) => {
    const k = e.target.closest('[data-ereignis]');
    if (k) { ereignis = k.dataset.ereignis; zeichne(); }
  });

  function achse(svg, hoehe) {
    const breite = Math.max(260, Math.floor(inhaltsBreite(svg.parentElement)));
    svg.setAttribute('viewBox', `0 0 ${breite} ${hoehe}`);
    svg.setAttribute('width', breite);
    svg.setAttribute('height', hoehe);
    const x = d3.scaleBand().domain(d3.range(18)).range([RAND.links, breite - RAND.rechts]).paddingInner(0.2);
    return { breite, x };
  }

  function grund(sel, x, y, hoehe, format, jahr0) {
    sel.selectAll('*').remove();
    sel.append('rect').attr('class', 'regenzeit').attr('x', x(7) - x.step() * 0.1).attr('width', x.step() * 4)
      .attr('y', RAND.oben).attr('height', hoehe - RAND.unten - RAND.oben);
    const ticks = y.ticks(3);
    sel.append('g').selectAll('line').data(ticks).join('line').attr('class', 'gitter')
      .attr('x1', RAND.links).attr('x2', x.range()[1]).attr('y1', y).attr('y2', y);
    sel.append('g').selectAll('text').data(ticks).join('text').attr('class', 'achse')
      .attr('x', RAND.links - 8).attr('y', y).attr('dy', '0.32em').attr('text-anchor', 'end').text(format);
    const schmal = x.range()[1] < 520;
    sel.append('g').selectAll('text').data(d3.range(18).filter((i) => !schmal || i % 3 === 1)).join('text').attr('class', 'achse')
      .attr('x', (i) => x(i) + x.bandwidth() / 2).attr('y', hoehe - 6).attr('text-anchor', 'middle')
      .text((i) => (i === 7 || i === 1 ? monatsText(i, jahr0, { kurz: true }) : monatsText(i, null, { kurz: true })));
  }

  function letzterMesswert(reihe) {
    for (let i = reihe.length - 1; i >= 0; i--) if (reihe[i] !== null) return i;
    return -1;
  }

  // band: je Monat [kleinster, größter] Wert der angenommenen Verläufe, nur für ein laufendes Ereignis
  // flaecheAb: x-Wert, ab dem es keine Messung mehr gibt
  function linienpaar(sel, x, y, modell, letzter, laeuft, band = null, flaecheAb = null) {
    const mitte = (i) => x(i) + x.bandwidth() / 2;
    const linie = d3.line().defined((v) => v !== null).x((_, i) => mitte(i)).y(y).curve(d3.curveMonotoneX);
    if (laeuft && band) {
      const fl = d3.area().defined((_, i) => i >= letzter).x((_, i) => mitte(i)).y0(([u]) => y(u)).y1(([, o]) => y(o)).curve(d3.curveMonotoneX);
      sel.append('path').attr('class', 'e-band').attr('d', fl(band));
    }
    if (laeuft) {
      const vorher = modell.map((v, i) => (i <= letzter ? v : null));
      const nachher = modell.map((v, i) => (i >= letzter ? v : null));
      sel.append('path').attr('class', 'e-modell').attr('d', linie(vorher));
      sel.append('path').attr('class', 'e-modell e-zukunft').attr('d', linie(nachher));
      const xz = flaecheAb ?? mitte(Math.min(17, letzter + 1));
      sel.append('rect').attr('class', 'e-zukunft-flaeche').attr('x', xz).attr('y', RAND.oben)
        .attr('width', x.range()[1] - xz).attr('height', y.range()[0] - RAND.oben);
      sel.append('text').attr('class', 'achse e-zukunft-text').attr('x', xz + 6).attr('y', RAND.oben + 12).text(t('ereig.zukunft'));
    } else {
      sel.append('path').attr('class', 'e-modell').attr('d', linie(modell));
    }
  }

  function zeichne() {
    const sprache = aktuelleSprache();
    const szenario = SZENARIEN.find((s) => s.id === ereignis);
    const jahr0 = szenario.jahr0;
    const m = MESSREIHEN[ereignis];
    const e = simuliere(wendeSzenarioAn(ereignis));
    const laeuft = ereignis === '2026';
    const varianten = szenario.prognose
      ? Object.keys(VARIANTEN_2026).map((v) => simuliere(aendereRegler(wendeSzenarioAn(ereignis), 'variante', v)))
      : null;
    const spanne = (reihe) => (varianten ? reihe(varianten[0]).map((_, i) => {
      const w = varianten.map((e2) => reihe(e2)[i]);
      return [Math.min(...w), Math.max(...w)];
    }) : null);
    const bandSst = spanne((e2) => e2.sstAnomalie);
    const bandRegen = spanne((e2) => e2.regionen.piura.regen);
    const bandEintrag = varianten ? eintrag('e-band-s', t('ereig.varianten')) : '';
    const letzter = letzterMesswert(m.sstAnomalie);

    for (const k of wurzel.querySelectorAll('[data-ereignis]')) {
      k.textContent = t(`szenario.${k.dataset.ereignis}`);
      k.setAttribute('aria-checked', String(k.dataset.ereignis === ereignis));
    }
    wurzel.querySelector('#ereig-hinweis').textContent = t(`szenario.hinweis.${ereignis}`);
    const legende = eintrag('e-gemessen-s', t('ereig.gemessen')) + eintrag('e-modell-s', t('ereig.modell')) + bandEintrag;

    // Meerestemperatur
    {
      const svg = wurzel.querySelector('[data-art="sst"] svg');
      const hoehe = 190;
      const { x } = achse(svg, hoehe);
      const alle = [...m.sstAnomalie.filter((v) => v !== null), ...e.sstAnomalie, ...(bandSst || []).flat()];
      const y = d3.scaleLinear().domain([Math.min(-1, d3.min(alle)), Math.max(2, d3.max(alle))]).nice().range([hoehe - RAND.unten, RAND.oben]);
      const sel = d3.select(svg);
      grund(sel, x, y, hoehe, (v) => `${v > 0 ? '+' : ''}${formatiereZahl(v, sprache)}°`, jahr0);
      sel.append('line').attr('class', 'null').attr('x1', RAND.links).attr('x2', x.range()[1]).attr('y1', y(0)).attr('y2', y(0));
      linienpaar(sel, x, y, e.sstAnomalie, letzter, laeuft, bandSst);
      const mitte = (i) => x(i) + x.bandwidth() / 2;
      const linie = d3.line().defined((v) => v !== null).x((_, i) => mitte(i)).y(y).curve(d3.curveMonotoneX);
      sel.append('path').attr('class', 'e-gemessen').attr('d', linie(m.sstAnomalie));
      sel.append('g').selectAll('circle').data(m.sstAnomalie.map((v, i) => [v, i]).filter(([v]) => v !== null)).join('circle')
        .attr('class', 'e-punkt').attr('cx', ([, i]) => mitte(i)).attr('cy', ([v]) => y(v)).attr('r', 2.5);
      wurzel.querySelector('[data-art="sst"] .legende').innerHTML = legende;
      svg.setAttribute('aria-label', t('ereig.alt', { titel: t('ereig.sst'), ereignis: t(`szenario.${ereignis}`) }));
    }

    // Regen Piura
    {
      const svg = wurzel.querySelector('[data-art="regen"] svg');
      const hoehe = 190;
      const { x } = achse(svg, hoehe);
      const gemessen = m.regen.piura || new Array(18).fill(null);
      const modell = e.regionen.piura.regen;
      const y = d3.scaleLinear().domain([0, Math.max(50, d3.max([...modell, ...gemessen.filter((v) => v !== null), ...(bandRegen || []).flat()]))]).nice().range([hoehe - RAND.unten, RAND.oben]);
      const sel = d3.select(svg);
      grund(sel, x, y, hoehe, (v) => formatiereZahl(v, sprache), jahr0);
      sel.append('g').selectAll('rect').data(gemessen.map((v, i) => [v, i]).filter(([v]) => v !== null)).join('rect')
        .attr('class', 'e-balken').attr('x', ([, i]) => x(i)).attr('width', x.bandwidth())
        .attr('y', ([v]) => y(v)).attr('height', ([v]) => y(0) - y(v)).attr('rx', 2);
      const letzterRegen = letzterMesswert(gemessen);
      const ab = letzterRegen > letzter && letzterRegen < 17 ? x(letzterRegen + 1) - x.step() * 0.1 : null;
      linienpaar(sel, x, y, modell, letzter, laeuft, bandRegen, ab);
      wurzel.querySelector('[data-art="regen"] .legende').innerHTML =
        eintrag('regen-s', t('ereig.gemessen')) + eintrag('e-modell-s', t('ereig.modell')) + bandEintrag;
      wurzel.querySelector('.ereig-leer').hidden = gemessen.some((v) => v !== null);
      svg.setAttribute('aria-label', t('ereig.alt', { titel: t('ereig.regen'), ereignis: t(`szenario.${ereignis}`) }));
    }

    // Folgen
    const pe = m.folgen.find((f) => f.land === 'PE');
    const ec = m.folgen.find((f) => f.land === 'EC');
    const zahl = (f, k) => (f && f[k] !== null && f[k] !== undefined ? formatiereZahl(f[k], sprache) : `<span class="leise">${esc(t('ereig.unbekannt'))}</span>`);
    const modellWert = (k) => {
      if (k === 'tote') return `<span class="leise">${esc(t('ereig.toteHinweis'))}</span>`;
      if (k === 'betroffene' || k === 'obdachlose' || k === 'haeuser' || k === 'bruecken' || k === 'dengue') return formatiereSpanne(zuSpanne(e.summen[k]), sprache);
      return `<span class="leise">${esc(t('ereig.nichtModelliert'))}</span>`;
    };
    const kopf = ['groesse', 'pe', 'ec', 'modell'].map((s) => `<th scope="col">${esc(t(`ereig.spalte.${s}`))}</th>`).join('');
    wurzel.querySelector('thead').innerHTML = `<tr>${kopf}</tr>`;
    wurzel.querySelector('tbody').innerHTML = ZEILEN.map((k) => `<tr>
        <th scope="row">${esc(t(`ereig.zeile.${k}`))}</th>
        <td data-l="${esc(t('ereig.spalte.pe'))}">${zahl(pe, k)}</td>
        <td data-l="${esc(t('ereig.spalte.ec'))}">${zahl(ec, k)}</td>
        <td data-l="${esc(t('ereig.spalte.modell'))}">${modellWert(k)}</td>
      </tr>`).join('');

    wurzel.querySelector('#ereig-quellen').innerHTML = m.quellen.map((q) => `<li>${esc(q[sprache] || q.de)}</li>`).join('');
  }

  if (globalThis.ResizeObserver) {
    let b = 0;
    new ResizeObserver(([x]) => { const n = Math.round(x.contentRect.width); if (n === 0) { b = 0; return; } if (n !== b) { b = n; zeichne(); } }).observe(wurzel);
  }

  return { zeige(id) { if (id) ereignis = id; zeichne(); } };
}
