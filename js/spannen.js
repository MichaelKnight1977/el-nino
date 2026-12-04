// Modellwerte als Spannen statt als scheinbar exakte Zahlen.
function zweiStellen(x) {
  if (x <= 0) return 0;
  const stelle = Math.pow(10, Math.floor(Math.log10(x)) - 1);
  return Math.round(Math.round(x / stelle) * stelle);
}

export function zuSpanne(wert) {
  if (!Number.isFinite(wert) || wert < 1) return [0, 0];
  return [zweiStellen(wert / 2), zweiStellen(wert * 2)];
}

const FORMAT = { de: 'de-DE', es: 'es-PE' };

export function formatiereZahl(wert, sprache) {
  return new Intl.NumberFormat(FORMAT[sprache] || 'de-DE', { maximumFractionDigits: 0 }).format(wert);
}

export function formatiereSpanne([unten, oben], sprache) {
  if (oben === 0) return formatiereZahl(0, sprache);
  return `${formatiereZahl(unten, sprache)} – ${formatiereZahl(oben, sprache)}`;
}

export function formatiereGrad(wert, sprache) {
  const text = new Intl.NumberFormat(FORMAT[sprache] || 'de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(Math.abs(wert));
  return `${wert > 0 ? '+' : wert < 0 ? '−' : ''}${text} °C`;
}

// Wortstufe zu einem Reglerwert zwischen 0 und 1.
export function staerkeStufe(anteil) {
  if (anteil <= 0) return 'aus';
  if (anteil < 0.25) return 'schwach';
  if (anteil < 0.5) return 'maessig';
  if (anteil < 0.75) return 'stark';
  return 'sehrStark';
}
