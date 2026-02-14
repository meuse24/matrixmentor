import { describe, expect, it } from 'vitest';
import { getW2AssessmentItems } from './w2-assessment';

describe('W2 assessment content', () => {
  const items = getW2AssessmentItems();

  it('contains enough items for a meaningful check', () => {
    expect(items.length).toBeGreaterThanOrEqual(8);
  });

  it('covers all four W2 handlungsdimensionen', () => {
    const dimensions = new Set(items.map((item) => item.dimension));
    expect(dimensions.size).toBe(4);
  });

  it('has exactly one correct answer per item', () => {
    for (const item of items) {
      const correctCount = item.answers.filter((a) => a.correct).length;
      expect(correctCount).toBe(1);
    }
  });

  it('has non-empty question and explanation text', () => {
    for (const item of items) {
      expect(item.question.trim().length).toBeGreaterThan(0);
      expect(item.explanation.trim().length).toBeGreaterThan(0);
    }
  });
});
