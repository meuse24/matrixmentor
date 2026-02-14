import { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import { $progress, loadProgress } from '../lib/store';

interface Props {
  topicId?: string;
}

export default function ProgressBar({ topicId }: Props) {
  const progress = useStore($progress);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadProgress();
    setLoaded(true);
  }, []);

  if (!loaded) return null;

  if (topicId) {
    const p = progress[topicId] ?? { completed: 0, correct: 0, total: 0 };
    const pct = p.total > 0 ? Math.round((p.correct / p.total) * 100) : 0;
    return (
      <div className="flex items-center gap-3">
        <div className="flex-1 h-2 bg-[#1e3a5f]/50 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#2ecc71] rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="text-xs text-[#94a3b8] whitespace-nowrap">
          {p.correct}/{p.total} richtig
        </span>
      </div>
    );
  }

  // Global progress
  let totalCorrect = 0;
  let totalAttempts = 0;
  for (const p of Object.values(progress)) {
    totalCorrect += p.correct;
    totalAttempts += p.total;
  }
  const pct = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

  return (
    <div className="bg-[#1a2744] border border-[#2a5a8f]/20 rounded-xl p-4 mb-8">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-[#94a3b8]">Gesamtfortschritt</span>
        <span className="text-sm font-bold text-[#f4d03f]">
          {totalCorrect}/{totalAttempts} Punkte
        </span>
      </div>
      <div className="h-3 bg-[#1e3a5f]/50 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#f4d03f] to-[#2ecc71] rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
