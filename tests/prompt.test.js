// The prompt wording must not change by accident: compared with the original tool's output.
const { test } = require('node:test');
const assert = require('node:assert');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const buildPromptText = require('../site/js/prompt.js');
const examples = require('../site/js/data.js');
const golden = require('./fixtures/golden-prompts.json');

const html = readFileSync(join(__dirname, '..', 'site', 'schulentwicklung.html'), 'utf8');
const decode = (s) => s.replaceAll('&amp;', '&');
const options = (id) => {
  const select = html.split(`id="${id}"`)[1].split('</select>')[0];
  return [...select.matchAll(/<option value="([^"]*)"/g)].map((m) => decode(m[1]));
};

test('Auswahlfelder entsprechen den Daten', () => {
  assert.deepStrictEqual(options('handlungsfeld'), Object.keys(golden.filled));
  assert.deepStrictEqual(Object.keys(examples), Object.keys(golden.filled));
  assert.deepStrictEqual(options('ergebnis'), golden.ergebnisOptions);
});

test('leeres Formular ergibt Platzhalter', () => {
  const prompt = buildPromptText({
    handlungsfeld: options('handlungsfeld')[0], ergebnis: options('ergebnis')[0],
    fragestellung: '', zeitraum: '  ', datenquelle: ''
  });
  assert.strictEqual(prompt, golden.empty);
});

for (const [field, expected] of Object.entries(golden.filled)) {
  test(`Prompt unverändert: ${field}`, () => {
    assert.strictEqual(buildPromptText({ handlungsfeld: field, ergebnis: expected.ergebnis, ...examples[field] }), expected.prompt);
  });
}
