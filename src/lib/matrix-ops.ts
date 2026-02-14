export type Matrix = number[][];

export function rows(m: Matrix): number {
  return m.length;
}

export function cols(m: Matrix): number {
  return m[0]?.length ?? 0;
}

export function createMatrix(r: number, c: number, fill = 0): Matrix {
  return Array.from({ length: r }, () => Array(c).fill(fill));
}

export function randomMatrix(r: number, c: number, min = -9, max = 9): Matrix {
  return Array.from({ length: r }, () =>
    Array.from({ length: c }, () => Math.floor(Math.random() * (max - min + 1)) + min)
  );
}

export function add(a: Matrix, b: Matrix): Matrix {
  return a.map((row, i) => row.map((val, j) => val + b[i][j]));
}

export function subtract(a: Matrix, b: Matrix): Matrix {
  return a.map((row, i) => row.map((val, j) => val - b[i][j]));
}

export function scalarMultiply(scalar: number, m: Matrix): Matrix {
  return m.map((row) => row.map((val) => scalar * val));
}

export function multiply(a: Matrix, b: Matrix): Matrix {
  const rA = rows(a), cA = cols(a), cB = cols(b);
  const result = createMatrix(rA, cB);
  for (let i = 0; i < rA; i++) {
    for (let j = 0; j < cB; j++) {
      let sum = 0;
      for (let k = 0; k < cA; k++) {
        sum += a[i][k] * b[k][j];
      }
      result[i][j] = sum;
    }
  }
  return result;
}

export function determinant2x2(m: Matrix): number {
  return m[0][0] * m[1][1] - m[0][1] * m[1][0];
}

export function determinant3x3(m: Matrix): number {
  // Sarrus rule
  const a = m[0][0], b = m[0][1], c = m[0][2];
  const d = m[1][0], e = m[1][1], f = m[1][2];
  const g = m[2][0], h = m[2][1], k = m[2][2];
  return a * e * k + b * f * g + c * d * h - c * e * g - b * d * k - a * f * h;
}

export function determinant(m: Matrix): number {
  if (rows(m) === 2) return determinant2x2(m);
  if (rows(m) === 3) return determinant3x3(m);
  throw new Error('Only 2x2 and 3x3 determinants supported');
}

export function inverse2x2(m: Matrix): Matrix | null {
  const det = determinant2x2(m);
  if (det === 0) return null;
  return [
    [m[1][1] / det, -m[0][1] / det],
    [-m[1][0] / det, m[0][0] / det],
  ];
}

export function adjugate3x3(m: Matrix): Matrix {
  const [[a,b,c],[d,e,f],[g,h,k]] = m;
  return [
    [e*k - f*h, c*h - b*k, b*f - c*e],
    [f*g - d*k, a*k - c*g, c*d - a*f],
    [d*h - e*g, b*g - a*h, a*e - b*d],
  ];
}

export function inverse3x3(m: Matrix): Matrix | null {
  const det = determinant3x3(m);
  if (det === 0) return null;
  const adj = adjugate3x3(m);
  return adj.map(row => row.map(v => v / det));
}

export function inverse(m: Matrix): Matrix | null {
  if (rows(m) === 2) return inverse2x2(m);
  if (rows(m) === 3) return inverse3x3(m);
  throw new Error('Only 2x2 and 3x3 inverse supported');
}

/** Gaussian elimination: returns solution vector or null */
export function gaussSolve(augmented: Matrix): number[] | null {
  const n = rows(augmented);
  const m = augmented.map(r => [...r]); // clone

  for (let col = 0; col < n; col++) {
    // Find pivot
    let maxRow = col;
    for (let row = col + 1; row < n; row++) {
      if (Math.abs(m[row][col]) > Math.abs(m[maxRow][col])) maxRow = row;
    }
    [m[col], m[maxRow]] = [m[maxRow], m[col]];

    if (Math.abs(m[col][col]) < 1e-10) return null;

    // Eliminate below
    for (let row = col + 1; row < n; row++) {
      const factor = m[row][col] / m[col][col];
      for (let j = col; j <= n; j++) {
        m[row][j] -= factor * m[col][j];
      }
    }
  }

  // Back substitution
  const x = Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = m[i][n];
    for (let j = i + 1; j < n; j++) {
      sum -= m[i][j] * x[j];
    }
    x[i] = sum / m[i][i];
  }
  return x;
}

/** Transpose a matrix */
export function transpose(m: Matrix): Matrix {
  return m[0].map((_, j) => m.map(row => row[j]));
}

/** Identity matrix */
export function identity(n: number): Matrix {
  return Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))
  );
}

/** Format matrix as KaTeX string */
export function matrixToKatex(m: Matrix, fractions = false): string {
  const inner = m
    .map(row =>
      row.map(v => {
        if (fractions && !Number.isInteger(v)) {
          // Simple fraction display
          const sign = v < 0 ? '-' : '';
          const abs = Math.abs(v);
          // Try to find a nice fraction
          for (let d = 2; d <= 100; d++) {
            const n = abs * d;
            if (Math.abs(n - Math.round(n)) < 1e-9) {
              return `${sign}\\frac{${Math.round(n)}}{${d}}`;
            }
          }
          return v.toFixed(2);
        }
        return String(Math.round(v * 100) / 100);
      }).join(' & ')
    )
    .join(' \\\\ ');
  return `\\begin{pmatrix} ${inner} \\end{pmatrix}`;
}

/** Format number or fraction as KaTeX */
export function numberToKatex(n: number): string {
  if (Number.isInteger(n)) return String(n);
  for (let d = 2; d <= 100; d++) {
    const num = n * d;
    if (Math.abs(num - Math.round(num)) < 1e-9) {
      const sign = n < 0 ? '-' : '';
      return `${sign}\\frac{${Math.abs(Math.round(num))}}{${d}}`;
    }
  }
  return n.toFixed(2);
}
