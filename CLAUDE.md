# Curricu:lr Promptgenerator

Formular, das einen Auftrag für KI-Dienste zusammensetzt. HTML, CSS und JavaScript ohne Build.
Zweck und Abweichungen: `PRODUCT.md`. Familien-Regeln: `.claude/rules/curriculr/`.

## Befehle
`npm test` · Vorschau: `python3 -m http.server --directory site`

## Aufbau
Zwei Seiten, beide ohne Module und ohne `fetch`, damit sie auch als Datei laufen:
- `site/index.html` – Unterricht und Prüfungen (Lehrkräfte, Startseite)
  - `site/js/catalog.js` – Aufträge, Stufen, Fächer, Hinweise mit Quelle und Stand
  - `site/js/unterricht-prompts.js` – Text des Prompts (reine Funktion)
  - `site/js/unterricht-app.js` – Oberfläche
  - `tests/fixtures/golden-unterricht.json` – Referenzstand
- `site/schulentwicklung.html` – Schulentwicklung
  - `site/js/prompt.js` – Text des Prompts (reine Funktion)
  - `site/js/data.js` – Beispiele je Handlungsfeld
  - `site/js/app.js` – Oberfläche
  - `tests/fixtures/golden-prompts.json` – Referenzstand
- Planung: `docs/plans/`

## Zu beachten
- Wird ein Prompt-Text absichtlich geändert, den zugehörigen Referenzstand mit ändern.
- Zahlen aus Verordnungen nur mit Quelle und Stand in `catalog.js`, nie als vorbelegte Werte. Verweise relativ, nie mit führendem `/` (die Seite liegt unter einem Unterordner).
- Nichts speichern und nichts übertragen.
- Die Version steht in `package.json`; `scripts/bump-version.mjs` setzt sie in die HTML-Seiten.
