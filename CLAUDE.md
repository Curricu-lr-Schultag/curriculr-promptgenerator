# Curricu:lr Promptgenerator

Formular, das einen Auftrag für KI-Dienste zusammensetzt. HTML, CSS und JavaScript ohne Build.
Zweck und Abweichungen: `PRODUCT.md`. Familien-Regeln: `.claude/rules/curriculr/`.

## Befehle
`npm test` · Vorschau: `python3 -m http.server --directory site`

## Aufbau
- `site/js/prompt.js` – Text des Prompts (reine Funktion)
- `site/js/data.js` – Beispiele je Handlungsfeld
- `site/js/app.js` – Oberfläche
- `tests/fixtures/golden-prompts.json` – Referenzstand der Prompts

## Zu beachten
- Wird der Prompt-Text absichtlich geändert, den Referenzstand mit ändern.
- Nichts speichern und nichts übertragen.
- Die Version steht in `package.json`; `scripts/bump-version.mjs` setzt sie in die HTML-Seiten.
