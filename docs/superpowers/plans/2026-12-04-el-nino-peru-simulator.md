# El-Niño-Simulator Peru/Ecuador – Bauplan

> **Für ausführende Agenten:** PFLICHT-SKILL: superpowers:subagent-driven-development (empfohlen) oder superpowers:executing-plans, um diesen Plan Aufgabe für Aufgabe umzusetzen. Schritte nutzen Checkboxen (`- [ ]`) zur Verfolgung.

**Ziel:** Eine zweisprachige (DE/ES) Webseite, auf der man mit Reglern nachvollzieht, wie El Niño über Meerestemperatur und Regen zu Überschwemmungen und Folgen für die Menschen in Nordperu und Ecuador führt, ergänzt um echte Messwerte vergangener Ereignisse.

**Architektur:** Statische Seite aus ES-Modulen ohne Build-Schritt. Ein reines Rechenmodul (`modell.js`) rechnet Monat für Monat die Wirkungskette je Region. Darstellungsmodule (Karte, Kette, Diagramme, Ereignisse) lesen nur dessen Ergebnis. Alle Texte stehen in `texte.js`, alle Daten als JS-Module in `daten/`.

**Technik:** HTML, CSS, JavaScript (ES-Module), D3 `d3@7.9.0` von `cdn.jsdelivr.net/npm/` für Skalen, Pfade und Kartenprojektion. Tests laufen im Browser über eine eigene Testseite (auf dem Rechner ist kein Node installiert). Lokaler Server: `python3 -m http.server 8000`.

**Entwurf:** `docs/superpowers/specs/2026-12-04-el-nino-peru-simulation-design.md` (beide Dokumente zusammen lesen).

## Globale Vorgaben

