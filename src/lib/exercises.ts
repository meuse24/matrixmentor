import {
  type Matrix,
  randomMatrix,
  add,
  subtract,
  scalarMultiply,
  multiply,
  determinant,
  inverse,

  matrixToKatex,
  numberToKatex,
} from './matrix-ops';
import { generateMatrixDistractors, generateScalarDistractors, generateVectorDistractors } from './distractors';

export interface Exercise {
  question: string; // KaTeX string for the question
  answers: { label: string; correct: boolean }[];
  explanation: string; // KaTeX explanation of the solution
  type: 'matrix' | 'scalar' | 'vector';
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateExercise(topicId: string): Exercise {
  switch (topicId) {
    case 'grundlagen': return generateGrundlagen();
    case 'addition': return generateAddition();
    case 'skalar': return generateSkalar();
    case 'multiplikation': return generateMultiplikation();
    case 'wirtschaft': return generateWirtschaft();
    case 'determinante': return generateDeterminante();
    case 'inverse': return generateInverse();
    case 'lgs': return generateLGS();
    default: return generateAddition();
  }
}

function generateGrundlagen(): Exercise {
  const r = randInt(2, 4);
  const c = randInt(2, 4);
  const m = randomMatrix(r, c);
  const questionType = randInt(0, 2);

  if (questionType === 0) {
    // Ask for dimensions
    const question = `Welche Dimension hat die folgende Matrix?\\\\$${matrixToKatex(m)}$`;
    const correctLabel = `${r} \\times ${c}`;
    const distractors = [
      `${c} \\times ${r}`,
      `${r + 1} \\times ${c}`,
      `${r} \\times ${c + 1}`,
    ];
    if (r === c) distractors[0] = `${r + 1} \\times ${c + 1}`;
    return {
      question,
      answers: shuffle([
        { label: correctLabel, correct: true },
        ...distractors.slice(0, 3).map(d => ({ label: d, correct: false })),
      ]),
      explanation: `Die Matrix hat $${r}$ Zeilen und $${c}$ Spalten, also die Dimension $${r} \\times ${c}$.`,
      type: 'scalar',
    };
  } else if (questionType === 1) {
    // Ask for specific element
    const ri = randInt(0, r - 1);
    const ci = randInt(0, c - 1);
    const correct = m[ri][ci];
    const question = `Was ist das Element $a_{${ri + 1}${ci + 1}}$ der Matrix?\\\\$${matrixToKatex(m)}$`;
    const dists = generateScalarDistractors(correct, 3);
    return {
      question,
      answers: shuffle([
        { label: String(correct), correct: true },
        ...dists.map(d => ({ label: String(d), correct: false })),
      ]),
      explanation: `$a_{${ri + 1}${ci + 1}}$ steht in Zeile $${ri + 1}$, Spalte $${ci + 1}$ und hat den Wert $${correct}$.`,
      type: 'scalar',
    };
  } else {
    // Ask number of elements
    const count = r * c;
    const question = `Wie viele Elemente hat die folgende Matrix?\\\\$${matrixToKatex(m)}$`;
    const dists = generateScalarDistractors(count, 3).map(d => Math.max(1, Math.abs(Math.round(d))));
    return {
      question,
      answers: shuffle([
        { label: String(count), correct: true },
        ...dists.map(d => ({ label: String(d), correct: false })),
      ]),
      explanation: `Eine $${r} \\times ${c}$-Matrix hat $${r} \\cdot ${c} = ${count}$ Elemente.`,
      type: 'scalar',
    };
  }
}

function generateAddition(): Exercise {
  const size = Math.random() < 0.5 ? 2 : 3;
  const a = randomMatrix(size, size, -5, 5);
  const b = randomMatrix(size, size, -5, 5);
  const isAdd = Math.random() < 0.6;

  const correct = isAdd ? add(a, b) : subtract(a, b);
  const op = isAdd ? '+' : '-';
  const question = `${matrixToKatex(a)} ${op} ${matrixToKatex(b)} = \\;?`;
  const distractors = generateMatrixDistractors(correct, 3);

  return {
    question,
    answers: shuffle([
      { label: matrixToKatex(correct), correct: true },
      ...distractors.map(d => ({ label: matrixToKatex(d), correct: false })),
    ]),
    explanation: `Wir rechnen elementweise: Jedes Element wird einzeln ${isAdd ? 'addiert' : 'subtrahiert'}.\\\\Ergebnis: $${matrixToKatex(correct)}$`,
    type: 'matrix',
  };
}

function generateSkalar(): Exercise {
  const size = Math.random() < 0.5 ? 2 : 3;
  const scalar = randInt(-5, 5) || 2; // avoid 0
  const m = randomMatrix(size, size, -5, 5);
  const correct = scalarMultiply(scalar, m);
  const question = `${scalar} \\cdot ${matrixToKatex(m)} = \\;?`;
  const distractors = generateMatrixDistractors(correct, 3);

  return {
    question,
    answers: shuffle([
      { label: matrixToKatex(correct), correct: true },
      ...distractors.map(d => ({ label: matrixToKatex(d), correct: false })),
    ]),
    explanation: `Jedes Element wird mit $${scalar}$ multipliziert.\\\\Ergebnis: $${matrixToKatex(correct)}$`,
    type: 'matrix',
  };
}

function generateMultiplikation(): Exercise {
  const a = randomMatrix(2, 2, -4, 4);
  const b = randomMatrix(2, 2, -4, 4);
  const correct = multiply(a, b);
  const question = `${matrixToKatex(a)} \\cdot ${matrixToKatex(b)} = \\;?`;
  const distractors = generateMatrixDistractors(correct, 3);

  return {
    question,
    answers: shuffle([
      { label: matrixToKatex(correct), correct: true },
      ...distractors.map(d => ({ label: matrixToKatex(d), correct: false })),
    ]),
    explanation: `Zeile $\\times$ Spalte: $c_{ij} = \\sum_k a_{ik} \\cdot b_{kj}$\\\\Ergebnis: $${matrixToKatex(correct)}$`,
    type: 'matrix',
  };
}

function generateDeterminante(): Exercise {
  const is3x3 = Math.random() < 0.4;
  const size = is3x3 ? 3 : 2;
  const m = randomMatrix(size, size, -5, 5);
  const correct = determinant(m);
  const question = `\\det${matrixToKatex(m)} = \\;?`;
  const distractors = generateScalarDistractors(correct, 3);

  const explanation = size === 2
    ? `$\\det = ${m[0][0]} \\cdot ${m[1][1]} - ${m[0][1]} \\cdot ${m[1][0]} = ${correct}$`
    : `Nach Sarrus: $\\det = ${correct}$`;

  return {
    question,
    answers: shuffle([
      { label: numberToKatex(correct), correct: true },
      ...distractors.map(d => ({ label: numberToKatex(d), correct: false })),
    ]),
    explanation,
    type: 'scalar',
  };
}

function generateInverse(): Exercise {
  // Generate 2x2 matrix with non-zero determinant
  let m: Matrix;
  let inv: Matrix | null = null;
  do {
    m = randomMatrix(2, 2, -4, 4);
    inv = inverse(m);
  } while (!inv || !inv.every(row => row.every(v => Number.isFinite(v))));

  const question = `${matrixToKatex(m)}^{-1} = \\;?`;
  const distractors = generateMatrixDistractors(
    inv.map(row => row.map(v => Math.round(v * 100) / 100)),
    3
  );

  return {
    question,
    answers: shuffle([
      { label: matrixToKatex(inv, true), correct: true },
      ...distractors.map(d => ({ label: matrixToKatex(d, true), correct: false })),
    ]),
    explanation: `Mit $A^{-1} = \\frac{1}{\\det A} \\cdot \\text{adj}(A)$\\\\Ergebnis: $${matrixToKatex(inv, true)}$`,
    type: 'matrix',
  };
}

function generateWirtschaft(): Exercise {
  const questionType = randInt(0, 2);

  if (questionType === 0) {
    // Piece-list matrix times production vector
    const b = randomMatrix(3, 2, 1, 4);
    const q: Matrix = [[randInt(20, 80)], [randInt(20, 80)]];
    const demand = multiply(b, q);
    const distractors = generateMatrixDistractors(demand, 3).map((d) =>
      d.map((row) => row.map((v) => Math.max(0, Math.round(v))))
    );

    return {
      question: `Stücklistenmatrix und Produktionsplan sind gegeben.\\\\$B = ${matrixToKatex(b)}$\\\\$q = ${matrixToKatex(q)}$\\\\Bestimme den Komponentenbedarf $d = B \\cdot q$.`,
      answers: shuffle([
        { label: matrixToKatex(demand), correct: true },
        ...distractors.map((d) => ({ label: matrixToKatex(d), correct: false })),
      ]),
      explanation: `Wir multiplizieren Zeile-mal-Spalte: $d_i = \\sum_j b_{ij} q_j$.\\\\Ergebnis: $d = ${matrixToKatex(demand)}$.`,
      type: 'matrix',
    };
  }

  if (questionType === 1) {
    // Dimension reasoning for W2 modeling
    const m = randInt(2, 4);
    const n = randInt(2, 4);
    const correct = `${m} \\times 1`;
    const distractors = [
      `${n} \\times 1`,
      `${1} \\times ${m}`,
      `${m} \\times ${n}`,
    ];

    return {
      question: `Gegeben ist $B \\in \\mathbb{R}^{${m} \\times ${n}}$ und $q \\in \\mathbb{R}^{${n} \\times 1}$.\\\\Welche Dimension hat $d = Bq$?`,
      answers: shuffle([
        { label: correct, correct: true },
        ...distractors.map((d) => ({ label: d, correct: false })),
      ]),
      explanation: `Für $B \\in \\mathbb{R}^{m \\times n}$ und $q \\in \\mathbb{R}^{n \\times 1}$ gilt immer: $Bq \\in \\mathbb{R}^{m \\times 1}$.\\\\Hier also: $${correct}$.`,
      type: 'scalar',
    };
  }

  // Cost scalar from price row vector and demand column vector
  const d1 = randInt(50, 200);
  const d2 = randInt(50, 200);
  const p1 = randInt(2, 9);
  const p2 = randInt(2, 9);
  const prices: Matrix = [[p1, p2]];
  const demand: Matrix = [[d1], [d2]];
  const correct = p1 * d1 + p2 * d2;
  const distractors = generateScalarDistractors(correct, 3).map((n) => Math.max(0, Math.round(n)));

  return {
    question: `Preisvektor und Bedarf sind gegeben.\\\\$p = ${matrixToKatex(prices)}$\\\\$d = ${matrixToKatex(demand)}$\\\\Berechne die Gesamtkosten $K = p \\cdot d$.`,
    answers: shuffle([
      { label: numberToKatex(correct), correct: true },
      ...distractors.map((n) => ({ label: numberToKatex(n), correct: false })),
    ]),
    explanation: `Skalarprodukt: $K = p_1 d_1 + p_2 d_2 = ${p1}\\cdot${d1} + ${p2}\\cdot${d2} = ${correct}$.`,
    type: 'scalar',
  };
}

function generateLGS(): Exercise {
  // Generate a 2x2 system with integer solutions
  const x1 = randInt(-5, 5);
  const x2 = randInt(-5, 5);

  let a: Matrix;
  let b: number[];
  let det: number;
  do {
    a = randomMatrix(2, 2, -4, 4);
    det = a[0][0] * a[1][1] - a[0][1] * a[1][0];
    b = [
      a[0][0] * x1 + a[0][1] * x2,
      a[1][0] * x1 + a[1][1] * x2,
    ];
  } while (det === 0);

  const correct = [x1, x2];
  const augmented = `\\left(\\begin{array}{cc|c} ${a[0][0]} & ${a[0][1]} & ${b[0]} \\\\ ${a[1][0]} & ${a[1][1]} & ${b[1]} \\end{array}\\right)`;
  const question = `Löse das LGS:\\\\$${augmented}$`;
  const distractors = generateVectorDistractors(correct, 3);

  const vecToKatex = (v: number[]) => `x_1 = ${v[0]},\\; x_2 = ${v[1]}`;

  return {
    question,
    answers: shuffle([
      { label: vecToKatex(correct), correct: true },
      ...distractors.map(d => ({ label: vecToKatex(d), correct: false })),
    ]),
    explanation: `Mit Gauß-Elimination ergibt sich $x_1 = ${x1}$ und $x_2 = ${x2}$.`,
    type: 'vector',
  };
}
