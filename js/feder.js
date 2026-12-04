// Kritisch gedämpfte Feder (Dämpfung 1,0): kein Überschwingen, jederzeit umlenkbar.
// Ein neues Ziel übernimmt den aktuellen Wert und die aktuelle Geschwindigkeit.
export function erzeugeFeder({ wert = 0, ansprechzeit = 0.35 } = {}) {
  const omega = (2 * Math.PI) / ansprechzeit;
  let ziel = wert;
  const f = {
    wert,
    geschwindigkeit: 0,
    ruht: true,
    ziel(neu) {
      if (neu === ziel && f.ruht) return;
      ziel = neu;
      f.ruht = false;
    },
    setze(neu) {
      ziel = neu;
      f.wert = neu;
      f.geschwindigkeit = 0;
      f.ruht = true;
    },
    schritt(dt) {
      if (f.ruht) return f.wert;
      const a = f.wert - ziel;
      const b = f.geschwindigkeit + omega * a;
      const e = Math.exp(-omega * dt);
      f.wert = ziel + (a + b * dt) * e;
      f.geschwindigkeit = (b - omega * (a + b * dt)) * e;
      const skala = Math.max(1, Math.abs(ziel));
      if (Math.abs(f.wert - ziel) < 1e-5 * skala && Math.abs(f.geschwindigkeit) < 1e-4 * skala) {
        f.wert = ziel;
        f.geschwindigkeit = 0;
        f.ruht = true;
      }
      return f.wert;
    },
  };
  return f;
}