- Alle sichtbaren Texte existieren auf Deutsch und Spanisch, Voreinstellung Deutsch, gewählte Sprache in `localStorage` unter `elnino.sprache` gespeichert (jeder Zugriff in `try/catch`).
- Keine Live-Abfragen von Datenquellen. Alle Daten eingebettet.
- Skripte nur von zugelassenen CDNs mit fester Version. Keine externen Kartenkacheln, keine Webfonts.
- Hell- und Dunkelmodus über Farbtoken auf `:root`, Dunkel unter `@media (prefers-color-scheme: dark)` mit `:root:not([data-theme="light"])` und zusätzlich `:root[data-theme="dark"]`. `body` hat einen expliziten Hintergrund.
- Schrift `system-ui`, Abstände in `rem`, Zahlen mit `font-variant-numeric: tabular-nums`.
- Bei 375 px Breite kein horizontales Scrollen, 16 px Seitenrand.
- Gestaltungsregeln aus dem Entwurf, Abschnitt „Gestaltung“, gelten für jede Oberflächenaufgabe, insbesondere die Liste „Was vermieden wird“.
- Modellzahlen zu Folgen erscheinen nur als Spannen. Das Modell schätzt keine Todesfälle.
- Projektdokumente nur auf Deutsch. Texte in der Seite sachlich und kurz, ohne Ausrufezeichen.
- Commit-Nachrichten enden mit `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Prüfschwerpunkte

1. **Browser-Speicher gesperrt** (privates Fenster, Artifact-Vorschau): Die Seite startet auf Deutsch, der Sprachschalter funktioniert für die laufende Sitzung, kein Absturz. Test in Aufgabe 1.
2. **Extreme Reglerstellungen** (alles 0, alles maximal, Dauer 18 Monate): keine `NaN`, keine negativen Werte, Überflutungsgrad bleibt zwischen 0 und 1. Test in Aufgabe 3.
3. **Szenario wählen, Regler drehen, anderes Szenario wählen:** Der Yaku-Impuls aus „wie 2023“ bleibt beim Drehen erhalten und verschwindet beim Szenario-Wechsel. Test in Aufgabe 4.
4. **Regler ziehen, während das Abspielen läuft:** Karte und Kurven folgen ohne Sprung, Animationen starten vom aktuellen Wert. Test in Aufgabe 2 (Feder) und Sichtprüfung in Aufgabe 7.
5. **Spanisch auf schmalem Bildschirm:** Längere spanische Beschriftungen werden nicht abgeschnitten und erzeugen kein horizontales Scrollen. Sichtprüfung in Aufgabe 5 und 9.

---

## Dateistruktur

```
index.html                  Seitengerüst, Reiter, Bereiche
css/app.css                 Farbtoken, Layout, Material, Bewegung, Barrierefreiheit
js/app.js                   Zustand, Verdrahtung der Module, Abspielen
js/i18n.js                  t(), setzeSprache(), aktuelleSprache(), beiSprachwechsel()
js/texte.js                 export const TEXTE = { de: {...}, es: {...} }
js/modell.js                simuliere(), reines Rechenmodul
js/spannen.js               zuSpanne(), formatiereSpanne()
js/szenarien.js             SZENARIEN, wendeSzenarioAn()
js/feder.js                 erzeugeFeder(), kritisch gedämpfte Feder
js/ui/regler.js             Reglerleiste
js/ui/kette.js              Wirkungskette
js/ui/diagramme.js          Zeitverläufe
js/ui/karte.js              Karte
js/ui/ereignisse.js         Ansicht „Echte Ereignisse“
daten/regionen.js           Grunddaten je Region
daten/kennzahlen.js         Kalibrierungsziele je Ereignis
daten/karte.js              vereinfachte Umrisse (GeoJSON als JS-Export)
daten/messreihen.js         monatliche Messwerte je Ereignis
daten/QUELLEN.md            Quellen und Aufbereitungsschritte
daten/roh/                  heruntergeladene Rohdaten (nicht ausgeliefert)
skripte/                    Python-Skripte zur Aufbereitung
tests/index.html            Testseite, lädt alle *.test.js
tests/pruefer.js            kleines Testgerüst: test(), gleich(), nahe(), wahr()
tests/*.test.js             Tests je Modul
.claude/launch.json         Startkonfiguration für den lokalen Server
```

**Testlauf (gilt für alle Aufgaben):** Server über `.claude/launch.json` (Name `elnino`, `python3 -m http.server 8000`) starten, `http://localhost:8000/tests/` im Browser-Fenster öffnen, Seitentext lesen. Bestanden heißt: letzte Zeile `ALLE BESTANDEN (n)`. Fehlschlag heißt: Zeile `FEHLGESCHLAGEN: <Testname> – <Meldung>`.

**Downloads:** Aufgaben 2, 6 und 8 laden Rohdaten herunter. Vor jedem Download Dateiname, Quelle und ungefähre Größe nennen und die Zustimmung des Nutzers einholen. Rohdaten kommen jeweils in einen eigenen leeren Ordner unter `daten/roh/`. Python-Skripte, die sie lesen, laufen mit `python3 -I`.

---

### Aufgabe 1: Gerüst, Testseite, Zweisprachigkeit

**Dateien:**
- Erstellen: `index.html`, `css/app.css`, `js/i18n.js`, `js/texte.js`, `js/app.js`, `tests/index.html`, `tests/pruefer.js`, `tests/i18n.test.js`, `.claude/launch.json`, `.gitignore`

**Schnittstellen:**
- Erzeugt:
  - `t(schluessel: string, werte?: object) => string` ersetzt `{name}`-Platzhalter. Fehlt der Schlüssel, wird der Schlüssel selbst zurückgegeben.
  - `aktuelleSprache() => 'de' | 'es'`
  - `setzeSprache(sprache: 'de' | 'es') => void` speichert, setzt `<html lang>`, ruft Abonnenten.
  - `beiSprachwechsel(fn: (sprache) => void) => () => void` (gibt Abmeldefunktion zurück).
  - `uebersetzeDom(wurzel: Element) => void` füllt alle Elemente mit `data-t="schluessel"`.
  - `TEXTE` mit gleichen Schlüsseln in `de` und `es`.
  - Testgerüst: `test(name, fn)`, `gleich(ist, soll)`, `nahe(ist, soll, toleranz)`, `wahr(bedingung, meldung)`.

- [ ] **Schritt 1:** `git init`, `.gitignore` mit `daten/roh/` und `.DS_Store`. `.claude/launch.json` mit Konfiguration `elnino` (`python3`, `["-m","http.server","8000"]`, Port 8000).
- [ ] **Schritt 2: Fehlschlagende Tests schreiben** in `tests/i18n.test.js`:
  - `Texte vollständig`: Schlüsselmengen von `TEXTE.de` und `TEXTE.es` sind gleich und kein Wert ist leer.
  - `Voreinstellung Deutsch`: ohne gespeicherten Wert gilt `aktuelleSprache() === 'de'`.
  - `Umschalten`: nach `setzeSprache('es')` liefert `t('reiter.simulation')` den spanischen Text und `document.documentElement.lang === 'es'`.
  - `Platzhalter`: `t('test.platzhalter', {n: 3})` enthält `3`.
  - `Fehlender Schlüssel`: `t('gibt.es.nicht') === 'gibt.es.nicht'`.
  - `Speicher gesperrt`: `localStorage.getItem` und `setItem` werden vorübergehend durch werfende Funktionen ersetzt, `setzeSprache('es')` wirft nicht und `aktuelleSprache() === 'es'`.
- [ ] **Schritt 3:** Testlauf. Erwartet: `FEHLGESCHLAGEN`, weil `i18n.js` fehlt.
- [ ] **Schritt 4:** `i18n.js`, `texte.js` (erste Schlüssel: Seitentitel, Reiter, Sprachschalter, `test.platzhalter`), `pruefer.js` und `tests/index.html` umsetzen. `index.html` erhält Kopfleiste mit Titel, Reitern „Simulation“ und „Echte Ereignisse“ und Sprachschalter DE/ES als segmentiertes Bedienelement. `app.css` legt Farbtoken für hell und dunkel an (neutrale Fläche, eine Akzentfarbe, Datenfarben als Token) sowie die Medienabfragen für `prefers-reduced-motion`, `prefers-reduced-transparency` und `prefers-contrast: more`.
- [ ] **Schritt 5:** Testlauf. Erwartet: `ALLE BESTANDEN`.
- [ ] **Schritt 6:** `http://localhost:8000/` öffnen, Sprache umschalten, neu laden. Erwartet: Spanisch bleibt erhalten, Reiter wechseln.
- [ ] **Schritt 7:** Commit `Gerüst, Testseite und Sprachumschaltung`.

### Aufgabe 2: Grunddaten, Kalibrierungsziele und Feder

**Dateien:**
- Erstellen: `daten/regionen.js`, `daten/kennzahlen.js`, `daten/QUELLEN.md`, `js/feder.js`, `tests/daten.test.js`, `tests/feder.test.js`

**Schnittstellen:**
- Erzeugt:
  - `REGIONEN: Array<{ id, land: 'PE'|'EC', einwohner, sstKlima: number[12] /* °C, Jan..Dez */, regenNormal: number[12] /* mm/Monat */, anteilFlussnaehe /* 0..1 */, abflussGrenze /* mm/Monat */ }>` mit `id` aus `tumbes, piura, lambayeque, la_libertad, el_oro, guayas, manabi`. Namen kommen aus `texte.js` (`region.<id>`).
  - `KENNZAHLEN: { [ereignis: '1997_98'|'2017'|'2023'|'2026']: { sstSpitze /* °C Abweichung Niño 1+2 */, regenPiuraJanApr /* mm */, betroffenePeru, quelle: string } }`. Für 2026 nur vorhandene Werte, Rest `null`.
  - `erzeugeFeder({ wert, ansprechzeit = 0.35 }) => { ziel(neu), schritt(dt) => wert, wert, geschwindigkeit, ruht }`. Kritisch gedämpft (Dämpfung 1,0), `ansprechzeit` in Sekunden. Ein neues Ziel übernimmt aktuellen Wert und aktuelle Geschwindigkeit.

- [ ] **Schritt 1:** Quellen recherchieren und in `daten/QUELLEN.md` festhalten: Einwohner (INEI, INEC), Normalregen je Region (SENAMHI/INAMHI-Klimanormalen oder CHIRPS-Mittel 1991–2020), Meerestemperatur-Klimatologie (NOAA OISST, Küstenpunkt je Region), Kennzahlen der Ereignisse (NOAA CPC Niño 1+2, SENAMHI, INDECI, SNGR). Orientierungswerte zur Plausibilitätsprüfung: Niño-1+2-Spitze 1997/98 etwa +4 bis +5 °C, 2017 etwa +2 bis +3 °C, 2023 etwa +2 bis +3 °C. Abweichungen davon in `QUELLEN.md` begründen.
- [ ] **Schritt 2: Fehlschlagende Tests schreiben:**
  - `daten.test.js`, `Regionen vollständig`: sieben Regionen, jede Reihe hat 12 endliche Werte, `einwohner > 0`, `0 < anteilFlussnaehe < 1`, `abflussGrenze > 0`.
  - `daten.test.js`, `Regenzeit sichtbar`: für `piura` ist die Summe Jan–Apr größer als die Summe Jun–Sep.
  - `daten.test.js`, `Kennzahlen vorhanden`: für `1997_98`, `2017`, `2023` sind `sstSpitze`, `regenPiuraJanApr` und `betroffenePeru` Zahlen, und jede Kennzahl hat eine nicht leere `quelle`.
  - `feder.test.js`, `Erreicht Ziel`: von 0 auf Ziel 1, nach 2 s in Schritten zu 1/60 s gilt `nahe(wert, 1, 0.001)` und `ruht`.
  - `feder.test.js`, `Kein Überschwingen`: auf dem Weg von 0 nach 1 ist kein Wert größer als 1.
  - `feder.test.js`, `Unterbrechung ohne Sprung`: nach 0,1 s neues Ziel −1. Der nächste Wert unterscheidet sich vom vorigen um weniger als 0,05.
- [ ] **Schritt 3:** Testlauf. Erwartet: `FEHLGESCHLAGEN`.
- [ ] **Schritt 4:** Daten und `feder.js` umsetzen. Feder als analytische Lösung des kritisch gedämpften Oszillators mit `ω = 2π / ansprechzeit`.
- [ ] **Schritt 5:** Testlauf. Erwartet: `ALLE BESTANDEN`.
- [ ] **Schritt 6:** Commit `Grunddaten, Kalibrierungsziele und Feder`.

### Aufgabe 3: Rechenmodell

**Dateien:**
- Erstellen: `js/modell.js`, `tests/modell.test.js`

**Schnittstellen:**
- Verwendet: `REGIONEN` aus Aufgabe 2.
- Erzeugt:
  - `ZEITFENSTER`: 18 Monate von Juni Jahr 0 bis November Jahr 1. Index 0 = Juni.
  - `simuliere(param, regionen = REGIONEN) => Ergebnis`
  - `param = { pazifik: 0..1, kueste: 0..1, dauer: 0..18, beginn: 0..11 /* Index im Fenster, 0 = Juni J0 */, vorsorge: 'gering'|'mittel'|'hoch', flussnaehe: number|null /* null = Regionswert */, impulse: Array<{ monat: index, regenMm: number }> }`
  - `Ergebnis = { monate: number[18] /* Kalendermonat 0..11 */, sstAnomalie: number[18] /* °C, Küste */, regionen: { [id]: { sst, regen, abfluss, ueberflutung /* 0..1 */, betroffene, obdachlose, strassen /* 0..1 */, ernte /* 0..1 */, dengue /* Fälle */ } /* je number[18] */ }, summen: { betroffene, obdachlose, dengue, regenPiuraJanApr } }`

**Rechenweg** (Startwerte, Feinabgleich in Aufgabe 4):

```
huelle(t)      = 0..1, Anstieg über 2 Monate ab beginn, Plateau, Abklingen über 2 Monate nach beginn+dauer
sstAnomalie(t) = 4.0 · pazifik · huelle(t − 2) + 3.0 · kueste · huelle(t)
sst(r,t)       = sstKlima[r][kalendermonat] + sstAnomalie(t)
saison(m)      = 1.0 für Jan–Apr, 0.5 für Dez und Mai, sonst 0.15
regen(r,t)     = regenNormal[r][m] + 150 · max(0, sst − 26)^1.5 · saison(m) + Impulse
speicher(t)    = 0.5 · speicher(t−1) + regen(t)
abfluss(r,t)   = regen · min(0.9, 0.2 + speicher/1000) + 0.3 · abfluss(t−1)
grenze         = abflussGrenze[r] · {gering 0.7, mittel 1.0, hoch 1.5}
ueberflutung   = 1 − exp(−max(0, abfluss − grenze) / grenze)
betroffene     = einwohner · flussnaehe · ueberflutung
obdachlose     = betroffene · {gering 0.35, mittel 0.25, hoch 0.15}
strassen       = ueberflutung, ernte = 0.6 · ueberflutung
dengue(t)      = einwohner · 0.002 · min(1, Regenüberschuss der Monate t−1 und t−2 / 300) · (sst > 24 ? 1 : 0.3)
summen         = Betroffene/Obdachlose als Höchstwert je Region über die Zeit, dann über Regionen summiert. Dengue als Summe über Zeit und Regionen.
                 regenPiuraJanApr = Piura-Regen der Fensterindizes 7–10 (Januar bis April Jahr 1).
