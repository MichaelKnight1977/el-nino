// Rechenmodell der Wirkungskette, Monat für Monat und je Region.
// Wind -> Meerestemperatur -> Regen -> Abfluss -> Überflutung -> Folgen für Menschen.
// Rein rechnend, ohne DOM. Werte sind Größenordnungen, keine Vorhersage.
import { REGIONEN } from '../daten/regionen.js';

// 18 Monate von Juni Jahr 0 bis November Jahr 1, als Kalendermonat 0..11
export const ZEITFENSTER = Array.from({ length: 18 }, (_, i) => (i + 5) % 12);

// Faktoren des Modells. Abgleich mit echten Ereignissen: daten/QUELLEN.md
export const FAKTOREN = {
  glaettung: 0.5,          // wie schnell ein Ereignis an- und abschwillt (0..1)
  verzoegerungPazifik: 2,  // Monate, bis warmes Wasser aus dem Pazifik die Küste erreicht
  pazifikNino12: 4.0,      // °C Abweichung Niño 1+2 bei voller Pazifik-Stärke
  kuesteNino12: 1.5,       // °C Abweichung Niño 1+2 bei voller Küsten-Erwärmung
  pazifikKueste: 7.5,      // °C Abweichung vor Piura aus dem Pazifik-Anteil (andere Regionen: messFaktor / messBezug)
  kuesteKueste: 9.0,       // °C Abweichung direkt an der Küste aus dem Küsten-Anteil
  regenSchwelle: 26.94,    // °C, ab hier bilden sich über dem Meer Gewitterwolken
  regenFaktor: 1081,        // mm/Monat je (°C über Schwelle)^regenExponent
  regenExponent: 1,
  anomalieWeich: 8,       // °C: ab dieser Erwärmung des Küstenmeers weiche Begrenzung
  anomalieGrenze: 11.5,   // °C: höchste Erwärmung an der Küste (gemessen vor Paita bis +11,3 im Dezember 2026)
  sstWeich: 29.5,           // °C: ab hier wird das Küstenmeer weich begrenzt
  sstGrenze: 31.5,          // °C: wärmer wird tropisches Küstenmeer praktisch nicht (Verdunstung, Durchmischung)
  regenMax: 541,          // mm/Monat: mehr zusätzlicher Regen ist auch bei extremer Wärme kaum möglich
  speicherRest: 0.5,       // Anteil des Bodenspeichers, der in den nächsten Monat bleibt
  abflussBasis: 0.2,
  abflussMax: 0.9,
  abflussSpeicher: 1000,   // mm, Speicher bei dem der Abflussanteil um 1 steigt
  abflussRest: 0.3,        // Anteil des Abflusses, der in den nächsten Monat nachläuft
  vorsorgeGrenze: { gering: 0.7, mittel: 1.0, hoch: 1.5 },
  vorsorgeObdachlos: { gering: 0.35, mittel: 0.25, hoch: 0.15 },
  hausZerstoert: 0.79,       // Anteil der Haushalte ohne Obdach, deren Haus zerstört ist (kalibriert)
  brueckenDichte: 10.6,      // zerstörte Brücken je 1000 km Straßennetz bei voller Überflutung (kalibriert)
  ernteAnteil: 0.6,
  dengueRate: 0.002,       // Fälle je Einwohner bei vollem Risiko
  dengueRegen: 300,        // mm Regenüberschuss für volles Risiko
  dengueWaerme: 24,        // °C Meerestemperatur, ab der Mücken sich stark vermehren
  messKueste: 1,           // Messmodus: Küstenabweichung je °C Niño-1+2-Abweichung (mal messFaktor der Region)
  messBezug: 2.74,         // messFaktor von Piura: Bezug für den freien Modus
  messBasis: 0.5,          // Messmodus: Anteil, der unabhängig vom kuestenFaktor wirkt (ohne messFaktor der Region)
  andenFaktor: 41.4,        // mm Zufluss aus den Anden je °C Erwärmung in Niño 1+2 und Monat (mal andenAnteil der Region)
  saisonFreiAb: 28.84,        // °C Küstenmeer: ab hier verlängert sich die Regenzeit über das Monatsgewicht hinaus
  saisonFreiBreite: 2,      // °C: so viel wärmer, und es herrscht volle Regenzeit
  // Wie stark warmes Meer im jeweiligen Kalendermonat Regen auslöst (Jan..Dez)
  saison: [1, 1, 1, 1, 0.458, 0.1, 0.05, 0.05, 0.05, 0.05, 0.05, 0.117],
};


