// Reglerleiste: Szenario-Auswahl und Stellschrauben.
import { t, aktuelleSprache } from '../i18n.js';
import { erwaermungKueste } from '../modell.js';
import { formatiereGrad, staerkeStufe } from '../spannen.js';
import { SZENARIEN, wendeSzenarioAn, aendereRegler } from '../szenarien.js';
import { erzeugeFeder } from '../feder.js';
import { monatsText } from '../zeit.js';
import { gemesseneSpitze } from '../herkunft.js';
import { MESSREIHEN } from '../../daten/messreihen.js';
import { VARIANTEN_2026 } from '../../daten/varianten2026.js';

const STAERKE_TEXT = (v) => `${v} % · ${t(`regler.stufe.${staerkeStufe(v / 100)}`)}`;
const VERSATZ_TEXT = (v) => {
  if (v === 0) return t('regler.versatz.wert0');
  const n = Math.abs(v);
  return t(`regler.versatz.${v < 0 ? 'frueher' : 'spaeter'}${n === 1 ? '1' : ''}`, { n });
};

// modus: 'frei' für selbst eingestellte Szenarien, 'mess' für echte Ereignisse mit Messkurve
const SCHIEBER = [
  { id: 'pazifik', modus: 'frei', min: 0, max: 100, schritt: 1, aus: (p) => Math.round(p.pazifik * 100), ein: (v) => v / 100, text: STAERKE_TEXT, grad: true, skala: 'regler.skala' },
  { id: 'kueste', modus: 'frei', min: 0, max: 100, schritt: 1, aus: (p) => Math.round(p.kueste * 100), ein: (v) => v / 100, text: STAERKE_TEXT, grad: true, skala: 'regler.skala' },
  { id: 'dauer', modus: 'frei', min: 1, max: 14, schritt: 1, aus: (p) => p.dauer, ein: (v) => v, text: (v) => (v === 1 ? t('regler.dauer.wert1') : t('regler.dauer.wert', { n: v })) },
  { id: 'beginn', modus: 'frei', min: 0, max: 11, schritt: 1, aus: (p) => p.beginn, ein: (v) => v, text: (v, jahr0) => monatsText(v, jahr0) },
  { id: 'staerke', modus: 'mess', min: 0, max: 200, schritt: 5, aus: (p) => Math.round((p.staerke ?? 1) * 100), ein: (v) => v / 100,
    text: (v) => (v === 100 ? `100 % · ${t('regler.staerke.wie')}` : `${v} %`), grad: true, skala: 'regler.skala.staerke' },
  { id: 'versatz', modus: 'mess', min: -4, max: 4, schritt: 1, aus: (p) => p.versatz ?? 0, ein: (v) => v, text: VERSATZ_TEXT, skala: 'regler.skala.versatz' },
];

function gradText(s, wert, param, szenarioId) {
  const sprache = aktuelleSprache();
  if (s.id === 'staerke') {
    const spitze = Math.max(0, ...(param.messkurve || []).filter(Number.isFinite));
    return t('regler.staerke.grad', { grad: formatiereGrad(spitze * wert / 100, sprache), gemessen: formatiereGrad(gemesseneSpitze(MESSREIHEN[szenarioId]) ?? spitze, sprache) });
  }
  return t(`regler.${s.id}.grad`, { grad: formatiereGrad(erwaermungKueste(s.id, wert / 100), sprache) });
}

