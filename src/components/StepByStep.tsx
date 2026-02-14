import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import katex from 'katex';

interface Step {
  title: string;
  math: string;
  explanation: string;
}

interface Props {
  steps: Step[];
  title?: string;
}

function renderKatex(math: string): string {
  return katex.renderToString(math, { displayMode: true, throwOnError: false });
}

export default function StepByStep({ steps, title = 'Schritt für Schritt' }: Props) {
  const [currentStep, setCurrentStep] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const visibleSteps = showAll ? steps : steps.slice(0, currentStep + 1);

  return (
    <div className="bg-[#1a2744] border border-[#2a5a8f]/20 rounded-xl p-6 my-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-[#f4d03f]">{title}</h3>
        <div className="flex gap-2">
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-xs text-[#94a3b8] hover:text-[#e2e8f0] bg-[#1e3a5f]/50 px-3 py-1 rounded transition"
          >
            {showAll ? 'Schrittweise' : 'Alle zeigen'}
          </button>
        </div>
      </div>

      {/* Step indicator */}
      <div className="flex gap-1 mb-6">
        {steps.map((_, i) => (
          <button
            key={i}
            onClick={() => { setCurrentStep(i); setShowAll(false); }}
            className={`h-2 flex-1 rounded-full transition-all ${
              i <= currentStep || showAll
                ? 'bg-[#f4d03f]'
                : 'bg-[#1e3a5f]/50'
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {visibleSteps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: showAll ? i * 0.1 : 0 }}
            className="mb-6 last:mb-0"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="w-7 h-7 rounded-full bg-[#f4d03f]/20 text-[#f4d03f] flex items-center justify-center text-sm font-bold">
                {i + 1}
              </span>
              <span className="font-medium text-[#e2e8f0]">{step.title}</span>
            </div>
            <div
              className="pl-9 mb-2"
              dangerouslySetInnerHTML={{ __html: renderKatex(step.math) }}
            />
            <p className="pl-9 text-sm text-[#94a3b8]">{step.explanation}</p>
          </motion.div>
        ))}
      </AnimatePresence>

      {!showAll && currentStep < steps.length - 1 && (
        <button
          onClick={() => setCurrentStep(currentStep + 1)}
          className="mt-4 w-full bg-[#f4d03f]/10 text-[#f4d03f] py-2 rounded-lg hover:bg-[#f4d03f]/20 transition font-medium"
        >
          Nächster Schritt →
        </button>
      )}
      {!showAll && currentStep > 0 && (
        <button
          onClick={() => setCurrentStep(0)}
          className="mt-2 w-full text-[#94a3b8] py-1 text-sm hover:text-[#e2e8f0] transition"
        >
          Von vorne
        </button>
      )}
    </div>
  );
}
