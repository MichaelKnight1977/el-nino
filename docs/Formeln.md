---
title: El Niño – Formeln des Modells
project: El-Nino
tags: [Lernprojekt, El-Niño, Modell, Formeln]
---

# Formeln des Modells

Alle Gleichungen, mit denen der Simulator rechnet, in der Reihenfolge der
Wirkungskette. Dieselben Formeln zeigt die Ansicht „Formeln“ in der App
(`js/formeln.js`, Werte live aus `FAKTOREN` in `js/modell.js`). Werte hier:
Stand 04.12.2026. Ändert sich das Modell, beide Stellen nachführen.

Quellen und Abgleich der Werte: [[El-Nino/QUELLEN|Quellen und Abgleich]].

## Aufbau

Das Modell rechnet 18 Monate, von Juni bis November des Folgejahres, für
sieben Regionen. Jeder Monat geht durch die Kette Wind und Meer im Gebiet
Niño 1+2 → Küstenmeer → Regen → Boden und Flüsse → Überflutung → Menschen.
Speicher im Boden und in den Flüssen verbinden einen Monat mit dem nächsten.

| Zeichen | Bedeutung |
|---|---|
| $t$ | Monat im Zeitfenster, 0 = Juni des ersten Jahres |
| $m$ | Kalendermonat von $t$, für Klimawerte und Jahreszeit |

