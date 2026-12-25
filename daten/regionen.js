// Grunddaten je Region. Herkunft und Annahmen: daten/QUELLEN.md
// sstKlima: Meerestemperatur an der Küste, °C, Jan..Dez
// regenNormal: mittlerer Monatsregen der Hauptstation, mm, Jan..Dez
// anteilFlussnaehe, abflussGrenze, kuestenFaktor: Modellannahmen (geschätzt)
// kuestenFaktor: wie stark die Erwärmung direkt vor der Küste (Niño Costero) diese Region erreicht
// messFaktor: Küstenabweichung je °C Niño-1+2-Abweichung (kalibriert an Regen und Betroffenen)
// haushalt: Personen je Haushalt, INEI Censo 2017 und INEC Censo 2022 (El Oro aus Einwohnern und Haushalten berechnet)
// strassenKm: Länge des Straßennetzes (national, departamental, vecinal), MTC, Stand 31.07.2023. Für Ecuador fehlt der Wert
// andenAnteil: wie viel Regen aus den Anden über die Flüsse in die Region kommt (kalibriert)
// abflussGrenze: kalibriert an den gemeldeten Betroffenen 1997/98, 2017 und 2023
export const REGIONEN = [
  {
    id: 'tumbes', strassenKm: 1003, haushalt: 3.5, land: 'PE', einwohner: 257000, kuestenFaktor: 1,
    sstKlima: [25.8, 26.3, 26.8, 26.4, 26.2, 25.3, 24.3, 23.7, 23.5, 23.8, 23.8, 24.7],
    regenNormal: [21.1, 84.2, 54.7, 63.7, 52.5, 0.6, 6.6, 0.6, 0.3, 1.0, 1.1, 21.1],
    anteilFlussnaehe: 0.4, abflussGrenze: 198, messFaktor: 0.365, andenAnteil: 0.3,
    lage: [-80.45, -3.57],
  },
  {
    id: 'piura', strassenKm: 8961, haushalt: 3.7, land: 'PE', einwohner: 2115000, kuestenFaktor: 1,
    sstKlima: [20.1, 22.1, 22.2, 20.1, 19.0, 18.1, 17.2, 16.6, 16.6, 17.0, 17.3, 18.3],
    regenNormal: [16.9, 19.0, 32.4, 24.4, 15.1, 5.0, 0.5, 0.0, 0.0, 1.1, 0.8, 1.2],
    anteilFlussnaehe: 0.35, abflussGrenze: 329, messFaktor: 2.74, andenAnteil: 0.98,
    lage: [-80.63, -5.19],
  },
  {
    id: 'lambayeque', strassenKm: 3260, haushalt: 3.8, land: 'PE', einwohner: 1405000, kuestenFaktor: 0.9,
    sstKlima: [20.1, 22.1, 21.9, 19.9, 19.2, 18.6, 17.8, 17.3, 16.8, 16.9, 17.2, 18.5],
    regenNormal: [5.9, 2.4, 8.8, 4.0, 1.3, 0.4, 0.0, 0.3, 0.6, 0.8, 1.9, 0.5],
    anteilFlussnaehe: 0.25, abflussGrenze: 447, messFaktor: 2.57, andenAnteil: 3.61,
    lage: [-79.84, -6.77],
  },
  {
    id: 'la_libertad', strassenKm: 8879, haushalt: 3.7, land: 'PE', einwohner: 2056560, kuestenFaktor: 0.7,
    sstKlima: [17.4, 19.1, 18.8, 16.7, 15.8, 15.4, 14.8, 14.2, 13.8, 13.8, 14.1, 15.4],
    regenNormal: [2.3, 7.0, 9.1, 1.4, 0.2, 0.0, 0.0, 0.0, 0.2, 0.4, 0.2, 1.5],
    anteilFlussnaehe: 0.2, abflussGrenze: 27.1, messFaktor: 2.8, andenAnteil: 0.38,
    lage: [-79.03, -8.11],
  },
  {
    id: 'el_oro', haushalt: 3.2, land: 'EC', einwohner: 714592, kuestenFaktor: 0.6,
    sstKlima: [26.0, 26.6, 26.9, 26.6, 26.4, 25.2, 24.3, 23.8, 23.2, 23.8, 24.0, 25.1],
    regenNormal: [63, 100, 117, 59, 18, 13, 11, 9, 8, 13, 11, 16],
    anteilFlussnaehe: 0.25, abflussGrenze: 857, messFaktor: 1.43, andenAnteil: 0.5,
    lage: [-79.96, -3.26],
  },
  {
    id: 'guayas', haushalt: 3.3, land: 'EC', einwohner: 4391923, kuestenFaktor: 0.5,
    sstKlima: [26.0, 26.6, 26.9, 26.6, 26.4, 25.2, 24.3, 23.8, 23.2, 23.8, 24.0, 25.1],
    regenNormal: [224.2, 286.0, 315.4, 208.5, 64.0, 18.3, 4.2, 1.0, 2.4, 5.2, 8.5, 48.0],
    anteilFlussnaehe: 0.2, abflussGrenze: 1088, messFaktor: 1.77, andenAnteil: 0.5,
    lage: [-79.89, -2.19],
  },
  {
    id: 'manabi', haushalt: 3.3, land: 'EC', einwohner: 1592840, kuestenFaktor: 0.5,
    sstKlima: [26.0, 26.6, 26.5, 26.4, 26.6, 26.1, 25.2, 24.7, 24.6, 25.0, 24.5, 25.1],
    regenNormal: [92, 117, 111, 60, 32, 22, 3, 2, 5, 3, 4, 16],
    anteilFlussnaehe: 0.25, abflussGrenze: 780, messFaktor: 1.2, andenAnteil: 0.2,
    lage: [-80.45, -1.05],
  },
];
