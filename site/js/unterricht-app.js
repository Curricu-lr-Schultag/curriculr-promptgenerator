'use strict';

// UI for "Unterricht und Prüfungen". Nothing is stored anywhere.
const $ = (id) => document.getElementById(id);
const form = $('prompt-form');
const previewArea = $('prompt-preview');
const previewStatus = $('preview-status');
const catalog = UNTERRICHT;
const TEXT_FIELDS = ['stufe', 'fach', 'kursart', 'dauer', 'thema', 'vorlage', 'vorwissen', 'lerngruppe', 'material', 'wuensche'];
// Required free-text fields (the thema/vorlage rules depend on the job).
const required = [
  { id: 'thema', input: $('thema'), error: $('thema-error'), touched: false },
  { id: 'vorlage', input: $('vorlage'), error: $('vorlage-error'), touched: false }
];

let isManuallyEdited = false;

const auftragId = () => form.elements.auftrag.value;
const auftrag = () => catalog.auftraege.find((a) => a.id === auftragId());
const values = () => ({ auftrag: auftragId(), ...Object.fromEntries(TEXT_FIELDS.map((id) => [id, $(id).value])) });

function fillSelect(select, options, keep) {
  const previous = keep ? select.value : '';
  select.replaceChildren(...options.map((text) => new Option(text, text)));
  if (options.includes(previous)) select.value = previous;
}

// Level, subject and course type narrow each other down; earlier choices are kept where still valid.
function fillFach(keep) {
  fillSelect($('fach'), catalog.faecher[catalog.stufeOf($('stufe').value).bereich].map((f) => f.name), keep);
}
function fillKursart(keep) {
  fillSelect($('kursart'), catalog.kursarten($('stufe').value, $('fach').value), keep);
}

function updateChoices() {
  const a = auftrag();
  fillSelect($('stufe'), catalog.stufen.filter((s) => !a.bereich || s.bereich === a.bereich).map((s) => s.value), true);
  fillFach(true);
  fillKursart(true);

  $('dauer-label').textContent = a.dauerLabel;
  $('dauer-list').replaceChildren(...a.dauerVorschlaege.map((text) => new Option(text)));
  $('thema').placeholder = `z. B. ${catalog.beispiele[a.id].thema}`;
  $('field-vorlage').hidden = a.id !== 'ewh';
  updateHints();
}

function updateHints() {
  const list = catalog.hinweise(values());
  $('hinweise').hidden = list.length === 0;
  $('hinweise-list').replaceChildren(...list.map((h) => {
    const li = document.createElement('li');
    li.append(h.text + ' ');
    const source = document.createElement('span');
    source.className = 'cl-field__hint';
    source.textContent = `(${h.quelle}, Stand ${h.stand})`;
    li.append(source);
    return li;
  }));
}

function updateMeta() {
  $('prompt-char-count').textContent = `${previewArea.value.length.toLocaleString('de-DE')} Zeichen`;
  $('print-prompt').textContent = previewArea.value;
  // The version comes from the page footer, so the bump script has one place per page.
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
  previewArea.value = buildUnterrichtPrompt(values());
  setPreviewStatus(false);
  updateMeta();
}

/* ---- Validation: show on blur/submit, clear on input ---- */
const isActive = (field) => !$(`field-${field.id}`) || !$(`field-${field.id}`).hidden;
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
function clearErrors() {
  for (const field of required) {
    field.touched = false;
    field.input.removeAttribute('aria-invalid');
    field.error.hidden = true;
  }
}

for (const field of required) {
  field.input.addEventListener('blur', () => { if (field.touched) validate(field, true); });
  field.input.addEventListener('input', () => { field.touched = true; validate(field, false); });
}
for (const id of TEXT_FIELDS) {
  $(id).addEventListener('input', () => syncPreview(false));
}
$('stufe').addEventListener('change', () => {
  fillFach(true);
  fillKursart(true);
  updateHints();
  syncPreview(false);
});
$('fach').addEventListener('change', () => {
  fillKursart(true);
  updateHints();
  syncPreview(false);
});
$('kursart').addEventListener('change', () => syncPreview(false));
for (const radio of form.elements.auftrag) {
  radio.addEventListener('change', () => {
    clearErrors();
    updateChoices();
    syncPreview(false);
  });
}
previewArea.addEventListener('input', () => {
  setPreviewStatus(true);
  updateMeta();
});

/* ---- Example, reset, submit ---- */
function loadExample() {
  const example = catalog.beispiele[auftragId()];
  for (const id of TEXT_FIELDS) $(id).value = example[id] ?? '';
  // Each list must be refilled before its value can be set; the example is valid for this job.
  $('stufe').value = example.stufe;
  fillFach(false);
  $('fach').value = example.fach;
  fillKursart(false);
  $('kursart').value = example.kursart;
  clearErrors();
  updateHints();
  syncPreview(true);
}
$('btn-example').addEventListener('click', loadExample);

$('btn-reset').addEventListener('click', () => {
  form.reset();
  clearErrors();
  updateChoices();
  syncPreview(true);
  form.elements.auftrag[0].focus();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  let firstInvalid = null;
  for (const field of required.filter(isActive)) {
    field.touched = true;
    if (!validate(field, true)) firstInvalid ??= field.input;
  }
  syncPreview(true);
  (firstInvalid || previewArea).focus();
});

/* ---- Copy: async clipboard, execCommand for file:// and framed pages (e.g. IServ) ---- */
let copyTimer;
function legacyCopy() {
  previewArea.select();
  return document.execCommand('copy');
}
async function copyPrompt() {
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
  $('copy-bar-label').textContent = ok ? 'Kopiert' : 'Nicht kopiert';
  clearTimeout(copyTimer);
  if (ok) {
    copyTimer = setTimeout(() => {
      status.textContent = '';
      $('copy-bar-label').textContent = 'Prompt kopieren';
    }, 2000);
  }
}
$('btn-copy').addEventListener('click', copyPrompt);
$('btn-copy-bar').addEventListener('click', copyPrompt);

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

// The way back only exists when served as a website next to the overview.
if (location.protocol.startsWith('http')) $('back-link').hidden = false;

updateChoices();
syncPreview(true);
