'use strict';

// Builds the prompt text for the area "Unterricht und Prüfungen" (pure function).
const unterrichtCatalog = typeof module !== 'undefined' ? require('./catalog.js') : UNTERRICHT;

// Subject-specific rules, only for subjects with a reviewed module.
function fachBausteine(fach) {
  if (fach === 'Chemie') {
    return [
      '• Kompetenzbereiche des Kernlehrplans Chemie NRW: Umgang mit Fachwissen, Erkenntnisgewinnung, Kommunikation, Bewertung. Ordne Lernziele bzw. Aufgaben diesen Bereichen zu.',
      '• Reaktionsgleichungen müssen stöchiometrisch und in den Ladungen ausgeglichen sein. Formeln, Ionen und Einheiten korrekt schreiben.',
      '• Bei Schülerversuchen: Chemikalien, Geräte, Schutzmaßnahmen und Entsorgung nennen. Gefahrenhinweise (GHS, H- und P-Sätze) nur angeben, wenn du sie sicher kennst, sonst „Bitte prüfen (RISU NRW)“. Die Gefährdungsbeurteilung bleibt meine Aufgabe.'
    ];
  }
  if (fach === 'Geschichte') {
    return [
      '• Kompetenzbereiche des Kernlehrplans Geschichte NRW: Sachkompetenz, Methodenkompetenz, Urteilskompetenz, Handlungskompetenz. Ordne Lernziele bzw. Aufgaben diesen Bereichen zu.',
      '• Quellen: Gattung, Verfasser und Entstehungszeit nennen. Zitiere nur Quellen, die es wirklich gibt. Kürzt du einen Text oder formulierst du ihn selbst, kennzeichne das ausdrücklich. Erfinde keine Originalzitate.',
      '• Trenne Sachurteil und Werturteil und mache die Perspektive von Quellen und Darstellungen sichtbar.'
    ];
  }
  return [];
}

const SEPARATOR = '---';

