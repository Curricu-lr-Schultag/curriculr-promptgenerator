'use strict';

// Example values for the 21 fields of action (keys equal the <option> values).
const EXAMPLES_BY_FIELD = {
  'Unterrichtsentwicklung & schulinterne Curricula (Sek I / Sek II)': {
    fragestellung: 'Wie entwickeln sich die Lernerfolge in den E- und G-Kursen im Fach Mathematik der Jahrgänge 7 bis 10 nach Einführung der neuen schulinternen Kompetenzchecklisten?',
    zeitraum: 'Schuljahre 2023/24 bis 2025/26 (1. und 2. Halbjahr im Vergleich)',
    datenquelle: 'Anonymisierte Zeugnisnoten-Übersicht aus SchILD-NRW (Jg. 7–10), Ergebnisse der Parallelarbeiten sowie Rückmeldebögen der Fachkonferenz Mathematik'
  },
  'Äußere & innere Differenzierung (G-/E-Kurse, Wahlpflichtbereich WP I)': {
    fragestellung: 'Wie hoch ist die Durchlässigkeit zwischen Grund- und Erweiterungskursen (Umstufungen G nach E und E nach G) in den Jahrgängen 7 bis 9 und wie korreliert sie mit der Abschlussprognose (HA10, FOR, FOR-Q)?',
    zeitraum: 'Schuljahre 2022/23 bis 2025/26 (Konferenzbeschlüsse zum Halbjahreswechsel)',
    datenquelle: 'Anonymisierte Kurswechsel-Statistik der Abteilungsleitung II (Jg. 7–9) sowie Notenspiegel der Fächer Englisch, Mathematik, Deutsch und Physik/Chemie'
  },
  'Selbstgesteuertes Lernen, Lernzeiten (SegeL) & EVA-Phasen (Sek I / Sek II)': {
    fragestellung: 'Wie wirksam nutzen die Jahrgänge 5 bis 8 die gebundenen Lernzeiten (SegeL) im Vergleich zu den EVA-Aufgaben (eigenverantwortliches Arbeiten) in der Einführungs- und Qualifikationsphase (EF bis Q2)?',
    zeitraum: 'Schuljahr 2025/26 (Quartale Q1 bis Q3, SW 01 bis SW 30)',
    datenquelle: 'Auswertung der Lernzeiten-Logbücher (Sek I), Kursbuch-Einträge zu EVA-Phasen in der Oberstufe sowie anonyme Befragung von Lehrkräften und Lernenden'
  },
  'Durchgängige Sprachbildung & sprachsensibler Fachunterricht (Kl. 5–13)': {
    fragestellung: 'Welchen Einfluss hat der Einsatz sprachsensibler Operatoren- und Textsortenhilfen im gesellschaftswissenschaftlichen und naturwissenschaftlichen Unterricht auf die schriftlichen Leistungen in Klasse 6 bis 10?',
    zeitraum: 'Schuljahre 2024/25 und 2025/26 (jeweils 1. und 2. Halbjahr)',
    datenquelle: 'Anonymisierte Leistungsübersichten in Gesellschaftslehre (GL) und Naturwissenschaften (NW), Ergebnisse der Sprachstandserhebungen in Klasse 5/6 sowie Fachkonferenzprotokolle'
  },
  'Leistungsbewertung, Prüfungen & Abschlüsse (VERA 8, ZP 10, Zentralabitur)': {
    fragestellung: 'In welchen Kompetenzbereichen weichen die Prüfungsnoten der Zentralen Prüfungen 10 (ZP 10) und des Zentralabiturs (Q2) um mehr als eine Notenstufe von den Vornoten ab?',
    zeitraum: 'Prüfungsjahrgänge 2023, 2024 und 2025 (SW 32 bis SW 40)',
    datenquelle: 'Anonymisierte ZP-10- und Abitur-Auswertungsbögen aus SchILD-NRW und KMStat, Vergleichsarbeiten VERA 8 sowie Fachprüfungsprotokolle in Deutsch, Englisch und Mathematik'
  },
  'Klausur-, Klassenarbeits- & Prüfungsplanung (Taktung, Nachschreiber, Sek I/II)': {
    fragestellung: 'Wie lassen sich Klausur- und Klassenarbeitstermine in den Jahrgängen 9/10 sowie in der EF, Q1 und Q2 über die vier Quartale verteilen, um Belastungsspitzen und Nachschreibtermine zu minimieren?',
    zeitraum: 'Schuljahr 2025/26 und Planungsentwurf 2026/27 (SW 01 bis SW 41, Quartale 1 bis 4)',
    datenquelle: 'Export aus dem Curricu:lr Klausurplaner (Klausurdichte pro Schulwoche), Statistik der Nachschreibtermine der Oberstufenleitung sowie Vorgaben der APO-S I und APO-GOSt'
  },
  'Lernstandsdiagnostik, Kompetenzraster & individuelle Rückmeldekultur': {
    fragestellung: 'Wie korrelieren die Ergebnisse der Eingangsdiagnostik in Jahrgang 5 (Lesen, Rechtschreiben, Grundrechenarten) mit der Notenentwicklung bis Ende Klasse 6?',
    zeitraum: 'Kohorten der Eingangsjahrgänge 2023/24 und 2024/25 (Verlauf Klasse 5.1 bis 6.2)',
    datenquelle: 'Anonymisierte Auswertungen der standardisierten Diagnosetests in SW 03 bis SW 06, Kompetenzraster-Rückmeldungen und Halbjahreszeugnisse der Abteilungsleitung I'
  },
  'Individuelle Förderung, Inklusion & Gemeinsames Lernen (AO-SF, MPT, DaZ)': {
    fragestellung: 'Welche Lernfortschritte erzielen Schülerinnen und Schüler im Gemeinsamen Lernen (Förderschwerpunkte Lernen, ESE, Sprache) sowie in der Erstförderung (DaZ) beim gestuften Übergang in den Regelunterricht?',
    zeitraum: 'Schuljahr 2024/25 und 1. Halbjahr 2025/26 (Klassen 5 bis 10)',
    datenquelle: 'Anonymisierte Förderplanauswertungen des multiprofessionellen Teams (MPT), DaZ-Sprachstandsprofile und Protokolle der Förderkonferenzen'
  },
  'Begabungsförderung, Forderangebote & Wettbewerbe (MINT, Sprachen, Kultur)': {
    fragestellung: 'Wie entwickelt sich die Teilnahmequote an Forder-AGs, Zertifikatskursen (DELF, Cambridge) und MINT-Wettbewerben in den Jahrgängen 6 bis 13 und wie wirkt sich dies auf die Kurswahlen in der Sek II aus?',
    zeitraum: 'Schuljahre 2023/24 bis 2025/26',
    datenquelle: 'Anonymisierte Teilnahmestatistik der Begabungsförderung, LuPO-Kurswahldaten (Leistungskurse und Projektkurse in Q1) sowie Zertifikatsübersichten'
  },
  'Übergänge & Schullaufbahnberatung (Grundschule → Kl. 5, Sek I → EF/Q1/Q2)': {
    fragestellung: 'Welche Faktoren unterstützen den erfolgreichen Übergang von Schülerinnen und Schülern mit FOR-Q aus unserem Jahrgang 10 (inkl. Realschul- und Seiteneinsteigern) in die Einführungsphase (EF) bis zum Abitur (Q2)?',
    zeitraum: 'Kohorten der Einführungsphasen 2022/23 bis 2025/26 (Verlauf EF bis Q2)',
    datenquelle: 'Anonymisierte LuPO- und SchILD-NRW-Laufbahndaten der Oberstufenberatung, Grundschulempfehlungen (Jg. 5) sowie Wiederholer- und Abbruchquoten'
  },
  'Berufliche Orientierung, Praxisphasen & Anschlüsse (KAoA, Praktika, Sek I/II)': {
    fragestellung: 'Wie passgenau münden die Potenzialanalyse (Jg. 8), die Berufsfelderkundungen und die Betriebspraktika (Jg. 9/10 und EF) in tragfähige Anschlussvereinbarungen nach Klasse 10 bzw. nach dem Abitur?',
    zeitraum: 'Entlassjahrgänge 2023/24 und 2024/25 (Klassen 10 sowie Q2)',
    datenquelle: 'Anonymisierte KAoA-Dokumentation der Studien- und Berufswahlkoordination (StuBO), Anschlussbefragung der Abgängerinnen und Abgänger sowie Praktikumsauswertungen'
  },
  'Lernen im digitalen Wandel, Medienkonzept & KI im Unterricht (MKR NRW)': {
    fragestellung: 'In welchem Umfang sind die sechs Kompetenzbereiche des Medienkompetenzrahmens NRW (inkl. reflektierter KI-Nutzung) in den Arbeitsplänen der Jahrgänge 5 bis 13 verbindlich verankert und technisch abgesichert?',
    zeitraum: 'Ist-Stand im Schuljahr 2025/26 (Vergleich zum Medienkonzept 2023)',
    datenquelle: 'Schulisches Medienkonzept, Auswertung der digitalen Klassenbücher und Lernplattform-Nutzung (IServ/Moodle ohne Personenbezug) sowie Rückmeldungen der Medienbeauftragten'
  },
  'Bildung für nachhaltige Entwicklung (BNE), Demokratiebildung & Projektlernen': {
    fragestellung: 'Wie nachhaltig sind die Projektwochen, Gesellschaftslehre-Module und WP-Kurse zu BNE und Demokratiebildung über die Jahrgänge 5 bis 13 verteilt und wie bewerten die Lerngruppen den Praxisbezug?',
    zeitraum: 'Schuljahre 2024/25 und 2025/26 (inkl. Projektwoche in Q4)',
    datenquelle: 'Dokumentation der BNE-Koordination, schulinterne Curricula der Fächer GL/SW/NW sowie anonyme Evaluationsbögen nach den Projekttagen'
  },
  'Gesundheitsförderung, Prävention, Kinderschutz & Krisenintervention': {
    fragestellung: 'Welche Belastungsfaktoren melden Lerngruppen und Lehrkräfte in den Jahrgängen 5 bis 13 zurück und wie greifen unsere Präventionsbausteine (Medienscouts, Suchtprävention, Schutzkonzept)?',
    zeitraum: 'Schuljahre 2024/25 und 2025/26 (Halbjahresauswertung)',
    datenquelle: 'Aggregierte, anonymisierte Jahresstatistik des Beratungsteams und der Schulsozialarbeit, Evaluationsdaten der Präventionstage sowie Rückmeldungen des Arbeitskreises Lehrergesundheit'
  },
  'Schulklima, Soziales Lernen & Fehlzeitenprävention (Klassen 5–13)': {
    fragestellung: 'Wie verteilen sich entschuldigte und unentschuldigte Fehlzeiten über die Jahrgänge 5 bis 13 im Verlauf der vier Quartale und welche Wirkung zeigt das gestufte Beratungskonzept ab Jahrgang 8?',
    zeitraum: 'Schuljahr 2024/25 im Vergleich zum 1. Halbjahr 2025/26 (Aufschlüsselung nach Schulwochen SW 01 bis SW 40)',
    datenquelle: 'Aggregierte Fehlzeitenstatistik aus dem digitalen Klassenbuch (Jahrgänge 5–13) sowie anonymisierte Statistik der Beratungslehrkräfte und Stufenleitungen'
  },
  'Gebundener Ganztag, Rhythmisierung, Mensa & außerunterrichtliches Schulleben': {
    fragestellung: 'Wie werden die Arbeitsgemeinschaften, offenen Pausenangebote und das Mensaband im gebundenen Ganztag von den Jahrgängen 5 bis 7 im Vergleich zu den Jahrgängen 8 bis 10 angenommen?',
    zeitraum: '1. und 2. Halbjahr des Schuljahres 2025/26',
    datenquelle: 'Einwahllisten und Auslastungszahlen der Ganztagskoordination, Mensa-Frequentierung pro Wochentag sowie Ergebnisse der anonymen Schüler- und Elternbefragung'
  },
  'Demokratische Partizipation (SV, Klassenrat) & Elternmitwirkung': {
    fragestellung: 'Welche Beteiligungsformate (Klassenrat Jg. 5–10, SV-Vollversammlung, Elternsprechtage, digitale Infoabende) erreichen Schüler- und Elternschaft in Sek I und Sek II am zuverlässigsten?',
    zeitraum: 'Schuljahre 2024/25 und 2025/26',
    datenquelle: 'Teilnahmequoten an Elternsprechtagen und Infoabenden (WP-Wahl Jg. 6, ZP 10, LuPO-Abend EF), Protokolle der Schülervertretung (SV) und Kurzevaluation der Schulpflegschaft'
  },
  'Jahrestermin-, Konferenz- & Veranstaltungskoordination (Schuljahresplanung)': {
    fragestellung: 'In welchen Schulwochen (SW 01 bis SW 41) überlagern sich Konferenzen, Prüfungen, Elternabende und Fahrten besonders stark und wie lässt sich der Jahresterminplan für das kommende Schuljahr entzerren?',
    zeitraum: 'Laufendes Schuljahr 2025/26 im Abgleich mit dem Entwurfs-Terminplan 2026/27 (Quartale 1 bis 4)',
    datenquelle: 'Export aus dem Curricu:lr Terminplan (Kategorien Jg. 5/6, Jg. 7/8, Jg. 9/10, Oberstufe, Inklusion, Konferenzen), Ferienordnung NRW sowie Rückmeldungen aus Lehrerkonferenz und Steuergruppe'
  },
  'Schulorganisation, Stunden-/Vertretungsplanung & Ressourcensteuerung': {
    fragestellung: 'In welchen Jahrgangsstufen (5–13), Wochentagen und Fächergruppen entsteht der höchste Vertretungsbedarf und wie hoch ist der Anteil des fachfremd vertretenen Unterrichts bzw. eigenverantwortlichen Arbeitens (EVA)?',
    zeitraum: 'Schuljahr 2025/26 (Schulwochen SW 01 bis SW 30, getrennt nach Quartal 1 bis 3)',
    datenquelle: 'Monatliche Vertretungs- und Ausfallstatistik aus Untis (ohne Personenbezug), Statistik zur Unterrichtsversorgung (KLD NRW) sowie Rückmeldungen der Abteilungsleitungen I, II und III'
  },
  'Personalentwicklung, multiprofessionelle Teams (Jg.-Teams, MPT) & Fortbildung': {
    fragestellung: 'Welche Fortbildungsbedarfe melden die Jahrgangsteams (5–10), die Fachkonferenzen und das multiprofessionelle Team (MPT) zurück und wie passen diese zu den aktuellen Schulentwicklungsvorhaben?',
    zeitraum: 'Schuljahre 2025/26 und Fortbildungsplanung 2026/27',
    datenquelle: 'Anonyme Bedarfsabfrage des Fortbildungsbeauftragten, Auswertung der Pädagogischen Tage sowie Fortbildungsbudget-Übersicht der Schulleitung'
  },
  'Schulprogramm, interne Evaluation & Qualitätsanalyse (Referenzrahmen NRW)': {
    fragestellung: 'Welche Entwicklungsziele aus unserem letzten Schulprogramm-Zyklus wurden nachweislich erreicht und welche Prioritäten ergeben sich daraus für die nächste Zielvereinbarung der Steuergruppe?',
    zeitraum: 'Evaluationszeitraum 2023 bis 2026',
    datenquelle: 'Fortschrittsberichte der Steuergruppe, Ergebnisse der internen Kurzevaluationen (Lehren & Lernen, Schulkultur) sowie Kriterien des Referenzrahmens Schulqualität NRW'
  }
};

if (typeof module !== 'undefined') module.exports = EXAMPLES_BY_FIELD;
