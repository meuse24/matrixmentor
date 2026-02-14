export interface CurriculumMapRow {
  bereich: string;
  lehrplanBezug: string;
  handlungsdimension: string;
  umsetzungImTool: string;
  pruefungsformat: string;
}

export const curriculumMap: CurriculumMapRow[] = [
  {
    bereich: 'Matrizenschreibweise und Begriffe',
    lehrplanBezug: 'Matrizenbegriff, Zeilen/Spalten, Vektoren',
    handlungsdimension: 'Operieren & Technologie',
    umsetzungImTool: 'Lektion Grundlagen + Quiz zu Dimensionen/Einträgen',
    pruefungsformat: 'Kurztest Teil A',
  },
  {
    bereich: 'Matrixoperationen (+, -, ·, inverse Matrix)',
    lehrplanBezug: 'Rechenoperationen mit Matrizen',
    handlungsdimension: 'Operieren & Technologie',
    umsetzungImTool: 'Lektionen Addition, Skalar, Multiplikation, Inverse',
    pruefungsformat: 'Übungsmodus + W2-Überprüfung',
  },
  {
    bereich: 'LGS in Matrixform',
    lehrplanBezug: 'LGS formal darstellen und lösen',
    handlungsdimension: 'Modellieren & Transferieren',
    umsetzungImTool: 'Lektion LGS mit Gauß + Aufgaben',
    pruefungsformat: 'Kompetenzaufgaben mit Interpretation',
  },
  {
    bereich: 'Wirtschaftliche Matrixmodellierung',
    lehrplanBezug: 'Wirtschaftliche Anwendungen, Gozinto-Ideen',
    handlungsdimension: 'Modellieren / Interpretieren / Argumentieren',
    umsetzungImTool: 'Neue Lektion Wirtschaftliche Modellierung (W2)',
    pruefungsformat: 'W2-Aufgaben und Kompetenzüberprüfung',
  },
  {
    bereich: 'Interpretation und Kommunikation',
    lehrplanBezug: 'Ergebnisse deuten und fachsprachlich argumentieren',
    handlungsdimension: 'Interpretieren & Dokumentieren; Argumentieren & Kommunizieren',
    umsetzungImTool: 'Erklärtexte, Feedbacklogik, W2-Check-Auswertung je Dimension',
    pruefungsformat: 'Rubric-orientierte Auswertung',
  },
];

export interface SourceRef {
  title: string;
  url: string;
  note: string;
}

export const backgroundSources: SourceRef[] = [
  {
    title: 'RIS: HAK Digital Business (Anlage A1.1, geltende Fassung)',
    url: 'https://ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Anlage=1%2F01.1&Artikel=&FassungVom=2026-01-30&Gesetzesnummer=10008944&Paragraf=&ShowPrintPreview=True&Uebergangsrecht=',
    note: 'Rechtsgrundlage der Lehrplaninhalte.',
  },
  {
    title: 'matura.gv.at: Angewandte Mathematik (SRDP, BHS)',
    url: 'https://www.matura.gv.at/srdp/angewandte-mathematik',
    note: 'Rahmen zu Teil A/Teil B, Technologieeinsatz, Kompetenzorientierung.',
  },
  {
    title: 'matura.gv.at: Cluster-Einteilung (W2 enthält HAK Digital Business)',
    url: 'https://www.matura.gv.at/index.php?eID=dumpFile&f=4481&t=f&token=b48be6820546fcfb61d5ce6402dee02357c9e0c2',
    note: 'Zuordnung der Schulformen zu standardisierten Clustern.',
  },
  {
    title: 'matura.gv.at: Schulformspezifische Kompetenzen W2',
    url: 'https://www.matura.gv.at/index.php?eID=dumpFile&f=5981&t=f&token=82c55102da74e04745f51f70fc751d2d5d890e51',
    note: 'Konkrete W2-Kompetenzen und wirtschaftsbezogene Anforderungen.',
  },
  {
    title: 'matura.gv.at: Aufgabenpool Teil B (W2)',
    url: 'https://www.matura.gv.at/index.php?eID=dumpFile&f=7098&t=f&token=ffce897b2ed2f1185dd09e324b2fe30b01d905e3',
    note: 'Beispielaufgaben für kompetenzorientiertes Prüfungstraining.',
  },
  {
    title: 'BMB: SRDP an BHS',
    url: 'https://www.bmb.gv.at/Themen/schule/schulpraxis/zentralmatura/srdp_bhs.html',
    note: 'Rahmeninformationen zur Reife- und Diplomprüfung an BHS.',
  },
];
