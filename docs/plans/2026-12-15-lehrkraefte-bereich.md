# Plan: Bereich „Unterricht und Prüfungen" für Lehrkräfte

Stand: 15.12.2026 · Zweig `feat/unterrichtsplanung` · Status: **Entwurf, wartet auf Freigabe**

## 1. Ziel und Anlass
Der Promptgenerator entstand aus einer Fortbildung als Testprodukt für die Schulentwicklung. Er soll künftig
**zuerst** Lehrkräfte bedienen und dazu Prompt-Generatoren und Beispiele für den Unterrichtsalltag bieten:
Unterrichtsplanung, Prüfungen, Material, Klassenorganisation. Die Schulleitung bleibt als zweiter Bereich erhalten.

Kriterium für Erfolg: Eine Lehrkraft hat in unter zwei Minuten einen brauchbaren, fachlich passenden
Prompt für ihre Gesamtschule kopiert, ohne etwas über Prompting zu wissen.

**Nicht-Ziele**
- Keine Verbindung zu KI-Diensten, nichts speichern (bleibt wie bisher).
- Keine Schülerdaten, keine Förderdiagnosen, keine individuellen Zeugnistexte (Datenklasse 0 bleibt).
- Keine Prüfungs- oder Lehrplantexte im Tool. Es verweist die KI auf die Vorgaben, es ersetzt sie nicht.
- Keine rechtsverbindlichen Zahlen. Nur Orientierung mit Quelle und Stand.

## 2. Recherche-Ergebnisse (Stand 15.12.2026)
Gelesen = Text wörtlich geprüft. „Unsicher" = aus Suchtreffer oder Zusammenfassung, vor Veröffentlichung am Original prüfen.

### 2.1 Sekundarstufe I (APO-S I, VV zu § 6)
| Befund | Status |
|---|---|
| Tabelle 4 (Gesamtschule) kennt Klassenarbeiten nur für **Deutsch, Englisch, Mathematik, Wahlpflichtunterricht** (inkl. 2. Fremdsprache). | gelesen |
| Klasse 5/6: je 6 Arbeiten, bis 1 Std. · Kl. 7: D 5–6 (1–2 Std.), E/M 5–6 (1 Std.), WP 4–6 (bis 1) · Kl. 8: 4–5 · Kl. 9: D 4–5 (2–3 Std.), E/M 4–5 (1–2), WP 4–5 (1–2) · Kl. 10: D 3–5 (2–3), E 3–5 (1–2), M 3–5 (2), WP 4–5 (1–2) | gelesen, Zahlen am PDF gegenprüfen |
| Die Fachkonferenz entscheidet innerhalb der Bandbreiten. | gelesen |
| Für Geschichte/Gesellschaftslehre, Chemie/Naturwissenschaften, Kunst, Musik, Religion, Sport nennt die Tabelle **keine** Klassenarbeiten. Ob es dort schriftliche Arbeiten gibt (und wie sie heißen), regelt die Schule. | gelesen, Folgerung offen |
| Eine Arbeit pro Fach und Schuljahr darf durch eine andere Leistungsüberprüfung ersetzt werden; Englisch im letzten Schuljahr mündlich; Kl. 10, 2. Halbjahr: mindestens eine echte Klassenarbeit in D/E/M (ZP 10). | gelesen |
| Klassenarbeiten: gleichmäßig auf Halbjahre verteilen, rechtzeitig ankündigen, binnen drei Wochen korrigieren, zurückgeben, besprechen, vorher keine neue im selben Fach. | gelesen |
| Täuschung (§ 6 Abs. 7), Nachholen (Abs. 5) | gelesen |
| Pro Woche zulässige Arbeiten: Runderlass BASS 12-63 Nr. 3 | nicht gelesen |

### 2.2 Gymnasiale Oberstufe (APO-GOSt)
Gültig bis 31.07.2027: Fassung vom 01.08.2025. Neue Verordnung vom 16.07.2026 (GV. NRW. S. 457) tritt am **01.08.2027** in Kraft.
Ihr Inhalt wurde nicht gelesen. Die Pressemitteilung vom 24.04.2026 (Entwurfsstand) nennt: EF-Klausuren 90 Min.; Q1 GK 90 / LK 135 Min.;
Q2 GK 135 / LK 180 Min.; neues Format (GKL) ersetzt in drei Fächern je eine Klausur; fünftes Abiturfach; KI bei GKL zulässig, wenn gekennzeichnet.

