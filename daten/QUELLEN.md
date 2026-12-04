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
| 2026 | +5,68 °C, Nov 2026 (M, bisher höchster Wert seit 1982) | noch offen | noch offen |

Weitere Zahlen für die Ansicht „Echte Ereignisse“:
- 2017 Peru: 162 Tote, 66.093 zerstörte Häuser (einschließlich unbewohnbarer, siehe unten), 64.431 Dengue-Fälle (INDECI/CDC, Aug 2017), 449 zerstörte Brücken (INDECI Boletín N°07, 04.07.2017).
- 2023 Peru: 99 Tote (COEN 24.04.2023, INDECI nennt mit früherem Stand 84), 17.934 zerstörte oder unbewohnbare Häuser (6.107 destruidas und 11.827 inhabitables, INDECI über EFE/swissinfo 17.04.2023), 222.620 Dengue-Fälle und 381 Dengue-Tote (INDECI, CDC MMWR 73(4)).
- 1997/98 Peru: 366–374 Tote, 344 zerstörte Brücken (INDECI, siehe „Zerstörte Brücken je Region“), 47.409 zerstörte Häuser (INDECI, Compendio Estadístico 1998, Abschnitt 3.4, bestätigt im Compendio 2002).
- Häuser Ecuador (620 im Jahr 2023, 98 im Jahr 2026) zählen nur zerstörte Häuser. Sie sind mit dem Modell, das unbewohnbare einschließt, nur bedingt vergleichbar.
- Früher stand für Peru 2023 „6.197 zerstörte Häuser (INDECI 17.04.2023)“. Diese Zahl ließ sich am 04.12.2026 nicht bestätigen. Die einzige Quelle mit diesem Datum nennt 6.107.
- 1997/98 Ecuador: 292 Tote, 63.896 afectados, 29.655 damnificados (Defensa Civil über OPS/WHO Crónicas).
- 2023 Ecuador: 37 Tote, 134.087 Betroffene (SGR SITREP 111). 63 zerstörte Brücken, davon El Oro 10, Guayas 0, Manabí 1 (SNGR SitRep 119, ganzes Jahr 2023, S. 2–3).
- 2023 Peru: 292 zerstörte Brücken (COEN über Andina, 24.04.2023). Ob Fußgängerbrücken mitgezählt sind, lässt der Artikel offen.
- 2026 Ecuador (29.08.–24.11.2026): 27 Tote, 73.295 afectados und 41.454 damnificados (SNGR via El Mercurio). Eine früher notierte Summe von 114.148 passte nicht zu den Teilwerten (Summe 114.749) und ist gestrichen. Bei der Prüfung am 04.12.2026 fand eine Suche nur ältere SNGR-Stände (18.11.2026: 16 Tote, 56.224 afectados, 36.729 damnificados). Die Zahlen vom 24.11. sind daher nicht erneut bestätigt.
- 2017 Küstenmeer Paita/Talara: +5 bis +6 °C im Februar/März (ENFEN Informe Técnico Extraordinario 001-2017).

## Aktuelle Lage 2026

ENFEN Comunicado Oficial N° 21-2026 vom 30.11.2026 (über Presseberichte, canaln.pe, elperuano.pe): Alarm „El Niño Costero“, außergewöhnliche Stärke bis Februar 2027, stark bis Mai 2027. Niño 3.4 sehr stark bis Februar 2027. Regen an der Küste über normal im Sommer 2027 der Südhalbkugel (etwa Januar bis März). Flüsse Tumbes, Chira, Piura, La Leche, Jequetepeque über normal.

## Varianten 2026 (S)

Gemessen ist Niño 1+2 bis November 2026 (+5,68 °C). Ab Dezember 2026 gibt es drei angenommene Verläufe in `daten/varianten2026.js`:

| Variante | Annahme | Niño 1+2 Dez / Feb / Apr / Jun |
|---|---|---|
| laut ENFEN (Standard) | außergewöhnlich bis Februar 2027, stark bis Mai, ab Juli neutral | +5,6 / +3,8 / +2,4 / +0,9 °C |
| länger warm | zwei Monate länger: außergewöhnlich bis April, stark bis Juli | +5,7 / +5,4 / +4,0 / +2,2 °C |
| rasches Ende | halbiert sich etwa alle zwei Monate wie nach dem Höhepunkt 2015/16, ab Juli neutral | +4,8 / +2,5 / +1,1 / +0,4 °C |

