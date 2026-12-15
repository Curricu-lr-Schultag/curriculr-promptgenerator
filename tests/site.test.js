// Guards the static pages: broken links, foreign resources, version drift.
const { test } = require('node:test');
const assert = require('node:assert');
const { readFileSync, readdirSync, existsSync } = require('node:fs');
const { join } = require('node:path');

const site = join(__dirname, '..', 'site');
const { version } = require('../package.json');
const TOOLS = ['../curriculr-federmaeppchen/'];

for (const name of readdirSync(site).filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(join(site, name), 'utf8');

  test(`${name}: Grundgerüst`, () => {
    assert.match(html, /<html lang="de">/);
    assert.match(html, /<meta charset="utf-8">/);
    assert.match(html, /curriculr-print\.css" media="print"/);
    assert.match(html, new RegExp(`Version ${version.replaceAll('.', '\\.')} `));
  });

  test(`${name}: Verweise funktionieren und laden nichts von außen`, () => {
    for (const [, ref] of html.matchAll(/(?:href|src|srcset)="([^"]+)"/g)) {
      if (ref.startsWith('#') || ref === './' || TOOLS.includes(ref)) continue;
      assert.ok(!/^[a-z]+:|^\/\//i.test(ref), `externe Adresse: ${ref}`);
      assert.ok(existsSync(join(site, ref)), `Datei fehlt: ${ref}`);
    }
  });
}


// The pages sit in a subfolder next to the other tools and must also open as plain files (file://).
test('Verweise sind relativ, Skripte klassisch, nichts wird gespeichert', () => {
  for (const name of readdirSync(site).filter((f) => f.endsWith('.html'))) {
    const html = readFileSync(join(site, name), 'utf8');
    for (const [, ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)) assert.ok(!ref.startsWith('/'), `${name}: absoluter Pfad ${ref}`);
    assert.ok(!/type="module"/.test(html), `${name}: ES-Modul`);
  }
  for (const name of readdirSync(join(site, 'js'))) {
    const js = readFileSync(join(site, 'js', name), 'utf8');
    assert.ok(!/\bfetch\(|localStorage|sessionStorage|\bimport\s.+from\b/.test(js), `${name}: fetch, Speicher oder Import`);
  }
});

test('Bereiche: Reiter auf beiden Seiten, Unterricht zuerst, Rückweg zur Übersicht', () => {
  const pages = { 'index.html': 'Unterricht und Prüfungen', 'schulentwicklung.html': 'Schulentwicklung' };
  for (const [name, current] of Object.entries(pages)) {
    const html = readFileSync(join(site, name), 'utf8');
    const tabs = [...html.matchAll(/<a class="cl-tab" href="([^"]+)"( aria-current="page")?>([^<]+)</g)];
    assert.deepStrictEqual(tabs.map((t) => t[1]), ['index.html', 'schulentwicklung.html'], name);
    assert.deepStrictEqual(tabs.filter((t) => t[2]).map((t) => t[3]), [current], name);
    assert.ok(html.includes('href="../curriculr-federmaeppchen/"'), `${name}: Knopf Übersicht fehlt`);
  }
});