const AUFTRAG = {
  stunde: (v) => ({
    aufgabe: `Plane eine Unterrichtsstunde zum Thema „${v.thema}“.`,
    ausgabe: [
      '1. Kurzüberblick: Stellung der Stunde, Kernidee in zwei bis drei Sätzen',
      '2. Lernziele, operationalisiert („Die Lernenden können …“), je Lernziel der passende Kompetenzbereich bzw. die Kompetenzerwartung des Kernlehrplans',
      `3. Stundenverlauf als Tabelle mit den Spalten Phase | Zeit in Minuten (Summe = ${v.dauer}) | Handeln der Lehrkraft | Handeln der Lernenden | Sozialform | Material | Differenzierung`,
      '4. Ergebnissicherung und Tafelbild bzw. Heftaufschrieb als Vorschlag',
      '5. Differenzierung: Hilfen für Lernende, die Unterstützung brauchen, und Erweiterung für schnelle Lernende',
      '6. Puffer und Alternativen, falls die Zeit knapp wird',
      '7. Materialliste'
    ]
  }),
  reihe: (v) => ({
    aufgabe: `Plane eine Unterrichtsreihe zum Thema „${v.thema}“.`,
    ausgabe: [
      '1. Leitfrage bzw. Kontext der Reihe und Anknüpfung an das Vorwissen',
      '2. Lernziele der Reihe, operationalisiert, mit Kompetenzbereichen bzw. Kompetenzerwartungen des Kernlehrplans',
      `3. Sequenzplanung als Tabelle (Umfang: ${v.dauer}) mit den Spalten Nr. | Stundenthema | Lernziel | Kompetenzen | Methode und Material | Differenzierung`,
      '4. Leistungsüberprüfung in und am Ende der Reihe (Form und Zeitpunkt als Vorschlag für die Fachkonferenz)',
      '5. Materialübersicht und Zeitpuffer',
      '6. Hinweise für die Abstimmung im Fachteam'
    ]
  }),
  arbeit: (v) => ({
    aufgabe: `Erstelle eine Klassenarbeit bzw. schriftliche Lernkontrolle zum Thema „${v.thema}“ (Bearbeitungszeit: ${v.dauer}).`,
    ausgabe: [
      '1. Konzept: geprüfte Kompetenzen und Inhalte, Verteilung auf die Anforderungsbereiche I bis III mit kurzer Begründung',
      '2. Fassung für Lernende: Deckblatt (Fach, Jahrgang, Kursart, Bearbeitungszeit, Hilfsmittel, Platz für Name und Datum), Aufgaben mit Operatoren, Punkte je Teilaufgabe, Gesamtpunktzahl',
      '3. Erwartungshorizont als Tabelle: Teilaufgabe | erwartete Leistung (gleichwertige Lösungswege kennzeichnen) | Punkte | Anforderungsbereich',
      '4. Vorschlag für einen Notenschlüssel, ausdrücklich als Vorschlag zur Abstimmung in der Fachkonferenz',
      '5. Hilfen und Differenzierung innerhalb der Arbeit, passend zur Kursart',
      '6. Kurze Rückmeldung zur Passung von Umfang und Bearbeitungszeit'
    ]
  }),
  klausur: (v) => ({
    aufgabe: `Erstelle eine Klausur zum Thema „${v.thema}“ (Bearbeitungszeit: ${v.dauer}). Stelle sie ohne Wahlaufgaben zusammen, sofern ich nichts anderes angebe.`,
    ausgabe: [
      '1. Konzept: Inhaltsfeld, geprüfte Kompetenzerwartungen, Verteilung auf die Anforderungsbereiche I bis III passend zu Kursart und Phase, mit kurzer Begründung',
      '2. Fassung für Lernende: Deckblatt (Fach, Kursart, Phase, Bearbeitungszeit, Hilfsmittel), Materialien (M 1, M 2 …) mit vollständigen Angaben, Aufgaben mit Operatoren und Anforderungsbereich, Bewertungseinheiten (BE) je Teilaufgabe, Gesamtzahl der BE',
      '3. Erwartungshorizont als Tabelle: Teilaufgabe | erwartete Leistung (gleichwertige Lösungswege kennzeichnen) | max. BE | erreicht',
      '4. Darstellungsleistung: Wird sie für das Fach gesondert bewertet, weise sie aus und nenne die Vorgabe, an der du dich orientierst',
      '5. Vorschlag für die Zuordnung von Punkten zu Notenpunkten, ausdrücklich als Vorschlag zur Abstimmung in der Fachkonferenz',
      '6. Rückmeldung, ob Umfang und Bewertungseinheiten zur Bearbeitungszeit passen'
    ]
  }),
  ewh: (v) => ({
    aufgabe: `Erstelle zu den unten eingefügten Aufgaben zum Thema „${v.thema}“ einen Erwartungshorizont und ein Bewertungsraster (Bearbeitungszeit: ${v.dauer}). Ändere die Aufgaben nicht. Weise gesondert darauf hin, wenn eine Aufgabe mehrdeutig oder nicht lösbar ist.`,
    ausgabe: [
      '1. Erwartungshorizont als Tabelle: Teilaufgabe | erwartete Leistung (gleichwertige Lösungswege kennzeichnen) | Punkte | Anforderungsbereich',
      '2. Bewertungsraster mit Punkteverteilung und Hinweisen zur Vergabe von Teilpunkten',
      '3. Typische Fehler und Hinweise für die Korrektur',
      '4. Vorschlag für einen Notenschlüssel, ausdrücklich als Vorschlag zur Abstimmung in der Fachkonferenz',
      '5. Rückmeldung zu Operatoren, Punkteverteilung und Passung zur Bearbeitungszeit'
    ]
  })
};

