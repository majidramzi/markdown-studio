import React, { useRef, useState } from 'react';
import { X, Upload, FileText, Database, AlertCircle } from 'lucide-react';
import { readFileAsText } from '../../services/exporter';

interface ImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportMarkdown: (file: File) => Promise<unknown>;
  onImportBackup: (jsonText: string) => Promise<unknown>;
  onToast: (msg: string, type: 'success' | 'info' | 'error' | 'warning') => void;
}

export const ImportModal: React.FC<ImportModalProps> = ({
  isOpen,
  onClose,
  onImportMarkdown,
  onImportBackup,
  onToast: _onToast,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileProcess = async (file: File) => {
    setIsProcessing(true);
    setErrorMessage(null);

    try {
      const ext = file.name.split('.').pop()?.toLowerCase();

      if (ext === 'json') {
        const text = await readFileAsText(file);
        await onImportBackup(text);
        onClose();
      } else if (['md', 'markdown', 'txt', 'mdown'].includes(ext || '')) {
        await onImportMarkdown(file);
        onClose();
      } else {
        setErrorMessage('Unsupported file type. Please upload a .md, .markdown, .txt, or .json file.');
      }
    } catch (err: unknown) {
      console.error(err);
      setErrorMessage(err instanceof Error ? err.message : 'Failed to import file.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      await handleFileProcess(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      await handleFileProcess(e.target.files[0]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl max-w-lg w-full flex flex-col overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="import-modal-title"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80">
          <div>
            <h2 id="import-modal-title" className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Import Document
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Open a local Markdown file or restore a JSON backup.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800 transition"
            aria-label="Close import modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 flex items-center gap-2.5 text-xs text-rose-700 dark:text-rose-300">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Drag & Drop Area */}
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 ${
              isDragging
                ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/30 scale-[0.99]'
                : 'border-slate-300 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-600 bg-slate-50/50 dark:bg-slate-950/30'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".md,.markdown,.txt,.json"
              className="hidden"
              onChange={handleInputChange}
            />

            <div className="p-3.5 rounded-2xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 mb-3 shadow-xs">
              <Upload className="w-6 h-6 animate-pulse" />
            </div>

            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              {isProcessing ? 'Processing file...' : 'Choose a file or drag & drop here'}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Supports Markdown files (.md, .markdown, .txt) and Studio Backup (.json)
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs text-slate-500 dark:text-slate-400 pt-2">
            <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800/50">
              <FileText className="w-4 h-4 text-blue-500" />
              <span>Markdown (.md, .txt)</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800/50">
              <Database className="w-4 h-4 text-amber-500" />
              <span>Full Studio Backup (.json)</span>
            </div>
          </div>
        </div>

        <div className="px-6 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 rounded-lg transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
