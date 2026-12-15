'use strict';

// Builds the prompt text from the form values.
function buildPromptText(values) {
  const handlungsfeld = values.handlungsfeld.trim();
  const ergebnis = values.ergebnis.trim();
  const fragestellung = values.fragestellung.trim() || '[Bitte Fragestellung hier eintragen oder im Formular ergänzen]';
  const zeitraum = values.zeitraum.trim() || '[Bitte betrachteten Zeitraum hier eintragen]';
  const datenquelle = values.datenquelle.trim() || '[Bitte verwendete Datenquelle(n) hier benennen und ggf. anonymisierte Rohdaten unten anfügen]';

  return [
    'ROLLE & SCHULISCHER KONTEXT',
    'Du unterstützt uns als wissenschaftlich und schulpraktisch fundierte Analyse- und Planungshilfe an einer Gesamtschule in Nordrhein-Westfalen (NRW) mit den Jahrgangsstufen 5 bis 13.',
    'Berücksichtige die spezifischen Rahmenbedingungen einer Gesamtschule des Landes NRW: das längere gemeinsame Lernen in der Sekundarstufe I (Klassen 5–10 inkl. Wahlpflichtbereich WP I ab Klasse 7, Fachleistungsdifferenzierung in Grund- und Erweiterungskurse sowie alle Abschlüsse nach APO-S I: HA9, HA10, FOR, FOR-Q) sowie die gymnasiale Oberstufe in der Sekundarstufe II (Einführungsphase EF und Qualifikationsphase Q1/Q2 bis zum Abitur nach APO-GOSt).',
    '',
    'AUFTRAGSPARAMETER',
    '• Handlungsfeld: ' + handlungsfeld,
    '• Leitende Fragestellung: ' + fragestellung,
    '• Betrachteter Zeitraum: ' + zeitraum,
    '• Zugrunde liegende Datenquelle(n): ' + datenquelle,
    '• Gewünschtes Ergebnis: ' + ergebnis,
    '',
    'VERBINDLICHE QUALITÄTS- UND METHODIKANFORDERUNGEN (ZWINGEND EINZUHALTEN)',
    '',
    '1. Strikte Trennung von Befunden und Hypothesen:',
    '   Gliedere deine Auswertung zwingend in zwei klar getrennte Abschnitte:',
    '   a) Gesicherte Befunde (Beobachtungen & Datenfakten):',
    '      Führe hier ausschließlich Aussagen auf, die sich unmittelbar, objektiv und zweifelsfrei aus den genannten Datenquellen ablesen lassen, ohne spekulative Ursachenzuschreibung.',
    '   b) Hypothesen & pädagogische Erklärungsansätze:',
    '      Formuliere mögliche Ursachen, Wirkungszusammenhänge und Deutungen explizit im Konjunktiv bzw. als prüfbare Hypothesen. Gib zu jeder Hypothese an, anhand welcher zusätzlichen Indikatoren oder Rückmeldungen (z. B. aus Jahrgangsteams, Fachkonferenzen oder Schülerfeedback) sie überprüft werden kann.',
    '',
    '2. Vollständige und transparente Rechenwege:',
    '   Lege bei sämtlichen Kennzahlen, Prozentwerten, Mittelwerten, Verteilungen, Veränderungsraten oder Prognosen den kompletten Rechenweg offen:',
    '   • Verwendete Formel bzw. Berechnungslogik,',
    '   • eingesetzte Ausgangswerte und exakte Bezugsgrößen (Grundgesamtheit N je Jahrgang/Kurs),',
    '   • nachvollziehbare Zwischenschritte sowie angewandte Rundungsregeln,',
    '   • klare Unterscheidung zwischen Veränderungen in Prozentpunkten und relativen Veränderungen in Prozent.',
    '   Falls Daten für eine Berechnung unvollständig sind, benenne die Datenlücke ausdrücklich und schätze keine fiktiven Zahlenwerte.',
    '',
    '3. Quellenangaben & Belegpflicht:',
    '   • Belege jeden Befund präzise mit Verweis auf die jeweilige Stelle in der genannten Datenquelle.',
    '   • Stütze schulrechtliche, curriculare oder qualitätsbezogene Hinweise auf die einschlägigen Vorgaben des Landes NRW (insb. SchulG NRW, APO-S I, APO-GOSt, Kernlehrpläne NRW für die Gesamtschule sowie Referenzrahmen Schulqualität NRW) und nenne die genaue Quelle.',
    '   • Kennzeichne transparent, welche Aussagen direkt aus den bereitgestellten Daten stammen und welche auf allgemeinem bildungswissenschaftlichem Fachwissen beruhen. Erfinde unter keinen Umständen Quellen, Paragrafen oder empirische Werte.',
    '',
    'GEWÜNSCHTE AUSGABESTRUKTUR',
    'Erstelle das gewünschte Ergebnis („' + ergebnis + '“) übersichtlich gegliedert in:',
    '1. Kurzüberblick & Ausgangslage (Zeitraum und Datenbasis)',
    '2. Teil A: Empirische Befunde inklusive Tabellen und offengelegter Rechenwege',
    '3. Teil B: Deutungshypothesen und offene Prüfungsfragen (strikt getrennt von Teil A)',
    '4. Konkrete, umsetzbare Handlungsoptionen für unsere Gesamtschule (differenziert nach Sek I / Kl. 5–10 und Sek II / EF–Q2, sofern relevant)',
    '5. Quellen-, Daten- und Rechtsgrundlagenverzeichnis',
    '',
    '---',
    'DATENBASIS / ZUSÄTZLICHE ANGABEN (nur anonymisierte bzw. aggregierte Daten ohne Personenbezug einfügen):',
    '[Hier bei Bedarf anonymisierte Tabellenwerte oder Eckdaten ergänzen]'
  ].join('\n');
}

if (typeof module !== 'undefined') module.exports = buildPromptText;