| Befund (aktuelle Fassung) | Status |
|---|---|
| EF: Deutsch, Mathematik, Fremdsprachen je Halbjahr 2 Klausuren; gesellschafts- und naturwissenschaftliches Fach 1–2. Dauer 90 Min. | gelesen |
| Q-Phase: in beiden Leistungskursen und mindestens zwei Grundkursen je zwei Klausuren in den ersten drei Halbjahren; im letzten Halbjahr eine Klausur in den Abiturfächern 1–3. | gelesen |
| Dauer Q-Phase (VV-Tabelle 2018): GK 1./2. Hj. 90–135 Min., 3. Hj. 135–180; LK 1./2. Hj. 135–180, 3. Hj. 225. | **unsicher** (Tabelle schlecht lesbar) |
| Höchstens drei Klausuren pro Woche, eine pro Tag. | gelesen |
| Eine Klausur wird durch eine Facharbeit ersetzt (Schule legt fest); entfällt bei Projektkurs. | gelesen |
| In Fremdsprachen: mündliche Anteile möglich; eine Klausur in einem der ersten drei Q-Halbjahre durch mündliche Prüfung ersetzbar. | gelesen |
| Kurse ohne Klausur (z. B. Projektkurs): Note aus „Sonstiger Mitarbeit"; Projektkurs: zusätzlich Dokumentation. | gelesen |
| Darstellungsleistung: Absenkung um eine Notenstufe (EF) bzw. bis zu zwei Notenpunkte (Q). | gelesen |
| Vorhandene Fach-Vorlagen widersprechen sich scheinbar bei Q-GK (90–135 vs. 135–180). Beides passt zur Tabelle, je nach Halbjahr. | Folgerung |

### 2.3 Fächerangebot einer Gesamtschule (Beispielliste)
Das Angebot unterscheidet sich je Schule. Die Liste dient als Beispiel für Prüfung und Mustertexte, nicht als Aussage über eine bestimmte Schule.
- **Wahlpflicht (Sek I):** Arbeitslehre, Naturwissenschaften, Darstellen und Gestalten, zweite Fremdsprache.
- **Erweiterungskurse (E-Kurse):** Für den Abschluss FOR mindestens zwei, für FOR-Q drei. Differenzierungsfächer sind in der Regel Deutsch, Englisch, Mathematik und ein naturwissenschaftliches Fach.
- **Oberstufe, Fächer:** Sprachen, Gesellschaftswissenschaften, Mathematik, Naturwissenschaften, Sport, Religion oder Philosophie.
- **Leistungskurse:** In der Q-Phase gibt es zwei je Schülerin und Schüler. Welche Fächer angeboten werden, legt die Schule fest.
- **Projektkurse:** Angebot je Schule.
- **Nicht berücksichtigt:** vollständige Fächerliste Sek I, Stundentafel, Stundenlänge, Beginn der Differenzierung (je Schule verschieden).