// Gewicht der Regenzeit: das Monatsgewicht, bei sehr warmem Küstenmeer bis zur vollen Regenzeit.
// Das Regenband der Tropen folgt dem warmen Wasser nach Süden, 1983 regnete es bis Juni.
export function saisonGewicht(m, sst, F = FAKTOREN) {
  const frei = begrenze((sst - F.saisonFreiAb) / F.saisonFreiBreite, 0, 1);
  return Math.max(F.saison[m], frei);
}

// Zufluss aus den Anden in mm: Regen an den Westhängen bei warmem Meer vor der Nordküste.
// Angetrieben von der Erwärmung in Niño 1+2, nicht von der Küste der einzelnen Region.
export function andenZufluss(anteil, saison, erwaermungNino, F = FAKTOREN) {
  return F.andenFaktor * anteil * saison * Math.max(0, erwaermungNino);
}

// Hülle 0..1 des Ereignisses im freien Modus
function huelle(param, n, F) {
  const h = new Array(n).fill(0);
  let vorher = 0;
  for (let t = 0; t < n; t++) {
    const aktiv = t >= param.beginn && t < param.beginn + param.dauer ? 1 : 0;
    vorher = F.glaettung * vorher + (1 - F.glaettung) * aktiv;
    h[t] = vorher;
  }
  return h;
}

const zahl = (x, standard) => (Number.isFinite(x) ? x : standard);
const begrenze = (x, lo, hi) => Math.min(hi, Math.max(lo, x));