export function erzeugeRegler(wurzel, { beiAenderung }) {
  let param = wendeSzenarioAn('normal');
  let szenarioId = 'normal';
  let angepasst = false;
  const federn = {};
  let laeuft = false;

  wurzel.innerHTML = `
    <button class="leiste-kopf" type="button" aria-expanded="true">
      <span data-t="regler.titel"></span>
      <svg class="chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
    <div class="leiste-inhalt">
      <div class="gruppe">
        <div class="gruppe-kopf"><span class="etikett" data-t="szenario.titel"></span><span class="angepasst klein leise" hidden></span></div>
        <div class="chips" role="radiogroup">
          ${SZENARIEN.map((s) => `<button type="button" role="radio" class="chip" data-szenario="${s.id}"></button>`).join('')}
        </div>
        <p class="hinweis klein" id="szenario-hinweis"></p>
        <p class="hilfe klein leise" id="szenario-modus"></p>
      </div>
      <div class="regler" id="varianten" hidden>
        <div class="regler-kopf"><span class="etikett" data-t="regler.variante"></span></div>
        <div class="chips" role="radiogroup" data-t-aria="regler.variante">
          ${Object.keys(VARIANTEN_2026).map((v) => `<button type="button" role="radio" class="chip" data-variante="${v}" data-t="regler.variante.${v}"></button>`).join('')}
        </div>
        <p class="hilfe klein leise" id="variante-hilfe"></p>
      </div>
      ${SCHIEBER.map((s) => `
        <div class="regler" data-regler="${s.id}" data-modus="${s.modus}">
          <label class="regler-kopf" for="r-${s.id}">
            <span class="etikett" data-t="regler.${s.id}"></span>
            <output class="wert" id="w-${s.id}"></output>
          </label>
          <input type="range" id="r-${s.id}" min="${s.min}" max="${s.max}" step="${s.schritt}"${s.grad ? ` aria-describedby="g-${s.id}"` : ''}>
          ${s.skala ? `<div class="skala klein leise" aria-hidden="true"><span data-t="${s.skala}.links"></span><span data-t="${s.skala}.rechts"></span></div>` : ''}
          ${s.grad ? `<p class="grad klein" id="g-${s.id}"></p>` : ''}
          <p class="hilfe klein leise" data-t="regler.${s.id}.hilfe"></p>
        </div>`).join('')}
      <div class="regler">
        <div class="regler-kopf"><span class="etikett" data-t="regler.vorsorge"></span></div>
        <div class="segment segment-voll" role="radiogroup" data-t-aria="regler.vorsorge">
          ${['gering', 'mittel', 'hoch'].map((v) => `<button type="button" role="radio" data-vorsorge="${v}" data-t="regler.vorsorge.${v}"></button>`).join('')}
        </div>
        <p class="hilfe klein leise" data-t="regler.vorsorge.hilfe"></p>
      </div>
      <details class="mehr">
        <summary data-t="regler.mehr"></summary>
        <div class="regler" data-regler="flussnaehe">
          <label class="regler-kopf" for="r-flussnaehe">
            <span class="etikett" data-t="regler.flussnaehe"></span>
            <output class="wert" id="w-flussnaehe"></output>
          </label>
          <input type="range" id="r-flussnaehe" min="5" max="60" step="1">
          <p class="hilfe klein leise" data-t="regler.flussnaehe.hilfe"></p>
          <button type="button" class="textknopf klein" id="flussnaehe-zurueck" data-t="regler.zuruecksetzen"></button>
        </div>
      </details>
    </div>`;

  const jahr0 = () => (SZENARIEN.find((s) => s.id === szenarioId) || {}).jahr0 ?? null;
  const gemessen = () => Boolean((SZENARIEN.find((s) => s.id === szenarioId) || {}).gemessen);
  const prognose = () => Boolean((SZENARIEN.find((s) => s.id === szenarioId) || {}).prognose);

  function zeichne() {
    const modus = gemessen() ? 'mess' : 'frei';
    for (const block of wurzel.querySelectorAll('[data-modus]')) block.hidden = block.dataset.modus !== modus;
    wurzel.querySelector('#szenario-modus').textContent = t(`szenario.modus.${prognose() ? 'prognose' : modus}`);
    wurzel.querySelector('#varianten').hidden = !prognose();
    for (const k of wurzel.querySelectorAll('[data-variante]')) k.setAttribute('aria-checked', String(k.dataset.variante === param.variante));
    if (prognose()) wurzel.querySelector('#variante-hilfe').textContent = t(`regler.variante.${param.variante}.hilfe`);
    for (const s of SCHIEBER) {
      const eingabe = wurzel.querySelector(`#r-${s.id}`);
      const wert = federn[s.id] && !federn[s.id].ruht ? federn[s.id].wert : s.aus(param);
      eingabe.value = String(Math.round(wert));
      eingabe.style.setProperty('--fuellung', `${((wert - s.min) / (s.max - s.min)) * 100}%`);
      wurzel.querySelector(`#w-${s.id}`).textContent = s.text(Math.round(wert), jahr0());
      if (s.grad) wurzel.querySelector(`#g-${s.id}`).textContent = gradText(s, Math.round(wert), param, szenarioId);
    }
    const fn = wurzel.querySelector('#r-flussnaehe');
    const fnWert = param.flussnaehe == null ? 30 : Math.round(param.flussnaehe * 100);
    fn.value = String(fnWert);
    fn.style.setProperty('--fuellung', `${((fnWert - 5) / 55) * 100}%`);
    wurzel.querySelector('#w-flussnaehe').textContent = param.flussnaehe == null ? t('regler.flussnaehe.region') : `${fnWert} %`;
    wurzel.querySelector('#flussnaehe-zurueck').hidden = param.flussnaehe == null;
    for (const k of wurzel.querySelectorAll('[data-vorsorge]')) k.setAttribute('aria-checked', String(k.dataset.vorsorge === param.vorsorge));
    for (const k of wurzel.querySelectorAll('[data-szenario]')) {
      k.textContent = t(`szenario.${k.dataset.szenario}`);
      k.setAttribute('aria-checked', String(k.dataset.szenario === szenarioId));
    }
    const markierung = wurzel.querySelector('.angepasst');
    markierung.hidden = !angepasst;
    markierung.textContent = angepasst ? t('szenario.angepasst') : '';
    wurzel.querySelector('#szenario-hinweis').textContent = t(`szenario.hinweis.${szenarioId}`);
  }

  function melde() {
    beiAenderung({ param, szenarioId, angepasst, jahr0: jahr0() });
  }

  function animiere() {
    if (laeuft) return;
    laeuft = true;
    let zuletzt = performance.now();
    const schritt = (jetzt) => {
      const dt = Math.min(0.05, (jetzt - zuletzt) / 1000);
      zuletzt = jetzt;
      let alleRuhig = true;
      const zwischen = { ...param };
      for (const s of SCHIEBER) {
        const f = federn[s.id];
        if (!f) continue;
        f.schritt(dt);
        if (!f.ruht) alleRuhig = false;
        zwischen[s.id] = s.ein(f.wert);
      }
      zeichne();
      beiAenderung({ param: alleRuhig ? param : zwischen, szenarioId, angepasst, jahr0: jahr0() });
      if (alleRuhig) { laeuft = false; return; }
      requestAnimationFrame(schritt);
    };
    requestAnimationFrame(schritt);
  }

  const reduziert = () => globalThis.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // werte: optionale Reglerwerte, die nach dem Szenario gesetzt werden (Knöpfe der Infoseite)
  function waehleSzenario(id, werte = null) {
    const vorher = param;
    param = wendeSzenarioAn(id);
    szenarioId = id;
    angepasst = false;
    if (werte) {
      for (const [k, v] of Object.entries(werte)) param = aendereRegler(param, k, v);
      angepasst = Object.keys(werte).length > 0;
    }
    if (reduziert()) { zeichne(); melde(); return; }
    for (const s of SCHIEBER) {
      const f = federn[s.id] || (federn[s.id] = erzeugeFeder({ wert: s.aus(vorher), ansprechzeit: 0.45 }));
      if (f.ruht) f.setze(s.aus(vorher));
      f.ziel(s.aus(param));
    }
    zeichne();
    animiere();
  }

  function setzeWert(schluessel, wert) {
    if (federn[schluessel]) federn[schluessel].setze(SCHIEBER.find((s) => s.id === schluessel)?.aus({ ...param, [schluessel]: wert }) ?? 0);
    param = aendereRegler(param, schluessel, wert);
    angepasst = true;
    zeichne();
    melde();
  }

  wurzel.addEventListener('input', (e) => {
    const eingabe = e.target.closest('input[type="range"]');
    if (!eingabe) return;
    const id = eingabe.id.slice(2);
    const v = Number(eingabe.value);
    if (id === 'flussnaehe') return setzeWert('flussnaehe', v / 100);
    const s = SCHIEBER.find((x) => x.id === id);
    if (s) setzeWert(id, s.ein(v));
  });
  wurzel.addEventListener('click', (e) => {
    const sz = e.target.closest('[data-szenario]');
    if (sz) return waehleSzenario(sz.dataset.szenario);
    const va = e.target.closest('[data-variante]');
    if (va) return setzeWert('variante', va.dataset.variante);
    const vs = e.target.closest('[data-vorsorge]');
    if (vs) return setzeWert('vorsorge', vs.dataset.vorsorge);
    if (e.target.closest('#flussnaehe-zurueck')) return setzeWert('flussnaehe', null);
    const kopf = e.target.closest('.leiste-kopf');
    if (kopf) {
      const offen = kopf.getAttribute('aria-expanded') !== 'true';
      kopf.setAttribute('aria-expanded', String(offen));
      wurzel.classList.toggle('zu', !offen);
    }
  });

  zeichne();
  return {
    setze(neu, id = szenarioId) { param = neu; szenarioId = id; zeichne(); },
    waehleSzenario,
    aktualisiereTexte: zeichne,
    get zustand() { return { param, szenarioId, angepasst, jahr0: jahr0() }; },
  };
}
