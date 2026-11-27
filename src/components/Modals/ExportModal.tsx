import React from 'react';
import { MarkdownDocument } from '../../types';
import {
  X,
  FileDown,
  Globe,
  Printer,
  Database,
  Copy,
  Code2,
  HelpCircle,
} from 'lucide-react';
import {
  downloadMarkdown,
  downloadHtml,
  printDocument,
  copyToClipboard,
  downloadFile,
} from '../../services/exporter';
import * as storage from '../../services/storage';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  document: MarkdownDocument;
  renderedHtml: string;
  onToast: (msg: string, type: 'success' | 'info' | 'error' | 'warning') => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  document: doc,
  renderedHtml,
  onToast,
}) => {
  if (!isOpen) return null;

  const handleDownloadMd = () => {
    downloadMarkdown(doc.title, doc.content);
    onToast(`Downloaded "${doc.title}.md"`, 'success');
  };

  const handleDownloadHtml = () => {
    downloadHtml(doc.title, renderedHtml);
    onToast(`Exported "${doc.title}.html"`, 'success');
  };

  const handlePrintPdf = () => {
    printDocument();
  };

  const handleCopyMd = async () => {
    const ok = await copyToClipboard(doc.content);
    if (ok) {
      onToast('Markdown copied to clipboard', 'success');
    } else {
      onToast('Failed to copy Markdown', 'error');
    }
  };

  const handleCopyHtml = async () => {
    const ok = await copyToClipboard(renderedHtml);
    if (ok) {
      onToast('Rendered HTML copied to clipboard', 'success');
    } else {
      onToast('Failed to copy HTML', 'error');
    }
  };

  const handleExportBackup = async () => {
    try {
      const backup = await storage.exportAllData();
      const filename = `markdown-studio-backup-${new Date().toISOString().slice(0, 10)}.json`;
      downloadFile(JSON.stringify(backup, null, 2), filename, 'application/json');
      onToast(`Exported ${backup.documents.length} documents as JSON backup`, 'success');
    } catch (err) {
      console.error(err);
      onToast('Failed to export backup', 'error');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl max-w-xl w-full flex flex-col overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="export-modal-title"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80">
          <div>
            <h2 id="export-modal-title" className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Export Document
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Download, copy, print, or backup your Markdown content.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800 transition"
            aria-label="Close export modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* PDF notice banner */}
          <div className="p-3.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/60 flex items-start gap-3">
            <HelpCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-blue-900 dark:text-blue-200 space-y-1">
              <p className="font-semibold">Printing to PDF Tip</p>
              <p>
                To save as a PDF file, click <strong>Print / Save as PDF</strong> below, then select <strong>&quot;Save as PDF&quot;</strong> in your browser&apos;s destination dropdown. Clean print styles are applied automatically.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Download Markdown */}
            <button
              type="button"
              onClick={handleDownloadMd}
              className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition text-left group"
            >
              <div className="p-2.5 rounded-lg bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-transform">
                <FileDown className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="block text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Markdown (.md)
                </span>
                <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Raw markdown file with original formatting
                </span>
              </div>
            </button>

            {/* Standalone HTML */}
            <button
              type="button"
              onClick={handleDownloadHtml}
              className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition text-left group"
            >
              <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 group-hover:scale-105 transition-transform">
                <Globe className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="block text-sm font-semibold text-slate-900 dark:text-slate-100">
                  HTML Web Page
                </span>
                <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Standalone HTML file with embedded styling
                </span>
              </div>
            </button>

            {/* Print / Save as PDF */}
            <button
              type="button"
              onClick={handlePrintPdf}
              className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-purple-500/50 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition text-left group"
            >
              <div className="p-2.5 rounded-lg bg-purple-50 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 group-hover:scale-105 transition-transform">
                <Printer className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="block text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Print / Save as PDF
                </span>
                <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Browser print dialog with print stylesheet
                </span>
              </div>
            </button>

            {/* Backup All Documents */}
            <button
              type="button"
              onClick={handleExportBackup}
              className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-amber-500/50 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition text-left group"
            >
              <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 group-hover:scale-105 transition-transform">
                <Database className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="block text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Full JSON Backup
                </span>
                <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Export all documents and history
                </span>
              </div>
            </button>
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Quick Clipboard Copy
            </h4>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleCopyMd}
                className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition text-slate-700 dark:text-slate-200"
              >
                <Copy className="w-4 h-4" />
                Copy Markdown
              </button>
              <button
                type="button"
                onClick={handleCopyHtml}
                className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition text-slate-700 dark:text-slate-200"
              >
                <Code2 className="w-4 h-4" />
                Copy HTML
              </button>
            </div>
          </div>
        </div>

        <div className="px-6 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 rounded-lg transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
