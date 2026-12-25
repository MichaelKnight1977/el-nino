// Woher ein Wert in der Wirkungskette kommt: aus einer Messung oder aus dem Modell.
// Bei gemessenen Ereignissen treibt die gemessene Niño-1+2-Abweichung die Kette an.
// Wind und Meer an der Küste sind daraus abgeleitet, alles danach rechnet das Modell.
const AUS_MESSUNG = new Set(['wind', 'meer']);

export function herkunft(glied, gemessen) {
  return gemessen && AUS_MESSUNG.has(glied) ? 'messung' : 'modell';
}

// Gemessener Monatsregen einer Region im Zeitfenster, sonst null
export function gemessenerRegen(messung, regionId, monat) {
  const reihe = messung && messung.regen ? messung.regen[regionId] : null;
  const wert = reihe ? reihe[monat] : null;
  return Number.isFinite(wert) ? wert : null;
}

// Höchste gemessene Niño-1+2-Abweichung eines Ereignisses, sonst null. Angenommene Monate zählen nicht
export function gemesseneSpitze(messung) {
  const werte = messung ? messung.sstAnomalie.filter(Number.isFinite) : [];
  return werte.length ? Math.max(...werte) : null;
}
