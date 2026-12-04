// Ansicht „Formeln“: alle Gleichungen des Modells mit Zeichen, Werten und Links.
import { t, aktuelleSprache } from '../i18n.js';
import { ABSCHNITTE, REGIONEN, REGIONEN_SPALTEN, faktorText, zahlText } from '../formeln.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Einheit kann ein Text-Schlüssel oder ein festes Zeichen sein
const einheit = (e) => (!e ? '' : e.startsWith('formeln.') ? t(e) : e);

function wert(s, sprache) {
  if (s.r) return esc(t('formeln.wert.regional'));
  if (s.w) return esc(t(s.w));
  if (!s.f) return '';
  const namen = [].concat(s.f);
  let text = namen.map((n) => faktorText(n, sprache)).join(' / ');
  if (namen.length === 1 && namen[0] === 'saison') text += ` (${t('formeln.monate')})`;
  if (namen.length === 1 && namen[0].startsWith('vorsorge')) text += ` (${t('formeln.stufen')})`;
  const e = einheit(s.e);
  return esc(e ? `${text} ${e}` : text);
}

// Dezimalzahlen in Formeln und Textbausteine in <mtext> an die Sprache anpassen
function formel(mathml, sprache) {
  return mathml
    .replace(/<mn>(\d+)\.(\d+)<\/mn>/g, (_, a, b) => `<mn>${a}${sprache === 'es' ? '.' : ','}${b}</mn>`)
    .replace(/<mtext data-t="([^"]+)"><\/mtext>/g, (_, k) => `<mtext>${esc(t(k)).replace(/ /g, '&#xA0;')}</mtext>`);
}

function abschnitt(a, sprache) {
  const symbole = a.symbole.map((s) => `
      <div class="f-zeile"><dt>${formel(s.s, sprache)}</dt><dd><span>${esc(t(s.k))}</span>${(() => { const w = wert(s, sprache); return w ? `<span class="f-wert">${w}</span>` : ''; })()}</dd></div>`).join('');
  const links = a.links.map((l) => `<a href="${esc(l[sprache][1])}" target="_blank" rel="noopener">${esc(l[sprache][0])}</a>`).join('');
  return `
    <section class="info-abschnitt" id="formel-${a.id}">
      <h3>${esc(t(`formeln.${a.id}.titel`))}</h3>
      <p>${esc(t(`formeln.${a.id}.text`))}</p>
      ${a.formeln.length ? `<div class="f-kasten">${a.formeln.map((f) => formel(f, sprache)).join('')}</div>` : ''}
      <h4 class="f-titel">${esc(t('formeln.symbole'))}</h4>
      <dl class="f-symbole">${symbole}
      </dl>
      <p class="f-links"><span class="f-titel">${esc(t('formeln.mehr'))}</span>${links}</p>
    </section>`;
}

function regionenTabelle(sprache) {
  const kopf = REGIONEN_SPALTEN.map((s) => `<th scope="col" title="${esc(t(s.k))}">${formel(s.s, sprache)}</th>`).join('');
  const zeilen = REGIONEN.map((r) => `<tr><th scope="row">${esc(t(`region.${r.id}`))}</th>${REGIONEN_SPALTEN.map((s) => `<td>${Number.isFinite(r[s.r]) ? esc(zahlText(r[s.r], sprache, 2)) : '–'}</td>`).join('')}</tr>`).join('');
  return `
    <section class="info-abschnitt" id="formel-regionen">
      <h3>${esc(t('formeln.regionen.titel'))}</h3>
      <p>${esc(t('formeln.regionen.text'))}</p>
      <div class="f-tabelle"><table><thead><tr><th scope="col">${esc(t('formeln.region'))}</th>${kopf}</tr></thead><tbody>${zeilen}</tbody></table></div>
    </section>`;
}

export function erzeugeFormeln(wurzel) {
  function zeichne() {
    const sprache = aktuelleSprache();
    const inhalt = ABSCHNITTE.map((a) => `<a href="#formel-${a.id}">${esc(t(`formeln.${a.id}.titel`))}</a>`).join('');
    wurzel.innerHTML = `
      <article class="info formeln">
        <header class="info-kopf">
          <h2>${esc(t('formeln.titel'))}</h2>
          <p class="einleitung">${esc(t('formeln.einleitung'))}</p>
          <nav class="f-inhalt">${inhalt}<a href="#formel-regionen">${esc(t('formeln.regionen.titel'))}</a></nav>
        </header>
        ${ABSCHNITTE.map((a) => abschnitt(a, sprache)).join('')}
        ${regionenTabelle(sprache)}
      </article>`;
  }
  return { zeichne };
}
