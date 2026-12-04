// Kalibrierungsziele je Ereignis. Herkunft und Schätzungen: daten/QUELLEN.md
// sstSpitze: höchste Monatsabweichung Niño 1+2 im Zeitfenster, °C (NOAA CPC OISST, Basis 1991–2020)
// regenPiuraJanApr: Regen Piura Januar–April des Ereignisjahres, mm
// betroffenePeru: Betroffene (afectados + damnificados), ganz Peru
export const KENNZAHLEN = {
  '1982_83': {
    sstSpitze: 4.03,
    regenPiuraJanApr: 1655,
    betroffenePeru: null,
    quelle: 'NOAA CPC sstoi.indices. Regen Jan–Mär SENAMHI Miraflores (Tesén 2017), April Flughafen Piura (GSOD). Nicht in der Kalibrierung, unabhängiger Test',
  },
  '1997_98': {
    sstSpitze: 3.73,
    regenPiuraJanApr: 1650,
    betroffenePeru: 549000,
    quelle: 'NOAA CPC sstoi.indices; Regen geschätzt aus Dez–Apr 1.802 mm (Takahashi 2004) abzüglich Dezember; INDECI: rund 549.000 damnificados (Untergrenze, afectados nicht belegt)',
  },
  '2017': {
    sstSpitze: 1.83,
    regenPiuraJanApr: 800,
    betroffenePeru: 1739504,
    quelle: 'NOAA CPC sstoi.indices; Regen Jan–Mär 764,6 mm (MDPI Remote Sensing 14(4):824), April geschätzt; INDECI Boletín Estadístico N°07 (04.07.2017): 1.454.051 afectados + 285.453 damnificados',
  },
  '2023': {
    sstSpitze: 3.30,
    regenPiuraJanApr: 800,
    betroffenePeru: 442488,
    quelle: 'NOAA CPC sstoi.indices; Regen geschätzt (SENAMHI/COEN: Summe 2023 übertrifft 2017, La República 28.03.2023); COEN 24.04.2023: 377.199 afectados + 65.289 damnificados',
  },
  '2026': {
    sstSpitze: 5.68,
    regenPiuraJanApr: null,
    betroffenePeru: null,
    quelle: 'NOAA CPC sstoi.indices, Stand November 2026; ENFEN Comunicado Oficial N° 21-2026 vom 30.11.2026',
  },
};
