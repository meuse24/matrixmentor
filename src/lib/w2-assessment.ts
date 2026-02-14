export type W2Dimension =
  | 'Modellieren & Transferieren'
  | 'Operieren & Technologie'
  | 'Interpretieren & Dokumentieren'
  | 'Argumentieren & Kommunizieren';

export interface W2AssessmentItem {
  id: string;
  dimension: W2Dimension;
  question: string;
  answers: { label: string; correct: boolean }[];
  explanation: string;
}

export function getW2AssessmentItems(): W2AssessmentItem[] {
  return [
    {
      id: 'w2-1',
      dimension: 'Modellieren & Transferieren',
      question: 'Ein Stücklistenproblem soll als Matrixmodell formuliert werden.\\\\Welche Gleichung beschreibt den Komponentenbedarf korrekt?',
      answers: [
        { label: 'd = B \\cdot q', correct: true },
        { label: 'd = q \\cdot B', correct: false },
        { label: 'd = B + q', correct: false },
        { label: 'd = B^{-1} \\cdot q', correct: false },
      ],
      explanation: 'Bei Stücklisten gilt: Bedarf = Stücklistenmatrix mal Produktionsvektor, also $d = Bq$.',
    },
    {
      id: 'w2-2',
      dimension: 'Operieren & Technologie',
      question: 'Berechne den Bedarf $d = Bq$.\\\\$B = \\begin{pmatrix}2 & 1 \\\\ 1 & 3 \\\\ 0 & 2\\end{pmatrix},\\quad q = \\begin{pmatrix}40 \\\\ 30\\end{pmatrix}$',
      answers: [
        { label: '\\begin{pmatrix}110 \\\\ 130 \\\\ 60\\end{pmatrix}', correct: true },
        { label: '\\begin{pmatrix}100 \\\\ 120 \\\\ 70\\end{pmatrix}', correct: false },
        { label: '\\begin{pmatrix}70 \\\\ 100 \\\\ 80\\end{pmatrix}', correct: false },
        { label: '\\begin{pmatrix}110 \\\\ 120 \\\\ 60\\end{pmatrix}', correct: false },
      ],
      explanation: 'Zeile-mal-Spalte: $(2\\cdot40 + 1\\cdot30,\\; 1\\cdot40 + 3\\cdot30,\\; 0\\cdot40 + 2\\cdot30)^T$.',
    },
    {
      id: 'w2-3',
      dimension: 'Interpretieren & Dokumentieren',
      question: 'Gegeben ist $d = \\begin{pmatrix}110 \\\\ 130 \\\\ 60\\end{pmatrix}$.\\\\Welche Aussage beschreibt $d_2 = 130$ korrekt?',
      answers: [
        { label: '\\text{Komponente 2 wird insgesamt 130-mal benoetigt.}', correct: true },
        { label: '\\text{Produkt 2 wird 130-mal produziert.}', correct: false },
        { label: '\\text{Die Kosten betragen 130 Euro.}', correct: false },
        { label: '\\text{Es gibt 130 Produkte im Lager.}', correct: false },
      ],
      explanation: 'Der Vektor $d$ beschreibt Komponentenbedarf. Der zweite Eintrag gehoert daher zu Komponente 2.',
    },
    {
      id: 'w2-4',
      dimension: 'Argumentieren & Kommunizieren',
      question: 'Welche Dimensionsaussage ist korrekt, wenn $B \\in \\mathbb{R}^{3\\times2}$ und $q \\in \\mathbb{R}^{2\\times1}$?',
      answers: [
        { label: 'Bq \\in \\mathbb{R}^{3\\times1}', correct: true },
        { label: 'Bq \\in \\mathbb{R}^{2\\times3}', correct: false },
        { label: 'Bq \\in \\mathbb{R}^{2\\times1}', correct: false },
        { label: 'Bq \\in \\mathbb{R}^{3\\times2}', correct: false },
      ],
      explanation: 'Innenmaße muessen passen (2 und 2). Das Ergebnis hat Aussenmaße 3 und 1.',
    },
    {
      id: 'w2-5',
      dimension: 'Operieren & Technologie',
      question: 'Berechne die Gesamtkosten $K = p \\cdot d$.\\\\$p = \\begin{pmatrix}4 & 7\\end{pmatrix},\\quad d = \\begin{pmatrix}120 \\\\ 80\\end{pmatrix}$',
      answers: [
        { label: '1040', correct: true },
        { label: '920', correct: false },
        { label: '1160', correct: false },
        { label: '960', correct: false },
      ],
      explanation: 'Skalarprodukt: $K = 4\\cdot120 + 7\\cdot80 = 480 + 560 = 1040$.',
    },
    {
      id: 'w2-6',
      dimension: 'Modellieren & Transferieren',
      question: 'Eine Nachfrage steigt um 10 %. Wie modellierst du den neuen Nachfragevektor $q_{neu}$ aus $q$?',
      answers: [
        { label: 'q_{neu} = 1.1 \\cdot q', correct: true },
        { label: 'q_{neu} = q + 10', correct: false },
        { label: 'q_{neu} = q^2', correct: false },
        { label: 'q_{neu} = 0.1 \\cdot q', correct: false },
      ],
      explanation: 'Ein Wachstum um 10 % bedeutet Multiplikation mit dem Faktor $1.1$.',
    },
    {
      id: 'w2-7',
      dimension: 'Interpretieren & Dokumentieren',
      question: 'Plan A liefert $d_A = \\begin{pmatrix}90 \\\\ 120\\end{pmatrix}$, Plan B liefert $d_B = \\begin{pmatrix}110 \\\\ 100\\end{pmatrix}$.\\\\Welche Aussage ist korrekt?',
      answers: [
        { label: '\\text{Plan B braucht mehr Komponente 1 und weniger Komponente 2.}', correct: true },
        { label: '\\text{Plan B braucht in beiden Komponenten mehr.}', correct: false },
        { label: '\\text{Plan B braucht in beiden Komponenten weniger.}', correct: false },
        { label: '\\text{Die Plaene sind identisch.}', correct: false },
      ],
      explanation: 'Vergleich komponentenweise: $110>90$ und $100<120$.',
    },
    {
      id: 'w2-8',
      dimension: 'Argumentieren & Kommunizieren',
      question: 'Welche Modellgrenze ist fachlich korrekt?',
      answers: [
        { label: '\\text{Das Modell setzt konstante Stuecklistenkoeffizienten voraus.}', correct: true },
        { label: '\\text{Das Modell funktioniert nur fuer quadratische Matrizen.}', correct: false },
        { label: '\\text{Matrizenmodelle liefern immer exakte Realitaet.}', correct: false },
        { label: '\\text{Interpretation ist bei Matrizen nicht notwendig.}', correct: false },
      ],
      explanation: 'Wirtschaftsmodelle vereinfachen die Realitaet. Eine zentrale Annahme ist oft konstante Bedarfskonfiguration.',
    },
  ];
}
