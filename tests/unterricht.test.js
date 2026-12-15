// Area "Unterricht und Prüfungen": catalog stays consistent, prompt wording must not change by accident.
const { test } = require('node:test');
const assert = require('node:assert');
const catalog = require('../site/js/catalog.js');
const build = require('../site/js/unterricht-prompts.js');
const golden = require('./fixtures/golden-unterricht.json');

const example = (id) => ({ auftrag: id, ...catalog.beispiele[id] });

test('Katalog: jede Stufe hat Fächer und jede Kombination eine Kursart', () => {
  for (const stufe of catalog.stufen) {
    assert.ok(catalog.faecher[stufe.bereich].length > 0, stufe.value);
    for (const fach of catalog.faecher[stufe.bereich]) {
      assert.ok(catalog.kursarten(stufe.value, fach.name).length > 0, `${stufe.value} ${fach.name}`);
    }
  }
});

test('Katalog: Leistungskurs erst ab Q1, Differenzierung nur in Differenzierungsfächern', () => {
  assert.deepStrictEqual(catalog.kursarten('Einführungsphase (EF)', 'Chemie'), ['Grundkurs (GK)']);
  assert.ok(catalog.kursarten('Qualifikationsphase Q1', 'Geschichte').includes('Leistungskurs (LK)'));
  assert.ok(catalog.kursarten('Jahrgang 9', 'Chemie').includes('Erweiterungskurs (E)'));
  assert.deepStrictEqual(catalog.kursarten('Jahrgang 9', 'Kunst'), ['Klassenverband']);
});

test('Beispiele passen zu Katalog und Auftrag', () => {
  for (const auftrag of catalog.auftraege) {
    const e = catalog.beispiele[auftrag.id];
    const stufe = catalog.stufeOf(e.stufe);
    assert.ok(stufe, auftrag.id);
    if (auftrag.bereich) assert.strictEqual(stufe.bereich, auftrag.bereich, auftrag.id);
    assert.ok(catalog.fachOf(stufe.bereich, e.fach), `${auftrag.id}: Fach`);
    assert.ok(catalog.kursarten(e.stufe, e.fach).includes(e.kursart), `${auftrag.id}: Kursart`);
  }
});

test('Hinweise nennen Quelle und Stand', () => {
  const cases = [
    { auftrag: 'arbeit', stufe: 'Jahrgang 9', fach: 'Mathematik' },
    { auftrag: 'arbeit', stufe: 'Jahrgang 5', fach: 'Französisch (Wahlpflicht)' },
    { auftrag: 'arbeit', stufe: 'Jahrgang 8', fach: 'Geschichte' },
    { auftrag: 'klausur', stufe: 'Einführungsphase (EF)', fach: 'Chemie' },
    { auftrag: 'klausur', stufe: 'Qualifikationsphase Q2', fach: 'Geschichte' }
  ];
  for (const values of cases) {
    const list = catalog.hinweise(values);
    assert.ok(list.length > 0, JSON.stringify(values));
    for (const h of list) assert.ok(h.text && h.quelle && /^\d\d\.\d\d\.\d{4}$/.test(h.stand), h.text);
  }
});

test('Hinweise: Tabelle der Sekundarstufe I', () => {
  const [h] = catalog.hinweise({ auftrag: 'arbeit', stufe: 'Jahrgang 9', fach: 'Mathematik' });
  assert.match(h.text, /4–5 Klassenarbeiten.*1–2 Unterrichtsstunden/);
  const [one] = catalog.hinweise({ auftrag: 'arbeit', stufe: 'Jahrgang 5', fach: 'Deutsch' });
  assert.match(one.text, /6 Klassenarbeiten.*1 Unterrichtsstunde\./);
  const [other] = catalog.hinweise({ auftrag: 'arbeit', stufe: 'Jahrgang 8', fach: 'Geschichte' });
  assert.match(other.text, /keine Klassenarbeiten/);
  assert.deepStrictEqual(catalog.hinweise({ auftrag: 'stunde', stufe: 'Jahrgang 9', fach: 'Mathematik' }), []);
});

test('Hinweise: Q-Phase nennt keine Zahlen, die nicht geprüft sind', () => {
  const q = catalog.hinweise({ auftrag: 'klausur', stufe: 'Qualifikationsphase Q1', fach: 'Chemie' });
  assert.ok(!q.some((h) => /\d+ Minuten/.test(h.text)));
});

for (const [name, expected] of Object.entries(golden)) {
  test(`Prompt unverändert: ${name}`, () => {
    const values = name === 'leer' ? { auftrag: 'stunde', stufe: 'Jahrgang 7', fach: 'Biologie', kursart: 'Klassenverband' } : example(name.split('-')[0]);
    assert.strictEqual(build(values), expected);
  });
}

test('Prompt: Platzhalter statt leerer Angaben, nichts „undefined“', () => {
  const p = build({ auftrag: 'klausur', stufe: 'Qualifikationsphase Q2', fach: 'Physik', kursart: 'Grundkurs (GK)' });
  assert.match(p, /\[Bitte Thema eintragen\]/);
  assert.match(p, /Bearbeitungszeit: \[Bitte angeben\]/);
  assert.ok(!/undefined|null/.test(p));
});

test('Prompt: Fachbausteine nur für Chemie und Geschichte, Datenschutz immer', () => {
  assert.match(build(example('stunde')), /RISU NRW/);
  assert.match(build(example('klausur')), /Sachurteil und Werturteil/);
  const other = build({ ...example('stunde'), fach: 'Biologie' });
  assert.ok(!other.includes('FACHSPEZIFISCHE HINWEISE'));
  for (const a of catalog.auftraege) assert.match(build(example(a.id)), /keine Namen oder Daten echter Schülerinnen und Schüler/);
});

test('Prompt: Oberstufe nennt APO-GOSt, Sekundarstufe I die APO-S I', () => {
  assert.match(build(example('klausur')), /APO-GOSt/);
  assert.match(build(example('arbeit')), /APO-S I/);
  assert.match(build(example('arbeit')), /Grundkurs: mehr Strukturierung/);
});

test('Prompt: Erwartungshorizont übernimmt die eigene Aufgabe', () => {
  const p = build(example('ewh'));
  assert.match(p, /Aufgabe 2: Erklären Sie die Wirkung eines Katalysators/);
  assert.match(build({ ...example('ewh'), vorlage: '' }), /\[Hier die Aufgabenstellung\(en\) einfügen\]/);
});
