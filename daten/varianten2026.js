// Drei mögliche Verläufe der Niño-1+2-Abweichung (°C) von Dezember 2026 bis November 2027.
// Keine Messung und keine eigene Vorhersage, sondern Annahmen zum Vergleich. Bis November 2026
// rechnet das Szenario mit der Messung (NOAA, +5,68 °C im November 2026).
// Dezember: der Monatswert fehlt noch. Alle Verläufe nutzen +6,2 °C nach den Wochenwerten von NOAA
// (2., 9. und 16. Dezember: +6,4 / +6,4 / +6,0 °C, Stand 25.12.2026).
//
// enfen:   angelehnt an ENFEN, Comunicado Oficial N° 22-2026 (14.12.2026): El Niño Costero
//          außergewöhnlich bis März 2027, stark im April und Mai 2027, Ende zwischen Juli und
//          August 2027 (hier ICEN ab August unter +0,4 °C). ICEN (Dreimonatsmittel):
//          außergewöhnlich ab +3,0 °C, stark ab +1,7 °C, Niño Costero ab +0,4 °C.
//          Näherung: ENFEN rechnet den ICEN mit ERSST, hier dienen die OISST-Werte von NOAA.
// warm:    das warme Wasser hält zwei Monate länger: außergewöhnlich bis Mai, stark bis Juli 2027.
// schnell: die Abweichung halbiert sich etwa alle zwei Monate. Ähnlich schnell fiel sie nach dem
//          Höhepunkt 2015/16 (Januar 2016: 59 % des Novemberwerts 2015).
export const VARIANTEN_2026 = {
  warm: { verlauf: [6.2, 6.1, 5.8, 5.2, 4.4, 3.4, 2.4, 1.9, 1.3, 0.8, 0.4, 0.2] },
  enfen: { verlauf: [6.2, 5.6, 4.6, 3.4, 2.6, 2.3, 1.4, 0.6, 0.2, 0.0, 0.0, 0.0] },
  schnell: { verlauf: [6.2, 4.4, 3.1, 2.2, 1.6, 1.1, 0.6, 0.3, 0.1, 0.0, 0.0, 0.0] },
};

export const STANDARD_2026 = 'enfen';
