// Drei mögliche Verläufe der Niño-1+2-Abweichung (°C) von Dezember 2026 bis November 2027.
// Keine Messung und keine eigene Vorhersage, sondern Annahmen zum Vergleich. Bis November 2026
// rechnet das Szenario mit der Messung (NOAA, +5,68 °C im November 2026).
//
// enfen:   angelehnt an ENFEN, Comunicado Oficial N° 21-2026 (30.11.2026): El Niño Costero
//          außergewöhnlich bis Februar 2027, stark bis Mai 2027, danach Abklingen (N° 20-2026
//          vom 13.11.2026: Abklingen bis Juli 2027, hier ICEN ab Juli unter +0,4 °C). ICEN
//          (Dreimonatsmittel): außergewöhnlich ab +3,0 °C, stark ab +1,7 °C, Niño Costero ab +0,4 °C.
//          Näherung: ENFEN rechnet den ICEN mit ERSST, hier dienen die OISST-Werte von NOAA.
// warm:    das warme Wasser hält zwei Monate länger: außergewöhnlich bis April, stark bis Juli 2027.
// schnell: die Abweichung halbiert sich etwa alle zwei Monate. Ähnlich schnell fiel sie nach dem
//          Höhepunkt 2015/16 (Januar 2016: 59 % des Novemberwerts 2015).
export const VARIANTEN_2026 = {
  warm: { verlauf: [5.7, 5.6, 5.4, 5.0, 4.0, 2.7, 2.2, 1.9, 1.3, 0.8, 0.5, 0.3] },
  enfen: { verlauf: [5.6, 5.0, 3.8, 2.6, 2.4, 1.9, 0.9, 0.2, 0.0, 0.0, 0.0, 0.0] },
  schnell: { verlauf: [4.8, 3.6, 2.5, 1.7, 1.1, 0.7, 0.4, 0.2, 0.0, 0.0, 0.0, 0.0] },
};

export const STANDARD_2026 = 'enfen';
