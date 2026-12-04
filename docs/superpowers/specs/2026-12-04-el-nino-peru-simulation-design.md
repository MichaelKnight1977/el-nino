# El-Niño-Simulator Peru/Ecuador – Entwurf

Stand: 2026-12-04

## Zweck und Hintergrund

Der Nutzer möchte verstehen, warum El Niño in Nordperu und Ecuador so starke Folgen hat. Im Mittelpunkt stehen **Regen, Überschwemmungen und die Auswirkungen auf die Bevölkerung**. Der Nutzer ist kein Klimaexperte. Er möchte an einzelnen Stellschrauben drehen und sehen, was sich ändert, um Ursache und Wirkung zu begreifen.

Aktueller Bezug: Ende 2026 läuft ein starker El Niño. ENFEN (Peru) stuft den El Niño Costero im Bulletin vom 13.11.2026 als außergewöhnlich ein und erwartet das bis Februar 2027.

## Ziele

- Die Wirkungskette sichtbar machen: Passatwind → Meerestemperatur vor der Küste → Regen an der Küste → Flüsse und Überschwemmungen → Folgen für die Menschen.
- Regler, mit denen der Nutzer Parameter verändert und die Folgen sofort sieht.
- Echte Ereignisse (1997/98, 2017, 2023, 2026) als Messwerte zeigen und mit dem Modell vergleichen.
- Jeder Schritt der Kette wird in einfacher Sprache erklärt.

## Nicht-Ziele

- Keine Vorhersage. Das Modell liefert plausible Größenordnungen, keine belastbaren Zahlen.
- Kein physikalisches Klimamodell (Ozean-Atmosphäre-Gleichungen).
- Keine weltweiten Folgen. Nur Nordperu und Ecuador.
- Fischerei und Landwirtschaft nur am Rand (Ernteverluste als eine Folge unter mehreren).

## Anti-Ziele (wäre ein Fehlschlag, auch wenn es technisch läuft)

- Fachjargon ohne Erklärung, sodass ein Laie den Faden verliert.
- Modellzahlen, die wie exakte Prognosen wirken. Die Seite muss klar sagen, was Modell und was Messung ist.
- Eine Installation oder Programmierkenntnisse sind nötig.
- Zu viele Regler, sodass man nicht mehr erkennt, welcher Regler was bewirkt.

## Rahmenbedingungen

- Läuft im Browser ohne Installation. Auch auf Tablet und Handy nutzbar.
- **Zweisprachig Deutsch und Spanisch**, umschaltbar über einen Schalter auf der Seite. Das gilt für die gesamte Oberfläche, alle Erläuterungen, Diagrammbeschriftungen, Szenarionamen und Quellenhinweise. Die gewählte Sprache bleibt beim nächsten Besuch erhalten (im Browser gespeichert). Voreinstellung ist Deutsch. Alle Texte stehen an einer Stelle gesammelt, damit beide Sprachen vollständig und gleich gepflegt werden.
- Projektdokumente wie dieser Entwurf und der Plan nur auf Deutsch.
- Alle Daten sind in der Seite eingebettet. Keine Live-Abfragen von Datenquellen.
- Veröffentlichung als Artifact auf claude.ai. Dafür gelten deren Regeln: Skripte nur von zugelassenen CDNs mit fester Versionsnummer, keine externen Kartenkacheln, Hell- und Dunkelmodus.
- Die Quelldateien liegen im Projektordner `/Users/mr/ClaudeProjekte/el-niño`.

## Erwogene Wege

| Weg | Beschreibung | Abwägung |
|---|---|---|
| A | Interaktive Webseite mit vereinfachtem Wirkungsketten-Modell, historische Ereignisse als Voreinstellungen | Einfach zugänglich, Kette gut sichtbar. Keine echten Messwerte zum Vergleich. |
| B | Python-Notebook mit echten Messdaten und Reglern | Näher an der Realität. Braucht Python, eher Analysewerkzeug als Lernmodell. |
| **C (gewählt)** | Webseite wie A, dazu eine Ansicht mit echten Messwerten der Ereignisse zum Vergleich mit dem Modell | Bester Lerneffekt, etwa doppelter Aufwand durch einmalige Datenaufbereitung. |

Der Nutzer hat **C** gewählt. Ein physikalisches Klimamodell wurde verworfen, weil es die Folgen für die Menschen nicht besser erklärt.

