import { atom, map } from 'nanostores';

export interface TopicProgress {
  completed: number;
  correct: number;
  total: number;
}

// Progress per topic: { topicId: { completed, correct, total } }
export const $progress = map<Record<string, TopicProgress>>({});

// Load progress from localStorage
export function loadProgress(): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = localStorage.getItem('matrixmentor-progress');
    if (raw) {
      $progress.set(JSON.parse(raw));
    }
  } catch {
    // ignore
  }
}

// Save progress to localStorage
function saveProgress(): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('matrixmentor-progress', JSON.stringify($progress.get()));
}

// Record an exercise attempt
export function recordAttempt(topicId: string, correct: boolean): void {
  const current = $progress.get();
  const prev = current[topicId] ?? { completed: 0, correct: 0, total: 0 };
  $progress.setKey(topicId, {
    completed: prev.completed + 1,
    correct: prev.correct + (correct ? 1 : 0),
    total: prev.total + 1,
  });
  saveProgress();
}

// Get progress for a topic
export function getTopicProgress(topicId: string): TopicProgress {
  return $progress.get()[topicId] ?? { completed: 0, correct: 0, total: 0 };
}

// Total score across all topics
export const $totalScore = atom(0);

export function updateTotalScore(): void {
  const progress = $progress.get();
  let total = 0;
  for (const p of Object.values(progress)) {
    total += p.correct;
  }
  $totalScore.set(total);
}
