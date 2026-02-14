import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import Quiz from './Quiz';
import { getW2AssessmentItems, type W2Dimension } from '../lib/w2-assessment';
import { withBase } from '../lib/paths';

const dimensions: W2Dimension[] = [
  'Modellieren & Transferieren',
  'Operieren & Technologie',
  'Interpretieren & Dokumentieren',
  'Argumentieren & Kommunizieren',
];

interface Attempt {
  dimension: W2Dimension;
  correct: boolean;
}

export default function W2Assessment() {
  const items = useMemo(() => getW2AssessmentItems(), []);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);
  const [attempts, setAttempts] = useState<Attempt[]>([]);

  const current = items[currentIndex];
  const total = items.length;
  const correctTotal = attempts.filter((a) => a.correct).length;
  const progressPct = Math.round((currentIndex / total) * 100);

  const handleResult = (correct: boolean) => {
    if (answered || finished) return;
    setAttempts((prev) => [...prev, { dimension: current.dimension, correct }]);
    setAnswered(true);
  };

  const next = () => {
    if (currentIndex >= total - 1) {
      setFinished(true);
      return;
    }
    setCurrentIndex((i) => i + 1);
    setAnswered(false);
  };

  if (finished) {
    return (
      <div className="bg-[#1a2744] border border-[#2a5a8f]/20 rounded-xl p-6">
        <h2 className="text-2xl font-bold text-[#f4d03f] mb-2">W2-Überprüfung abgeschlossen</h2>
        <p className="text-[#94a3b8] mb-6">
          Gesamtergebnis: <span className="text-[#e2e8f0] font-semibold">{correctTotal}/{total}</span>
        </p>

        <div className="space-y-4 mb-6">
          {dimensions.map((dimension) => {
            const dimTotal = items.filter((i) => i.dimension === dimension).length;
            const dimCorrect = attempts.filter((a) => a.dimension === dimension && a.correct).length;
            const pct = dimTotal > 0 ? Math.round((dimCorrect / dimTotal) * 100) : 0;
            return (
              <div key={dimension}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-[#94a3b8]">{dimension}</span>
                  <span className="text-[#e2e8f0] font-medium">{dimCorrect}/{dimTotal}</span>
                </div>
                <div className="h-2 bg-[#1e3a5f]/50 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#f4d03f] to-[#2ecc71] rounded-full" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-sm text-[#94a3b8]">
          Empfehlung: Wiederhole zuerst Bereiche unter 60 %, dann starte die Überprüfung erneut.
        </p>
        <a
          href={withBase('/ueberpruefung/w2')}
          className="mt-4 inline-block bg-[#f4d03f] text-[#152a45] px-5 py-2 rounded-lg font-semibold hover:bg-[#f4d03f]/90 transition"
        >
          Nochmal durchführen
        </a>
      </div>
    );
  }

  return (
    <div>
      <div className="bg-[#1a2744] border border-[#2a5a8f]/20 rounded-xl p-4 mb-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm text-[#94a3b8]">
            Aufgabe {currentIndex + 1} von {total}
          </p>
          <span className="text-xs px-2 py-1 rounded bg-[#f4d03f]/10 text-[#f4d03f]">
            {current.dimension}
          </span>
        </div>
        <div className="h-2 bg-[#1e3a5f]/50 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[#2ecc71] rounded-full"
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <Quiz
        key={current.id}
        question={current.question}
        answers={current.answers}
        explanation={current.explanation}
        onResult={handleResult}
      />

      {answered && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={next}
          className="mt-4 w-full bg-[#f4d03f] text-[#152a45] py-3 rounded-xl font-bold text-lg hover:bg-[#f4d03f]/90 transition"
        >
          {currentIndex === total - 1 ? 'Auswertung anzeigen' : 'Nächste Aufgabe →'}
        </motion.button>
      )}
    </div>
  );
}
