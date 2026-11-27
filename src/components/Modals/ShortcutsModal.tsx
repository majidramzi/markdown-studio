import React from 'react';
import { X, Command } from 'lucide-react';

interface ShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ShortcutGroup {
  category: string;
  items: { key: string; description: string }[];
}

const SHORTCUT_GROUPS: ShortcutGroup[] = [
  {
    category: 'Text Formatting',
    items: [
      { key: 'Ctrl/Cmd + B', description: 'Bold text' },
      { key: 'Ctrl/Cmd + I', description: 'Italic text' },
      { key: 'Ctrl/Cmd + Shift + X', description: 'Strikethrough text' },
      { key: '`', description: 'Inline code (wraps selection)' },
      { key: 'Ctrl/Cmd + Shift + C', description: 'Code block snippet' },
    ],
  },
  {
    category: 'Headings & Structure',
    items: [
      { key: 'Ctrl/Cmd + 1', description: 'Heading 1' },
      { key: 'Ctrl/Cmd + 2', description: 'Heading 2' },
      { key: 'Ctrl/Cmd + 3', description: 'Heading 3' },
      { key: 'Ctrl/Cmd + Shift + .', description: 'Blockquote' },
      { key: 'Ctrl/Cmd + Shift + H', description: 'Horizontal rule' },
    ],
  },
  {
    category: 'Lists & Tasks',
    items: [
      { key: 'Ctrl/Cmd + Shift + 8', description: 'Bulleted list' },
      { key: 'Ctrl/Cmd + Shift + 7', description: 'Numbered list' },
      { key: 'Ctrl/Cmd + Shift + 9', description: 'Interactive task list' },
      { key: 'Tab', description: 'Indent selection (2 spaces)' },
      { key: 'Shift + Tab', description: 'Unindent selection' },
    ],
  },
  {
    category: 'Actions & Navigation',
    items: [
      { key: 'Ctrl/Cmd + S', description: 'Force save document' },
      { key: 'Ctrl/Cmd + P', description: 'Print / Save as PDF' },
      { key: 'Ctrl/Cmd + K', description: 'Insert Link dialog' },
      { key: 'Ctrl/Cmd + /', description: 'Toggle shortcuts cheat sheet' },
    ],
  },
];

export const ShortcutsModal: React.FC<ShortcutsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="shortcuts-modal-title"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400">
              <Command className="w-4 h-4" />
            </div>
            <div>
              <h2 id="shortcuts-modal-title" className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Keyboard Shortcuts
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Speed up your editing workflow with quick key combinations.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800 transition"
            aria-label="Close shortcuts modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {SHORTCUT_GROUPS.map((group) => (
            <div key={group.category} className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {group.category}
              </h3>
              <div className="space-y-2">
                {group.items.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between text-xs py-1 border-b border-slate-100 dark:border-slate-800/60 last:border-0"
                  >
                    <span className="text-slate-600 dark:text-slate-400">{item.description}</span>
                    <kbd className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-[11px] font-medium text-slate-800 dark:text-slate-200 shadow-xs">
                      {item.key}
                    </kbd>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="px-6 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 rounded-lg transition"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