Grundlage: ENFEN Comunicado Oficial N° 21-2026 vom 30.11.2026 (außergewöhnlich bis Februar, stark bis Mai 2027) und N° 20-2026 vom 13.11.2026 (Abklingen bis Juli 2027), https://www.gob.pe/institucion/senamhi/informes-publicaciones/8827660-comunicado-oficial-enfen-n-20-2026 und https://enfen.imarpe.gob.pe/comunicados/, abgerufen am 04.12.2026. Stärkeklassen nach dem ICEN (gleitendes Dreimonatsmittel von Niño 1+2): El Niño Costero ab 0,4 °C, mäßig ab 1,0 °C, stark ab 1,7 °C, außergewöhnlich ab 3,0 °C. Die Tests in `tests/varianten.test.js` prüfen diese Grenzen für jeden Verlauf. Näherung: ENFEN rechnet den ICEN mit ERSST, hier dient die OISST-Reihe von NOAA. Rasches Ende: NOAA Niño 1+2, Januar 2016 bei 59 % des Werts von November 2015. Die Verläufe sind Annahmen, keine Vorhersage.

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
- Obergrenzen der Meerestemperatur an der Küste: Die Erwärmung wird ab +8 °C weich auf höchstens +10 °C begrenzt (`anomalieWeich`, `anomalieGrenze`), die Temperatur ab 29,5 °C weich auf höchstens 31,5 °C (`sstWeich`, `sstGrenze`). Mehr wurde an der Küste nie gemessen (1983 und 1998 etwa +8 bis +10 °C, Wasser bis gut 30 °C). Ohne Grenze ergäbe die Rekordabweichung 2026 mit den hohen `messFaktor` über 35 °C.
- `abflussGrenze`, `messFaktor`: je Region kalibriert, `andenAnteil` nur für Piura und La Libertad, sonst geschätzt (siehe Abgleich). Keine Messwerte, sondern Werte, mit denen das Modell die Messungen am besten trifft. `kuestenFaktor` ist geschätzt.
- `hausZerstoert` 0,7: Anteil der Haushalte ohne Obdach, deren Haus zerstört oder unbewohnbar ist. Getrennt kalibriert (siehe Abgleich). Die Haushalte ergeben sich aus den Obdachlosen geteilt durch `haushalt`.
- `brueckenDichte` 10,6: zerstörte Brücken je 1000 km Straßennetz bei voller Überflutung. Getrennt kalibriert (siehe Abgleich). Je Region zählt die stärkste Überflutung bis zum jeweiligen Monat, weil Brücken beim höchsten Hochwasser brechen.
- `regenSchwelle` 24,3 °C ist ein kalibrierter, effektiver Wert und keine physikalische Schwelle. In der Literatur gelten für tiefe Konvektion meist 26–27 °C. Der niedrigere Wert gleicht unter anderem aus, dass die Klimawerte der Küstentemperatur (Paita) kälter sind als das offene Meer, über dem die Gewitter entstehen.

## Abgleich (Stand 04.12.2026, nach Prüfung neu kalibriert)

**Antrieb:** 1997/98, 2017 und 2023 rechnen mit der gemessenen Niño-1+2-Abweichung (NOAA). Die Regler „Stärke“ (0–200 % der Messung) und „Zeitpunkt“ (±4 Monate) verändern sie. Das Normaljahr nutzt die freien Regler. 2026 rechnet bis November mit der Messung, danach mit einem von drei angenommenen Verläufen (siehe „Varianten 2026“).

**Kette im Messmodus:** Küstenabweichung = `messFaktor` der Region × Niño-1+2-Abweichung, nur bei Erwärmung. Abkühlung geht 1:1 ein. 2017 zusätzlich × 1,23 (`kuestenVerstaerkung`, Niño Costero war an der Küste stärker als im Mittel von Niño 1+2), ebenfalls nur bei Erwärmung. Regen = Normalregen + Sättigungsfunktion mit Obergrenze `regenMax` 448 mm/Monat. Zufluss aus den Anden: `andenFaktor` 3,92 mm je °C × `andenAnteil`. Alle Formeln: `docs/Formeln.md` und Reiter „Formeln“.