## Aufbau der Seite

Zwei Ansichten, umschaltbar über Reiter.

### Ansicht 1: Simulation

```
┌───────────────┬───────────────────────────────────────┐
│ Regler        │  Karte Nordperu / Ecuador              │
│               │  (Meer eingefärbt nach Temperatur,     │
│ Szenario ▼    │   Regionen nach Regen / Überflutung)   │
│ Wind  ──●──   │                                        │
│ Dauer ──●──   ├───────────────────────────────────────┤
│ Beginn ──●──  │  Wirkungskette als Kästchen mit Pfeilen │
│ Vorsorge ●──  │  Wind → Meer → Regen → Flüsse → Menschen│
│               │  (jeder Kasten zeigt aktuellen Wert)    │
│ ▶ Abspielen   ├───────────────────────────────────────┤
│               │  Zeitverläufe über 12–18 Monate         │
│               │  (Meerestemp., Regen, Betroffene)       │
└───────────────┴───────────────────────────────────────┘
```

Auf dem Handy stehen die Bereiche untereinander.

**Regler (höchstens sechs):**

1. **Pazifik-weiter El Niño** (0 bis 100 %): Abschwächung der Passatwinde über dem äquatorialen Pazifik. Wärmt das Meer vor der Küste über warmes Wasser, das von Westen heranströmt.
2. **Erwärmung direkt vor der Küste (Niño Costero)** (0 bis 100 %): Abschwächung der lokalen Winde vor Peru, die sonst kaltes Wasser nach oben holen. Wirkt schnell und direkt auf die Küste, auch ohne großen El Niño im Pazifik. Der Nutzer soll ausprobieren können, dass dieser Regler für Piura und Tumbes oft entscheidend ist.
3. **Dauer des Ereignisses** (Monate).
4. **Beginn im Jahr** (Monat). Zeigt, dass ein El Niño während der Regenzeit (Januar bis April) besonders schwere Folgen hat.
5. **Vorsorge** (gering / mittel / hoch). Steht für Hochwasserschutz, Entwässerung, Frühwarnung. Macht sichtbar, dass die Folgen für Menschen nicht nur vom Wetter abhängen.
6. Optional: **Bevölkerung in Flussnähe** (Anteil der Menschen in gefährdeten Gebieten).

**Szenario-Auswahl:** „Normaljahr“, „wie 1997/98“, „wie 2017 (Niño Costero)“, „wie 2023 (Zyklon Yaku)“, „wie 2026 (aktuell)“. Die Auswahl setzt die Regler auf passende Werte. Danach kann der Nutzer frei weiterdrehen.

**Sonderfall 2023:** Der Zyklon Yaku ist kein eigener Regler. Das Szenario „wie 2023“ enthält einen hinterlegten einmaligen Starkregen-Impuls im März. Ein Hinweistext erklärt, dass ein Zyklon eine eigene Ursache ist und das Modell ihn nur als Sonderfall nachbildet. Dreht der Nutzer nach Wahl dieses Szenarios an den Reglern, bleibt der Impuls erhalten, bis ein anderes Szenario gewählt wird.

**Abspielen:** Die Simulation läuft Monat für Monat ab. Karte und Wirkungskette ändern sich mit.

**Regionen:** etwa Tumbes, Piura, Lambayeque, La Libertad (Peru) sowie Guayas, Manabí, El Oro (Ecuador). Jede Region hat eigene Grundwerte für Normalregen und Einwohner.

### Ansicht 2: Echte Ereignisse

Für jedes Ereignis (1997/98, 2017, 2023, 2026 so weit vorhanden):

- Gemessene Meerestemperatur-Abweichung vor der Küste (Region Niño 1+2), monatlich.
- Gemessener Regen in Piura oder einer vergleichbaren Station, monatlich.
- Folgen: Betroffene, Obdachlose, zerstörte Häuser und Brücken, Todesfälle, Dengue-Fälle, als Gesamtzahlen je Ereignis.
- Daneben die Modellkurve für das passende Szenario, damit sichtbar wird, wie gut das Modell trifft.
- Quellenangaben direkt bei den Daten.

## Gestaltung

Wunsch des Nutzers: schick und modern, nach Apples Gestaltungsprinzipien, und es soll **nicht nach KI aussehen**.

