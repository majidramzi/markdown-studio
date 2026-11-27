import React, { useState } from 'react';
import { MarkdownDocument } from '../types';
import {
  Plus,
  Search,
  FileText,
  Trash2,
  Copy,
  Edit2,
  Database,
  Sparkles,
  Check,
  X,
  Clock,
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  documents: MarkdownDocument[];
  activeDocumentId: string;
  onSelectDocument: (id: string) => void;
  onCreateDocument: () => void;
  onDeleteDocument: (id: string) => void;
  onDuplicateDocument: (id: string) => void;
  onUpdateTitle: (title: string) => void;
  onOpenTemplates: () => void;
}

function formatRelativeTime(timestamp: number): string {
  const diffSec = Math.floor((Date.now() - timestamp) / 1000);
  if (diffSec < 60) return 'Just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays}d ago`;
  return new Date(timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  documents,
  activeDocumentId,
  onSelectDocument,
  onCreateDocument,
  onDeleteDocument,
  onDuplicateDocument,
  onUpdateTitle,
  onOpenTemplates,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');

  if (!isOpen) return null;

  const filteredDocuments = documents.filter((doc) => {
    const q = searchQuery.toLowerCase();
    return doc.title.toLowerCase().includes(q) || doc.content.toLowerCase().includes(q);
  });

  const handleStartRename = (e: React.MouseEvent, doc: MarkdownDocument) => {
    e.stopPropagation();
    setRenamingId(doc.id);
    setRenameValue(doc.title);
  };

  const handleFinishRename = (id: string) => {
    if (renameValue.trim() && id === activeDocumentId) {
      onUpdateTitle(renameValue.trim());
    }
    setRenamingId(null);
  };

  return (
    <aside className="w-72 sm:w-80 border-r border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 flex flex-col h-full flex-shrink-0 z-10">
      {/* Top action header */}
      <div className="p-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-xs tracking-wider uppercase text-slate-500 dark:text-slate-400">
            Documents
          </span>
          <span className="text-[11px] font-bold px-1.5 py-0.2 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            {documents.length}
          </span>
        </div>
        <button
          type="button"
          onClick={onCreateDocument}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-xs transition"
          title="Create a new blank document"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="p-3 border-b border-slate-200 dark:border-slate-800">
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search documents..."
            className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Document List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {filteredDocuments.length === 0 ? (
          <div className="text-center py-8 px-4 text-xs text-slate-400">
            {searchQuery ? 'No documents match your search.' : 'No saved documents.'}
          </div>
        ) : (
          filteredDocuments.map((doc) => {
            const isActive = doc.id === activeDocumentId;
            const isRenaming = renamingId === doc.id;

            return (
              <div
                key={doc.id}
                onClick={() => onSelectDocument(doc.id)}
                className={`group relative p-2.5 rounded-xl cursor-pointer transition border text-left ${
                  isActive
                    ? 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-200 dark:border-blue-900/60 shadow-xs'
                    : 'border-transparent hover:bg-slate-100/80 dark:hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-start justify-between gap-1.5">
                  <div className="flex items-start gap-2 min-w-0 flex-1">
                    <FileText
                      className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                        isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      {isRenaming ? (
                        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                          <input
                            type="text"
                            value={renameValue}
                            onChange={(e) => setRenameValue(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handleFinishRename(doc.id);
                              if (e.key === 'Escape') setRenamingId(null);
                            }}
                            autoFocus
                            className="text-xs font-semibold px-1.5 py-0.5 border border-blue-500 rounded bg-white dark:bg-slate-950 w-full text-slate-900 dark:text-slate-100"
                          />
                          <button
                            type="button"
                            onClick={() => handleFinishRename(doc.id)}
                            className="p-0.5 text-emerald-600 hover:text-emerald-700"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setRenamingId(null)}
                            className="p-0.5 text-slate-400 hover:text-slate-600"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <h4
                          className={`text-xs font-semibold truncate ${
                            isActive
                              ? 'text-blue-900 dark:text-blue-100'
                              : 'text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {doc.title || 'Untitled Document'}
                        </h4>
                      )}

                      <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                        {doc.content.replace(/^#+\s+/gm, '').trim() || 'Empty document'}
                      </p>

                      <div className="flex items-center gap-1 text-[10px] text-slate-400 dark:text-slate-500 mt-1">
                        <Clock className="w-3 h-3" />
                        <span>{formatRelativeTime(doc.updatedAt)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions on hover */}
                  {!isRenaming && (
                    <div className="opacity-0 group-hover:opacity-100 flex items-center gap-1 transition-opacity">
                      {isActive && (
                        <button
                          type="button"
                          onClick={(e) => handleStartRename(e, doc)}
                          className="p-1 rounded text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-700"
                          title="Rename"
                        >
                          <Edit2 className="w-3 h-3" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDuplicateDocument(doc.id);
                        }}
                        className="p-1 rounded text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-700"
                        title="Duplicate"
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm(`Delete "${doc.title}"?`)) {
                            onDeleteDocument(doc.id);
                          }
                        }}
                        className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                        title="Delete"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Sidebar Footer */}
      <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 space-y-2">
        <button
          type="button"
          onClick={onOpenTemplates}
          className="w-full flex items-center justify-center gap-1.5 p-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/70 hover:border-slate-300 dark:hover:border-slate-600 transition"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>Browse Templates</span>
        </button>

        <div className="flex items-center justify-between text-[10px] text-slate-400 px-1 pt-1">
          <span className="flex items-center gap-1">
            <Database className="w-3 h-3 text-emerald-500" />
            <span>Local Storage Active</span>
          </span>
          <span>100% Private</span>
        </div>
      </div>
    </aside>
  );
};