Mehr dazu: [El Niño](https://de.wikipedia.org/wiki/El_Ni%C3%B1o), [Walker-Zirkulation](https://de.wikipedia.org/wiki/Walker-Zirkulation)

## Verlauf eines Ereignisses (freier Modus)

Im Normaljahr und mit den freien Reglern schwillt ein Ereignis jeden Monat
um die Hälfte des Abstands zum Ziel an oder ab.

$$h_t = \gamma\, h_{t-1} + (1-\gamma)\, a_t \qquad a_t = \begin{cases} 1 & \text{wenn } b \le t < b+n \\ 0 & \text{sonst} \end{cases} \qquad h_{-1} = 0$$

| Zeichen | Bedeutung | Wert |
|---|---|---|
| $h_t$ | Hülle des Ereignisses, 0 bis 1 | |
| $\gamma$ | Glättung, Anteil des Vormonats | 0,5 |
| $b,\ n$ | Beginn und Dauer in Monaten | Regler |

Mehr dazu: [Exponentielle Glättung](https://de.wikipedia.org/wiki/Exponentielle_Gl%C3%A4ttung)

## Antrieb: Meer im Gebiet Niño 1+2

Der pazifikweite Anteil kommt mit zwei Monaten Verzögerung an (Kelvinwelle),
der Küstenanteil sofort. Gemessene Ereignisse nutzen die NOAA-Reihe,
verschoben und skaliert mit „Zeitpunkt“ und „Stärke“.

$$\text{frei: } \Delta T_{1+2} = k_P\, P\, h_{t-d} + k_K\, K\, h_t$$

$$\text{gemessen: } \Delta T_{1+2} = s\, M_{t-\tau}$$

$$\text{frei: } w_P = P\, h_t \qquad w_K = K\, h_t$$

$$\text{gemessen: } w_t = \min\!\left(1,\ \max\!\left(0,\ \frac{\Delta T_{1+2}}{k_P}\right)\right)$$

Liegt der Regler „Zeitpunkt“ so, dass $t-\tau$ vor oder nach dem Zeitfenster liegt, nimmt das Modell die gemessenen Werte der vier Monate davor oder danach.

| Zeichen | Bedeutung | Wert |
|---|---|---|
| $\Delta T_{1+2}$ | Abweichung der Meerestemperatur im Gebiet Niño 1+2 | °C |
| $P,\ K$ | Regler „Stärke El Niño“ und „Erwärmung vor der Küste“, 0 bis 1 | Regler |
| $k_P$ | Niño 1+2 bei voller Pazifik-Stärke | 4 °C |
| $k_K$ | Niño 1+2 bei voller Küsten-Erwärmung | 1,5 °C |
| $d$ | Verzögerung, bis Pazifik-Wasser die Küste erreicht | 2 Monate |
| $M_t$ | gemessene Abweichung (NOAA) | °C |
| $s,\ \tau$ | Stärke (0 bis 2) und Zeitpunkt (±4 Monate) | Regler |
| $w_t,\ w_P,\ w_K$ | Abschwächung der Passatwinde, 0 bis 1 | |

Mehr dazu: [Niño-Regionen (NOAA)](https://www.ncei.noaa.gov/access/monitoring/enso/sst), [Monatswerte Niño 1+2](https://www.cpc.ncep.noaa.gov/data/indices/sstoi.indices), [Passat](https://de.wikipedia.org/wiki/Passat)

## Küstenmeer

Vor der Küste erwärmt sich das Meer stärker als im Mittel von Niño 1+2,
weil der kalte Auftrieb des Humboldtstroms ausfällt. Zwei weiche Grenzen
halten die Werte im gemessenen Bereich.

$$\text{frei: } \Delta T^{*} = \frac{\mu}{\mu_P}\, c_P\, P\, h_{t-d} + \kappa\, c_K\, K\, h_t$$

$$\text{gemessen: } \Delta T^{*} = \begin{cases} \mu\, c_M\, \beta\, \Delta T_{1+2} & \text{wenn } \Delta T_{1+2} > 0 \\ \Delta T_{1+2} & \text{sonst} \end{cases}$$

$$L_{a,b}(x) = \begin{cases} x & \text{wenn } x \le a \\ a + (b-a)\tanh\!\left(\dfrac{x-a}{b-a}\right) & \text{sonst} \end{cases}$$

$$T = L_{T_1,T_2}\!\left(\overline{T}_m + L_{\Delta T_1,\Delta T_2}\!\left(\Delta T^{*}\right)\right)$$

$$\mu = \mu_0 + (1-\mu_0)\,\kappa \quad \text{(nur ohne kalibriertes } \mu\text{)}$$

| Zeichen | Bedeutung | Wert |
|---|---|---|
| $T$ | Meerestemperatur vor der Küste der Region | °C |
| $\overline{T}_m$ | langjähriges Mittel der Meerestemperatur | je Region und Monat |
| $\Delta T^{*}$ | Erwärmung vor der Küste vor der Begrenzung | °C |
| $c_P$ | Küstenerwärmung vor Piura bei voller Pazifik-Stärke | 7,5 °C |
| $c_K$ | Küstenerwärmung bei voller Küsten-Erwärmung | 9 °C |
| $\mu$ | Messfaktor: Küstenerwärmung je °C Niño 1+2 | je Region |
| $\mu_P$ | Messfaktor von Piura, Bezug für den freien Modus | 2,74 |
| $\mu_0$ | Grundanteil, falls eine Region keinen Messfaktor hat | 0,5 |
| $\kappa$ | Küstenfaktor: wie stark ein Küsten-Niño die Region erreicht | je Region |
| $c_M$ | Umrechnung im Messmodus | 1 |
| $\beta$ | Verstärkung an der Küste beim Küsten-Niño | 2017: 1,67, sonst 1 |
| $\Delta T_1,\ \Delta T_2$ | Beginn und Obergrenze der weichen Grenze für die Erwärmung | 8 / 11,5 °C |
| $T_1,\ T_2$ | Beginn und Obergrenze der weichen Grenze für die Temperatur | 29,5 / 31,5 °C |

Mehr dazu: [Meeresoberflächentemperatur](https://de.wikipedia.org/wiki/Meeresoberfl%C3%A4chentemperatur), [Humboldtstrom](https://de.wikipedia.org/wiki/Humboldtstrom), [Tangens hyperbolicus](https://de.wikipedia.org/wiki/Tangens_hyperbolicus_und_Kotangens_hyperbolicus), [El Niño Costero (spanisch)](https://es.wikipedia.org/wiki/El_Ni%C3%B1o_costero)

## Regen

Über warmem Meer steigt feuchte Luft auf und bildet Gewitterwolken, unter
rund 27 °C kaum. Zusätzlicher Regen wächst mit der Wärme über der Schwelle,
gewichtet mit der Jahreszeit, und nähert sich einer Obergrenze. Ist das Meer
sehr warm, gilt die volle Regenzeit auch außerhalb von Januar bis April.

$$g(T) = \max(0,\ T-\theta)^{p}$$

$$S^{*}_m = \max\!\left(S_m,\ \min\!\left(1,\ \max\!\left(0,\ \frac{T - T_S}{b_S}\right)\right)\right)$$

$$R_{\text{roh}} = c_R\, S^{*}_m \left(g(T) - g(\overline{T}_m)\right)$$

$$R_{+} = \begin{cases} R_{\max}\left(1 - e^{-R_{\text{roh}}/R_{\max}}\right) & \text{wenn } R_{\text{roh}} > 0 \\ R_{\text{roh}} & \text{sonst} \end{cases}$$

$$R_t = \max\!\left(0,\ \overline{R}_m + R_{+} + I_t\right)$$

| Zeichen | Bedeutung | Wert |
|---|---|---|
| $R_t$ | Monatsregen | mm |
| $\overline{R}_m$ | normaler Monatsregen der Hauptstation | je Region und Monat |
| $\theta$ | Schwelle für Gewitterwolken | 26,94 °C |
| $p$ | Exponent des Anstiegs über der Schwelle | 1 |
| $c_R$ | Regen je °C über der Schwelle | 1081 mm je °C |
| $S_m$ | Jahreszeit, Januar bis Dezember | 1 · 1 · 1 · 1 · 0,458 · 0,1 · 0,05 · 0,05 · 0,05 · 0,05 · 0,05 · 0,117 |
| $S^{*}_m$ | wirksame Jahreszeit: bei sehr warmem Meer volle Regenzeit | |
| $T_S$ | ab dieser Küstentemperatur regnet es unabhängig von der Jahreszeit | 28,84 °C |
| $b_S$ | Übergang bis zur vollen Regenzeit | 2 °C |
| $R_{\max}$ | Obergrenze des zusätzlichen Regens im Monat | 541 mm |
| $I_t$ | einzelne Starkregen, nur in den genannten Regionen (2023: Zyklon Yaku, ohne La Libertad) | je Szenario |

Mehr dazu: [Konvektion](https://de.wikipedia.org/wiki/Konvektion), [Clausius-Clapeyron-Gleichung](https://de.wikipedia.org/wiki/Clausius-Clapeyron-Gleichung), [Beschränktes Wachstum](https://de.wikipedia.org/wiki/Beschr%C3%A4nktes_Wachstum)

## Boden, Flüsse und Anden

Regen füllt einen Speicher im Boden. Je voller er ist, desto mehr fließt ab.
Über die Flüsse kommt Regen von den Westhängen der Anden dazu. Er wächst mit
der Erwärmung im Gebiet Niño 1+2. Ein Teil des
Abflusses läuft im nächsten Monat nach.

$$W_t = r\, W_{t-1} + R_t$$

$$\alpha_t = \min\!\left(\alpha_{\max},\ \alpha_0 + \frac{W_t}{W_0}\right)$$

$$A_t = c_A\, \lambda\, S^{*}_m \max(0,\ \Delta T_{1+2})$$

$$Q_t = \alpha_t\, R_t + A_t + q\, Q_{t-1}$$

| Zeichen | Bedeutung | Wert |
|---|---|---|
| $W_t$ | Wasser im Boden | mm |
| $r$ | Anteil, der im Boden bleibt | 0,5 |
| $\alpha_t$ | Anteil des Regens, der abfließt | |
| $\alpha_0,\ \alpha_{\max}$ | kleinster und größter Abflussanteil | 0,2 / 0,9 |
| $W_0$ | Bodenwasser, bei dem der Abflussanteil um 1 steigt | 1000 mm |
| $A_t$ | Zufluss aus den Anden | mm |
| $c_A$ | Zufluss je °C Erwärmung in Niño 1+2 | 41,4 mm je °C |
| $\lambda$ | Anden-Anteil der Region | je Region |
| $Q_t$ | Abfluss | mm |
| $q$ | Anteil, der im nächsten Monat nachläuft | 0,3 |

Mehr dazu: [Abflussbeiwert](https://de.wikipedia.org/wiki/Abflussbeiwert), [Oberflächenabfluss](https://de.wikipedia.org/wiki/Oberfl%C3%A4chenabfluss), [Bodenwasser](https://de.wikipedia.org/wiki/Bodenwasser)

## Überflutung

Jede Region verkraftet eine bestimmte Abflussmenge, Vorsorge hebt die
Grenze an. Was darüber liegt, führt zu Überflutung.

$$G = G_r\, v_V \qquad U_t = 1 - e^{-\max(0,\ Q_t - G)/G}$$

| Zeichen | Bedeutung | Wert |
|---|---|---|
| $U_t$ | Überflutung, 0 bis 1 | |
| $G_r$ | Abflussgrenze der Region | je Region, mm |
| $v_V$ | Faktor der Vorsorge (gering / mittel / hoch) | 0,7 / 1 / 1,5 |

Mehr dazu: [Hochwasser](https://de.wikipedia.org/wiki/Hochwasser), [Mure (in Peru: Huaico)](https://de.wikipedia.org/wiki/Mure)

## Menschen

Betroffen sind die Menschen in Flussnähe, im Verhältnis zur Überflutung.
Aus den Obdachlosen folgen die zerstörten oder unbewohnbaren Häuser.
Brücken brechen beim höchsten Hochwasser: Sie folgen aus dem Straßennetz
und der stärksten Überflutung bis zum Monat $t$. Für Ecuador fehlt das
Straßennetz, dort rechnet das Modell keine Brücken.
Dengue steigt ein bis zwei Monate nach starkem Regen.

$$B_t = E\, \varphi\, U_t \qquad O_t = o_V\, B_t \qquad \text{Ernte}_t = \varepsilon\, U_t$$

$$H_t = \frac{O_t}{\eta}\, \zeta$$

$$N_t = \rho\, \frac{\ell}{1000}\, \max_{s \le t} U_s$$

$$\Delta R_t = \max(0,\ R_t - \overline{R}_m)$$

$$D_t = E\, \delta\, \min\!\left(1,\ \frac{\Delta R_{t-1} + \Delta R_{t-2}}{R_D}\right) \cdot \begin{cases} 1 & \text{wenn } T > T_D \\ 0{,}3 & \text{sonst} \end{cases}$$

| Zeichen | Bedeutung | Wert |
|---|---|---|
| $B_t$ | Betroffene | |
| $E$ | Einwohner | je Region |
| $\varphi$ | Anteil in Flussnähe (Regler oder Schätzung) | je Region |
| $o_V$ | Anteil der Betroffenen, die ihr Zuhause verlieren (gering / mittel / hoch) | 0,35 / 0,25 / 0,15 |
| $H_t$ | zerstörte oder unbewohnbare Häuser | |
| $\eta$ | Personen je Haushalt (INEI 2017, INEC 2022) | je Region |
| $\zeta$ | Anteil der Haushalte ohne Obdach, deren Haus zerstört oder unbewohnbar ist | 0,79 |
| $N_t$ | zerstörte Brücken bis Monat $t$ | |
| $\rho$ | zerstörte Brücken je 1000 km Straßennetz bei voller Überflutung | 10,6 |
| $\ell$ | Länge des Straßennetzes (MTC, Stand 2023, nur Peru) | je Region, km |
| $\varepsilon$ | Anteil der Ernte, der bei voller Überflutung verloren geht | 0,6 |
| $\delta$ | Dengue-Fälle je Einwohner bei vollem Risiko | 0,002 |
| $R_D$ | Regenüberschuss der beiden Vormonate für volles Risiko | 300 mm |
| $T_D$ | Meerestemperatur, ab der Mücken sich stark vermehren | 24 °C |

Mehr dazu: [Denguefieber](https://de.wikipedia.org/wiki/Denguefieber), [Gelbfiebermücke](https://de.wikipedia.org/wiki/Gelbfieberm%C3%BCcke)

## Summen, Spannen und Einordnung

Für die Summe der Betroffenen zählt je Region der Monat mit den meisten
Betroffenen, ebenso bei Häusern und Brücken. Dengue-Fälle werden über alle Monate addiert. Die
Oberfläche zeigt Spannen von der Hälfte bis zum Doppelten, auf zwei Stellen
gerundet. ENFEN ordnet die Stärke mit dem Küstenindex ICEN ein: ab +0,4 °C
El Niño Costero, ab +1,0 °C mäßig, ab +1,7 °C stark, ab +3,0 °C außergewöhnlich.
ENFEN rechnet mit ERSST, die App nähert den Index mit den NOAA-Werten (OISST) an.

$$B_{\text{ges}} = \sum_r \max_t B_{r,t} \qquad H_{\text{ges}} = \sum_r \max_t H_{r,t} \qquad N_{\text{ges}} = \sum_r \max_t N_{r,t} \qquad D_{\text{ges}} = \sum_r \sum_t D_{r,t} \qquad S(x) = \left[\frac{x}{2},\ 2x\right] \qquad \text{ICEN}_t = \frac{\Delta T_{1+2,\,t-1} + \Delta T_{1+2,\,t} + \Delta T_{1+2,\,t+1}}{3}$$

Mehr dazu: [Gleitender Mittelwert](https://de.wikipedia.org/wiki/Gleitender_Mittelwert), [Niño Costero und ICEN (spanisch)](https://es.wikipedia.org/wiki/Ni%C3%B1o_costero)

## Kalibrierung

Die Faktoren sind so gewählt, dass das Modell 1997/98, 2017 und 2023
möglichst gut trifft. `skripte/kalibrieren.js` sucht das Minimum mit einer
Mustersuche: jeden Faktor ein Stück verändern, Verbesserungen behalten, die
Schritte verkleinern. Die Formel zeigt den Grundaufbau.

$$Z = \sum_i g_i \ln^2\!\left(\frac{y_i + c_i}{\hat{y}_i + c_i}\right)$$

Abweichungen davon: Die Küstentemperatur zählt als $1{,}5\,d^2$ mit dem
Abstand $d$ zum gemessenen Bereich in °C. Die Betroffenen in Peru 1997/98
gelten als Untergrenze, bestraft werden nur zu wenige oder mehr als das
Vierfache. Für Peru 2023 gibt es nur die Landessumme, verglichen wird die
Summe der vier Regionen mit 68 % davon (Gewicht 2).

Der Anteil $\zeta$ wird danach getrennt bestimmt, mit den fertigen übrigen
Faktoren. Je Ereignis wird die Summe der gemessenen Häuser in den vier
Regionen Perus durch die Haushalte ohne Obdach im Modell geteilt. $\zeta$ ist
das geometrische Mittel dieser drei Verhältnisse (0,74, 0,67, 1,01).
Ebenso die Brückendichte $\rho$: gemessene Brücken der vier Regionen geteilt
durch die Summe aus $\ell/1000$ mal stärkster Überflutung, geometrisch
gemittelt (8,1, 7,6, 19,3).

| Zeichen | Bedeutung |
|---|---|
| $y_i,\ \hat{y}_i$ | gemessener und berechneter Wert |
| $g_i$ | Gewicht: Monatsregen 3, Regensummen 2 oder 1, Betroffene 1, Ecuador 1997/98 0,5 |
| $c_i$ | Zuschlag gegen zu großes Gewicht kleiner Werte: 20 bei Regen, 1000 bei Betroffenen |

Mehr dazu: [Methode der kleinsten Quadrate](https://de.wikipedia.org/wiki/Methode_der_kleinsten_Quadrate), [Logarithmus](https://de.wikipedia.org/wiki/Logarithmus), [Mustersuche](https://de.wikipedia.org/wiki/Mustersuche)

## Werte je Region

Einwohner und Personen je Haushalt aus den Volkszählungen, Straßennetz vom Verkehrsministerium MTC. Anteil in Flussnähe und Küstenfaktor sind
geschätzt. Messfaktor und Abflussgrenze sind kalibriert, ebenso der
Anden-Anteil von Piura, Lambayeque und La Libertad (`daten/regionen.js`).

| Region | $E$ | $\eta$ | $\ell$ | $\varphi$ | $\kappa$ | $\mu$ | $\lambda$ | $G_r$ |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Tumbes | 257.000 | 3,5 | 1.003 | 0,4 | 1 | 0,365 | 0,3 | 198 |
| Piura | 2.115.000 | 3,7 | 8.961 | 0,35 | 1 | 2,74 | 0,98 | 329 |
| Lambayeque | 1.405.000 | 3,8 | 3.260 | 0,25 | 0,9 | 2,57 | 3,61 | 447 |
| La Libertad | 2.056.560 | 3,7 | 8.879 | 0,2 | 0,7 | 2,8 | 0,38 | 27,1 |
| El Oro | 714.592 | 3,2 | – | 0,25 | 0,6 | 1,43 | 0,5 | 857 |
| Guayas | 4.391.923 | 3,3 | – | 0,2 | 0,5 | 1,77 | 0,5 | 1088 |
| Manabí | 1.592.840 | 3,3 | – | 0,25 | 0,5 | 1,2 | 0,2 | 780 |
