// Sprachumschaltung Deutsch/Spanisch.
import { TEXTE } from './texte.js';

const SCHLUESSEL = 'elnino.sprache';
const SPRACHEN = ['de', 'es'];
const abonnenten = new Set();
let sprache = null;

function lies() {
  try {
    const wert = globalThis.localStorage && globalThis.localStorage.getItem(SCHLUESSEL);
    return SPRACHEN.includes(wert) ? wert : null;
  } catch {
    return null;
  }
}

function speichere(wert) {
  try {
    if (globalThis.localStorage) globalThis.localStorage.setItem(SCHLUESSEL, wert);
  } catch {
    // Speicher gesperrt: Sprache gilt nur für diese Sitzung.
  }
}

export function aktuelleSprache() {
  if (sprache === null) sprache = lies() || 'de';
  return sprache;
}

export function setzeSprache(neu) {
  if (!SPRACHEN.includes(neu)) return;
  sprache = neu;
  speichere(neu);
  if (globalThis.document && document.documentElement) document.documentElement.lang = neu;
  for (const fn of abonnenten) fn(neu);
}

export function beiSprachwechsel(fn) {
  abonnenten.add(fn);
  return () => abonnenten.delete(fn);
}

export function t(schluessel, werte) {
  const text = TEXTE[aktuelleSprache()][schluessel] ?? TEXTE.de[schluessel];
  if (text === undefined) return schluessel;
  if (!werte) return text;
  return text.replace(/\{(\w+)\}/g, (_, name) => (name in werte ? String(werte[name]) : `{${name}}`));
}

export function uebersetzeDom(wurzel = document) {
  for (const el of wurzel.querySelectorAll('[data-t]')) el.textContent = t(el.dataset.t);
  for (const el of wurzel.querySelectorAll('[data-t-aria]')) el.setAttribute('aria-label', t(el.dataset.tAria));
  for (const el of wurzel.querySelectorAll('[data-t-title]')) el.setAttribute('title', t(el.dataset.tTitle));
}

// Nur für Tests: vergisst die gewählte Sprache, damit sie neu gelesen wird.
export function _zuruecksetzen() {
  sprache = null;
}