**Kalibrierung:** `skripte/kalibrieren.js` (JavaScriptCore, Laufzeit etwa 1 s) sucht gemeinsam für alle drei Ereignisse die Faktoren mit der kleinsten gewichteten Abweichung zu allen Messwerten in `daten/messreihen.js`. Gewichte: Monatsregen 3, gemessene Regensummen 2, abgelesene Summen 1, Küstentemperatur 1,5 je °C Abstand zum gemessenen Bereich, Betroffene 1 (Ecuador 1997/98 0,5). 1997/98 Peru zählt als Untergrenze (nur zu wenig bestraft, oder mehr als das Vierfache). Peru 2023 ohne Zahlen je Region: Summe der vier Regionen gegen 68 % der Landeszahl (Anteil dieser Regionen 2017), Gewicht 2, weil die Landeszahl ein fester Messwert ist. Die Werte im Modell sind das gerundete Ergebnis des Skripts (Zielwert 3,41, ungerundet 3,33). `START` im Skript entspricht den Werten im Modell.

Bei der Prüfung am 04.12.2026 zeigte sich, dass die Werte im Modell zuvor nicht mehr dem Ergebnis des Skripts entsprachen (Zielwert 3,98). Neu gesetzt: `regenFaktor` 371, `regenMax` 448, `saison` Nov/Dez 0,32, `andenFaktor` 3,92, `messBezug` 3,34, `kuestenVerstaerkung` 2017 1,23, `messFaktor` Tumbes 1,22, Piura 3,34, Lambayeque 1,51, La Libertad 3,18, El Oro 1,66, Guayas 2,11, Manabí 0,62, `andenAnteil` Piura 2,5, La Libertad 1,29, `abflussGrenze` Tumbes 259, Piura 398, Lambayeque 69, La Libertad 86.

**Freier Modus:** `pazifikKueste` 7,5 °C und `kuesteKueste` 7,0 °C bei 100 %. 90 % Pazifik mit Beginn Juni und 10 Monaten Dauer ergibt ungefähr 1997/98 (Regen Piura Jan–Apr 1.750 mm gegen 1.829 mm im Messmodus, Betroffene 1,04 Mio. gegen 1,05 Mio.). 75 % Küste mit Beginn Januar und 4 Monaten ergibt beim Regen ungefähr 2017 (1.027 mm gegen 993 mm), bei den Betroffenen weniger (0,63 Mio. gegen 0,93 Mio.). Mit den Standardwerten der Regler (Beginn Dezember, 6 Monate) passt der Vergleich nicht.

Ergebnis (gemessen / Modell):

