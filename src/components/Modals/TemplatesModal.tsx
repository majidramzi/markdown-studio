import React, { useState } from 'react';
import { TEMPLATES } from '../../templates';
import { Template } from '../../types';
import { X, FileText, Plus, BookOpen, Users, Cpu, Calendar, GitCommit } from 'lucide-react';

interface TemplatesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTemplate: (template: Template, mode: 'replace' | 'new') => void;
}

const ICONS_MAP: Record<string, React.ElementType> = {
  FileCode: FileText,
  BookOpen: BookOpen,
  Users: Users,
  Cpu: Cpu,
  Calendar: Calendar,
  GitCommit: GitCommit,
};

export const TemplatesModal: React.FC<TemplatesModalProps> = ({
  isOpen,
  onClose,
  onSelectTemplate,
}) => {
  const [selectedId, setSelectedId] = useState<string>(TEMPLATES[0].id);

  if (!isOpen) return null;

  const currentTemplate = TEMPLATES.find((t) => t.id === selectedId) || TEMPLATES[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[85vh] flex flex-col overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="templates-modal-title"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80">
          <div>
            <h2 id="templates-modal-title" className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Document Templates
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Jumpstart your writing with production-ready Markdown templates.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800 transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content: Split Master-Detail */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Template List */}
          <div className="w-full md:w-72 border-r border-slate-200 dark:border-slate-800 overflow-y-auto p-3 space-y-1.5 bg-slate-50/50 dark:bg-slate-950/30">
            {TEMPLATES.map((tmpl) => {
              const isSelected = tmpl.id === selectedId;
              const IconComponent = ICONS_MAP[tmpl.iconName] || FileText;

              return (
                <button
                  key={tmpl.id}
                  onClick={() => setSelectedId(tmpl.id)}
                  className={`w-full text-left p-3 rounded-xl transition flex items-start gap-3 ${
                    isSelected
                      ? 'bg-blue-50 text-blue-900 dark:bg-blue-950/60 dark:text-blue-200 border border-blue-200 dark:border-blue-800/80'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300 border border-transparent'
                  }`}
                >
                  <div
                    className={`p-2 rounded-lg ${
                      isSelected
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm truncate">{tmpl.name}</span>
                      <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800 text-slate-500">
                        {tmpl.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                      {tmpl.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Template Preview */}
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-white dark:bg-slate-900">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                  {currentTemplate.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{currentTemplate.description}</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 font-mono text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950/50 whitespace-pre-wrap select-text leading-relaxed">
              {currentTemplate.content}
            </div>

            {/* Footer Actions */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-2 bg-slate-50 dark:bg-slate-900/90">
              <button
                type="button"
                onClick={() => {
                  onSelectTemplate(currentTemplate, 'replace');
                  onClose();
                }}
                className="px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition"
              >
                Insert into Current Document
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectTemplate(currentTemplate, 'new');
                  onClose();
                }}
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                Create New Document with Template
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