function buildUnterrichtPrompt(values) {
  const c = unterrichtCatalog;
  const text = (key) => (values[key] || '').trim();
  const v = {
    thema: text('thema') || '[Bitte Thema eintragen]',
    dauer: text('dauer') || '[Bitte angeben]'
  };
  const stufe = c.stufeOf(values.stufe);
  const sek2 = stufe && stufe.bereich === 'sek2';
  const auftrag = c.auftraege.find((a) => a.id === values.auftrag) || c.auftraege[0];
  const parts = AUFTRAG[auftrag.id](v);
  const kursart = text('kursart');

  const rahmen = [
    '• Schulform: Gesamtschule in Nordrhein-Westfalen (NRW)',
    `• Stufe: ${values.stufe}`,
    `• Fach: ${values.fach}`,
    `• Kursart: ${kursart}`,
    `• Thema: ${v.thema}`,
    `• ${auftrag.dauerLabel}: ${v.dauer}`,
    ...[
      ['Vorwissen und Stand der Lerngruppe', 'vorwissen'],
      ['Lerngruppe (allgemein, ohne Namen)', 'lerngruppe'],
      ['Material, Lehrwerk, Hilfsmittel', 'material'],
      ['Besondere Wünsche', 'wuensche']
    ].filter(([, key]) => text(key)).map(([label, key]) => `• ${label}: ${text(key)}`)
  ];

  const vorgaben = sek2
    ? `Maßgeblich sind der Kernlehrplan NRW für die gymnasiale Oberstufe im Fach ${values.fach}, die APO-GOSt und die Beschlüsse unserer Fachkonferenz. Beachte den Unterschied zwischen Grund- und Leistungskurs (Anspruchsniveau, Umfang, Selbstständigkeit).`
    : `Maßgeblich sind der Kernlehrplan NRW für die Gesamtschule im Fach ${values.fach}, die APO-S I und die Beschlüsse unserer Fachkonferenz.`;
  const niveau = /Grundkurs \(G\)|Erweiterungskurs \(E\)/.test(kursart)
    ? ' Passe Anspruchsniveau und Hilfen an die Kursart an (Grundkurs: mehr Strukturierung und Hilfen, Erweiterungskurs: mehr Selbstständigkeit und Transfer).'
    : '';

  const regeln = [
    '1. Vorgaben und Quellen: Nenne Kompetenzen, Inhaltsfelder und Rechtsgrundlagen nur, wenn du sie sicher kennst. Erfinde keine Quellen, Paragrafen, Seitenzahlen oder Operatoren. Kennzeichne Unsicheres mit „Bitte prüfen“.',
    '2. Fachliche Korrektheit: Alle Aussagen, Rechnungen und Beispiele müssen korrekt und für die Stufe angemessen sein. Reduziere didaktisch, ohne falsch zu vereinfachen.',
    '3. Heterogene Lerngruppe: Plane für eine Gesamtschul-Lerngruppe mit mindestens zwei Niveaustufen, sprachlichen Hilfen und Erweiterung für schnelle Lernende. Beschreibe die Gruppe nicht über einzelne Personen.',
    '4. Datenschutz: Verwende keine Namen oder Daten echter Schülerinnen und Schüler. Nutze bei Bedarf Platzhalter.'
  ];
  if (['arbeit', 'klausur', 'ewh'].includes(auftrag.id)) {
    regeln.push('5. Aufgaben: Verwende die in NRW für das Fach gültigen Operatoren. Kennst du die Liste nicht sicher, nutze gängige Operatoren und vermerke das unter „Bitte prüfen“. Gestalte Aufgaben mit Materialbezug, sodass sie nicht allein mit einem KI-Dienst lösbar sind. Punkte bzw. Bewertungseinheiten müssen zur Bearbeitungszeit passen.');
  }
  const fach = fachBausteine(values.fach);
  const fachBlock = fach.length ? ['', `FACHSPEZIFISCHE HINWEISE (${values.fach})`, ...fach] : [];

  const tail = auftrag.id === 'ewh'
    ? [SEPARATOR, 'AUFGABENSTELLUNG(EN), ZU DENEN DER ERWARTUNGSHORIZONT ERSTELLT WERDEN SOLL (ohne Namen):', text('vorlage') || '[Hier die Aufgabenstellung(en) einfügen]']
    : [SEPARATOR, 'ERGÄNZUNGEN (optional, ohne Namen und Einzelnoten):', '[Hier bei Bedarf Material, Textauszüge oder Wünsche ergänzen]'];

  return [
    'ROLLE & KONTEXT',
    `Du unterstützt mich als erfahrene Fachlehrkraft und Fachdidaktik-Beratung für ${values.fach} an einer Gesamtschule in Nordrhein-Westfalen. ${vorgaben}${niveau}`,
    '',
    'RAHMEN',
    ...rahmen,
    '',
    'AUFTRAG',
    parts.aufgabe,
    '',
    'QUALITÄTSREGELN (ZWINGEND EINZUHALTEN)',
    ...regeln,
    ...fachBlock,
    '',
    'GEWÜNSCHTE AUSGABE',
    ...parts.ausgabe,
    'Beende die Antwort mit der Liste „Bitte prüfen“: alle Punkte, die ich fachlich, rechtlich oder organisatorisch selbst überprüfen muss.',
    '',
    ...tail
  ].join('\n');
}

if (typeof module !== 'undefined') module.exports = buildUnterrichtPrompt;