```

- [ ] **Schritt 1: Fehlschlagende Tests schreiben** in `tests/modell.test.js`:
  - `Normaljahr ruhig`: `pazifik 0, kueste 0` ergibt `summen.betroffene < 0.01 · Summe der Einwohner` und Piura-Jahresregen innerhalb ±10 % der Klimanormalen.
  - `Küste wirkt`: `kueste 0.8` ergibt mehr Piura-Regen als `kueste 0.2` (sonst gleich).
  - `Vorsorge wirkt`: `vorsorge 'hoch'` ergibt weniger `summen.betroffene` als `'gering'`.
  - `Regenzeit zählt`: Ereignis mit `dauer 4` und Beginn September ergibt weniger als die Hälfte der `summen.betroffene` desselben Ereignisses mit Beginn Dezember.
  - `Pazifik später als Küste`: Spitze von `sstAnomalie` bei nur `pazifik 1` liegt mindestens 1 Monat später als bei nur `kueste 1`.
  - `Impuls wirkt`: `impulse [{monat: 9, regenMm: 300}]` erhöht den Regen im Monat 9 in allen Regionen um 300 mm.
  - `Grenzfälle`: für `dauer 0`, für alle Werte 0 und für `pazifik 1, kueste 1, dauer 18, vorsorge 'gering', flussnaehe 1` sind alle Werte endlich und nicht negativ, `0 ≤ ueberflutung ≤ 1`.
- [ ] **Schritt 2:** Testlauf. Erwartet: `FEHLGESCHLAGEN`.
- [ ] **Schritt 3:** `modell.js` nach obigem Rechenweg umsetzen. Keine DOM-Zugriffe.
- [ ] **Schritt 4:** Testlauf. Erwartet: `ALLE BESTANDEN`.
- [ ] **Schritt 5:** Commit `Rechenmodell der Wirkungskette`.

### Aufgabe 4: Szenarien, Abgleich und Spannen

**Dateien:**
- Erstellen: `js/szenarien.js`, `js/spannen.js`, `tests/szenarien.test.js`, `tests/spannen.test.js`
- Ändern: `js/modell.js` (nur Faktoren des Rechenwegs)

**Schnittstellen:**
- Verwendet: `simuliere`, `KENNZAHLEN`.
- Erzeugt:
  - `SZENARIEN: Array<{ id: 'normal'|'1997_98'|'2017'|'2023'|'2026', param }>`. Nur `2023` hat `impulse` (Yaku, März Jahr 1).
  - `wendeSzenarioAn(id) => param` liefert eine Kopie.
  - `aendereRegler(param, schluessel, wert) => param` liefert eine Kopie und behält `impulse`.
  - `zuSpanne(wert) => [unten, oben]` mit `unten ≈ wert/2`, `oben ≈ wert·2`, beide auf zwei geltende Stellen gerundet. `zuSpanne(0)` ist `[0, 0]`.
  - `formatiereSpanne([u, o], sprache) => string`, z. B. `100.000 – 300.000` (de) bzw. `100 000 – 300 000` (es), über `Intl.NumberFormat`.

- [ ] **Schritt 1: Fehlschlagende Tests schreiben:**
  - `szenarien.test.js`, `Abgleich 1997/98, 2017, 2023`: je Szenario gilt `|max(sstAnomalie) − sstSpitze| ≤ 1 °C`, `summen.regenPiuraJanApr` liegt zwischen der Hälfte und dem Doppelten von `regenPiuraJanApr`, Summe der `betroffene` der peruanischen Regionen liegt zwischen einem Drittel und dem Dreifachen von `betroffenePeru`.
  - `szenarien.test.js`, `2017 ist Küste`: im Szenario `2017` gilt `kueste > pazifik`.
  - `szenarien.test.js`, `Impuls bleibt beim Drehen`: `aendereRegler(wendeSzenarioAn('2023'), 'vorsorge', 'hoch').impulse.length === 1`.
  - `szenarien.test.js`, `Impuls weg nach Wechsel`: `wendeSzenarioAn('1997_98').impulse.length === 0`.
  - `spannen.test.js`, `Spanne`: `zuSpanne(200000)` ergibt `[100000, 400000]`. `zuSpanne(0)` ergibt `[0, 0]`. `formatiereSpanne` liefert für `de` einen Punkt als Tausendertrenner.
- [ ] **Schritt 2:** Testlauf. Erwartet: `FEHLGESCHLAGEN`.
- [ ] **Schritt 3:** `spannen.js` und `szenarien.js` umsetzen. Szenario-Parameter und Faktoren in `modell.js` so abgleichen, dass die Tests bestehen. Jede geänderte Konstante in `daten/QUELLEN.md` unter „Abgleich“ mit altem und neuem Wert notieren.
- [ ] **Schritt 4:** Testlauf. Erwartet: `ALLE BESTANDEN`, auch alle Tests aus Aufgabe 3.
- [ ] **Schritt 5:** Commit `Szenarien, Abgleich und Spannen`.

### Aufgabe 5: Simulationsansicht – Regler, Kette, Zeitverläufe

**Dateien:**
- Erstellen: `js/ui/regler.js`, `js/ui/kette.js`, `js/ui/diagramme.js`
- Ändern: `index.html`, `css/app.css`, `js/app.js`, `js/texte.js`

**Schnittstellen:**
- Verwendet: `simuliere`, `SZENARIEN`, `wendeSzenarioAn`, `aendereRegler`, `zuSpanne`, `formatiereSpanne`, `erzeugeFeder`, `t`, `beiSprachwechsel`.
- Erzeugt (jedes UI-Modul gleich aufgebaut):
  - `erzeugeRegler(wurzel, { beiAenderung(param) }) => { setze(param) }`
  - `erzeugeKette(wurzel) => { zeige(ergebnis, monatIndex, regionId) }`
  - `erzeugeDiagramme(wurzel) => { zeige(ergebnis, regionId), markiere(monatIndex) }`
  - Zustand in `app.js`: `{ param, szenarioId, regionId = 'piura', monatIndex, ansicht }`.

- [ ] **Schritt 1:** Reglerleiste als durchscheinende Schicht links (unter 768 px oben als einklappbarer Bereich): Szenario-Auswahl, fünf Regler (Pazifik, Küste, Dauer, Beginn, Vorsorge), aufklappbar der sechste (Bevölkerung in Flussnähe). Jeder Regler mit konkreter Beschriftung, aktuellem Wert und Satz „Was bedeutet das?“ aus `texte.js`. Aktualisierung bei `input`, nicht erst bei `change`.
- [ ] **Schritt 2:** Wirkungskette als fünf Glieder (Wind, Meer, Regen, Flüsse, Menschen) mit Pfeilen. Jedes Glied zeigt seinen Wert für die gewählte Region und den gewählten Monat. „Menschen“ zeigt Spannen. Werte gleiten über `erzeugeFeder`.
- [ ] **Schritt 3:** Zeitverläufe mit D3: Meerestemperatur-Abweichung, Regen mit Normalwert als Vergleichslinie, Betroffene. Regenzeit Jan–Apr als ruhig getönter Hintergrund. Region wählbar.
- [ ] **Schritt 4:** Szenario-Wechsel lässt die Regler sichtbar zu den neuen Werten gleiten (Feder). Hinweistext bei Szenario `2023` zum Zyklon.
- [ ] **Schritt 5:** Alle neuen Texte in `de` und `es`. Testlauf, erwartet `ALLE BESTANDEN` (Vollständigkeit der Texte).
- [ ] **Schritt 6: Sichtprüfung** im Browser-Fenster: Desktop hell und dunkel, 375 px in Deutsch und Spanisch. Erwartet: Regler bewegen ändert Kette und Kurven sofort, keine abgeschnittenen Beschriftungen, kein horizontales Scrollen. Gegen die Liste „Was vermieden wird“ im Entwurf prüfen.
- [ ] **Schritt 7:** Commit `Simulationsansicht mit Reglern, Kette und Zeitverläufen`.

### Aufgabe 6: Karte

**Dateien:**
- Erstellen: `daten/karte.js`, `skripte/karte_aufbereiten.py`, `js/ui/karte.js`, `tests/karte.test.js`
- Ändern: `index.html`, `css/app.css`, `js/app.js`, `daten/QUELLEN.md`

**Schnittstellen:**
- Erzeugt:
  - `KARTE: { type: 'FeatureCollection', features: [...] }` mit `properties.id` gleich den `REGIONEN`-ids, dazu Umrisse der Nachbarflächen (übriges Peru und Ecuador, ohne id) und eine Fläche „Meer vor der Küste“ mit `properties.id = 'meer'`.
  - `erzeugeKarte(wurzel, { beiRegionWahl(id) }) => { zeige(ergebnis, monatIndex, ebene: 'regen'|'ueberflutung') }`

- [ ] **Schritt 1:** Natural Earth Admin-1 (1:10m, gemeinfrei) herunterladen (Zustimmung einholen), mit `skripte/karte_aufbereiten.py` auf die sieben Regionen und Nachbarflächen zuschneiden, Koordinaten auf 3 Nachkommastellen runden und vereinfachen. Ziel: `daten/karte.js` unter 150 KB.
- [ ] **Schritt 2: Fehlschlagender Test** `karte.test.js`, `Karte passt zu Regionen`: jede `REGIONEN`-id kommt genau einmal in `KARTE` vor, `meer` kommt genau einmal vor.
- [ ] **Schritt 3:** Testlauf. Erwartet: `FEHLGESCHLAGEN`.
- [ ] **Schritt 4:** Karte mit `d3.geoMercator().fitSize` als SVG zeichnen. Meer gefärbt nach `sstAnomalie` (Blau-Weiß-Rot), Regionen nach gewählter Ebene. Klick auf eine Region wählt sie für Kette und Diagramme. Farbskala mit kurzer Legende.
- [ ] **Schritt 5:** Testlauf. Erwartet: `ALLE BESTANDEN`.
- [ ] **Schritt 6:** Sichtprüfung hell, dunkel, 375 px. Commit `Karte Nordperu und Ecuador`.

### Aufgabe 7: Abspielen, Erklärungen, Lage 2026 – erste Veröffentlichung

**Dateien:**
- Ändern: `index.html`, `css/app.css`, `js/app.js`, `js/texte.js`, `js/ui/diagramme.js`

- [ ] **Schritt 1:** Knopf „Abspielen“: Monat für Monat durch das Zeitfenster, etwa 0,8 s je Monat. Ein Monatsmarker wandert durch die Zeitverläufe, Karte und Kette folgen. Ein Zeitregler unter den Diagrammen erlaubt freies Ziehen. Regler bleiben während des Abspielens bedienbar.
- [ ] **Schritt 2:** Abschnitt „So rechnet das Modell“: je Glied der Kette ein kurzer Absatz, Fachbegriffe (Auftriebswasser, Humboldtstrom, Niño 1+2, Thermokline) aufklappbar erklärt. Deutlicher Hinweis, dass das Modell Größenordnungen zeigt und keine Vorhersage ist.
- [ ] **Schritt 3:** Kasten „El Niño im Dezember 2026“ mit Stand laut ENFEN-Bulletin vom 13.11.2026 und Quelle. Nachrangig platziert.
- [ ] **Schritt 4:** Alle Texte in `de` und `es`. Testlauf, erwartet `ALLE BESTANDEN`.
- [ ] **Schritt 5: Sichtprüfung:** Während des Abspielens Regler ziehen. Erwartet: keine Sprünge. Mit `prefers-reduced-motion` (Browser-Emulation): nur Überblenden.
- [ ] **Schritt 6:** Commit `Abspielen, Erklärungen und Lage 2026`.
- [ ] **Schritt 7:** Als Artifact veröffentlichen (alle Dateien außer `tests/`, `skripte/`, `daten/roh/`, `docs/`) und den Link dem Nutzer geben.

### Aufgabe 8: Ansicht „Echte Ereignisse“

**Dateien:**
- Erstellen: `daten/messreihen.js`, `skripte/messreihen_aufbereiten.py`, `js/ui/ereignisse.js`, `tests/messreihen.test.js`
- Ändern: `index.html`, `js/app.js`, `js/texte.js`, `daten/QUELLEN.md`

**Schnittstellen:**
- Erzeugt:
  - `MESSREIHEN: { [ereignis]: { monate: string[] /* 'YYYY-MM' */, sstAnomalie: (number|null)[], regenPiura: (number|null)[], folgen: { betroffene, obdachlose, haeuser, bruecken, tote, dengue, land: 'PE'|'EC'|'PE+EC' } /* Werte number|null */, quellen: string[] } }` für `1997_98`, `2017`, `2023`, `2026`. Zeitraum je Ereignis wie `ZEITFENSTER`.
  - `erzeugeEreignisse(wurzel) => { zeige(ereignisId) }`

- [ ] **Schritt 1:** Rohdaten herunterladen (Zustimmung einholen): NOAA CPC monatliche Niño-1+2-Anomalien, Regen Piura (SENAMHI-Station oder CHIRPS-Monatswerte am Punkt Piura), Folgen aus INDECI- und SNGR-Berichten. Mit `skripte/messreihen_aufbereiten.py` in `daten/messreihen.js` überführen. Aufbereitung in `QUELLEN.md` beschreiben.
- [ ] **Schritt 2: Fehlschlagende Tests** `messreihen.test.js`:
  - `Messreihen passen`: je Ereignis gleiche Länge von `monate`, `sstAnomalie`, `regenPiura`, und jede Reihe hat mindestens eine Quelle.
  - `2026 endet bei Messung`: alle Einträge von `2026` nach dem letzten verfügbaren Monat sind `null`.
  - `Kennzahlen stimmen überein`: das Maximum von `sstAnomalie` je Ereignis weicht höchstens 0,5 °C von `KENNZAHLEN[ereignis].sstSpitze` ab.
- [ ] **Schritt 3:** Testlauf. Erwartet: `FEHLGESCHLAGEN`.
- [ ] **Schritt 4:** Ansicht umsetzen: Ereignis-Auswahl, Messkurven als durchgezogene Linie, Modellkurve des passenden Szenarios daneben. Bei 2026 endet die Messkurve beim letzten Messmonat und die Modellkurve läuft gestrichelt weiter mit Beschriftung „Veranschaulichung, keine Vorhersage“. Folgen als Tabelle mit gemessenen Zahlen (inklusive Todesfälle) neben den Modellspannen (ohne Todesfälle). Quellen direkt unter den Daten.
- [ ] **Schritt 5:** Texte in `de` und `es`. Testlauf, erwartet `ALLE BESTANDEN`.
- [ ] **Schritt 6:** Sichtprüfung hell, dunkel, 375 px. Commit `Ansicht echte Ereignisse`.

### Aufgabe 9: Abschlussprüfung und Veröffentlichung

**Dateien:**
- Ändern: nach Befund

- [ ] **Schritt 1:** Spanische Texte vollständig lesen: sachlich, regional üblich (Begriffe wie „huaico“, „damnificados“, „Niño Costero“ wie in Peru gebräuchlich).
- [ ] **Schritt 2:** Prüfschwerpunkte 1 bis 5 der Reihe nach im Browser nachstellen. Erwartet jeweils das dort beschriebene Verhalten.
- [ ] **Schritt 3:** Zugänglichkeit: Regler per Tastatur bedienbar, sichtbarer Fokus, Kontrast der Texte mindestens 4,5:1, Diagramme mit Textalternative.
- [ ] **Schritt 4:** Testlauf, erwartet `ALLE BESTANDEN`. Commit `Abschlussprüfung`.
- [ ] **Schritt 5:** Artifact aus Aufgabe 7 mit allen Dateien aktualisieren (gleiche Adresse) und Link dem Nutzer geben.
