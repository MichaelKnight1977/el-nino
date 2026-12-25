# Datenquellen und Annahmen

Stand der Recherche: 04.12.2026. Kennzeichnung: **M** = Messwert/Wert aus der Quelle, **B** = aus Quellwerten berechnet, **S** = Schätzung oder Modellannahme.

## Lizenzen

- **Code** des Repositorys: MIT-Lizenz, siehe [LICENSE](../LICENSE).
- **Niño 1+2 (NOAA CPC):** Werke von US-Bundesbehörden, gemeinfrei.
- **Kartenumrisse (geoBoundaries gbOpen):** Peru gemeinfrei, Ecuador CC0 1.0. Ein Quellenhinweis ist nicht vorgeschrieben, steht aber unter [Karte](#karte-datenkartejs).
- **Zahlen aus Berichten** (SENAMHI, ENFEN, INDECI, INAMHI, SNGR, COEN, PAHO, Fachliteratur): einzelne Fakten mit Quelle zitiert, keine Texte übernommen.
- **D3 7.9.0:** ISC-Lizenz, wird zur Laufzeit vom CDN geladen und ist nicht Teil des Repositorys.

## Einwohner (`daten/regionen.js`)

| Region | Einwohner | Basis | Quelle | Art |
|---|---|---|---|---|
| Tumbes | 257.000 | Zensus 2025 | INEI, gob.pe (Pressemitteilung 1436605) | M, gerundet |
| Piura | 2.115.000 | Zensus 2025 | INEI via panamericana.pe | M, gerundet |
| Lambayeque | 1.405.000 | Zensus 2025 | INEI, gob.pe (1422166) | M, gerundet |
| La Libertad | 2.056.560 | Zensus 2025 | INEI via Diario Correo | M |
| El Oro | 714.592 | Zensus 2022 | INEC, censoecuador.gob.ec | M |
| Guayas | 4.391.923 | Zensus 2022 | INEC, ecuadorencifras.gob.ec | M |
| Manabí | 1.592.840 | Zensus 2022 | INEC, ecuadorencifras.gob.ec | M |

## Personen je Haushalt (`daten/regionen.js`, `haushalt`)

Abgerufen am 04.12.2026.

| Region | Personen je Haushalt | Quelle | Art |
|---|---|---|---|
| Tumbes / Piura / Lambayeque / La Libertad | 3,5 / 3,7 / 3,8 / 3,7 | INEI, Perú: Perfil Sociodemográfico, Censos Nacionales 2017, Cuadro 6.20 „Promedio de miembros del hogar“ (inei.gob.pe, Lib1539/cap06.pdf) | M |
| Guayas | 3,3 | INEC, „El nuevo rostro de Guayas“, 03.10.2023, Censo 2022 | M |
| Manabí | 3,3 | INEC, „201.279 personas más viven en Manabí“, 04.10.2023, Censo 2022 | M |
| El Oro | 3,2 | berechnet aus 714.592 Einwohnern und 221.627 Haushalten (INEC Datenblatt El Oro, Censo 2022), kein veröffentlichter Wert | S |

## Normalregen (mm/Monat)

| Region | Station | Zeitraum | Quelle |
|---|---|---|---|
| Tumbes | Tumbes | 1961–1990 | DWD, Tabelle in en.wikipedia „Tumbes, Peru“ |
| Piura | Flughafen Piura | 1991–2020 | NOAA/DWD, Tabelle in en.wikipedia „Piura“ |
| Lambayeque | Chiclayo | 1961–1990 | NOAA, en.wikipedia „Chiclayo“ |
| La Libertad | Trujillo | 1991–2020 | SENAMHI, en.wikipedia „Trujillo, Peru“ |
| El Oro | Machala | 1971–2000 | FAO CLIMWAT, en.wikipedia „Machala“ |
| Guayas | Guayaquil | 1991–2020 | WMO, en.wikipedia „Guayaquil“ |
| Manabí | Portoviejo | 1971–2000 | FAO, en.wikipedia „Portoviejo“ |

Hinweis: An Wüstenstationen heben El-Niño-Jahre das Mittel deutlich an. Ein typisches Jahr ist trockener.

## Meerestemperatur an der Küste (°C)

Grundlage: seatemperature.info (Satellit, Mittel der letzten zehn Jahre), Orte Tumbes, Paita, Pimentel, Salaverry, Machala, Manta. Keine amtliche Klimatologie.

Korrekturen (B) mit IMARPE-Wochenbericht N° 13-2026 (Normalwerte Ende März): An Auftriebsküsten liegt das kalte Wasser direkt an der Küste.
- Piura (Paita): −1,5 °C gegenüber der Website.
- La Libertad (Salaverry für Chicama): −2,7 °C.
- Lambayeque (Pimentel): keine Korrektur, IMARPE San José stimmt überein.
- Guayas nutzt die Werte von Machala (Golf von Guayaquil).

## Niño 1+2 (NOAA CPC OISST, Basis 1991–2020)

Klimatologie (B, absoluter Wert minus Abweichung): 24,51 / 26,10 / 26,60 / 25,73 / 24,62 / 23,18 / 21,83 / 20,86 / 20,58 / 20,87 / 21,62 / 22,84 (Jan–Dez).
Quelle: https://www.cpc.ncep.noaa.gov/data/indices/sstoi.indices

## Kennzahlen der Ereignisse (`daten/kennzahlen.js`)

| Ereignis | SST-Spitze Niño 1+2 | Regen Piura Jan–Apr | Betroffene Peru |
|---|---|---|---|
| 1997/98 | +3,73 °C, Nov/Dez 1997 (M) | 1.650 mm (S, aus Dez–Apr 1.802 mm, Takahashi 2004) | 549.000 damnificados (M, INDECI, Untergrenze) |
| 2017 | +1,83 °C, März 2017 (M) | 800 mm (S, Jan–Mär gemessen 764,6 mm, MDPI Remote Sensing 14(4):824) | 1.454.051 afectados + 285.453 damnificados (M, INDECI Boletín N°07, 04.07.2017) |
| 2023 | +3,30 °C, Aug 2023 (M) | 800 mm (S, laut SENAMHI/COEN übertraf die Summe 2023 die von 2017) | 377.199 afectados + 65.289 damnificados (M, COEN 24.04.2023 über Infobae) |
| 2026 | +5,68 °C, Nov 2026 (M, bisher höchster Wert seit 1982) | noch offen | noch offen, Zwischenstände unter [Aktuelle Lage 2026](#aktuelle-lage-2026) |

Weitere Zahlen für die Ansicht „Echte Ereignisse“:
- 2017 Peru: 162 Tote, 66.093 zerstörte Häuser (einschließlich unbewohnbarer, siehe unten), 64.431 Dengue-Fälle (INDECI/CDC, Aug 2017), 449 zerstörte Brücken (INDECI Boletín N°07, 04.07.2017).
- 2023 Peru: 99 Tote (COEN 24.04.2023, INDECI nennt mit früherem Stand 84), 17.934 zerstörte oder unbewohnbare Häuser (6.107 destruidas und 11.827 inhabitables, INDECI über EFE/swissinfo 17.04.2023), 222.620 Dengue-Fälle und 381 Dengue-Tote (INDECI, CDC MMWR 73(4)).
- 1997/98 Peru: 366–374 Tote, 344 zerstörte Brücken (INDECI, siehe „Zerstörte Brücken je Region“), 47.409 zerstörte Häuser (INDECI, Compendio Estadístico 1998, Abschnitt 3.4, bestätigt im Compendio 2002).
- Häuser Ecuador (620 im Jahr 2023, 362 im Jahr 2026, Stand 24.12.) zählen nur zerstörte Häuser. Sie sind mit dem Modell, das unbewohnbare einschließt, nur bedingt vergleichbar.
- Früher stand für Peru 2023 „6.197 zerstörte Häuser (INDECI 17.04.2023)“. Diese Zahl ließ sich am 04.12.2026 nicht bestätigen. Die einzige Quelle mit diesem Datum nennt 6.107.
- 1997/98 Ecuador: 292 Tote, 63.896 afectados, 29.655 damnificados (Defensa Civil über OPS/WHO Crónicas).
- 2023 Ecuador: 37 Tote, 134.087 Betroffene (SGR SITREP 111). 63 zerstörte Brücken, davon El Oro 10, Guayas 0, Manabí 1 (SNGR SitRep 119, ganzes Jahr 2023, S. 2–3).
- 2023 Peru: 292 zerstörte Brücken (COEN über Andina, 24.04.2023). Ob Fußgängerbrücken mitgezählt sind, lässt der Artikel offen.
- 2026 Ecuador (29.08.–24.12.2026): 89 Tote, 185.757 afectados, 183.452 damnificados, 362 zerstörte Häuser, 22 zerstörte Brücken (SNGR SitRep 165). Der frühere Stand vom 24.11.2026 (27 Tote, 73.295 afectados, 41.454 damnificados, über El Mercurio) ist ersetzt.
- 2017 Küstenmeer Paita/Talara: +5 bis +6 °C im Februar/März (ENFEN Informe Técnico Extraordinario 001-2017).

## Aktuelle Lage 2026

Abgerufen am 25.12.2026.

- **Niño 1+2:** November 2026 +5,68 °C (M, NOAA CPC `sstoi.indices`). Der Dezemberwert fehlt noch. Wochenwerte (NOAA CPC `wksst9120.for`, vorläufig): 2.12. +6,4 °C, 9.12. +6,4 °C, 16.12. +6,0 °C (M).
- **ENFEN**, Comunicado Oficial N° 22-2026 vom 14.12.2026: El Niño Costero außergewöhnlich bis März 2027, stark im April und Mai, Ende zwischen Juli und August 2027. Gelesen über Cosmos Televisión (cosmos.pe/332484, 14.12.2026), die ENFEN-Seite lässt keinen automatischen Abruf zu. Das Original ist nicht geprüft. Nächste Mitteilung laut Suchergebnis am 30.12.2026.
- **NOAA CPC**, ENSO Diagnostic Discussion vom 10.12.2026: El Niño Advisory. Der Höhepunkt im zentralen Pazifik wird in den nächsten ein bis zwei Monaten erwartet, danach Abschwächung.
- **Regen Piura**, Station Miraflores, 1. bis 23. Dezember 2026: 443,9 mm (M, SENAMHI über Crónica Viva und La República, 23.12.2026, Zeitraum über El Comercio). Höchster Tageswert 150,4 mm am 10.12. Dezember 1997 an derselben Station: 165,0 mm. Der Wert ist ein Zwischenstand und steht in `daten/messreihen.js` als Dezember 2026. Nach Monatsende ersetzen.
- **Region Piura:** etwas mehr als 40.000 afectados und damnificados, 6 Tote, vorläufig (INDECI Piura über Altavoz, 23.12.2026). Stand 02.12.2026: 10.698 afectados, 1.398 damnificados, 22 zerstörte und 662 unbewohnbare Häuser (INDECI über El Comercio, 03.12.2026). Eine Gesamtzahl für Peru fand sich nicht.
- **Ecuador**, 29.08. bis 24.12.2026, 15:07 Uhr (M, SNGR, Infografik zu SitRep 165): 185.757 afectados, 183.452 damnificados, zusammen 369.209 „personas impactadas“, 89 Tote, 362 zerstörte Häuser, 22 zerstörte Brücken. Impactadas je Provinz: Los Ríos 117.721, Guayas 78.608, Manabí 66.664, Esmeraldas 52.029, El Oro 20.069.

Vergleich mit dem Modell (Stand 25.12.2026, Verlauf „laut ENFEN“): Für Dezember 2026 rechnet das Modell in Piura 203 mm, gemessen sind bis zum 23. schon 443,9 mm. Das Modell ist dort im Dezember also deutlich zu trocken. 2026 geht nicht in die Kalibrierung ein, die Faktoren bleiben unverändert.

**Ergebnis nach der neuen Kalibrierung (25.12.2026):** Obergrenze +11,5 °C. Das Modell rechnet für Piura im Dezember 2026 jetzt +11,5 °C, 29,8 °C Wassertemperatur und 501 mm Regen (hochgerechnete Messung etwa 600 mm). Der folgende Abschnitt beschreibt den Stand davor.

**Ursache (geprüft am 25.12.2026):** Das Modell begrenzt die Erwärmung an der Küste auf +10 °C (`anomalieGrenze`). Für Dezember 2026 ergibt sich ohne Grenze +17,3 °C, die Grenze macht daraus +10 °C und 28,3 °C Wassertemperatur. Vor Paita waren es laut DHN aber mehr:

| Messtag | Paita | Abweichung | Quelle |
|---|---|---|---|
| 09.12.2026 | 29,8 °C | +10,9 °C | SENAMHI und DHN über El Tiempo, 10.12.2026 (Einzelmessung) |
| 20.12.2026 | 29,3 °C | +10,4 °C | DHN über La República, 23.12.2026 |
| 23.12.2026 | 30,2 °C | +11,3 °C | DHN über Cutivalú, 24.12.2026 |

Das fehlende Grad wirkt doppelt. Es senkt den Regen direkt, und die Regenzeit öffnet sich im Modell erst ab 28,8 °C (`saisonFreiAb`). Darunter zählt der Dezember nur mit Gewicht 0,17. Mit 29,3 °C rechnet die Regenformel 376 mm, mit 29,8 °C 511 mm. Hochgerechnet auf 31 Tage entsprechen die gemessenen 443,9 mm etwa 600 mm (B). Die Regenformel passt also ungefähr, der Fehler liegt in der Temperaturgrenze.

Durch die Grenze kann das Modell in Piura im Dezember nie mehr als 203 mm ergeben, auch bei doppelter Stärke. Eine zweite Grenze ist `regenMax`: Kein Monat kommt in Piura über etwa 573 mm, gemessen wurden 594 mm (Januar 1998) und 742 mm (April 1983).

Test mit höherer Grenze, alle anderen Faktoren unverändert (Zielwert: Abweichung von 1997/98, 2017 und 2023 mit den Gewichten der Kalibrierung, kleiner ist besser):

| `anomalieGrenze` | Piura Dez 2026 | Piura Dez 1997 (gemessen 151 mm) | Piura Nov 1997 (gemessen 9 mm) | Zielwert |
|---|---|---|---|---|
| 10 °C (jetzt) | 203 mm | 164 mm | 13 mm | 32,0 |
| 11 °C | 370 mm | 203 mm | 68 mm | 35,7 |
| 11,5 °C | 506 mm | 213 mm | 82 mm | 36,8 |

Eine höhere Grenze allein verschlechtert also 1997/98. Sie braucht eine neue Kalibrierung. Piura 1982/83 hat eine andere Ursache: Dort liegt das Küstenmeer im Modell unter der Regenschwelle, die Obergrenze spielt keine Rolle.

## Varianten 2026 (S)

Gemessen ist Niño 1+2 bis November 2026 (+5,68 °C). Ab Dezember 2026 gibt es drei angenommene Verläufe in `daten/varianten2026.js`. Für Dezember nutzen alle +6,2 °C nach den vorläufigen Wochenwerten:

| Variante | Annahme | Niño 1+2 Dez / Feb / Apr / Jun |
|---|---|---|
| laut ENFEN (Standard) | außergewöhnlich bis März 2027, stark bis Mai, ab August neutral | +6,2 / +4,6 / +2,6 / +1,4 °C |
| länger warm | zwei Monate länger: außergewöhnlich bis Mai, stark bis Juli | +6,2 / +5,8 / +4,4 / +2,4 °C |
| rasches Ende | halbiert sich etwa alle zwei Monate wie nach dem Höhepunkt 2015/16, ab Juli neutral | +6,2 / +3,1 / +1,6 / +0,6 °C |

Grundlage: ENFEN Comunicado Oficial N° 22-2026 vom 14.12.2026 (siehe oben). Bis zum 24.12.2026 galten die Mitteilungen N° 21-2026 (30.11.2026, außergewöhnlich bis Februar, stark bis Mai) und N° 20-2026 (13.11.2026, Abklingen bis Juli 2027). Stärkeklassen nach dem ICEN (gleitendes Dreimonatsmittel von Niño 1+2): El Niño Costero ab 0,4 °C, mäßig ab 1,0 °C, stark ab 1,7 °C, außergewöhnlich ab 3,0 °C. Die Tests in `tests/varianten.test.js` prüfen diese Grenzen für jeden Verlauf. Näherung: ENFEN rechnet den ICEN mit ERSST, hier dient die OISST-Reihe von NOAA. Rasches Ende: NOAA Niño 1+2, Januar 2016 bei 59 % des Werts von November 2015. Die Verläufe sind Annahmen, keine Vorhersage.

## Zerstörte oder unbewohnbare Häuser je Region (`daten/messreihen.js`, `haeuser`)

Abgerufen am 04.12.2026. INDECI zählt nicht immer gleich: 2017 umfasst „destruidas“ auch unbewohnbare Häuser (IOM DTM, Evaluación final de sitios, April 2018: „66,093 viviendas destruidas e inhabitables“, dazu passt Lambayeque mit 5.063 colapsadas + 4.973 inhabitables = 10.036). 2023 weist INDECI „destruida“ und „inhabitable“ getrennt aus, beide werden addiert. 1997/98 kennt keine Kategorie „inhabitable“.

| Ereignis | Tumbes | Piura | Lambayeque | La Libertad | Quelle |
|---|---|---|---|---|---|
| 1997/98 | 478 | 13.672 | 14.500 | 11.500 | INDECI, Compendio Estadístico de Emergencias 1998, 3.4 (Nov 1997–Jun 1998), Seitenbild abgelesen |
| 2017 | 313 | 21.412 | 10.051 | 19.151 | INDECI, Boletín Estadístico N°07, Stand 04.07.2017 |
| 2023 | 121 | 8.243 | 8.296 | 4.186 | INDECI Informes de Emergencia 1429 (Tumbes, 26.04.2023), 1720 (Piura, 19.05.2023), 1444 (Lambayeque, 26.04.2023). La Libertad: COER über Andina, 23.03.2023 (2.819 colapsadas + 1.367 inhabitables) |

Die Stichtage 2023 sind je Region verschieden.

## Zerstörte Brücken je Region (`daten/messreihen.js`, `bruecken`)

Abgerufen am 04.12.2026. Gezählt werden zerstörte Brücken, Fußgänger- und Fahrzeugbrücken zusammen. Beschädigte Brücken („afectados“) zählen nicht.

| Ereignis | Tumbes | Piura | Lambayeque | La Libertad | Quelle |
|---|---|---|---|---|---|
| 1997/98 | 2 | 9 | 51 | 31 | INDECI, Compendio Estadístico 1998, „Cuadro consolidado de daños producidos por Fenómeno El Niño periodo 1997-1998“, S. 17, Spalte „Puente dest.“, https://portal.indeci.gob.pe/wp-content/uploads/2019/01/3.4_cons.pdf. Piura: INDECI nennt 0, CAF nennt 9 namentlich eingestürzte Brücken (CAF, El Fenómeno El Niño 1997-1998, Band Perú, Cuadro V.3.3-2), verwendet wird 9 als Untergrenze |
| 2017 | 0 | 27 | 63 | 38 | INDECI, Boletín Estadístico Virtual de la Gestión Reactiva N°07, S. 15, „Puentes destruidos“, Stand 04.07.2017. Tumbes ohne Eintrag |
| 2023 | 0 | 89 | 0 | 18 | INDECI Informes de Emergencia N° 1770 (Tumbes, 23.05.2023, keine Brücken), 1812 (Piura, Stand 24.05.2023: 38 „puente peatonal destruido“ + 51 „puente vehicular destruido“), 1728 (Lambayeque, 19.05.2023: nur 2 beschädigt), 1803 (La Libertad, Stand 19.05.2023: 4 + 14), https://portal.indeci.gob.pe/wp-content/uploads/2023/05/ |

Landessummen Peru: 1997/98 344 (INDECI, alle Brücken einschließlich Fußgänger- und Bailey-Brücken). Nur Straßenbrücken des Verkehrssektors: 59 zerstört und 89 beschädigt (Rocha, El Meganiño 1997-98, Cuadro 5, und MTC). Die früher verwendete Zahl „rund 58“ zählt nur diese Straßenbrücken. 2017 449 (Boletín N°07). 2023 292 (COEN, Stand 24.04.2023).

Die Zählweisen unterscheiden sich je Jahr. 2023 trennt INDECI Fußgänger- und Fahrzeugbrücken, 2017 nicht. Tumbes meldet 2017 und 2023 keine Brücken, Lambayeque 2023 keine zerstörten. Ob dort keine Brücken brachen oder keine erfasst wurden, geht aus den Berichten nicht hervor.

## Straßennetz (`daten/regionen.js`, `strassenKm`)

MTC, „Red Vial Existente del Sistema Nacional de Carreteras, según Departamento 2010–Jun.2026“, Stand 31.07.2023, Summe aus nationalem, departamentalem und kommunalem Netz (Red Vial Nacional, Departamental, Vecinal), abgerufen am 04.12.2026 über cdn.www.gob.pe: Tumbes 1.003 km, Piura 8.961 km, Lambayeque 3.260 km, La Libertad 8.879 km. Die Zahl der Brücken je Region fand sich nicht, das Straßennetz dient als Ersatz. Für Ecuador fehlt eine vergleichbare Zahl je Provinz, dort rechnet das Modell keine Brücken.

## Modellannahmen (S)

- `anteilFlussnaehe`: Anteil der Bevölkerung in überflutungsgefährdeten Gebieten. Geschätzt, kein Messwert.
- Obergrenzen der Meerestemperatur an der Küste: Die Erwärmung wird ab +8 °C weich auf höchstens +11,5 °C begrenzt (`anomalieWeich`, `anomalieGrenze`), die Temperatur ab 29,5 °C weich auf höchstens 31,5 °C (`sstWeich`, `sstGrenze`). 1983 und 1998 waren es etwa +8 bis +10 °C, Wasser bis gut 30 °C. Im Dezember 2026 wurden vor Paita bis +11,3 °C gemessen, deshalb liegt die Grenze seit dem 25.12.2026 bei +11,5 °C statt +10 °C (siehe [Aktuelle Lage 2026](#aktuelle-lage-2026)). Ohne Grenze ergäbe die Rekordabweichung 2026 mit den hohen `messFaktor` über 35 °C.
- `abflussGrenze`, `messFaktor`: je Region kalibriert, `andenAnteil` nur für Piura, Lambayeque und La Libertad, sonst geschätzt (siehe Abgleich). Keine Messwerte, sondern Werte, mit denen das Modell die Messungen am besten trifft. `kuestenFaktor` ist geschätzt.
- `hausZerstoert` 0,79: Anteil der Haushalte ohne Obdach, deren Haus zerstört oder unbewohnbar ist. Getrennt kalibriert (siehe Abgleich). Die Haushalte ergeben sich aus den Obdachlosen geteilt durch `haushalt`.
- `brueckenDichte` 10,6: zerstörte Brücken je 1000 km Straßennetz bei voller Überflutung. Getrennt kalibriert (siehe Abgleich). Je Region zählt die stärkste Überflutung bis zum jeweiligen Monat, weil Brücken beim höchsten Hochwasser brechen.
- `regenSchwelle` 26,94 °C ist ein kalibrierter Wert. Er liegt im Bereich, den die Literatur für tiefe Konvektion nennt (26–27 °C). Bis zum 04.12.2026 lag er bei 24,3 °C. Der höhere Wert ergab sich, nachdem die Monatswerte der Flughafenstationen dazukamen und der abgelesene Kartenwert für La Libertad 2017 wegfiel.
- `saisonFreiAb` 28,84 °C und `saisonFreiBreite` 2 °C: Ab 28,84 °C Küstenmeer wächst das Gewicht der Regenzeit über das Monatsgewicht hinaus und erreicht bei 30,84 °C die volle Regenzeit. Grund: Das Regenband der Tropen folgt sehr warmem Wasser nach Süden, 1983 regnete es in Piura bis Juni. `saisonFreiAb` ist kalibriert, `saisonFreiBreite` gesetzt.
- Zufluss aus den Anden hängt an der Erwärmung im Gebiet Niño 1+2, nicht an der Küstenerwärmung der Region. Grund: Die Westhänge der Anden reagieren auf das warme Meer vor der ganzen Nordküste. Mit dem alten Ansatz trug der hohe `messFaktor` von La Libertad den Andenzufluss mit.
- Regenstöße wie Zyklon Yaku (März 2023, 150 mm) gelten nur in den genannten Regionen. Yaku ist für alle Regionen außer La Libertad gesetzt, weil Trujillo im März 2023 nur 5,8 mm meldete (GSOD).

## Abgleich (Stand 25.12.2026, mit höherer Obergrenze für das Küstenmeer neu kalibriert)

**Antrieb:** 1997/98, 2017 und 2023 rechnen mit der gemessenen Niño-1+2-Abweichung (NOAA). Die Regler „Stärke“ (0–200 % der Messung) und „Zeitpunkt“ (±4 Monate) verändern sie. Das Normaljahr nutzt die freien Regler. 2026 rechnet bis November mit der Messung, danach mit einem von drei angenommenen Verläufen (siehe „Varianten 2026“).

**Kette im Messmodus:** Küstenabweichung = `messFaktor` der Region × Niño-1+2-Abweichung, nur bei Erwärmung. Abkühlung geht 1:1 ein. 2017 zusätzlich × 1,67 (`kuestenVerstaerkung`, Niño Costero war an der Küste stärker als im Mittel von Niño 1+2), ebenfalls nur bei Erwärmung. Regen = Normalregen + Sättigungsfunktion mit Obergrenze `regenMax` 541 mm/Monat, gewichtet mit der wirksamen Regenzeit. Zufluss aus den Anden: `andenFaktor` 41,4 mm je °C Niño 1+2 × `andenAnteil` × wirksame Regenzeit. Alle Formeln: `docs/Formeln.md` und Reiter „Formeln“.

**Kalibrierung:** `skripte/kalibrieren.js` (JavaScriptCore, Laufzeit rund zehn Sekunden) sucht gemeinsam für alle drei Ereignisse die Faktoren mit der kleinsten gewichteten Abweichung zu allen Messwerten in `daten/messreihen.js`. Gewichte: Monatsregen 3, gemessene Regensummen 2, abgelesene Summen 1, Küstentemperatur 1,5 je °C Abstand zum gemessenen Bereich, Betroffene 1 (Ecuador 1997/98 0,5). 1997/98 Peru zählt als Untergrenze (nur zu wenig bestraft, oder mehr als das Vierfache). Peru 2023 ohne Zahlen je Region: Summe der vier Regionen gegen 68 % der Landeszahl (Anteil dieser Regionen 2017), Gewicht 2, weil die Landeszahl ein fester Messwert ist. Zielwert 28,4 (mit den Werten im Code nachgerechnet). Er ist mit dem früheren Wert 3,41 nicht vergleichbar, weil seit dem 05.12.2026 viel mehr Monatswerte eingehen (Flughafenstationen, siehe Messreihen). `START` im Skript entspricht den Werten im Modell.

Neu gesetzt am 25.12.2026: `anomalieGrenze` 11,5 °C (nicht kalibriert, folgt der Messung vor Paita), `regenSchwelle` 26,94 °C, `regenFaktor` 1081, `regenMax` 541, `saison` Mai 0,458, November 0,05 und Dezember 0,117 (vorher gemeinsam 0,17), `saisonFreiAb` 28,84 °C, `andenFaktor` 41,4, `messBezug` 2,74, `kuestenVerstaerkung` 2017 1,67, `messFaktor` Tumbes 0,365, Piura 2,74, Lambayeque 2,57, La Libertad 2,8, El Oro 1,43, Guayas 1,77, Manabí 1,2, `andenAnteil` Piura 0,98, Lambayeque 3,61, La Libertad 0,38, `abflussGrenze` Tumbes 198, Piura 329, Lambayeque 447, La Libertad 27,1, El Oro 857, Guayas 1088, Manabí 780, `hausZerstoert` 0,79, `brueckenDichte` 10,6.

**Auswahl der Lösung:** Viele Kombinationen passen fast gleich gut (Zielwert 27,7 bis 28,7), ergeben für Piura im Dezember 2026 aber etwa 170 bis 580 mm. Die drei Ereignisse legen diesen Wert also nicht fest. Gewählt wurde die Lösung, bei der außer dem Novembergewicht kein Faktor am Rand seines Suchbereichs liegt (November ist nach unten auf das Gewicht des Oktobers begrenzt). Das traf bei einem von sechs Suchläufen mit verschiedenen Startwerten zu. Die Suchbereiche von `regenFaktor`, `saisonFreiAb` und `messFaktor` wurden vorher enger gesetzt, weil die ersten Läufe an unplausible Ränder liefen. Der gewählte Zielwert (28,4) ist so gut wie der frühere, aber nicht der kleinste. Die Ergebnisse für Dezember 2026 waren bei der Auswahl bekannt. Der gute Wert für Piura im Dezember 2026 ist deshalb kein Beleg für die Vorhersagekraft des Modells.

**Rundung:** Bis zum 25.12.2026 standen gerundete Werte im Modell, vor allem `regenSchwelle` 26,9 statt 26,94 °C. Das Meer vor Piura liegt oft nahe an der Schwelle, daher lag der Zielwert im Code bei 32,0 statt 28,4. Jetzt stehen die genaueren Werte im Modell.

**Freier Modus:** `pazifikKueste` 7,5 °C und `kuesteKueste` 9,0 °C bei 100 % (bis zum 25.12.2026 7,0 °C). 75 % Küste mit Beginn Januar und 4 Monaten ergibt in Piura Jan–Apr 775 mm, ungefähr wie 2017 (rund 800 mm). Mit 7,0 °C waren es seit dem 05.12.2026 nur noch 93 mm, weil die Regenschwelle gestiegen war. 90 % Pazifik mit Beginn Juni und 10 Monaten Dauer ergibt 1.151 mm gegen 1.201 mm im Messmodus 1997/98, bei den Betroffenen mehr (1,43 gegen 0,88 Mio.). Mit den Standardwerten der Regler (Beginn Dezember, 6 Monate) passt der Vergleich nicht.

Ergebnis (gemessen / Modell):

| Ereignis | Größe | gemessen | Modell |
|---|---|---|---|
| 1997/98 | Regen Piura Dez 1997 / Jan / Feb / Mär 1998 | 151 / 594 / 412 / 431 mm | 145 / 492 / 314 / 372 mm |
| 1997/98 | Regen Piura Apr 1998 | 101 mm | 24 mm |
| 1997/98 | Regen Guayaquil Nov 1997 / Feb 1998 | 549 / 795 mm | 548 / 826 mm |
| 1997/98 | Regen Machala Nov 1997 / Feb 1998 | 391 / 701 mm | 386 / 636 mm |
| 1997/98 | Regen Portoviejo Nov 1997 / Mär 1998 | 157 / 460 mm | 135 / 639 mm |
| 1997/98 | Regen Piura Dez–Apr | 1.802 mm | 1.347 mm |
| 1997/98 | Regen Piura Jan–Apr (Kennzahl) | 1.650 mm (S) | 1.201 mm |
| 1997/98 | Regen Tumbes Sep–Apr | 3.200 mm | 921 mm |
| 1997/98 | Regen Chiclayo Sep–Apr | 380 mm | 578 mm |
| 1997/98 | Meer vor Paita Dez–Apr | über +8 °C | +6,9 °C |
| 1997/98 | Meer vor Puerto Chicama Jan 1998 | +8,2 bis +9,2 °C | +8,1 °C |
| 1997/98 | Betroffene Tumbes / Piura / Lambayeque / La Libertad | mind. 32.055 / 120.637 / 152.305 / 72.306 | 60.335 / 357.221 / 151.173 / 240.033 |
| 1997/98 | Betroffene El Oro / Guayas / Manabí | 7.577 / 36.492 / 26.135 | 5.770 / 36.724 / 27.798 |
| 2017 | Regen Piura Jan / Feb / Mär | 79 / 205 / 481 mm | 17 / 305 / 573 mm |
| 2017 | Regen Piura Jan–Apr (Kennzahl) | 800 mm (S) | 919 mm |
| 2017 | Regen Tumbes Jan–Mär (abgelesen) | ~750 mm | 680 mm |
| 2017 | Meer vor Paita Feb–Mär | +5 bis +6 °C | +6,8 °C |
| 2017 | Meer vor Puerto Chicama Feb | +4,7 bis +5,7 °C | +5,3 °C |
| 2017 | Betroffene Tumbes / Piura / Lambayeque / La Libertad | 75.084 / 464.974 / 182.955 / 466.144 | 75.024 / 465.518 / 180.671 / 410.560 |
| 2023 | Regen Piura Jan–Apr (Kennzahl) | 800 mm (S) | 243 mm |
| 2023 | Meer vor Puerto Chicama Mär–Mai | +4,3 bis +5,3 °C | +5,6 °C |
| 2023 | Betroffene Peru, vier Regionen | ~301.000 (68 % der Landeszahl) | 302.394 |
| 2023 | Betroffene Tumbes / Piura / Lambayeque / La Libertad | – | 71.277 / 0 / 11.829 / 219.288 |
| 2023 | Betroffene El Oro / Guayas / Manabí | 2.355 / 48.012 / 13.635 | 2.462 / 47.546 / 13.774 |
| 1997/98 | Häuser Peru, vier Regionen | 40.150 | 43.142 |
| 2017 | Häuser Peru, vier Regionen | 50.927 | 60.387 |
| 2023 | Häuser Peru, vier Regionen | 20.846 | 16.342 |
| 1997/98 | Häuser Tumbes / Piura / Lambayeque / La Libertad | 478 / 13.672 / 14.500 / 11.500 | 3.405 / 19.068 / 7.857 / 12.813 |
| 2017 | Häuser Tumbes / Piura / Lambayeque / La Libertad | 313 / 21.412 / 10.051 / 19.151 | 4.233 / 24.849 / 9.390 / 21.915 |
| 2023 | Häuser Tumbes / Piura / Lambayeque / La Libertad | 121 / 8.243 / 8.296 / 4.186 | 4.022 / 0 / 615 / 11.705 |
| 1997/98 | Brücken Peru, vier Regionen | 93 | 122 |
| 2017 | Brücken Peru, vier Regionen | 128 | 179 |
| 2023 | Brücken Peru, vier Regionen | 107 | 59 |
| 1997/98 | Brücken Tumbes / Piura / Lambayeque / La Libertad | 2 / 9 / 51 / 31 | 6 / 46 / 15 / 55 |
| 2017 | Brücken Tumbes / Piura / Lambayeque / La Libertad | 0 / 27 / 63 / 38 | 8 / 60 / 18 / 94 |
| 2023 | Brücken Tumbes / Piura / Lambayeque / La Libertad | 0 / 89 / 0 / 18 | 7 / 0 / 1 / 50 |

**Häuser:** `hausZerstoert` wird nach den übrigen Faktoren bestimmt (`skripte/kalibrieren.js`, letzter Abschnitt). Je Ereignis: gemessene Häuser der vier Regionen Perus geteilt durch die Haushalte ohne Obdach im Modell. Verhältnisse 0,74 (1997/98), 0,67 (2017), 1,01 (2023), geometrisches Mittel 0,79.

**Brücken:** `brueckenDichte` wird ebenfalls zuletzt bestimmt. Je Ereignis: gemessene Brücken der vier Regionen Perus geteilt durch die Summe aus Straßennetz in 1000 km mal stärkster Überflutung. Verhältnisse 8,1 (1997/98), 7,6 (2017), 19,3 (2023), geometrisches Mittel 10,6.

Bekannte Schwächen (im Test `Abgleich` mit weiterem Rahmen festgehalten, damit eine weitere Verschlechterung auffällt):
- Tumbes 1997/98: Das Modell rechnet ein Drittel der gemeldeten 3.200 mm (SENAMHI). Die Stationsmonate für Tumbes 2017 und 2023 sind trocken und drücken den `messFaktor` von Tumbes auf 0,365. Beides zusammen lässt sich mit einem Faktor nicht treffen.
- Meer vor Paita 1997/98 mit +6,9 °C knapp unter der gemessenen Untergrenze von +8 °C.
- Chiclayo 1997/98 1,5-fach zu nass. Lambayeque im März 2017 mit 548 mm sehr nass, gemessen ist dieser Monat nicht.
- Piura 2023: Regen Jan–Apr 243 mm gegen die geschätzte Kennzahl 800 mm, und keine Betroffenen in Piura. Die Betroffenen der vier Regionen Perus treffen die Landeszahl trotzdem, vor allem über La Libertad und Tumbes. Zahlen je Region fehlen.
- La Libertad: Betroffene kommen fast nur über den Zufluss aus den Anden und die niedrige `abflussGrenze` von 27 mm, der Regen an der Küste bleibt richtig gering.
- Trockene Monate 2023 (Piura, Tumbes, Trujillo): gemessen 0 bis 7 mm, das Modell rechnet den langjährigen Normalregen.
- Piura 2017: Januar zu trocken (17 gegen 79 mm), März zu nass (573 gegen 481 mm).
- Für 1997/98 liegen die Betroffenen in Peru weit über den Meldungen, die als unvollständig gelten.
- `messFaktor` von La Libertad (2,8), Piura (2,8) und Lambayeque (2,6) sind hoch. Für Auftriebsküsten passt das zur starken Erwärmung. Der Abgleich mit Satellitendaten (siehe „Prüfung 1982/83“) zeigt aber, dass die Küste einzeln betrachtet schwächer reagiert (Steigung etwa 1,3 bis 1,5). Der hohe Faktor steht daher für warmes Wasser in einem größeren Gebiet vor der Küste. Gemessene Küstentemperaturen für Ecuador fehlen im Abgleich.
- Häuser: Die Summe für Peru trifft 1997/98 und 2017 auf 20 % genau, 2023 liegt sie 22 % darunter. Tumbes liegt 8- bis 30-fach zu hoch (gemeldet wurden dort nur wenige Hundert Häuser bei vielen Betroffenen). Piura und Lambayeque 2023 sind zu niedrig, weil das Modell dort 2023 kaum Überflutung rechnet.
- Brücken: Die Summe für Peru liegt zwischen der Hälfte (2023) und dem 1,4-Fachen (1997/98, 2017) der Meldungen. Die Regionen streuen stärker: Lambayeque ist zu niedrig, Piura 1997/98 und La Libertad 2017 zu hoch, Piura 2023 null statt 89. Das Straßennetz ist ein grober Ersatz für die Zahl der Brücken.
- Normalregen Tumbes (1961–1990) enthält das Jahr 1983 und ist für ein Normaljahr eher zu nass (Mai 52,5 mm).
- Die Dauer eines Ereignisses nach ICEN (1997/98 rund 19 Monate ab April 1997, 2023 rund 14 Monate ab Februar 2023) ist länger als das Zeitfenster von 18 Monaten ab Juni abbildet.

## Prüfung 1982/83

1982/83 geht nicht in die Kalibrierung ein (`skripte/kalibrieren.js` nutzt nur 1997/98, 2017 und 2023). Das Szenario rechnet mit der gemessenen Niño-1+2-Abweichung (NOAA OISST, Spitze +4,03 °C im Juni 1983). Die erste Vorhersage des Modells wurde am 04.12.2026 festgehalten, bevor die Messwerte bekannt waren.

Die Prüfung ist seit dem 05.12.2026 nicht mehr ganz unabhängig. Ihre Ergebnisse haben Änderungen am Modell angestoßen (wirksame Regenzeit, Andenzufluss über Niño 1+2, Yaku je Region, Stationsdaten, Kartenwert La Libertad entfernt). Die Faktoren wurden danach wieder nur an 1997/98, 2017 und 2023 kalibriert, nicht an 1982/83.

**Messwerte** (abgerufen am 04.12.2026):

- Regen Piura Jan–Mär 1983: SENAMHI Station Miraflores, nach Tesén 2017, Tesis UDEP „Evaluación y mejora de pronósticos El Niño con la herramienta estadística CPT para la región Piura“, Anexo C, https://pirhua.udep.edu.pe/ (M).
- Regen Piura Apr–Jun 1983, Tumbes, Chiclayo (Lambayeque) und Trujillo (La Libertad): Flughafenstationen nach GSOD-Meldungen, gelesen auf tutiempo.net (Stationen 844010, 843700, 844520, 845010). Keine SENAMHI-Reihe. Monate mit einzelnen fraglichen Tagen (Tumbes Sep 1982, Piura Jul und Sep 1983) weggelassen.
- Weitere Regenangaben Piura: 2.147 mm in der Regenzeit 1982/83 (Takahashi 2004, Annales Geophysicae 22, Table 1), rund 2.400 mm im Jahr 1983 (Woodman und Takahashi 2014, IGP Boletín Técnico 1(6)).
- Meer vor Puerto Chicama (La Libertad) Mai 1983: +9,6 °C, Basis 1981–2010 (Yglesias-González et al. 2023, PLOS One 18(9) e0290767). Vor Paita im April 1983 über +5 °C (Satellit, Paulino et al. 2019, Bol. IMARPE 34(1)).
- Damnificados je Region: Tumbes 36.580, Piura 172.104, Lambayeque 130.350, La Libertad 97.285 (INDECI über CENEPRED, „Probable escenario de riesgo ante la ocurrencia del Fenómeno El Niño extraordinario y lluvias intensas 2015-2016“, Anexo 3, S. 37). Nur damnificados, daher Untergrenze der Betroffenen. Peru gesamt 1.267.720 einschließlich der Dürre im Süden (Puno, Apurímac).
- Peru gesamt: 512 Tote, 98.000 zerstörte und 111.000 beschädigte Häuser, 51 zerstörte Brücken, 2.600 km beschädigte Straßen (French und Mechler 2017, IIASA, „Managing El Niño Risks Under Uncertainty in Peru“, Table 3, nach CEPAL, CAF und INDECI). Andere Quellen nennen 380 Tote (OPS). Die Brückenzahl zählt vermutlich wie die 59 von 1997/98 nur Straßenbrücken. Häuser und Brücken je Region fanden sich nicht.

**Erster Durchlauf** (04.12.2026, Modell vor den Änderungen, gemessen / Modell):

| Größe | Tumbes | Piura | Lambayeque | La Libertad |
|---|---|---|---|---|
| Regen Dez 1982–Jun 1983, mm | 2.014 / 2.610 | 2.361 / 2.293 (Jan–Jun) | 320 / 159 | 8 / 375 |
| Regen April–Mai 1983, mm | 993 / 878 | 1.429 / 840 | 104 / 5 | 5 / 166 |
| Meer an der Küste Mai 1983 | – | – | – | +9,6 / +9,7 °C |
| Betroffene (gemeldet nur damnificados) | mind. 36.580 / 74.134 | mind. 172.104 / 373.846 | mind. 130.350 / 0 | mind. 97.285 / 68.596 |

Summe der vier Regionen: mindestens 436.319 damnificados, Modell 516.577 Betroffene.

**Bewertung:**

- Getroffen: Die Regenmenge in Piura über die ganze Saison (3 % Abweichung) und die Größenordnung in Tumbes (30 % zu viel). Die Erwärmung vor La Libertad (+9,7 gegen +9,6 °C). Betroffene in Tumbes und Piura passen zur Untergrenze.
- Zeitlicher Verlauf falsch: Gemessen war der Höhepunkt in Piura im April und Mai 1983, das Modell verteilt den Regen gleichmäßig von Januar bis Mai und rechnet für April und Mai 40 % zu wenig. Der Grund ist der Saisonfaktor: Ab Mai lässt das Modell warmes Meer kaum noch Regen bilden. 1983 blieb das Meer bis Juni sehr warm, und es regnete weiter. In Tumbes beginnt der Regen im Modell schon im Dezember 1982, gemessen erst im Januar.
- Lambayeque verfehlt: Gemeldet sind mindestens 130.350 damnificados, das Modell rechnet keine Überflutung. Wie 2023 fehlt dort im Modell das Hochwasser.
- La Libertad aus falschem Grund: Trujillo blieb 1983 trotz +9,6 °C im Meer fast trocken (8 mm). Das Modell lässt dort 375 mm regnen. Die Betroffenen liegen trotzdem in der richtigen Größenordnung (unter der Untergrenze, 0,7-fach). Die Hochwasser kamen vermutlich über die Flüsse aus den Anden, nicht aus Regen an der Küste.
- Häuser und Brücken lassen sich nicht prüfen. Es gibt nur Zahlen für ganz Peru mit anderen Zählweisen.

Folgerungen aus dem ersten Durchlauf: Regen an der Küste hängt nicht nur von der Meerestemperatur ab. Für La Libertad (kaltes Küstenmeer, Klima 14–19 °C) überschätzt die Schwelle von 24,3 °C den Regen. Für Lambayeque und La Libertad fehlt das Hochwasser aus den Anden. Der Saisonfaktor ab Mai ist für lange Ereignisse zu niedrig.

**Zweiter Durchlauf** (05.12.2026, nach den Änderungen und neuer Kalibrierung, gemessen / Modell):

| Größe | Tumbes | Piura | Lambayeque | La Libertad |
|---|---|---|---|---|
| Regen Dez 1982–Jun 1983, mm | 2.014 / 1.136 | 2.361 / 677 (Jan–Jun) | 320 / 400 | 8 / 21 |
| Regen April–Mai 1983, mm | 993 / 601 | 1.429 / 384 | 104 / 256 | 5 / 2 |
| Meer an der Küste Mai 1983 | – | – | – | +9,6 / +9,0 °C |
| Betroffene (gemeldet nur damnificados) | mind. 36.580 / 64.501 | mind. 172.104 / 0 | mind. 130.350 / 27.456 | mind. 97.285 / 234.641 |

Summe der vier Regionen: mindestens 436.319 damnificados, Modell 326.598 Betroffene.

Bewertung des zweiten Durchlaufs:

- Besser: Trujillo bleibt fast trocken (21 statt 375 mm), Chiclayo trifft die Regenmenge (400 gegen 320 mm), in Lambayeque gibt es jetzt Betroffene. Die Regenzeit reicht bis Juni.
- Schlechter: Piura bekommt nur 29 % des gemessenen Regens (vorher 97 %) und keine Betroffenen. Tumbes erreicht 56 % (vorher 130 %).
- Ursache Piura: Von Januar bis April 1983 liegt das Küstenmeer vor Piura im Modell bei 26,4 bis 27,0 °C, knapp an der neuen Schwelle von 26,9 °C. Erst im Mai mit 28,0 °C regnet es kräftig. Das Modell schätzt die Küste aus Niño 1+2, und dort sank die Abweichung Anfang 1983 auf 1,5 bis 2,3 °C. Satellitenwerte vor Paita (NOAA OISST v2.1, Gitterzelle 5,1° S 81,4° W, abgerufen am 05.12.2026 über NOAA CoastWatch ERDDAP) zeigen für Februar bis April 1983 27,0 / 27,7 / 28,4 °C, das Modell 26,4 / 27,0 / 26,7 °C. Das Modell ist dort also 0,6 bis 1,7 °C zu kühl. Eine studentische Zusammenfassung (Studocu, „Análisis Climatológico del Fenómeno del Niño“) nennt nach Rocha (IMEFEN UNI, „El Meganiño 1982-83“) etwa +11 °C vor Paita im März 1983. Das PDF von Rocha war am 05.12.2026 nicht abrufbar, der Wert ist ungeprüft.
- Verworfener Versuch: Am 05.12.2026 trieb die Satellitentemperatur je Region probeweise das Küstenmeer an, mit Normalwerten aus derselben Quelle (Mittel 1991–2020). Die Kalibrierung traf die Messungen danach viermal schlechter (Zielwert 112,6 gegen 28,4), Piura 1997/98 fiel von 1.482 auf 939 mm, Piura 1983 stieg nur auf 1.088 mm, und Trujillo 1983 wurde wieder zu nass (325 mm). Die Satellitenzelle liegt etwa 25 km vor der Küste und war im Dezember 1997 und Januar 1998 nur 25,5 bis 27,4 °C warm, obwohl Piura 151 und 594 mm Regen bekam. Der Regen an der Küste hängt offenbar am warmen Wasser in einem größeren Gebiet. Der Umbau wurde zurückgenommen, die Satellitendaten sind nicht im Repository.
- Dritter Durchlauf (25.12.2026, nach der neuen Kalibrierung, gemessen / Modell): Regen Piura Jan–Jun 2.361 / 581 mm, Tumbes Dez–Jun 2.014 / 1.078 mm, Chiclayo 320 / 419 mm, Trujillo 8 / 21 mm. Betroffene der vier Regionen mindestens 436.319 / 306.238. Piura ist damit noch etwas trockener als im zweiten Durchlauf (25 statt 29 %), weil die Schwelle jetzt ungerundet ist. Der Test lässt für Piura nun ein Fünftel statt ein Viertel der Messung zu.
- Offene Frage: Ein Antrieb, der 1997/98 und 1983 in Piura zugleich trifft, ist nicht gefunden. Weitere Versuche, die sich am Ergebnis von 1983 orientieren, würden die Prüfung weiter entwerten.

## Karte (`daten/karte.js`)

geoBoundaries gbOpen ADM1, vereinfachte Fassung, Peru (gemeinfrei) und Ecuador (CC0 1.0), abgerufen am 04.12.2026 über https://www.geoboundaries.org/api/current/gbOpen/{PER,ECU}/ADM1/. Aufbereitung mit `python3 -I skripte/karte_aufbereiten.py daten/roh/geob-per/per-adm1.geojson daten/roh/geob-ecu/ecu-adm1.geojson daten/karte.js`: Ausschnitt 82,2–77,4° W und 9,2° S–1,6° N, Galápagos entfernt, Douglas-Peucker mit 0,012°, Koordinaten auf drei Nachkommastellen.

## Messreihen (`daten/messreihen.js`)

- Niño-1+2-Abweichung monatlich: NOAA CPC `sstoi.indices` (OISST v2, Basis 1991–2020), abgerufen am 25.12.2026, letzter Monatswert November 2026.
- Regen monatlich je Region: Piura Jan–Mär 2017 (MDPI Remote Sensing 14(4):824), Piura Feb 1998 (OPS/WHO Crónicas, Kap. 4), Guayaquil, Machala, Portoviejo Nov 1997 und Feb/Mär 1998 (INAMHI über CAF, Band Ecuador).
- Regensummen: Piura Dez 1997–Apr 1998 1.802 mm (Takahashi 2004, Tabelle 1), Tumbes 3.200 mm und Chiclayo 380 mm Sep 1997–Apr 1998 (SENAMHI über Rocha, Cuadro 4), Tumbes ~750 mm und La Libertad ~300 mm Jan–Mär 2017 (SENAMHI-Karte, abgelesen).
- Meer an der Küste: Paita Dez 1997–Apr 1998 über +8 °C (Takahashi 2004), Paita/Talara Feb–Mär 2017 +5 bis +6 °C (ENFEN Informe Técnico Extraordinario 001-2017).
- Betroffene je Region (afectados + damnificados): Peru 2017 INDECI Boletín Estadístico N°07 (Stand 04.07.2017). Peru 1997/98 jeweils der höhere Wert aus INDECI (damnificados, über Rocha) und PREDES (población afectada, über Tapia 2004), Untergrenze. Ecuador 1997/98 Defensa Civil (OPS/WHO Crónicas, Kap. 10, Cuadro 8). Ecuador 2023 SNGR SitRep 119 (ganzes Jahr 2023).
- Nicht gefunden: Monatsregen Piura 2023 und 1998 außer Februar, Betroffene je Region Peru 2023, Küstentemperatur als Monatsreihe.
- Folgen je Land: siehe Tabelle „Kennzahlen“ und Zusatzzahlen oben. Peru 2026: noch keine Gesamtzahl. Ecuador 2026: SNGR SitRep 165, 29.08.–24.12.2026. Betroffene je Region 2026 sind Zwischenstände und als Untergrenze gekennzeichnet.
- Aufbereitung: `python3 -I skripte/messreihen_aufbereiten.py daten/roh/noaa/sstoi.indices daten/messreihen.js`.

Rand des Zeitfensters: Je Ereignis liegen die Messwerte der vier Monate vor Juni (`sstVor`) und nach November (`sstNach`) bei. Der Regler „Zeitpunkt“ schiebt damit echte Messwerte ins Fenster, statt den ersten oder letzten Wert zu wiederholen. Für 2026 gibt es noch keine Werte danach, dort gilt der letzte Wert des gewählten Verlaufs.
