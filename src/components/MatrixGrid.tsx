import { motion } from 'framer-motion';
import type { Matrix } from '../lib/matrix-ops';

interface Props {
  matrix: Matrix;
  highlight?: [number, number][];
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

export default function MatrixGrid({
  matrix,
  highlight = [],
  label,
  size = 'md',
  animated = true,
}: Props) {
  const cellSize = size === 'sm' ? 'w-10 h-10 text-sm' : size === 'lg' ? 'w-16 h-16 text-xl' : 'w-12 h-12 text-base';
  const highlightSet = new Set(highlight.map(([r, c]) => `${r}-${c}`));

  return (
    <div className="inline-flex flex-col items-center gap-1">
      {label && <span className="text-xs text-[#94a3b8] mb-1">{label}</span>}
      <div className="flex items-center gap-1">
        {/* Left bracket */}
        <div className="text-[#94a3b8] text-4xl font-thin leading-none select-none">(</div>
        <div className="flex flex-col gap-1">
          {matrix.map((row, i) => (
            <div key={i} className="flex gap-1">
              {row.map((val, j) => {
                const isHighlighted = highlightSet.has(`${i}-${j}`);
                const Wrapper = animated ? motion.div : 'div';
                const props = animated
                  ? {
                      initial: { scale: 0, opacity: 0 },
                      animate: { scale: 1, opacity: 1 },
                      transition: { delay: (i * row.length + j) * 0.05, type: 'spring', stiffness: 300 },
                    }
                  : {};
                return (
                  <Wrapper
                    key={j}
                    {...(props as any)}
                    className={`${cellSize} flex items-center justify-center rounded font-mono font-semibold transition-colors ${
                      isHighlighted
                        ? 'bg-[#f4d03f]/20 text-[#f4d03f] ring-1 ring-[#f4d03f]/40'
                        : 'bg-[#1e3a5f]/40 text-[#e2e8f0]'
                    }`}
                  >
                    {val}
                  </Wrapper>
                );
              })}
            </div>
          ))}
        </div>
        {/* Right bracket */}
        <div className="text-[#94a3b8] text-4xl font-thin leading-none select-none">)</div>
      </div>
    </div>
  );
}
