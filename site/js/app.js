'use strict';

const $ = (id) => document.getElementById(id);
const form = $('prompt-form');
const selectField = $('handlungsfeld');
const selectResult = $('ergebnis');
const previewArea = $('prompt-preview');
const previewStatus = $('preview-status');
const chips = document.querySelectorAll('[data-category]');
const groups = Array.from(selectField.querySelectorAll('optgroup'));

// Required free-text fields. Nothing is stored anywhere.
const textFields = ['fragestellung', 'zeitraum', 'datenquelle'].map((id) => ({
  id, input: $(id), error: $(`${id}-error`), touched: false
}));

let isManuallyEdited = false;

const currentExamples = () => EXAMPLES_BY_FIELD[selectField.value] || Object.values(EXAMPLES_BY_FIELD)[0];

function updateExamples() {
  const examples = currentExamples();
  for (const { id, input } of textFields) {
    $(`example-text-${id}`).textContent = examples[id];
    input.placeholder = `z. B. ${examples[id]}`;
  }
}

function updateMeta() {
  $('prompt-char-count').textContent = `${previewArea.value.length.toLocaleString('de-DE')} Zeichen`;
  $('print-prompt').textContent = previewArea.value;
  // Version comes from the page footer, so the bump script has one place per page.
  const version = document.querySelector('.cl-footer').textContent.match(/Version (\S+)/)[1];
  $('print-stamp').textContent = `Stand: ${new Date().toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' })} · Curricu:lr Promptgenerator ${version}`;
}

function setPreviewStatus(edited) {
  isManuallyEdited = edited;
  previewStatus.dataset.edited = String(edited);
  previewStatus.textContent = edited ? 'Manuell in der Vorschau angepasst' : 'Automatisch synchronisiert';
}

function syncPreview(overwrite) {
  if (isManuallyEdited && !overwrite) return;
  previewArea.value = buildPromptText({
    handlungsfeld: selectField.value,
    ergebnis: selectResult.value,
    fragestellung: $('fragestellung').value,
    zeitraum: $('zeitraum').value,
    datenquelle: $('datenquelle').value
  });
  setPreviewStatus(false);
  updateMeta();
}

/* ---- Validation: show on blur/submit, clear on input ---- */
function validate(field, showIfEmpty) {
  const empty = field.input.value.trim() === '';
  if (empty && showIfEmpty) {
    field.input.setAttribute('aria-invalid', 'true');
    field.error.hidden = false;
  }
  if (!empty) {
    field.input.removeAttribute('aria-invalid');
    field.error.hidden = true;
  }
  return !empty;
}

for (const field of textFields) {
  field.input.addEventListener('input', () => {
    field.touched = true;
    validate(field, false);
    syncPreview(false);
  });
  field.input.addEventListener('blur', () => {
    if (field.touched) validate(field, true);
  });
}

selectField.addEventListener('change', () => {
  updateExamples();
  syncPreview(false);
});
selectResult.addEventListener('change', () => syncPreview(false));
previewArea.addEventListener('input', () => {
  setPreviewStatus(true);
  updateMeta();
});

/* ---- Category filter ---- */
function filterFields(category) {
  let count = 0;
  let first = null;
  for (const group of groups) {
    const matches = category === 'all' || group.dataset.group === category;
    group.hidden = group.disabled = !matches;
    for (const option of group.querySelectorAll('option')) {
      option.hidden = option.disabled = !matches;
      if (matches) {
        count += 1;
        first ??= option;
      }
    }
  }
  $('handlungsfeld-count-badge').textContent = `Auswahlfeld · ${count} ${count === 1 ? 'Feld' : 'Felder'}`;
  for (const chip of chips) chip.setAttribute('aria-pressed', String(chip.dataset.category === category));

  const selected = selectField.selectedOptions[0];
  if ((!selected || selected.disabled) && first) {
    selectField.value = first.value;
    updateExamples();
    syncPreview(false);
  }
}
for (const chip of chips) chip.addEventListener('click', () => filterFields(chip.dataset.category));

/* ---- Examples, reset, submit ---- */
function fill(fields) {
  const examples = currentExamples();
  for (const field of fields) {
    field.input.value = examples[field.id];
    field.touched = true;
    validate(field, false);
  }
  syncPreview(true);
}
for (const button of document.querySelectorAll('[data-fill-target]')) {
  button.addEventListener('click', () => {
    const field = textFields.find((f) => f.id === button.dataset.fillTarget);
    fill([field]);
    field.input.focus();
  });
}
$('btn-fill-example').addEventListener('click', () => fill(textFields));

$('btn-reset').addEventListener('click', () => {
  form.reset();
  filterFields('all');
  for (const field of textFields) {
    field.touched = false;
    field.input.removeAttribute('aria-invalid');
    field.error.hidden = true;
  }
  updateExamples();
  syncPreview(true);
  selectField.focus();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  let firstInvalid = null;
  for (const field of textFields) {
    field.touched = true;
    if (!validate(field, true)) firstInvalid ??= field.input;
  }
  syncPreview(true);
  (firstInvalid || previewArea).focus();
});

/* ---- Copy: async clipboard, execCommand for file:// and framed pages ---- */
let copyTimer;
function legacyCopy() {
  previewArea.select();
  return document.execCommand('copy');
}
$('btn-copy').addEventListener('click', async () => {
  if (!previewArea.value) return;
  let ok = true;
  try {
    await navigator.clipboard.writeText(previewArea.value);
  } catch {
    ok = legacyCopy();
  }
  const status = $('copy-status');
  status.textContent = ok ? 'Kopiert' : 'Kopieren fehlgeschlagen. Bitte den Text markieren und selbst kopieren.';
  status.dataset.failed = String(!ok);
  clearTimeout(copyTimer);
  if (ok) copyTimer = setTimeout(() => { status.textContent = ''; }, 2000);
});

/* ---- Theme: System → Dunkel → Hell, kept in memory only ---- */
const THEMES = [['', 'System'], ['dark', 'Dunkel'], ['light', 'Hell']];
let theme = 0;
$('btn-theme').addEventListener('click', () => {
  theme = (theme + 1) % THEMES.length;
  const [value, label] = THEMES[theme];
  if (value) document.documentElement.dataset.theme = value;
  else delete document.documentElement.dataset.theme;
  $('theme-label').textContent = label;
});

// The way back only exists when served as a website next to the toolbox.
if (location.protocol.startsWith('http')) $('back-link').hidden = false;

updateExamples();
syncPreview(true);
