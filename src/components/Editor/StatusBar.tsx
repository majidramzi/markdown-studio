import React from 'react';
import { DocumentStats, CursorPosition } from '../../types';
import { Clock, AlignLeft, Hash } from 'lucide-react';

interface StatusBarProps {
  stats: DocumentStats;
  cursor: CursorPosition;
}

export const StatusBar: React.FC<StatusBarProps> = ({ stats, cursor }) => {
  return (
    <div className="h-7 border-t border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/90 px-3 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 select-none z-10 flex-shrink-0">
      {/* Left: Cursor & Selection */}
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1">
          <span>Ln {cursor.line},</span>
          <span>Col {cursor.column}</span>
          {cursor.selectionLength > 0 && (
            <span className="text-blue-500">({cursor.selectionLength} selected)</span>
          )}
        </span>
        <div className="h-3 w-px bg-slate-300 dark:bg-slate-700 hidden sm:block" />
        <span className="hidden sm:inline">UTF-8</span>
      </div>

      {/* Right: Words, Characters, Lines, Reading Time */}
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1" title="Total words">
          <AlignLeft className="w-3 h-3 text-slate-400" />
          <span>{stats.words.toLocaleString()} {stats.words === 1 ? 'word' : 'words'}</span>
        </span>

        <span className="hidden sm:flex items-center gap-1" title="Total characters">
          <Hash className="w-3 h-3 text-slate-400" />
          <span>{stats.characters.toLocaleString()} chars</span>
        </span>

        <span className="hidden md:flex items-center gap-1" title="Estimated reading time">
          <Clock className="w-3 h-3 text-slate-400" />
          <span>~{stats.readingTimeMinutes} min read</span>
        </span>

        <div className="h-3 w-px bg-slate-300 dark:bg-slate-700 hidden sm:block" />
        <span className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-[10px] font-sans font-semibold text-slate-600 dark:text-slate-300">
          Markdown
        </span>
      </div>
    </div>
  );
};
