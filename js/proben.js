// Voreinstellungen für die „Ausprobieren“-Knöpfe der Infoseite.
// monat: Index im Zeitfenster (0 = Juni Jahr 0, 7 = Januar Jahr 1). regler: Werte wie in den Szenario-Parametern.
export const PROBEN = {
  normal: { szenario: 'normal', region: 'piura', monat: 9 },
  pazifik: { szenario: 'normal', region: 'piura', monat: 6, regler: { pazifik: 0.8, beginn: 4, dauer: 8 }, abspielen: true },
  kueste: { szenario: 'normal', region: 'piura', monat: 7, regler: { kueste: 0.75, beginn: 7, dauer: 4 }, abspielen: true },
  trockenzeit: { szenario: 'normal', region: 'piura', monat: 3, regler: { kueste: 0.75, beginn: 1, dauer: 4 } },
  e2017: { szenario: '2017', region: 'piura', monat: 5, abspielen: true },
  versatz: { szenario: '2017', region: 'piura', monat: 9, regler: { versatz: 4 } },
  staerke: { szenario: '2017', region: 'piura', monat: 9, regler: { staerke: 0.5 } },
  regionen: { szenario: '1997_98', region: 'guayas', monat: 8 },
  vorsorge: { szenario: '1997_98', region: 'piura', monat: 9, regler: { vorsorge: 'hoch' } },
  flussnaehe: { szenario: '1997_98', region: 'piura', monat: 9, regler: { flussnaehe: 0.15 } },
  e2026: { szenario: '2026', region: 'piura', monat: 9 },
  e2026warm: { szenario: '2026', region: 'piura', monat: 9, regler: { variante: 'warm' } },
  e2026schnell: { szenario: '2026', region: 'piura', monat: 9, regler: { variante: 'schnell' } },
};
