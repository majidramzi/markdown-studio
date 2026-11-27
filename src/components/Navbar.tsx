import React, { useState, useEffect } from 'react';
import {
  FileText,
  Plus,
  Columns,
  Eye,
  Edit3,
  Download,
  Upload,
  Sun,
  Moon,
  Laptop,
  Command,
  ArrowUpDown,
  PanelLeftClose,
  PanelLeft,
  Sparkles,
} from 'lucide-react';
import { ViewMode, Theme } from '../types';

interface NavbarProps {
  documentTitle: string;
  onUpdateTitle: (title: string) => void;
  saveStatus: 'saved' | 'saving' | 'unsaved';
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  isSyncEnabled: boolean;
  onToggleSync: () => void;
  theme: Theme;
  onSetTheme: (theme: Theme) => void;
  onOpenTemplates: () => void;
  onOpenExport: () => void;
  onOpenImport: () => void;
  onOpenShortcuts: () => void;
  onNewDocument: () => void;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  documentTitle,
  onUpdateTitle,
  saveStatus,
  viewMode,
  onChangeViewMode,
  isSyncEnabled,
  onToggleSync,
  theme,
  onSetTheme,
  onOpenTemplates,
  onOpenExport,
  onOpenImport,
  onOpenShortcuts,
  onNewDocument,
  isSidebarOpen,
  onToggleSidebar,
}) => {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState(documentTitle);

  useEffect(() => {
    setTempTitle(documentTitle);
  }, [documentTitle]);

  const handleTitleSubmit = () => {
    setIsEditingTitle(false);
    if (tempTitle.trim() && tempTitle !== documentTitle) {
      onUpdateTitle(tempTitle.trim());
    } else {
      setTempTitle(documentTitle);
    }
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleTitleSubmit();
    } else if (e.key === 'Escape') {
      setIsEditingTitle(false);
      setTempTitle(documentTitle);
    }
  };

  const cycleTheme = () => {
    if (theme === 'light') onSetTheme('dark');
    else if (theme === 'dark') onSetTheme('system');
    else onSetTheme('light');
  };

  return (
    <header className="h-14 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/95 backdrop-blur-md px-3 sm:px-4 flex items-center justify-between gap-2 z-20 flex-shrink-0 select-none">
      {/* Left: Brand & Sidebar toggle & Title */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          title={isSidebarOpen ? 'Hide sidebar (Ctrl+\\)' : 'Show sidebar (Ctrl+\\)'}
          aria-label="Toggle document sidebar"
        >
          {isSidebarOpen ? <PanelLeftClose className="w-5 h-5" /> : <PanelLeft className="w-5 h-5" />}
        </button>

        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-xs">
            <FileText className="w-4 h-4" />
          </div>
          <span className="hidden md:inline font-bold text-sm tracking-tight text-slate-900 dark:text-slate-100">
            Markdown Studio
          </span>
        </div>

        <div className="h-4 w-px bg-slate-200 dark:border-slate-800 hidden sm:block" />

        {/* Document Title Editor */}
        <div className="flex items-center gap-2 min-w-0 max-w-[160px] sm:max-w-xs md:max-w-md">
          {isEditingTitle ? (
            <input
              type="text"
              value={tempTitle}
              onChange={(e) => setTempTitle(e.target.value)}
              onBlur={handleTitleSubmit}
              onKeyDown={handleTitleKeyDown}
              autoFocus
              className="text-sm font-semibold px-2 py-0.5 rounded-md border border-blue-500 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none w-full"
            />
          ) : (
            <button
              onClick={() => setIsEditingTitle(true)}
              className="text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition truncate text-left max-w-full"
              title="Click to rename document"
            >
              {documentTitle || 'Untitled Document'}
            </button>
          )}

          {/* Autosave Status Pill */}
          <div className="hidden lg:flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {saveStatus === 'saving' && (
              <span className="flex items-center gap-1 text-amber-500">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                Saving...
              </span>
            )}
            {saveStatus === 'saved' && (
              <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400" title="All changes saved locally">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Saved
              </span>
            )}
            {saveStatus === 'unsaved' && (
              <span className="flex items-center gap-1 text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                Unsaved
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Right: Actions, View Mode Switcher, & Utilities */}
      <div className="flex items-center gap-1 sm:gap-1.5">
        {/* New Doc Button */}
        <button
          type="button"
          onClick={onNewDocument}
          className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          title="Create New Document (Ctrl+Alt+N)"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New</span>
        </button>

        {/* Templates Button */}
        <button
          type="button"
          onClick={onOpenTemplates}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          title="Browse templates"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span className="hidden sm:inline">Templates</span>
        </button>

        {/* Import & Export */}
        <button
          type="button"
          onClick={onOpenImport}
          className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          title="Import Markdown file or backup"
        >
          <Upload className="w-3.5 h-3.5" />
          <span>Import</span>
        </button>

        <button
          type="button"
          onClick={onOpenExport}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition"
          title="Export Markdown, HTML, PDF or Backup"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export</span>
        </button>

        <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block mx-1" />

        {/* View Mode Toggle */}
        <div className="flex items-center bg-slate-100 dark:bg-slate-800/80 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700/60">
          <button
            type="button"
            onClick={() => onChangeViewMode('editor')}
            className={`p-1.5 rounded-md transition ${
              viewMode === 'editor'
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-300 shadow-xs'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
            title="Editor Only"
            aria-label="Editor only view"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onChangeViewMode('split')}
            className={`p-1.5 rounded-md transition ${
              viewMode === 'split'
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-300 shadow-xs'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
            title="Split View"
            aria-label="Split view"
          >
            <Columns className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onChangeViewMode('preview')}
            className={`p-1.5 rounded-md transition ${
              viewMode === 'preview'
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-300 shadow-xs'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
            title="Preview Only"
            aria-label="Preview only view"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Scroll Sync Toggle (only relevant in split view) */}
        {viewMode === 'split' && (
          <button
            type="button"
            onClick={onToggleSync}
            className={`p-1.5 rounded-lg transition hidden md:inline-flex ${
              isSyncEnabled
                ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40'
                : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            title={isSyncEnabled ? 'Scroll synchronization: Enabled' : 'Scroll synchronization: Disabled'}
            aria-label="Toggle synchronized scrolling"
          >
            <ArrowUpDown className="w-4 h-4" />
          </button>
        )}

        {/* Shortcuts Cheat Sheet */}
        <button
          type="button"
          onClick={onOpenShortcuts}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition hidden sm:inline-flex"
          title="Keyboard Shortcuts (Ctrl+/)"
          aria-label="View keyboard shortcuts"
        >
          <Command className="w-4 h-4" />
        </button>

        {/* Theme Switcher */}
        <button
          type="button"
          onClick={cycleTheme}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          title={`Theme: ${theme.toUpperCase()} (Click to toggle)`}
          aria-label="Toggle theme"
        >
          {theme === 'light' && <Sun className="w-4 h-4 text-amber-500" />}
          {theme === 'dark' && <Moon className="w-4 h-4 text-indigo-400" />}
          {theme === 'system' && <Laptop className="w-4 h-4" />}
        </button>
      </div>
    </header>
  );
};