| Ereignis | Größe | gemessen | Modell |
|---|---|---|---|
| 1997/98 | Regen Piura Feb 1998 | 412 mm | 453 mm |
| 1997/98 | Regen Guayaquil Nov 1997 / Feb 1998 | 549 / 795 mm | 384 / 717 mm |
| 1997/98 | Regen Machala Nov 1997 / Feb 1998 | 391 / 701 mm | 364 / 516 mm |
| 1997/98 | Regen Portoviejo Nov 1997 / Mär 1998 | 157 / 460 mm | 209 / 391 mm |
| 1997/98 | Regen Piura Dez–Apr | 1.802 mm | 2.121 mm |
| 1997/98 | Regen Piura Jan–Apr (Kennzahl) | 1.650 mm (S) | 1.829 mm |
| 1997/98 | Regen Tumbes Sep–Apr | 3.200 mm | 2.580 mm |
| 1997/98 | Regen Chiclayo Sep–Apr | 380 mm | 419 mm |
| 1997/98 | Meer vor Paita Dez–Apr | über +8 °C | +8,0 °C |
| 1997/98 | Betroffene Tumbes / Piura / Lambayeque / La Libertad | mind. 32.055 / 120.637 / 152.305 / 72.306 | 74.854 / 379.708 / 157.048 / 376.055 |
| 1997/98 | Betroffene El Oro / Guayas / Manabí | 7.577 / 36.492 / 26.135 | 5.837 / 31.654 / 28.632 |
| 2017 | Regen Piura Jan / Feb / Mär | 79 / 205 / 481 mm | 84 / 410 / 475 mm |
| 2017 | Regen Piura Jan–Apr (Kennzahl) | 800 mm (S) | 993 mm |
| 2017 | Regen Tumbes / La Libertad Jan–Mär (abgelesen) | ~750 / ~300 mm | 1.231 / 353 mm |
| 2017 | Meer vor Paita Feb–Mär | +5 bis +6 °C | +6,1 °C |
| 2017 | Betroffene Tumbes / Piura / Lambayeque / La Libertad | 75.084 / 464.974 / 182.955 / 466.144 | 67.923 / 296.457 / 208.638 / 337.461 |
| 2023 | Regen Piura Jan–Apr (Kennzahl) | 800 mm (S) | 1.143 mm |
| 2023 | Betroffene Peru, vier Regionen | ~301.000 (68 % der Landeszahl) | 442.152 |
| 2023 | Betroffene El Oro / Guayas / Manabí | 2.355 / 48.012 / 13.635 | 2.559 / 53.219 / 14.141 |
| 1997/98 | Häuser Peru, vier Regionen | 40.150 | 46.721 |
| 2017 | Häuser Peru, vier Regionen | 50.927 | 42.987 |
| 2023 | Häuser Peru, vier Regionen | 20.846 | 21.115 |
| 1997/98 | Häuser Tumbes / Piura / Lambayeque / La Libertad | 478 / 13.672 / 14.500 / 11.500 | 3.743 / 17.959 / 7.232 / 17.786 |
| 2017 | Häuser Tumbes / Piura / Lambayeque / La Libertad | 313 / 21.412 / 10.051 / 19.151 | 3.396 / 14.022 / 9.608 / 15.961 |
| 2023 | Häuser Tumbes / Piura / Lambayeque / La Libertad | 121 / 8.243 / 8.296 / 4.186 | 3.738 / 16.800 / 0 / 577 |
| 1997/98 | Brücken Peru, vier Regionen | 93 | 158 |
| 2017 | Brücken Peru, vier Regionen | 128 | 143 |
| 2023 | Brücken Peru, vier Regionen | 107 | 56 |
| 1997/98 | Brücken Tumbes / Piura / Lambayeque / La Libertad | 2 / 9 / 51 / 31 | 8 / 49 / 15 / 86 |
| 2017 | Brücken Tumbes / Piura / Lambayeque / La Libertad | 0 / 27 / 63 / 38 | 7 / 38 / 21 / 77 |
| 2023 | Brücken Tumbes / Piura / Lambayeque / La Libertad | 0 / 89 / 0 / 18 | 8 / 46 / 0 / 3 |

**Häuser:** `hausZerstoert` wird nach den übrigen Faktoren bestimmt (`skripte/kalibrieren.js`, letzter Abschnitt). Je Ereignis: gemessene Häuser der vier Regionen Perus geteilt durch die Haushalte ohne Obdach im Modell. Verhältnisse 0,60 (1997/98), 0,83 (2017), 0,69 (2023), geometrisches Mittel 0,70.

**Brücken:** `brueckenDichte` wird ebenfalls zuletzt bestimmt. Je Ereignis: gemessene Brücken der vier Regionen Perus geteilt durch die Summe aus Straßennetz in 1000 km mal stärkster Überflutung. Verhältnisse 6,2 (1997/98), 9,5 (2017), 20,2 (2023), geometrisches Mittel 10,6.

