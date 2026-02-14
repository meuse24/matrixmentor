import type { Matrix } from './matrix-ops';

/** Generate plausible wrong answers for matrix results */
export function generateMatrixDistractors(correct: Matrix, count = 3): Matrix[] {
  const distractors: Matrix[] = [];
  const used = new Set<string>();
  used.add(JSON.stringify(correct));

  const strategies = [
    // Sign error on one element
    (m: Matrix) => {
      const r = rand(m.length);
      const c = rand(m[0].length);
      const copy = m.map(row => [...row]);
      copy[r][c] = -copy[r][c];
      if (copy[r][c] === 0) copy[r][c] = rand(5) + 1;
      return copy;
    },
    // Off by one on one element
    (m: Matrix) => {
      const r = rand(m.length);
      const c = rand(m[0].length);
      const copy = m.map(row => [...row]);
      copy[r][c] += Math.random() < 0.5 ? 1 : -1;
      return copy;
    },
    // Swap two elements
    (m: Matrix) => {
      const copy = m.map(row => [...row]);
      const r1 = rand(m.length), c1 = rand(m[0].length);
      let r2 = rand(m.length), c2 = rand(m[0].length);
      while (r1 === r2 && c1 === c2) { r2 = rand(m.length); c2 = rand(m[0].length); }
      [copy[r1][c1], copy[r2][c2]] = [copy[r2][c2], copy[r1][c1]];
      return copy;
    },
    // Add random offset to all elements
    (m: Matrix) => {
      const offset = Math.random() < 0.5 ? 1 : -1;
      return m.map(row => row.map(v => v + offset));
    },
    // Multiply one element by 2 or -1
    (m: Matrix) => {
      const r = rand(m.length);
      const c = rand(m[0].length);
      const copy = m.map(row => [...row]);
      copy[r][c] = copy[r][c] === 0 ? rand(5) + 1 : copy[r][c] * 2;
      return copy;
    },
  ];

  let attempts = 0;
  while (distractors.length < count && attempts < 50) {
    const strategy = strategies[rand(strategies.length)];
    const d = strategy(correct);
    const key = JSON.stringify(d);
    if (!used.has(key)) {
      used.add(key);
      distractors.push(d);
    }
    attempts++;
  }

  // Fill remaining with random variations
  while (distractors.length < count) {
    const copy = correct.map(row => row.map(v => v + (rand(5) - 2)));
    const key = JSON.stringify(copy);
    if (!used.has(key)) {
      used.add(key);
      distractors.push(copy);
    }
  }

  return distractors;
}

/** Generate plausible wrong answers for scalar results */
export function generateScalarDistractors(correct: number, count = 3): number[] {
  const distractors: number[] = [];
  const used = new Set<number>();
  used.add(correct);

  const strategies = [
    (n: number) => -n,
    (n: number) => n + (Math.random() < 0.5 ? 1 : -1),
    (n: number) => n * 2,
    (n: number) => Math.abs(n) + rand(3) + 1,
    (n: number) => n + (rand(5) - 2),
  ];

  let attempts = 0;
  while (distractors.length < count && attempts < 30) {
    const strategy = strategies[rand(strategies.length)];
    const d = strategy(correct);
    if (!used.has(d) && Number.isFinite(d)) {
      used.add(d);
      distractors.push(d);
    }
    attempts++;
  }

  while (distractors.length < count) {
    const d = correct + rand(10) - 5;
    if (!used.has(d)) {
      used.add(d);
      distractors.push(d);
    }
  }

  return distractors;
}

/** Generate plausible wrong answers for vector results (LGS solutions) */
export function generateVectorDistractors(correct: number[], count = 3): number[][] {
  const distractors: number[][] = [];
  const used = new Set<string>();
  used.add(JSON.stringify(correct));

  let attempts = 0;
  while (distractors.length < count && attempts < 50) {
    const d = correct.map(v => {
      const strategy = rand(4);
      if (strategy === 0) return -v;
      if (strategy === 1) return v + (Math.random() < 0.5 ? 1 : -1);
      if (strategy === 2) return v + (rand(3) - 1);
      return v;
    });
    const key = JSON.stringify(d);
    if (!used.has(key)) {
      used.add(key);
      distractors.push(d);
    }
    attempts++;
  }

  return distractors;
}

function rand(max: number): number {
  return Math.floor(Math.random() * max);
}
