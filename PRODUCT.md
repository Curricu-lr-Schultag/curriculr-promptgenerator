# Curricu:lr Promptgenerator – Produktbeschreibung

## Steckbrief
| | |
|---|---|
| Zweck | Gut strukturierte KI-Aufträge für Unterricht und Schule: zuerst für Lehrkräfte, daneben für die Schulentwicklung |
| Zielgruppe | 1. Lehrkräfte (Planung, Prüfungen, Material, Klassenorganisation) · 2. Schulleitung, Steuergruppe, Fach- und Jahrgangsteams |
| Datenklasse | 0 |
| Dichte | Planungsansicht |
| Technik | statische Seite |
| Läuft auf | GitHub Pages |
| Status | Erprobung (< 1.0) |

## Bereiche
| Bereich | Seite | Inhalt |
|---|---|---|
| Unterricht und Prüfungen (zuerst) | `index.html` | Aufträge für Unterrichtsstunde, Unterrichtsreihe, Klassenarbeit oder Lernkontrolle (Sek I), Klausur (Sek II), Erwartungshorizont. Später Material und Differenzierung, Klasse und Eltern. |
| Schulentwicklung | `schulentwicklung.html` | Bisheriges Formular mit 21 Handlungsfeldern. |

Stand der Umsetzung und Planung: `docs/plans/2026-12-15-lehrkraefte-bereich.md`.

## Fachliche Grundlage
- Gesamtschule in NRW: Sekundarstufe I (Jg. 5–10, Grund- und Erweiterungskurse, Wahlpflichtbereich) und gymnasiale Oberstufe (EF, Q1, Q2, Grund- und Leistungskurse).
- Das Tool nennt Vorgaben (APO-S I, APO-GOSt, Kernlehrpläne) als Orientierung mit Quelle und Stand. Verbindlich sind die amtlichen Texte und die Beschlüsse der Fachkonferenz.
- Die neue APO-GOSt gilt ab 01.08.2027. Bis dahin gilt die Fassung vom 01.08.2025.

## Datenschutz
- Datenklasse 0: keine personenbezogenen Daten. Die Lerngruppe wird nur allgemein beschrieben.
- Im Formular und in den Prompts stehen keine Namen, Einzelnoten oder Förderdiagnosen. Der Prompt-Text weist die KI darauf hin.
- Nicht gebaut werden individuelle Zeugnisbemerkungen und Gespräche zu einzelnen Lernenden (Datenklasse 2/3).

## Nicht-Ziele
- Keine Verbindung zu KI-Diensten. Die Lehrkraft fügt den Text selbst ein.
- Kein Speichern von Eingaben.
- Kein Ersatz für Kernlehrplan, Fachkonferenzbeschlüsse oder rechtliche Prüfung.

## Abweichungen vom Guide (mit Begründung)
| Regel | Stand | Begründung |
|---|---|---|
| TypeScript, ESLint, Prettier | nicht vorhanden | kleines Projekt ohne Zusatzprogramme |
| Einführungstour | fehlt | offen |
| Druckfuß mit Datum auf Hilfe und Datenschutz | nur Version | Seiten ohne JavaScript |
| Oberflächentests mit Testing Library und axe | fehlen | offen |
| Nach `main` nur per Pull Request | einmal übergangen | Die erste Fassung wurde direkt als `main` veröffentlicht, um keine persönlichen Kontodaten zu zeigen. Spätere Änderungen laufen über Pull Requests. |
