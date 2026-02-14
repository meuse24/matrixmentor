import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import Quiz from './Quiz';
import { generateExercise, type Exercise } from '../lib/exercises';
import { recordAttempt, loadProgress, getTopicProgress } from '../lib/store';
import { withBase } from '../lib/paths';

interface Props {
  topicId: string;
  topicTitle: string;
}

export default function ExerciseGenerator({ topicId, topicTitle }: Props) {
  const [exercise, setExercise] = useState<Exercise | null>(null);
  const [questionNum, setQuestionNum] = useState(0);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    loadProgress();
    const p = getTopicProgress(topicId);
    setScore({ correct: p.correct, total: p.total });
    setExercise(generateExercise(topicId));
  }, [topicId]);

  const nextExercise = useCallback(() => {
    setExercise(generateExercise(topicId));
    setQuestionNum((n) => n + 1);
    setAnswered(false);
  }, [topicId]);

  const handleResult = useCallback(
    (correct: boolean) => {
      recordAttempt(topicId, correct);
      setScore((s) => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }));
      setAnswered(true);
    },
    [topicId]
  );

  if (!exercise) return null;

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#e2e8f0]">{topicTitle} — Übung</h2>
          <p className="text-sm text-[#94a3b8]">Aufgabe {questionNum + 1}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-[#f4d03f]">
            {score.correct}/{score.total}
          </div>
          <p className="text-xs text-[#94a3b8]">Punkte</p>
        </div>
      </div>

      {/* Score bar */}
      {score.total > 0 && (
        <div className="mb-6 h-2 bg-[#1e3a5f]/50 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[#2ecc71] rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(score.correct / score.total) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      )}

      {/* Quiz */}
      <Quiz
        key={questionNum}
        question={exercise.question}
        answers={exercise.answers}
        explanation={exercise.explanation}
        onResult={handleResult}
      />

      {/* Next button */}
      {answered && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={nextExercise}
          className="mt-6 w-full bg-[#f4d03f] text-[#152a45] py-3 rounded-xl font-bold text-lg hover:bg-[#f4d03f]/90 transition"
        >
          Nächste Aufgabe →
        </motion.button>
      )}

      {/* Back link */}
      <a
        href={withBase(`/lektion/${topicId}`)}
        className="block text-center mt-4 text-[#94a3b8] hover:text-[#e2e8f0] transition text-sm"
      >
        ← Zurück zur Lektion
      </a>
    </div>
  );
}