Bekannte Schwächen:
- Februar 2017 in Piura doppelt so nass wie gemessen. Tumbes 2017 zu nass.
- Regen Piura Jan–Apr 2017 und 2023 um 25–45 % über den geschätzten Kennzahlen (800 mm, selbst Schätzungen).
- Piura und La Libertad 2017 zu wenige Betroffene, weil Flutwellen aus den Anden nur grob enthalten sind.
- Für 1997/98 liegen die Betroffenen in Peru weit über den Meldungen, die als unvollständig gelten.
- Peru 2023: Summe der vier Regionen 47 % über dem Ziel. Zahlen je Region fehlen.
- `messFaktor` von La Libertad (3,2), Piura (3,3) und Guayas (2,1) sind hoch. Für Piura und La Libertad passt das zur starken Erwärmung an Auftriebsküsten. Für Guayas und El Oro bringt es das Küstenmeer bei großen Ereignissen bis an die Obergrenze von 31,5 °C. Gemessene Küstentemperaturen für Ecuador fehlen im Abgleich, der Wert ist daher unsicher.
- Häuser: Die Summe für Peru trifft alle drei Ereignisse auf 20 % genau, die einzelnen Regionen nicht. Tumbes liegt 8- bis 30-fach zu hoch (gemeldet wurden dort nur wenige Hundert Häuser bei vielen Betroffenen). Lambayeque und La Libertad 2023 sind zu niedrig, weil das Modell dort 2023 kaum Überflutung rechnet. Die Fehler gleichen sich in der Summe aus.
- Brücken: Die Summe für Peru liegt zwischen der Hälfte (2023) und dem 1,7-Fachen (1997/98) der Meldungen. Die Regionen streuen stärker: Lambayeque ist 1997/98 und 2017 zu niedrig, La Libertad 1997/98 und 2017 zu hoch, Piura 2023 nur halb so hoch wie gemeldet. Das Straßennetz ist ein grober Ersatz für die Zahl der Brücken. Wie viele Brücken über Flüsse führen, die bei Hochwasser anschwellen, weiß das Modell nicht.
- Normalregen Tumbes (1961–1990) enthält das Jahr 1983 und ist für ein Normaljahr eher zu nass (Mai 52,5 mm).
- Die Dauer eines Ereignisses nach ICEN (1997/98 rund 19 Monate ab April 1997, 2023 rund 14 Monate ab Februar 2023) ist länger als das Zeitfenster von 18 Monaten ab Juni abbildet.

## Unabhängiger Test 1982/83

1982/83 geht nicht in die Kalibrierung ein (`skripte/kalibrieren.js` nutzt nur 1997/98, 2017 und 2023). Das Szenario rechnet mit der gemessenen Niño-1+2-Abweichung (NOAA OISST, Spitze +4,03 °C im Juni 1983) und den unveränderten Faktoren. Die Vorhersage des Modells wurde am 04.12.2026 festgehalten, bevor die Messwerte bekannt waren. Danach wurde nichts nachjustiert.

**Messwerte** (abgerufen am 04.12.2026):

- Regen Piura Jan–Mär 1983: SENAMHI Station Miraflores, nach Tesén 2017, Tesis UDEP „Evaluación y mejora de pronósticos El Niño con la herramienta estadística CPT para la región Piura“, Anexo C, https://pirhua.udep.edu.pe/ (M).
- Regen Piura Apr–Jun 1983, Tumbes, Chiclayo (Lambayeque) und Trujillo (La Libertad): Flughafenstationen nach GSOD-Meldungen, gelesen auf tutiempo.net (Stationen 844010, 843700, 844520, 845010). Keine SENAMHI-Reihe. Monate mit einzelnen fraglichen Tagen (Tumbes Sep 1982, Piura Jul und Sep 1983) weggelassen.
- Weitere Regenangaben Piura: 2.147 mm in der Regenzeit 1982/83 (Takahashi 2004, Annales Geophysicae 22, Table 1), rund 2.400 mm im Jahr 1983 (Woodman und Takahashi 2014, IGP Boletín Técnico 1(6)).
- Meer vor Puerto Chicama (La Libertad) Mai 1983: +9,6 °C, Basis 1981–2010 (Yglesias-González et al. 2023, PLOS One 18(9) e0290767). Vor Paita im April 1983 über +5 °C (Satellit, Paulino et al. 2019, Bol. IMARPE 34(1)).
- Damnificados je Region: Tumbes 36.580, Piura 172.104, Lambayeque 130.350, La Libertad 97.285 (INDECI über CENEPRED, „Probable escenario de riesgo ante la ocurrencia del Fenómeno El Niño extraordinario y lluvias intensas 2015-2016“, Anexo 3, S. 37). Nur damnificados, daher Untergrenze der Betroffenen. Peru gesamt 1.267.720 einschließlich der Dürre im Süden (Puno, Apurímac).
- Peru gesamt: 512 Tote, 98.000 zerstörte und 111.000 beschädigte Häuser, 51 zerstörte Brücken, 2.600 km beschädigte Straßen (French und Mechler 2017, IIASA, „Managing El Niño Risks Under Uncertainty in Peru“, Table 3, nach CEPAL, CAF und INDECI). Andere Quellen nennen 380 Tote (OPS). Die Brückenzahl zählt vermutlich wie die 59 von 1997/98 nur Straßenbrücken. Häuser und Brücken je Region fanden sich nicht.

