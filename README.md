# Curricu:lr Promptgenerator

Stellt strukturierte Aufträge an KI-Dienste für Unterricht, Prüfungen und Schulentwicklung an Gesamtschulen in NRW zusammen.

![Lizenz](https://img.shields.io/badge/Lizenz-MPL--2.0-blue)

![Formular und Promptvorschau](docs/anleitung/bilder/promptgenerator.png)

## Funktionen
- Unterricht und Prüfungen: Stunde, Reihe, Klassenarbeit (Sek I), Klausur (Sek II) und Erwartungshorizont mit Fachbausteinen für Chemie und Geschichte
- Orientierungshinweise zu APO-S I und APO-GOSt mit Quelle und Stand
- Schulentwicklung: 21 Handlungsfelder in sechs Bereichen mit passenden Beispielen
- Feste Qualitätsregeln in jedem Prompt, zum Beispiel getrennte Befunde und Hypothesen oder „Bitte prüfen“-Liste
- Vorschau direkt bearbeiten, kopieren oder drucken
- Speichert und überträgt keine Eingaben

## Für wen?
Lehrkräfte der Sekundarstufen I und II. Daneben Schulleitung, Steuergruppe, Fach- und Jahrgangsteams.

## Installation
Keine Installation nötig. Als Website öffnet das Werkzeug über das Curricu:lr Federmäppchen.

## Datenschutz
**Datenklasse 0.** Keine personenbezogenen Daten eingeben. Einzelheiten: [DATENSCHUTZ.md](DATENSCHUTZ.md).

## Hilfe
[Kurzanleitung](docs/anleitung/kurzanleitung.md), [Anleitung Unterricht und Prüfungen](docs/anleitung/unterricht.md) oder der Knopf **Hilfe**. Sicherheitslücken: [SECURITY.md](SECURITY.md).

## Entwicklung
Keine Zusatzprogramme nötig. `npm test` vergleicht die erzeugten Prompts mit dem Referenzstand und prüft die Seiten. Die Planung steht in `docs/plans/`.
Alles Veröffentlichte liegt in `site/`.

## Lizenz
Quellcode: [Mozilla Public License 2.0](LICENSE). Anleitungen und Bilder: CC BY 4.0.
Die Wortmarke Curricu:lr und das Logo sind von der Lizenz ausgenommen.
Fremde Bestandteile stehen in [THIRD_PARTY.md](THIRD_PARTY.md).

---
Teil der Curricu:lr-Familie
