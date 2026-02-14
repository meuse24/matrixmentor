import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { renderKatex, renderMixed } from '../lib/katex-render';

interface Answer {
  label: string;
  correct: boolean;
}

interface Props {
  question: string;
  answers: Answer[];
  explanation: string;
  onResult?: (correct: boolean) => void;
}

export default function Quiz({ question, answers, explanation, onResult }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const handleSelect = (index: number) => {
    if (selected !== null) return;
    setSelected(index);
    setShowExplanation(true);
    onResult?.(answers[index].correct);
  };

  return (
    <div className="bg-[#1a2744] border border-[#2a5a8f]/20 rounded-xl p-6">
      {/* Question */}
      <div
        className="text-center mb-6 text-lg"
        dangerouslySetInnerHTML={{ __html: renderMixed(question) }}
      />

      {/* Answer grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        {answers.map((answer, i) => {
          let classes = 'border-[#2a5a8f]/30 bg-[#1e3a5f]/30 hover:bg-[#2a5a8f]/30 hover:border-[#f4d03f]/30';
          if (selected !== null) {
            if (answer.correct) {
              classes = 'border-[#2ecc71] bg-[#2ecc71]/10';
            } else if (i === selected) {
              classes = 'border-[#e74c3c] bg-[#e74c3c]/10';
            } else {
              classes = 'border-[#2a5a8f]/10 bg-[#1e3a5f]/10 opacity-50';
            }
          }

          return (
            <motion.button
              key={i}
              whileHover={selected === null ? { scale: 1.02 } : {}}
              whileTap={selected === null ? { scale: 0.98 } : {}}
              onClick={() => handleSelect(i)}
              disabled={selected !== null}
              className={`border rounded-lg p-4 text-center transition-all cursor-pointer disabled:cursor-default ${classes}`}
            >
              <span className="text-xs text-[#94a3b8] mb-1 block">
                {String.fromCharCode(65 + i)}
              </span>
              <span
                dangerouslySetInnerHTML={{ __html: renderKatex(answer.label) }}
              />
              {selected !== null && answer.correct && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="block mt-1 text-[#2ecc71] text-lg"
                >
                  ✓
                </motion.span>
              )}
              {selected === i && !answer.correct && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="block mt-1 text-[#e74c3c] text-lg"
                >
                  ✗
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Explanation */}
      <AnimatePresence>
        {showExplanation && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className={`rounded-lg p-4 mt-4 ${
              answers[selected!]?.correct
                ? 'bg-[#2ecc71]/10 border border-[#2ecc71]/30'
                : 'bg-[#e74c3c]/10 border border-[#e74c3c]/30'
            }`}
          >
            <p className="font-medium mb-2">
              {answers[selected!]?.correct ? '✓ Richtig!' : '✗ Leider falsch.'}
            </p>
            <div
              className="text-sm text-[#94a3b8]"
              dangerouslySetInnerHTML={{ __html: renderMixed(explanation) }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