**Grundhaltung:** Einfachheit, nicht Minimalismus. Die Karte und die Wirkungskette sind die Hauptdarsteller. Alles andere tritt zurück. Jedes Element muss seinen Platz verdienen.

**Typografie**
- Systemschrift (`system-ui`, auf Apple-Geräten SF Pro). Keine Webfonts.
- Hierarchie über Gewicht, Größe und Zeilenabstand zusammen. Große Überschriften mit leicht negativer Laufweite (etwa −0,02 em) und engem Zeilenabstand, Fließtext bei 0 und Zeilenabstand um 1,5.
- Zahlen in Tabellenziffern (`font-variant-numeric: tabular-nums`), damit Werte beim Drehen der Regler nicht springen.
- Abstände in `rem`, damit größere Systemschrift das Layout nicht zerstört.

**Farbe**
- Zurückhaltende, neutrale Grundfläche (helles Grauweiß bzw. tiefes Grau im Dunkelmodus). Farbe ist den Daten vorbehalten.
- Meerestemperatur-Abweichung als wissenschaftlich übliche Blau-Weiß-Rot-Skala. Regen als Skala von hellem Sand zu tiefem Blau. Überschwemmung und Folgen in einem gedeckten Warnton.
- Eine einzige Akzentfarbe für Bedienelemente.
- Hell- und Dunkelmodus, beide gleichwertig gestaltet.

**Material und Tiefe**
- Die Reglerleiste und die Kopfleiste als durchscheinende Schicht (`backdrop-filter`), unter der die Inhalte laufen. Keine harten Trennlinien, sondern weiche Übergänge.
- Nie zwei durchscheinende helle Flächen übereinander.
- Schatten sparsam und nur zur Kennzeichnung schwebender Ebenen.

**Bewegung und Rückmeldung**
- Regler reagieren sofort und stetig. Karte, Kette und Diagramme ändern sich bei jeder Bewegung des Reglers mit, nicht erst beim Loslassen.
- Übergänge mit kritisch gedämpften Federn (kein Nachschwingen), etwa 0,3 bis 0,4 s. Laufende Animationen sind jederzeit unterbrechbar und starten vom aktuellen Wert, nicht vom Zielwert.
- Beim Abspielen wandert ein Monatsmarker durch die Zeitverläufe. Die Pfeile der Wirkungskette zeigen, wo gerade etwas „durchfließt“.
- Szenario-Wechsel: die Regler gleiten zu ihren neuen Werten, damit sichtbar ist, was sich ändert.
- Bei `prefers-reduced-motion` nur sanftes Überblenden. Bei `prefers-reduced-transparency` feste statt durchscheinender Flächen. Bei `prefers-contrast: more` kräftige Ränder.

**Was vermieden wird, weil es nach KI-Generierung aussieht**
- Lila-blaue Farbverläufe, leuchtende Neonakzente, Glitzer- oder Glüheffekte.
- Emoji oder bunte Symbole als Schmuck, Raster aus gleichförmigen Karten mit Schatten und großen Rundungen.
- Startbildschirm mit Werbeüberschrift („Entdecke die Kraft von El Niño“) und Knopf „Jetzt starten“. Die Seite öffnet direkt mit der Simulation.
- Füllsätze, Ausrufezeichen, aufgeblasene Formulierungen. Texte sind sachlich, kurz und konkret, wie in einem guten Museums- oder Lehrbuchtext.
- Allzweck-Symbolsätze ohne Bezug. Wenn Symbole, dann wenige, schlicht und einheitlich gezeichnet.

**Orientierung**
- Bedienelemente stehen nahe bei dem, was sie verändern.
- Konkrete Beschriftungen („Erwärmung vor der Küste“) statt allgemeiner („Parameter 2“).
- Fachbegriffe beim ersten Auftreten kurz erklärt, Vertiefung eine Ebene tiefer (aufklappbar), nicht im Vordergrund.

## Das Modell

Eine Kette einfacher Zusammenhänge, Monat für Monat gerechnet:

