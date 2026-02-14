import { useState } from 'react';
import type { Matrix } from '../lib/matrix-ops';

interface Props {
  rows: number;
  cols: number;
  onChange?: (matrix: Matrix) => void;
  label?: string;
}

export default function MatrixInput({ rows, cols, onChange, label }: Props) {
  const [values, setValues] = useState<Matrix>(
    Array.from({ length: rows }, () => Array(cols).fill(0))
  );

  const handleChange = (r: number, c: number, val: string) => {
    const num = val === '' || val === '-' ? 0 : parseInt(val, 10);
    if (isNaN(num)) return;
    const updated = values.map((row, i) =>
      row.map((v, j) => (i === r && j === c ? num : v))
    );
    setValues(updated);
    onChange?.(updated);
  };

  return (
    <div className="inline-flex flex-col items-center gap-1">
      {label && <span className="text-xs text-[#94a3b8] mb-1">{label}</span>}
      <div className="flex items-center gap-1">
        <div className="text-[#94a3b8] text-4xl font-thin leading-none select-none">(</div>
        <div className="flex flex-col gap-1">
          {values.map((row, i) => (
            <div key={i} className="flex gap-1">
              {row.map((val, j) => (
                <input
                  key={j}
                  type="number"
                  value={val || ''}
                  onChange={(e) => handleChange(i, j, e.target.value)}
                  className="w-12 h-12 text-center bg-[#1e3a5f]/60 border border-[#2a5a8f]/30 rounded text-[#e2e8f0] font-mono font-semibold focus:outline-none focus:border-[#f4d03f] focus:ring-1 focus:ring-[#f4d03f]/30 transition [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
              ))}
            </div>
          ))}
        </div>
        <div className="text-[#94a3b8] text-4xl font-thin leading-none select-none">)</div>
      </div>
    </div>
  );
}