export function simuliere(param, regionen = REGIONEN, F = FAKTOREN) {
  const p = {
    pazifik: begrenze(zahl(param.pazifik, 0), 0, 1),
    kueste: begrenze(zahl(param.kueste, 0), 0, 1),
    dauer: begrenze(zahl(param.dauer, 0), 0, 18),
    beginn: begrenze(zahl(param.beginn, 0), 0, 17),
    vorsorge: F.vorsorgeGrenze[param.vorsorge] ? param.vorsorge : 'mittel',
    flussnaehe: param.flussnaehe == null ? null : begrenze(zahl(param.flussnaehe, 0), 0, 1),
    impulse: Array.isArray(param.impulse) ? param.impulse : [],
    messkurve: Array.isArray(param.messkurve) ? param.messkurve.map((v) => (Number.isFinite(v) ? v : 0)) : null,
    staerke: begrenze(zahl(param.staerke, 1), 0, 2),
    versatz: Math.round(begrenze(zahl(param.versatz, 0), -6, 6)),
    kuestenVerstaerkung: begrenze(zahl(param.kuestenVerstaerkung, 1), 0, 5),
    messVor: Array.isArray(param.messVor) ? param.messVor : [],
    messNach: Array.isArray(param.messNach) ? param.messNach : [],
  };
  const n = ZEITFENSTER.length;
  const h = huelle(p, n, F);
  const hp = (t) => (t >= F.verzoegerungPazifik ? h[t - F.verzoegerungPazifik] : 0);

  const sstAnomalie = [];
  const kuestenAnomalie = [];
  let wind;
  if (p.messkurve) {
    // Messmodus: gemessene Niño-1+2-Abweichung, verschoben und skaliert
    const m = p.messkurve;
    // Außerhalb der Kurve: gemessene Werte vor oder nach dem Fenster, sonst der erste oder letzte Wert
    const wert = (i) => {
      if (i < 0) return p.messVor[p.messVor.length + i] ?? m[0];
      if (i >= m.length) return p.messNach[i - m.length] ?? m[m.length - 1];
      return m[i];
    };
    const mess = (t) => p.staerke * (zahl(wert(t - p.versatz), 0));
    for (let t = 0; t < n; t++) {
      sstAnomalie.push(mess(t));
      kuestenAnomalie.push({ pazifik: 0, kueste: 0, mess: mess(t) });
    }
    const w = sstAnomalie.map((a) => begrenze(a / F.pazifikNino12, 0, 1));
    wind = { pazifik: w, kueste: w.slice() };
  } else {
    for (let t = 0; t < n; t++) {
      sstAnomalie.push(F.pazifikNino12 * p.pazifik * hp(t) + F.kuesteNino12 * p.kueste * h[t]);
      kuestenAnomalie.push({ pazifik: F.pazifikKueste * p.pazifik * hp(t), kueste: F.kuesteKueste * p.kueste * h[t], mess: 0 });
    }
    // Abschwächung der Winde (0..1): wirkt sofort, das warme Wasser folgt verzögert
    wind = { pazifik: h.map((x) => p.pazifik * x), kueste: h.map((x) => p.kueste * x) };
  }
  // Regenstöße (z. B. Zyklon Yaku): je Region, ohne Angabe der Regionen in allen
  const impulsRegen = (regionId) => {
    const a = new Array(n).fill(0);
    for (const i of p.impulse) {
      if (Array.isArray(i.regionen) && !i.regionen.includes(regionId)) continue;
      if (Number.isInteger(i.monat) && i.monat >= 0 && i.monat < n) a[i.monat] += Math.max(0, zahl(i.regenMm, 0));
    }
    return a;
  };
  const g = (x) => Math.pow(Math.max(0, x - F.regenSchwelle), F.regenExponent);

  const ergebnis = { monate: ZEITFENSTER.slice(), wind, sstAnomalie, regionen: {}, summen: {} };
  let betroffeneSumme = 0;
  let obdachlosSumme = 0;
  let haeuserSumme = 0;
  let brueckenSumme = 0;
  let dengueSumme = 0;

  for (const r of regionen) {
    const anteil = p.flussnaehe == null ? r.anteilFlussnaehe : p.flussnaehe;
    const grenze = r.abflussGrenze * F.vorsorgeGrenze[p.vorsorge];
    const z = { sst: [], regen: [], abfluss: [], ueberflutung: [], betroffene: [], obdachlose: [], haeuser: [], bruecken: [], strassen: [], ernte: [], dengue: [] };
    const stoss = impulsRegen(r.id);
    let speicher = 0;
    let abflussVorher = 0;
    let maxBetroffen = 0;
    let maxUeber = 0;
    for (let t = 0; t < n; t++) {
      const m = ZEITFENSTER[t];
      const klima = r.sstKlima[m];
      const kf = r.kuestenFaktor ?? 1;
      const ka = kuestenAnomalie[t];
      const mf = Number.isFinite(r.messFaktor) ? r.messFaktor : F.messBasis + (1 - F.messBasis) * kf;
      // Erwärmung ist an der Küste stärker als im Mittel von Niño 1+2, Abkühlung nicht
      const aRoh = (mf / F.messBezug) * ka.pazifik + kf * ka.kueste + (ka.mess > 0 ? mf * F.messKueste * p.kuestenVerstaerkung * ka.mess : ka.mess);
      const aw = F.anomalieWeich, ag = F.anomalieGrenze;
      const sstRoh = klima + (aRoh <= aw ? aRoh : aw + (ag - aw) * Math.tanh((aRoh - aw) / (ag - aw)));
      const sst = sstRoh <= F.sstWeich ? sstRoh : F.sstWeich + (F.sstGrenze - F.sstWeich) * Math.tanh((sstRoh - F.sstWeich) / (F.sstGrenze - F.sstWeich));
      const sg = saisonGewicht(m, sst, F);
      const roh = F.regenFaktor * sg * (g(sst) - g(klima));
      const zusatz = roh > 0 ? F.regenMax * (1 - Math.exp(-roh / F.regenMax)) : roh;
      const regen = Math.max(0, r.regenNormal[m] + zusatz + stoss[t]);
      speicher = F.speicherRest * speicher + regen;
      const anteilAbfluss = Math.min(F.abflussMax, F.abflussBasis + speicher / F.abflussSpeicher);
      // Regen an den Westhängen der Anden kommt über die Flüsse an die Küste
      const anden = andenZufluss(r.andenAnteil ?? 0, sg, sstAnomalie[t], F);
      const abfluss = regen * anteilAbfluss + anden + F.abflussRest * abflussVorher;
      abflussVorher = abfluss;
      const ueber = 1 - Math.exp(-Math.max(0, abfluss - grenze) / grenze);
      const betroffene = r.einwohner * anteil * ueber;
      const ueberschuss = (k) => (k >= 0 ? Math.max(0, z.regen[k] - r.regenNormal[ZEITFENSTER[k]]) : 0);
      const risiko = Math.min(1, (ueberschuss(t - 1) + ueberschuss(t - 2)) / F.dengueRegen);
      const dengue = r.einwohner * F.dengueRate * risiko * (sst > F.dengueWaerme ? 1 : 0.3);

      z.sst.push(sst);
      z.regen.push(regen);
      z.abfluss.push(abfluss);
      z.ueberflutung.push(ueber);
      z.betroffene.push(betroffene);
      const obdachlose = betroffene * F.vorsorgeObdachlos[p.vorsorge];
      z.obdachlose.push(obdachlose);
      z.haeuser.push(obdachlose / r.haushalt * F.hausZerstoert);
      // Brücken brechen beim höchsten Hochwasser: zerstört bis Monat t, aus der stärksten Überflutung bis dahin
      maxUeber = Math.max(maxUeber, ueber);
      z.bruecken.push(Number.isFinite(r.strassenKm) ? F.brueckenDichte * r.strassenKm / 1000 * maxUeber : 0);
      z.strassen.push(ueber);
      z.ernte.push(F.ernteAnteil * ueber);
      z.dengue.push(dengue);
      maxBetroffen = Math.max(maxBetroffen, betroffene);
      dengueSumme += dengue;
    }
    betroffeneSumme += maxBetroffen;
    obdachlosSumme += maxBetroffen * F.vorsorgeObdachlos[p.vorsorge];
    haeuserSumme += Math.max(...z.haeuser);
    brueckenSumme += z.bruecken[n - 1];
    ergebnis.regionen[r.id] = z;
  }

  const piura = ergebnis.regionen.piura;
  ergebnis.summen = {
    betroffene: betroffeneSumme,
    obdachlose: obdachlosSumme,
    haeuser: haeuserSumme,
    bruecken: brueckenSumme,
    dengue: dengueSumme,
    regenPiuraJanApr: piura ? piura.regen.slice(7, 11).reduce((s, x) => s + x, 0) : 0,
  };
  return ergebnis;
}

// Erwärmung direkt vor der Küste bei voller Ausprägung eines Reglers, in °C.
// Für "kueste" gilt der Wert für Regionen mit kuestenFaktor 1 (Tumbes, Piura).
export function erwaermungKueste(schluessel, anteil, F = FAKTOREN) {
  const je = schluessel === 'pazifik' ? F.pazifikKueste : F.kuesteKueste;
  return Math.round(begrenze(zahl(anteil, 0), 0, 1) * je * 10) / 10;
}
