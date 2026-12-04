# Regeln für dieses Repository

## 1. Sprache und Texte

- Oberfläche zweisprachig: Deutsch und Spanisch. Alle Texte stehen in
  `js/texte.js`, beide Sprachen mit denselben Schlüsseln (ein Test prüft
  das).
- Spanisch nutzt den Punkt als Dezimaltrenner, Deutsch das Komma (ein
  Test prüft das).
- Projektunterlagen (README, STATUS, IDEEN, `docs/`, `daten/QUELLEN.md`)
  nur auf Deutsch.
- Keine Semikolons in Texten und Unterlagen. Keine Füllwörter.
- Keine personenbezogenen Daten. Öffentlich genannte Autoren von Quellen
  sind erlaubt.

## 2. Ablage

- Statische Seite ohne Build-Schritt, ES-Module, D3 7.9.0 als globale
  Variable vom CDN.
- Rohdaten unter `daten/roh/` (in `.gitignore`). Aufbereitete Daten als
  JS-Module unter `daten/`, erzeugt mit den Skripten unter `skripte/`
  (Python mit `-I` aufrufen).
- Jede Zahl aus einer Quelle bekommt einen Eintrag in `daten/QUELLEN.md`
  mit Abrufdatum.

## 3. Modell

- Faktoren stehen in `FAKTOREN` in `js/modell.js`, regionale Werte in
  `daten/regionen.js`. Nach Änderungen neu kalibrieren
  (`skripte/kalibrieren.js`) und den Abschnitt „Abgleich“ in
  `daten/QUELLEN.md` nachführen.
- Gemessene Ereignisse (1997/98, 2017, 2023) werden von der gemessenen
  Niño-1+2-Abweichung angetrieben, das Normaljahr von den freien
  Reglern. 2026 nutzt die Messung bis November, danach einen der drei
  Verläufe in `daten/varianten2026.js`.
- Formeln stehen zweimal: `js/formeln.js` (Ansicht „Formeln“, Werte live
  aus dem Modell) und `docs/Formeln.md` (Vault, Werte von Hand). Bei
  Änderungen am Modell beide nachführen.

## 4. Gestaltung

- Ruhig und klar, nach Apples Gestaltungsregeln, nicht nach
  KI-Baukasten. Farben nur über die Token in `css/app.css`, hell und
  dunkel.
- Nach sichtbaren Änderungen im Browser prüfen: Desktop, Tablet,
  Handy (375 px), hell und dunkel, Deutsch und Spanisch.

## 5. Tests und Ablauf

- Tests: `sh tests/lauf.sh` (JavaScriptCore, kein Node). Neue Funktionen
  zuerst mit Test.
- Server: `python3 -m http.server 8000`.
- Nach jeder Änderung: Tests grün, Zeile in „Letzte Änderungen“ der
  README, STATUS.md nachführen, Commit auf `main`.

## 6. Vault

Der Vault-Ordner `v-research/01-Projects/El-Nino/` enthält nur Symlinks
auf dieses Repository: `Übersicht.md` und `Umsetzungsplan.md` (aus
`vault/El-Nino/`), `README.md`, `STATUS.md`, `IDEEN.md`, `CLAUDE.md`,
`docs/` und `QUELLEN.md` (aus `daten/`). Einrichten auf einem anderen
Rechner:

```bash
bash vault/symlinks_anlegen.sh . El-Nino CLAUDE.md daten/QUELLEN.md vault/El-Nino/Umsetzungsplan.md
```

Obsidian kann diese Dateien ändern. Vor einem Commit `git diff` prüfen.
