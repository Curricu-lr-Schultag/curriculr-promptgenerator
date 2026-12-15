'use strict';

// Data for the area "Unterricht und Prüfungen": jobs, school levels, subjects, orientation hints.
// Plain script without modules, so the pages also work from file://.
const UNTERRICHT = (() => {
  const STAND = '15.12.2026';

  const auftraege = [
    { id: 'stunde', label: 'Unterrichtsstunde planen', kurz: 'Verlauf mit Lernzielen, Phasen und Differenzierung', bereich: null,
      dauerLabel: 'Dauer der Stunde', dauerVorschlaege: ['45 Minuten', '60 Minuten', '67 Minuten', '90 Minuten (Doppelstunde)'] },
    { id: 'reihe', label: 'Unterrichtsreihe planen', kurz: 'Abfolge der Stunden mit Kompetenzen und Überprüfung', bereich: null,
      dauerLabel: 'Umfang der Reihe', dauerVorschlaege: ['6 Unterrichtsstunden', '8 Unterrichtsstunden', '12 Unterrichtsstunden'] },
    { id: 'arbeit', label: 'Klassenarbeit oder Lernkontrolle erstellen', kurz: 'Sekundarstufe I, mit Erwartungshorizont', bereich: 'sek1',
      dauerLabel: 'Bearbeitungszeit', dauerVorschlaege: ['1 Unterrichtsstunde', '2 Unterrichtsstunden', '3 Unterrichtsstunden'] },
    { id: 'klausur', label: 'Klausur erstellen', kurz: 'Sekundarstufe II, mit Erwartungshorizont', bereich: 'sek2',
      dauerLabel: 'Bearbeitungszeit', dauerVorschlaege: ['90 Minuten', '135 Minuten', '180 Minuten'] },
    { id: 'ewh', label: 'Erwartungshorizont zu eigener Aufgabe', kurz: 'Bewertungsraster für Ihre Aufgabenstellung', bereich: null,
      dauerLabel: 'Bearbeitungszeit', dauerVorschlaege: ['1 Unterrichtsstunde', '2 Unterrichtsstunden', '90 Minuten', '135 Minuten'] }
  ];

  const stufen = [5, 6, 7, 8, 9, 10].map((jg) => ({ value: `Jahrgang ${jg}`, bereich: 'sek1', jg }))
    .concat([
      { value: 'Einführungsphase (EF)', bereich: 'sek2', phase: 'EF' },
      { value: 'Qualifikationsphase Q1', bereich: 'sek2', phase: 'Q1' },
      { value: 'Qualifikationsphase Q2', bereich: 'sek2', phase: 'Q2' }
    ]);

  // gruppe: kern = Deutsch/Englisch/Mathematik, wp = Wahlpflicht, sonst = other subjects.
  // diff: Fachleistungsdifferenzierung (G-/E-Kurse) is possible.
  const faecher = {
    sek1: [
      { name: 'Deutsch', gruppe: 'kern', diff: true, tabelle: 'D' },
      { name: 'Englisch', gruppe: 'kern', diff: true, tabelle: 'E' },
      { name: 'Mathematik', gruppe: 'kern', diff: true, tabelle: 'M' },
      { name: 'Geschichte', gruppe: 'sonst' },
      { name: 'Erdkunde', gruppe: 'sonst' },
      { name: 'Politik', gruppe: 'sonst' },
      { name: 'Biologie', gruppe: 'sonst' },
      { name: 'Chemie', gruppe: 'sonst', diff: true },
      { name: 'Physik', gruppe: 'sonst', diff: true },
      { name: 'Evangelische Religion', gruppe: 'sonst' },
      { name: 'Katholische Religion', gruppe: 'sonst' },
      { name: 'Islamische Religionslehre', gruppe: 'sonst' },
      { name: 'Praktische Philosophie', gruppe: 'sonst' },
      { name: 'Kunst', gruppe: 'sonst' },
      { name: 'Musik', gruppe: 'sonst' },
      { name: 'Sport', gruppe: 'sonst' },
      { name: 'Französisch (Wahlpflicht)', gruppe: 'wp' },
      { name: 'Türkisch (Wahlpflicht)', gruppe: 'wp' },
      { name: 'Arbeitslehre (Wahlpflicht)', gruppe: 'wp' },
      { name: 'Naturwissenschaften (Wahlpflicht)', gruppe: 'wp' },
      { name: 'Darstellen und Gestalten (Wahlpflicht)', gruppe: 'wp' }
    ],
    sek2: [
      'Deutsch', 'Englisch', 'Französisch', 'Spanisch', 'Türkisch', 'Kunst', 'Musik', 'Literatur',
      'Geschichte', 'Sozialwissenschaften', 'Erdkunde', 'Pädagogik', 'Psychologie', 'Philosophie',
      'Evangelische Religion', 'Katholische Religion', 'Islamische Religionslehre',
      'Mathematik', 'Informatik', 'Biologie', 'Chemie', 'Physik', 'Sport'
    ].map((name) => ({ name }))
  };

  const stufeOf = (value) => stufen.find((s) => s.value === value);
  const fachOf = (bereich, name) => (faecher[bereich] || []).find((f) => f.name === name);

  // Kursarten depend on level and subject: G/E courses only where differentiated, LK only from Q1.
  function kursarten(stufeValue, fachName) {
    const stufe = stufeOf(stufeValue);
    if (!stufe) return [];
    if (stufe.bereich === 'sek2') return stufe.phase === 'EF' ? ['Grundkurs (GK)'] : ['Grundkurs (GK)', 'Leistungskurs (LK)'];
    const fach = fachOf('sek1', fachName);
    return fach && fach.diff ? ['Klassenverband', 'Grundkurs (G)', 'Erweiterungskurs (E)'] : ['Klassenverband'];
  }

  // VV zu § 6 APO-S I, Tabelle 4 (Gesamtschule): [Anzahl der Arbeiten, Dauer in Unterrichtsstunden]
  const TABELLE_SEK1 = {
    5: { D: ['6', '1'], E: ['6', 'bis zu 1'], M: ['6', 'bis zu 1'], WP: null },
    6: { D: ['6', '1'], E: ['6', 'bis zu 1'], M: ['6', 'bis zu 1'], WP: null },
    7: { D: ['5–6', '1–2'], E: ['5–6', '1'], M: ['5–6', '1'], WP: ['4–6', 'bis zu 1'] },
    8: { D: ['4–5', '1–2'], E: ['4–5', '1–2'], M: ['4–5', '1–2'], WP: ['4–5', '1'] },
    9: { D: ['4–5', '2–3'], E: ['4–5', '1–2'], M: ['4–5', '1–2'], WP: ['4–5', '1–2'] },
    10: { D: ['3–5', '2–3'], E: ['3–5', '1–2'], M: ['3–5', '2'], WP: ['4–5', '1–2'] }
  };
  const stunden = (d) => `${d} ${/^(bis zu )?1$/.test(d) ? 'Unterrichtsstunde' : 'Unterrichtsstunden'}`;

  // Orientation only, never prefilled values. Every hint names its source and date.
  function hinweise(values) {
    const stufe = stufeOf(values.stufe);
    if (!stufe) return [];
    const hint = (text, quelle) => ({ text, quelle, stand: STAND });

    if (values.auftrag === 'arbeit' && stufe.bereich === 'sek1') {
      const fach = fachOf('sek1', values.fach);
      const quelle = 'VV zu § 6 APO-S I, Tabelle 4 (Gesamtschule)';
      if (!fach) return [];
      if (fach.gruppe === 'sonst') {
        return [hint('Die Tabelle der Verwaltungsvorschrift nennt für dieses Fach keine Klassenarbeiten. Wie schriftliche Überprüfungen hier heißen und geplant werden, regelt die Schule.', quelle)];
      }
      const row = TABELLE_SEK1[stufe.jg][fach.gruppe === 'wp' ? 'WP' : fach.tabelle];
      const first = row
        ? hint(`${fach.name}, ${stufe.value}: ${row[0]} Klassenarbeiten pro Schuljahr, je ${stunden(row[1])}. Die Fachkonferenz entscheidet innerhalb dieser Bandbreite.`, quelle)
        : hint('In Jahrgang 5 und 6 gibt es keinen Wahlpflichtunterricht.', quelle);
      return [first, hint('Klassenarbeiten rechtzeitig ankündigen, innerhalb von drei Wochen korrigieren, zurückgeben und besprechen. Erst danach darf im selben Fach eine neue geschrieben werden.', 'VV 6.1.2 zu § 6 APO-S I')];
    }

    if (values.auftrag === 'klausur' && stufe.bereich === 'sek2') {
      const list = [hint('Pro Woche sollen höchstens drei Klausuren angesetzt werden, pro Tag nur eine.', '§ 14 Abs. 4 APO-GOSt, Fassung vom 01.08.2025')];
      list.push(stufe.phase === 'EF'
        ? hint('Einführungsphase: Klausuren dauern 90 Minuten, in neu einsetzenden Fremdsprachen 45 bis 90 Minuten. Bitte mit der aktuellen Verwaltungsvorschrift abgleichen.', 'VV zu § 14 APO-GOSt, Tabelle 1 (Fassung 2018)')
        : hint('Dauer und Anzahl der Klausuren in der Qualifikationsphase legt die Fachkonferenz im Rahmen der Verwaltungsvorschrift fest. Sie unterscheiden sich nach Halbjahr, Grund- und Leistungskurs.', 'VV zu § 14 APO-GOSt'));
      list.push(hint('Ab 01.08.2027 gilt eine neue APO-GOSt, die unter anderem Klausurzeiten und Leistungsüberprüfungen ändert.', 'Pressemitteilung Land NRW, 24.04.2026'));
      return list;
    }
    return [];
  }

  // Demo values (no real persons or schools).
  const beispiele = {
    stunde: { stufe: 'Jahrgang 9', fach: 'Chemie', kursart: 'Erweiterungskurs (E)', thema: 'Säuren und Basen: Nachweis mit Indikatoren', dauer: '67 Minuten',
      vorwissen: 'Teilchenmodell und einfache Reaktionsgleichungen sind eingeführt.', lerngruppe: 'heterogen, einige Lernende mit sprachlichem Unterstützungsbedarf', material: 'Schülerversuch mit Rotkohlsaft, Arbeitsblatt', wuensche: '' },
    reihe: { stufe: 'Jahrgang 8', fach: 'Geschichte', kursart: 'Klassenverband', thema: 'Industrialisierung und soziale Frage', dauer: '8 Unterrichtsstunden',
      vorwissen: 'Absolutismus und Französische Revolution sind behandelt.', lerngruppe: 'heterogen, lesestarke und leseschwache Lernende', material: 'Lehrwerk, Quellenauszüge', wuensche: 'am Ende eine Urteilsaufgabe' },
    arbeit: { stufe: 'Jahrgang 9', fach: 'Mathematik', kursart: 'Grundkurs (G)', thema: 'Quadratische Funktionen: Scheitelpunktform und Nullstellen', dauer: '2 Unterrichtsstunden',
      vorwissen: 'Lineare Funktionen sicher, Binomische Formeln geübt.', lerngruppe: 'Grundkurs mit Bedarf an strukturierten Hilfen', material: 'Taschenrechner, Formelsammlung', wuensche: '' },
    klausur: { stufe: 'Qualifikationsphase Q1', fach: 'Geschichte', kursart: 'Grundkurs (GK)', thema: 'Nationalsozialismus: Herrschaft und Deutungen', dauer: '135 Minuten',
      vorwissen: 'Quellenanalyse und Darstellungsanalyse sind geübt.', lerngruppe: 'Grundkurs, durchschnittlich leistungsstark', material: 'Quelle und Darstellungstext', wuensche: '' },
    ewh: { stufe: 'Einführungsphase (EF)', fach: 'Chemie', kursart: 'Grundkurs (GK)', thema: 'Chemisches Gleichgewicht', dauer: '90 Minuten',
      vorwissen: '', lerngruppe: '', material: '', wuensche: '',
      vorlage: 'Aufgabe 1: Beschreiben Sie, wie sich das Gleichgewicht der Esterbildung bei Zugabe von Essigsäure verändert. (6 Punkte)\nAufgabe 2: Erklären Sie die Wirkung eines Katalysators auf die Gleichgewichtslage. (8 Punkte)' }
  };

  return { auftraege, stufen, faecher, kursarten, hinweise, beispiele, stufeOf, fachOf, STAND };
})();

if (typeof module !== 'undefined') module.exports = UNTERRICHT;
