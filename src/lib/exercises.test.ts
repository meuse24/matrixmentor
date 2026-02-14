import { describe, expect, it } from 'vitest';
import { generateExercise } from './exercises';

describe('exercise generator', () => {
  it('generates valid wirtschaft exercises', () => {
    for (let i = 0; i < 40; i++) {
      const exercise = generateExercise('wirtschaft');
      expect(exercise.question.length).toBeGreaterThan(0);
      expect(exercise.explanation.length).toBeGreaterThan(0);
      expect(exercise.answers.length).toBe(4);
      expect(exercise.answers.filter((a) => a.correct)).toHaveLength(1);
    }
  });
});