### 2.4 KI-Vorgaben und Nutzung
- Leitfaden MSB NRW (Februar 2023, nur HTML-Seite gelesen): keine personenbezogenen Daten der Lernenden eingeben; Ausgaben prüft die Lehrkraft („Filter Mensch"); Aufgaben so stellen, dass sie nicht allein mit KI lösbar sind. Für **Erstellung** von Klassenarbeiten durch Lehrkräfte gibt es keine eigene Regel.
- Das Land stellt Lehrkräften mit AIS.chat einen kostenlosen, laut Ministerium datenschutzkonformen Zugang bereit (Datenschutzerklärung nicht geprüft).
- Nutzung (Bitkom, Sek I/II): 58 % der Lehrkräfte nutzen KI; 64 % für Aufgaben, 58 % für Unterrichtsplanung. Österreich (öbv): Materialien 77 %, Recherche 63 %, Differenzieren 50 %. Daraus folgt die Reihenfolge der Aufträge unten.
- Prompt-Aufbau in Hochschul-Handreichungen (Mainz, Münster, Bamberg): Kontext, Rolle, Aufgabe, Ziel, Format, Einschränkungen. Dieses Gerüst nutzt auch der bestehende Prompt.

## 3. Entwurf

### 3.1 Aufträge (Katalog)
| Phase | Gruppe | Aufträge |
|---|---|---|
| 0.2.0 | Planen | Unterrichtsstunde · Unterrichtsreihe |
| 0.2.0 | Prüfen | Klassenarbeit oder Lernkontrolle (Sek I) · Klausur (Sek II) · Erwartungshorizont und Bewertungsraster zu vorhandener Aufgabe |
| 0.3.0 | Material | Arbeitsblatt · Aufgaben in drei Niveaus differenzieren · Text sprachsensibel aufbereiten · Stationenlernen · Quellenmaterial (Geschichte) · Schülerversuch (Chemie) |
| 0.4.0 | Klasse und Eltern | Elternbrief · Elternabend · Klassenrat · Vertretungsstunde · Feedback-Kriterien (ohne Personenbezug) |

Nicht gebaut werden individuelle Zeugnisbemerkungen und Gesprächsleitfäden zu einzelnen Lernenden (Datenklasse 2/3).

### 3.2 Seitenaufbau: drei Wege
| | Beschreibung | Folge |
|---|---|---|
| A | Ein Formular, Handlungsfeld „0 · Unterricht" ergänzen | passt nicht: Felder und Prompt sind für Datenanalyse gebaut |
| **B (empfohlen)** | Zwei Seiten mit Reitern als Navigation: `index.html` = Unterricht und Prüfungen, `schulentwicklung.html` = bisheriges Formular | klare Trennung, jede Datei klein, direkt verlinkbar, Lehrkräfte stehen vorn |
| C | Zwei Reiter auf einer Seite, ein Skript | ein großes Skript, gemeinsamer Zustand, schwerer testbar |

Bei B zieht das bisherige Formular unverändert um (`git mv`, eigener Commit). Der Prompt-Text bleibt, der Referenzstand bleibt gültig.

### 3.3 Ablauf für Lehrkräfte (UX)
Probleme der heutigen Seite, die wir nicht übernehmen: 21 Einträge in einer Auswahl, drei Felder mit je „Übernehmen",
Vorschau auf dem Handy erst nach viel Scrollen, Filterchips über drei Zeilen.

1. **Auftrag wählen** (Karten, eine Auswahl, mit Symbol und einem Satz).
2. **Rahmen:** Stufe → Fach → Kursart → Thema. Jede Auswahl begrenzt die nächste (Sek I: Jg. 5–10, G/E; Oberstufe: EF, Q1, Q2, GK/LK).
3. **Weitere Angaben** (eingeklappt): Dauer, Vorwissen, Material, Lerngruppe allgemein, Besonderheiten.
4. **Vorschau** rechts (Handy: unten, mit fester Leiste „Prompt kopieren"). Pflichtangaben: vier. Alles andere hat Standardwerte.
5. **Orientierungshinweis** unter dem Rahmen, z. B. „Klasse 9 Deutsch: 4–5 Arbeiten, 2–3 Unterrichtsstunden (VV zu § 6 APO-S I, Stand 2026). Die Fachkonferenz entscheidet." Nie als vorbelegter Wert.

```
┌ Curricu:lr   Promptgenerator                    Hilfe   System ┐
│  Unterricht und Prüfungen │ Schulentwicklung                    │   <- Reiter, Unterstrich Marine
├─────────────────────────────────────────────────────────────────┤
│ 1  Was möchten Sie erstellen?                                   │
│  [Stunde] [Reihe] [Klassenarbeit] [Klausur] [Erwartungshorizont]│
│ 2  Rahmen                       │  Prompt-Vorschau   [Kopieren] │
│  Stufe  Fach  Kursart           │  ROLLE …                      │
│  Thema                          │  RAHMEN …                     │
│  > Weitere Angaben              │  AUFGABE …                    │
│  Hinweis: Klasse 9 …            │  FORMAT …                     │
└─────────────────────────────────────────────────────────────────┘
```

Vorlagen: Je Auftrag gibt es „Beispiel laden" (Demo-Werte, z. B. Chemie Jg. 9 E-Kurs „Säuren und Basen", Geschichte Q1 GK).

### 3.4 Design
- Nur vorhandene Bausteine und Tokens: `cl-tabs` (Reiter), `cl-card`, `cl-chip`, `cl-field`, `cl-button`. Keine neuen Farben, daher kein Kontrastskript nötig.
- Auftragskarten: Radiogruppe, sichtbarer Fokus, Auswahl mit `--cl-marine-100` und Marine-Rahmen. Eine Hauptaktion: **Prompt kopieren**.
- Symbole: Lucide, Strich 1,75. Keine Emojis (auch kein ⭐ aus den Skills).
- Dichte: Planungsansicht. Klickflächen ≥ 44 px auf Touch. Unter 1024 px: einspaltig, Vorschau unter dem Formular, feste Kopierleiste.
- Barrierefreiheit: Reiter als Navigation mit `aria-current="page"`, Fokus beim Auftragswechsel auf die Überschrift, Zeichenzahl und Kopierstatus als `role="status"`.
- Druck: bleibt wie bisher (ganzer Prompt, Fußzeile mit Stand und Version).

### 3.5 Aufbau der Prompts
Gerüst für alle Aufträge: **Rolle** (erfahrene Fachlehrkraft, Gesamtschule NRW) · **Rahmen** (Stufe, Fach, Kursart, Dauer, Thema) ·
**Auftrag** · **Qualitätsregeln** · **Ausgabeformat** · **Prüfhinweis**.

Qualitätsregeln für jeden Prompt: Kernlehrplan des Fachs und APO nennen, nichts erfinden (Quellen, Paragrafen, Operatoren), Unsicheres mit „Bitte prüfen" markieren, fachlich korrekt, keine Namen oder Schülerdaten.

| Auftrag | Besonderes im Ausgabeformat |
|---|---|
| Stunde | operationalisiertes Lernziel mit Kompetenzerwartung, Verlauf als Tabelle (Phase, Zeit, Handlung, Sozialform, Material, Differenzierung), Sicherung, Puffer |
| Reihe | Leitfrage, Lernziele, Sequenz mit Stundenthemen und Kompetenzen, Leistungsüberprüfung, Materialliste |
| Klassenarbeit | Aufgaben mit Operatoren, Anforderungsbereiche I–III, Punkte, Erwartungshorizont, Notenschlüssel-Vorschlag, Hilfsmittel |
| Klausur | Deckblatt, Materialien M1 ff., Aufgaben mit Operatoren und Anforderungsbereichen, Bewertungseinheiten passend zur Dauer, Erwartungshorizont, Darstellungsleistung, keine Wahlaufgaben |

**Fach-Bausteine:** Zuerst Chemie (Schülerversuche, Gefahrstoffe nach RISU, Gleichungen prüfen) und Geschichte (Quellenart, Sach- und Werturteil, Darstellungsleistung). Kompetenzbereiche kommen aus dem jeweiligen Kernlehrplan, nicht fest im Tool (Chemie: UF/E/K/B; Geschichte: Sach-, Methoden-, Urteils-, Handlungskompetenz). Weitere Fächer folgen mit Fach-Kolleginnen und -Kollegen.

### 3.6 Technik
Weiter ohne Build, ohne neue Abhängigkeit.

| Datei | Inhalt |
|---|---|
| `site/js/catalog.js` | Stufen, Fächer, Kursarten, Aufträge, Hinweise mit Quelle und Stand (reine Daten) |
| `site/js/unterricht-prompts.js` | Prompt-Texte je Auftrag (reine Funktionen) |
| `site/js/unterricht-app.js` | Oberfläche |
| `site/schulentwicklung.html`, `site/js/app.js` | bisheriges Formular, umbenannt |
| `tests/fixtures/golden-unterricht.json` | Referenzstand der neuen Prompts |

Die Angaben einer Beispielschule dienen als Prüfstein und für Beispiele („Muster-Gesamtschule"). Der Katalog gilt für Gesamtschulen in NRW allgemein, nicht für eine Schule.

### 3.7 Datenschutz
Datenklasse 0 bleibt. Die Lerngruppe wird nur allgemein beschrieben („heterogen, Sprachförderbedarf in der Gruppe"). Neben dem Kopierknopf steht: „Keine Namen, keine Einzelnoten, keine Förderdiagnosen eingeben. Ergebnis fachlich prüfen." `DATENSCHUTZ.md` und Hilfe werden angepasst. Sollte ein Auftrag die Datenklasse erhöhen, stoppen wir und fragen nach.

### 3.8 Tests
- Katalog: jede Kombination Stufe/Fach/Kursart gültig, jede Hinweis-Zeile hat Quelle und Stand.
- Prompts: Referenzstand je Auftrag und Fach; leere Eingaben ergeben Platzhalter wie heute; keine Namen im Text.
- Seiten: bestehender Seitentest (Links, Version, nichts von außen) läuft für alle HTML-Dateien; `bump-version` erfasst neue Seiten selbst.
- Zusätzlich neu: kein Verweis mit führendem `/`, kein `type="module"`, kein `fetch`, kein `localStorage`/`sessionStorage` in `site/`; beide Seiten haben den Knopf **Übersicht** und die Reiter zeigen auf vorhandene Dateien.
- Ansicht: Handy 390 px und Desktop 1280 px angesehen, Druckvorschau, Tastaturbedienung.
- Fertig heißt: `npm test` grün, Oberfläche angesehen. Linter und Typprüfung gibt es nicht (siehe `PRODUCT.md`).

### 3.9 Dokumentation
`PRODUCT.md`, `README.md`, `CHANGELOG.md` (unter `[Unreleased]`), `DATENSCHUTZ.md`, `site/hilfe.html`, `docs/anleitung/kurzanleitung.md` (je Bereich), `docs/anleitung/schulleitung.md`. Neu: Anleitung „Unterricht und Prüfungen".

### 3.10 Einbindung in die Übersichtsseite und GitHub Pages
Der Promptgenerator ist ein Werkzeug unter mehreren. Die Übersichtsseite (Repository `curriculr-federmaeppchen`) zeigt eine Kachel mit
Verweis `../curriculr-promptgenerator/`. Jedes Werkzeug hat ein eigenes Repository und wird per `pages.yml` aus `site/` veröffentlicht
(dieselbe Datei wie in der Übersichtsseite). Die Seiten liegen als Nachbarn unter einer gemeinsamen Adresse. Daraus folgt:

| Regel | Grund |
|---|---|
| `index.html` bleibt die Startseite des Werkzeugs und wird der Bereich für Lehrkräfte. | Die Kachel verlinkt auf den Ordner, nicht auf eine Datei. |
| Alle Verweise relativ (`schulentwicklung.html`, `js/…`), nie mit führendem `/`. | Die Seite liegt unter einem Unterordner, nicht an der Wurzel der Adresse. |
| Beide Seiten zeigen den Knopf **Übersicht** (`../curriculr-federmaeppchen/`), nur auf `http`. | Weg zurück; in der heruntergeladenen Datei gibt es ihn nicht. |
| Klassische Skripte mit `<script src>`; keine ES-Module, kein `fetch`, kein Laden von JSON. | Die Seite muss auch per Doppelklick als Datei (`file://`) laufen, dort sperrt der Browser beides. |
| Katalog und Hinweise als JavaScript-Datei, nicht als JSON. | gleicher Grund |
| Kopieren behält die Ersatzlösung für eingebettete Seiten (`execCommand`), auch in der neuen Kopierleiste. | In IServ kann die Seite in einem Rahmen laufen; dort ist die moderne Zwischenablage oft gesperrt. Das ist das größte offene Risiko der Übersicht und muss auf dem iPad geprüft werden. |
| Nichts von außen laden, Content Security Policy (`default-src 'none'`) auf jeder neuen Seite übernehmen. | Familienregel, Test prüft es |
| Neue Seiten tragen Fußzeile mit „Version X.Y.Z“. | `bump-version` und Seitentest erfassen sie so automatisch |
| Kein Speichern (`localStorage`, `sessionStorage`). | Vorgabe des Produkts |

Gegenprobe vor der Freigabe: `npm test`, Seiten per `python3 -m http.server` **unter einem Unterordner** ausliefern und von der Übersichtsseite aus
anklicken, zusätzlich Doppelklick auf `index.html`; Druck in Edge und Safari.

**Folgearbeit in anderen Repositories (nicht Teil dieses Zweigs):**
- `curriculr-federmaeppchen`: Der Kachel-Text lautet heute „… für die Schulentwicklung …“ und das Vorschaubild zeigt das alte Formular.
  Nach der Veröffentlichung hier eigener Zweig und Pull Request dort.
- Abgrenzung: `curriculr-klausurplaner` plant **Termine** von Klausuren, `curriculr-unterricht` verwaltet Stunden und Dateien.
  Der Promptgenerator **formuliert Aufträge** für Texte. Damit es keine Verwechslung gibt, heißen die Aufträge „Klausur erstellen“ und „Klassenarbeit erstellen“, nicht „Klausurplanung“.

## 4. Umsetzung in Schritten (Stand 15.12.2026: alle sieben Schritte erledigt)
1. Umzug des bisherigen Formulars nach `schulentwicklung.html`, Tests angepasst, Verhalten unverändert. Erledigt.
2. Katalog mit Stufen, Fächern, Kursarten und Hinweisen. Erledigt; Zahlen noch nicht am Original gegengelesen (siehe 5).
3. Prompts für die fünf Aufträge der Phase 0.2.0 mit Referenzstand. Erledigt.
4. Oberfläche, Reiter, Auftragskarten, Vorschau, mobile Kopierleiste. Erledigt.
5. Fach-Bausteine Chemie und Geschichte. Erledigt.
6. Dokumentation, Ansicht prüfen, Pull Request. Erledigt (Pull Request #1), Version 0.2.0 veröffentlicht (Tag `v0.2.0`, Pull Request #4).
7. In `curriculr-federmaeppchen`: Kachel-Text angepasst (Pull Request #2). Das Vorschaubild blieb unverändert.

Je Schritt ein Commit mit Conventional Commits. Pull Requests nach `main` und Tags nur auf Anweisung der Projektleitung.

## 5. Stand und offene Punkte

### Entschieden
- Seitenaufbau: zwei Seiten mit Reitern (Unterricht und Prüfungen, Schulentwicklung).
- Umfang 0.2.0: nur Planen und Prüfen. Material und Klasse folgen später.

### Offen: Prüfungen vor der Weitergabe (Release-Checkliste)
1. Seite in Edge und Safari ansehen und als PDF drucken (bisher nur in Chromium simuliert).
2. Kopieren und Knopf **Übersicht** auf einem echten Gerät prüfen.
3. In IServ prüfen, auch eingebettet und als Datei per Doppelklick (`file://`).

### Offen: Inhalt und Fachliches
4. Zahlen der APO-S I (Tabelle 4) und der Qualifikationsphase am BASS-Original gegenlesen. Für die Q-Phase stehen bewusst keine Minutenangaben im Tool.
5. Neue APO-GOSt (ab 01.08.2027, GV. NRW. 16.07.2026, S. 457) inhaltlich lesen und die Hinweise rechtzeitig anpassen.
6. Fächerliste Sek I als Beispielliste von der Fachschaft oder Schulleitung bestätigen lassen.
7. Begriffe für schriftliche Überprüfungen in Chemie und Geschichte (Klassenarbeit, Test, Lernkontrolle) bestätigen.
8. Stundenlänge: bisher freies Feld mit Vorschlägen. Festlegen, ob eine feste Auswahl (45, 60, 67, 90) besser ist.

### Offen: Weiterentwicklung
9. Phase 0.3.0: Material und Differenzierung. Phase 0.4.0: Klasse und Eltern. Datenklasse bleibt 0.
10. Federmäppchen: Das Kachelbild passt für beide Bereiche. Ein eigenes Bild für Unterricht wäre neu zu erzeugen. Der Eintrag zur Kachel steht dort noch unter „Unreleased"; eine eigene Version ist nicht vorbereitet.
11. Changelog: Der Inhalt von Pull Request #3 (Beispielliste der Fächer) steht nicht in den Release-Notizen von 0.2.0. In die nächste Version aufnehmen.

### Offen: Werkzeuge und Aufräumen
12. Design-Hinweis „flache Schrifthierarchie": folgt aus der Familien-Schriftskala (24/18/15 px). Änderung nur in `curriculr-design`.
13. Design-Hinweise „low-contrast (attribution unknown)": nicht reproduzierbar. Gemessen auf allen vier Seiten, hell und dunkel, kleinster Wert 5,00 : 1. Keine Ausnahme gesetzt.
14. Impeccable: neuere Version v4.13.16 verfügbar (`npx impeccable update`); `/impeccable doctor` meldet Einrichtungsprobleme (`PRODUCT.md`-Schema).
15. Zusammengeführte Zweige auf GitHub, die noch nicht gelöscht sind: `chore/release-0.2.0`, `docs/beispielliste-faecher`.

## 6. Quellen
- [Anzahl der Klassenarbeiten (MSB NRW)](https://www.schulministerium.nrw/anzahl-der-klassenarbeiten)
- [APO-S I mit VV, BASS 13-21 Nr. 1.1](https://bass.schule.nrw/12691.htm)
- [APO-GOSt, Fassung ab 01.08.2025](https://recht.nrw.de/lrgv/rechtsverordnung/01082025-verordnung-ueber-den-bildungsgang-und-die-abiturpruefung-der/)
- [Pressemitteilung neue gymnasiale Oberstufe, 24.04.2026](https://www.land.nrw/pressemitteilung/nordrhein-westfalen-modernisiert-die-gymnasiale-oberstufe)
- [Textgenerierende KI (MSB NRW)](https://www.schulministerium.nrw/textgenerierende-ki) · [AIS.chat](https://www.schulministerium.nrw/ki-chatbot-aischat)
- [Handreichung Prompting (Uni Mainz)](https://www.zq.uni-mainz.de/files/2026/07/Handreichung-Prompting.pdf)