1. **Wind → Meerestemperatur:** Zwei Beiträge addieren sich zur Abweichung der Küsten-Meerestemperatur. Der Pazifik-weite Anteil folgt der Passat-Abschwächung mit etwa ein bis zwei Monaten Verzögerung (warmes Wasser braucht Zeit, um die Küste zu erreichen). Der Küsten-Anteil wirkt innerhalb weniger Wochen.
2. **Meerestemperatur → Regen:** Die Küste ist normalerweise fast trocken. Steigt die absolute Meerestemperatur über eine Schwelle von etwa 26 bis 27 °C, bilden sich Gewitterwolken und der Regen steigt stark an. Die Grundtemperatur folgt dem Jahresgang, deshalb ist der Effekt in der Regenzeit am größten.
3. **Regen → Flüsse:** Abfluss folgt dem Regen mit Verzögerung. Ein „Bodenspeicher“ sorgt dafür, dass nach mehreren nassen Wochen jeder weitere Regen stärker abfließt.
4. **Flüsse → Überschwemmung:** Überschreitet der Abfluss einen regionalen Grenzwert, wachsen überflutete Fläche und Betroffene. Der Regler „Vorsorge“ verschiebt diesen Grenzwert.
5. **Folgen für Menschen:** Betroffene und Obdachlose aus Überflutung und Einwohnerzahl. Unterbrochene Straßen und Brücken. Ernteverluste. Dengue-Fälle steigen ein bis zwei Monate nach Regen und Wärme (stehendes Wasser, Mücken).

Die Seite erklärt jeden Schritt in einem kurzen Abschnitt „So rechnet das Modell“.

**Abgleich:** Die Faktoren werden so gewählt, dass die Szenarien „1997/98“, „2017“ und „2023“ die gemessenen Größenordnungen ungefähr treffen.

## Technik

- Eine HTML-Seite mit JavaScript, ohne Build-Schritt.
- Diagramme mit einer etablierten Bibliothek von einem zugelassenen CDN.
- Karte als eingebettete vereinfachte Umrisse (SVG oder GeoJSON), keine Kartenkacheln.
- Historische Daten als eingebettetes JSON. Die Rohdaten und ein kurzes Skript bzw. Notizen zu ihrer Aufbereitung liegen im Projektordner, damit sie nachvollziehbar sind.

## Datenquellen (Ausgangspunkt)

- Meerestemperatur Niño 1+2: NOAA Climate Prediction Center (monatliche Indizes).
- Regen: SENAMHI (Peru), INAMHI (Ecuador) oder Satellitendaten wie CHIRPS, falls Stationsdaten nicht frei zugänglich sind.
- Folgen: INDECI (Peru), SNGR (Ecuador), Berichte zu den Ereignissen 1997/98, 2017 und 2023.
- Aktuelles Ereignis: ENFEN-Bulletins 2026.

## Entscheidungen nach der Prüfung (vom Entwurfsautor gesetzt, vom Nutzer korrigierbar)

- **2026 ist keine Prognose:** Messwerte enden beim letzten verfügbaren Monat. Die Modellkurve läuft gestrichelt weiter und ist als „Veranschaulichung, keine Vorhersage“ beschriftet. Die Daten werden beim Bau einmalig eingefroren. Ein Aktualisierungsskript ist nicht vorgesehen. Die Notizen zur Datenaufbereitung reichen für ein späteres Update von Hand.
- **Reihenfolge:** Zuerst die Simulationsansicht, damit sie früh nutzbar ist. Danach die Ansicht mit echten Ereignissen.
- **Vergleich der Folgen:** Das Modell summiert seine Monatswerte zu Gesamtwerten je Ereignis. Diese erscheinen als Stufen oder Spannen (z. B. „100.000 bis 300.000 Betroffene“), nicht als exakte Zahl, neben den gemessenen Gesamtzahlen.
- **Todesfälle:** Das Modell schätzt keine Todesfälle. Sie erscheinen nur in der Ansicht mit echten Ereignissen als gemessene Zahl.

## Nebenbei: aktuelle Lage

Ein kurzer Kasten „El Niño im Dezember 2026“ fasst die aktuelle Lage zusammen. Nachrangig, kein eigener Bereich.

## Dem Bau überlassen

- Genaue Formeln und Faktoren des Modells, solange sie die Größenordnungen der Ereignisse treffen.
- Wahl der Diagrammbibliothek, Farben, Gestaltung im Detail.
- Wie die Karte gezeichnet wird.
- Welche Messstation oder welcher Datensatz für den Regen genommen wird.
- Ob der sechste Regler nötig ist.
- Wie der Sprachschalter aussieht und wo er sitzt.