**Ergebnis** (gemessen / Modell):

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

Folgerungen für das Modell: Regen an der Küste hängt nicht nur von der Meerestemperatur ab. Für La Libertad (kaltes Küstenmeer, Klima 14–19 °C) überschätzt die Schwelle von 24,3 °C den Regen. Für Lambayeque und La Libertad fehlt das Hochwasser aus den Anden. Der Saisonfaktor ab Mai ist für lange Ereignisse zu niedrig.

## Karte (`daten/karte.js`)

geoBoundaries gbOpen ADM1, vereinfachte Fassung, Peru (gemeinfrei) und Ecuador (CC0 1.0), abgerufen am 04.12.2026 über https://www.geoboundaries.org/api/current/gbOpen/{PER,ECU}/ADM1/. Aufbereitung mit `python3 -I skripte/karte_aufbereiten.py daten/roh/geob-per/per-adm1.geojson daten/roh/geob-ecu/ecu-adm1.geojson daten/karte.js`: Ausschnitt 82,2–77,4° W und 9,2° S–1,6° N, Galápagos entfernt, Douglas-Peucker mit 0,012°, Koordinaten auf drei Nachkommastellen.

## Messreihen (`daten/messreihen.js`)

- Niño-1+2-Abweichung monatlich: NOAA CPC `sstoi.indices` (OISST v2, Basis 1991–2020), abgerufen am 04.12.2026, letzter Wert November 2026.
- Regen monatlich je Region: Piura Jan–Mär 2017 (MDPI Remote Sensing 14(4):824), Piura Feb 1998 (OPS/WHO Crónicas, Kap. 4), Guayaquil, Machala, Portoviejo Nov 1997 und Feb/Mär 1998 (INAMHI über CAF, Band Ecuador).
- Regensummen: Piura Dez 1997–Apr 1998 1.802 mm (Takahashi 2004, Tabelle 1), Tumbes 3.200 mm und Chiclayo 380 mm Sep 1997–Apr 1998 (SENAMHI über Rocha, Cuadro 4), Tumbes ~750 mm und La Libertad ~300 mm Jan–Mär 2017 (SENAMHI-Karte, abgelesen).
- Meer an der Küste: Paita Dez 1997–Apr 1998 über +8 °C (Takahashi 2004), Paita/Talara Feb–Mär 2017 +5 bis +6 °C (ENFEN Informe Técnico Extraordinario 001-2017).
- Betroffene je Region (afectados + damnificados): Peru 2017 INDECI Boletín Estadístico N°07 (Stand 04.07.2017). Peru 1997/98 jeweils der höhere Wert aus INDECI (damnificados, über Rocha) und PREDES (población afectada, über Tapia 2004), Untergrenze. Ecuador 1997/98 Defensa Civil (OPS/WHO Crónicas, Kap. 10, Cuadro 8). Ecuador 2023 SNGR SitRep 119 (ganzes Jahr 2023).
- Nicht gefunden: Monatsregen Piura 2023 und 1998 außer Februar, Betroffene je Region Peru 2023, Küstentemperatur als Monatsreihe.
- Folgen je Land: siehe Tabelle „Kennzahlen“ und Zusatzzahlen oben. Peru 2026: noch keine Gesamtzahl. Ecuador 2026: SNGR 29.08.–24.11.2026.
- Aufbereitung: `python3 -I skripte/messreihen_aufbereiten.py daten/roh/noaa/sstoi.indices daten/messreihen.js`.

Rand des Zeitfensters: Je Ereignis liegen die Messwerte der vier Monate vor Juni (`sstVor`) und nach November (`sstNach`) bei. Der Regler „Zeitpunkt“ schiebt damit echte Messwerte ins Fenster, statt den ersten oder letzten Wert zu wiederholen. Für 2026 gibt es noch keine Werte danach, dort gilt der letzte Wert des gewählten Verlaufs.
