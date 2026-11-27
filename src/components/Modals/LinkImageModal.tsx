import React, { useState, useEffect } from 'react';
import { X, Link2, Image as ImageIcon } from 'lucide-react';

interface LinkImageModalProps {
  isOpen: boolean;
  type: 'link' | 'image';
  initialText?: string;
  onClose: () => void;
  onSubmit: (titleOrAlt: string, url: string) => void;
}

export const LinkImageModal: React.FC<LinkImageModalProps> = ({
  isOpen,
  type,
  initialText = '',
  onClose,
  onSubmit,
}) => {
  const [text, setText] = useState(initialText);
  const [url, setUrl] = useState('');

  useEffect(() => {
    if (isOpen) {
      setText(initialText);
      setUrl('');
    }
  }, [isOpen, initialText]);

  if (!isOpen) return null;

  const isLink = type === 'link';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    onSubmit(text.trim(), url.trim());
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80">
          <div className="flex items-center gap-2">
            {isLink ? (
              <Link2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            ) : (
              <ImageIcon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            )}
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {isLink ? 'Insert Hyperlink' : 'Insert Image'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              {isLink ? 'Link Text' : 'Image Alt Text'}
            </label>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={isLink ? 'e.g. OpenAI Documentation' : 'e.g. Screenshot preview'}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              {isLink ? 'Target URL' : 'Image URL'} <span className="text-rose-500">*</span>
            </label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/..."
              required
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!url.trim()}
              className="px-4 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 rounded-lg transition shadow-sm"
            >
              Insert
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
