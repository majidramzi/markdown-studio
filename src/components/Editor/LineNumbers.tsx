import React from 'react';

interface LineNumbersProps {
  lineCount: number;
  scrollTop: number;
}

export const LineNumbers: React.FC<LineNumbersProps> = ({ lineCount, scrollTop }) => {
  const lines = Array.from({ length: Math.max(1, lineCount) }, (_, i) => i + 1);

  return (
    <div
      className="w-12 py-4 select-none font-mono text-xs text-right pr-3 text-slate-400/80 dark:text-slate-600 border-r border-slate-200 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/40 overflow-hidden hidden sm:block flex-shrink-0"
      aria-hidden="true"
    >
      <div style={{ transform: `translateY(-${scrollTop}px)` }}>
        {lines.map((num) => (
          <div key={num} className="leading-relaxed h-[24px]">
            {num}
          </div>
        ))}
      </div>
    </div>
  );
};
