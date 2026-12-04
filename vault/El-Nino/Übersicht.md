---
title: El Niño – Übersicht
date: 2026-12-04
source: claude-chat
area: [klima, softwareentwicklung]
project: El-Nino
tags: [Lernprojekt, El-Niño, Peru, Ecuador, Simulation, Klima]
status: aktiv
---

# El Niño in Peru und Ecuador

Lernprojekt: Wie entsteht El Niño, und warum bringt er der Küste von
Peru und Ecuador so viel Regen? Ergebnis ist ein interaktiver Simulator
mit Fokus auf Regen, Überschwemmungen und Menschen.

Repository `~/ClaudeProjekte/el-niño`, auf GitHub
[MichaelKnight1977/el-nino](https://github.com/MichaelKnight1977/el-nino) (privat).
Alle Dateien in diesem Vault-Ordner sind Symlinks auf das Repository und damit immer auf
dem lokalen Stand. Veröffentlichte Fassung als privates Artefakt:
https://claude.ai/artifact/Pg8PvWxThggEvGznXv6XDy

- [[El-Nino/Umsetzungsplan|Umsetzungsplan]] – Entwurf und Bauplan
- [[El-Nino/STATUS|Projektstatus]] – nächste Schritte
- [[El-Nino/README|README]] – Start, Aufbau, Stand, Letzte Änderungen
- [[El-Nino/CLAUDE|Regeln]] – Regeln für die Arbeit am Repository
- [[El-Nino/IDEEN|Ideen]] – Ideen-Eingang, fehlende Messwerte
- [[El-Nino/docs/Formeln|Formeln des Modells]] – alle Gleichungen mit Werten und Links
- [[El-Nino/QUELLEN|Quellen und Abgleich]] – Datenquellen, Modellannahmen, Vergleich Modell gegen Messung

## Ziel

1. **Verstehen**: Wie hängen Wind, Meerestemperatur, Regen, Flüsse und
   Folgen für Menschen zusammen? Was unterscheidet den großen
   pazifikweiten El Niño (1997/98) vom Küsten-Niño (2017)?
2. **Ausprobieren**: Was wäre passiert, wenn ein Ereignis stärker,
   früher oder später gekommen wäre, oder wenn die Vorsorge besser
   gewesen wäre?
3. **Einordnen**: Wo steht der El Niño 2026/27 im Vergleich zu 1997/98,
   2017 und 2023, und wie könnte er weitergehen?

## Rahmen

- Statische Webseite ohne Build-Schritt, D3 für Karte und Diagramme.
- Sieben Regionen: Tumbes, Piura, Lambayeque, La Libertad (Peru), El Oro,
  Guayas, Manabí (Ecuador).
- Zeitfenster 18 Monate, Juni bis November des Folgejahres.
- Daten: NOAA (Niño 1+2), SENAMHI, ENFEN, INDECI, INAMHI, SNGR,
  Fachliteratur. Jede Zahl mit Quelle in `daten/QUELLEN.md`.
- Das Modell zeigt Größenordnungen, keine Vorhersage.

## Was man in der App lernen kann

- **Verzögerung**: Ein pazifikweiter El Niño erreicht die Küste erst
  nach etwa zwei Monaten, ein Küsten-Niño sofort.
- **Zeitpunkt**: Regen fällt nur, wenn das Meer über etwa 24 °C warm
  ist. Dieselbe Erwärmung bringt im Januar bis April Starkregen, im Juli
  kaum etwas (Regler „Zeitpunkt“ bei 2017).
- **Regionen**: Tumbes und Piura trifft es am härtesten, weiter südlich
  braucht es mehr Erwärmung.
- **Menschen**: Vorsorge und Wohnort in Flussnähe verändern die Folgen
  stärker als kleine Unterschiede im Wetter.

## Offene Punkte

- Siehe [[El-Nino/STATUS|Projektstatus]] und [[El-Nino/IDEEN|Ideen]].

## Verwandte Notizen

- [[RAG-Learn/Übersicht|RAG-Learn]]
- [[Code-Lokal/Übersicht|Code-Lokal]] – Vorlage für Aufbau von Repository und Vault-Ordner
