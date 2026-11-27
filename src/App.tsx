import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Editor } from './components/Editor/Editor';
import { Preview } from './components/Preview/Preview';
import { ToastContainer } from './components/Toast/ToastContainer';
import { TemplatesModal } from './components/Modals/TemplatesModal';
import { ExportModal } from './components/Modals/ExportModal';
import { ImportModal } from './components/Modals/ImportModal';
import { ShortcutsModal } from './components/Modals/ShortcutsModal';
import { useTheme } from './hooks/useTheme';
import { useDocuments } from './hooks/useDocuments';
import { useScrollSync } from './hooks/useScrollSync';
import { parseMarkdown, toggleTaskAtIndex } from './services/markdown';
import { printDocument } from './services/exporter';
import { ViewMode, ToastNotification, Template } from './types';
import { Loader2 } from 'lucide-react';

export const App: React.FC = () => {
  // Theme hook
  const { theme, setTheme } = useTheme();

  // Toast notifications state
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  const addToast = useCallback((message: string, type: 'success' | 'info' | 'error' | 'warning' = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const newToast: ToastNotification = { id, message, type };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Documents state hook
  const {
    documents,
    activeDocument,
    activeDocumentId,
    saveStatus,
    isLoading,
    createDocument,
    selectDocument,
    updateContent,
    updateTitle,
    deleteDocument,
    duplicateDocument,
    applyTemplate,
    importMarkdownFile,
    importBackupData,
    forceSave,
  } = useDocuments(addToast);

  // Scroll sync hook
  const {
    editorRef,
    previewRef,
    isSyncEnabled,
    toggleSync,
    handleEditorScroll,
    handlePreviewScroll,
  } = useScrollSync();

  // View mode state
  const [viewMode, setViewMode] = useState<ViewMode>(() => {
    try {
      const saved = localStorage.getItem('markdown_studio_view_mode') as ViewMode;
      if (saved === 'editor' || saved === 'split' || saved === 'preview') {
        return saved;
      }
    } catch {
      // Ignore
    }
    return window.innerWidth < 768 ? 'editor' : 'split';
  });

  const handleSetViewMode = (mode: ViewMode) => {
    setViewMode(mode);
    try {
      localStorage.setItem('markdown_studio_view_mode', mode);
    } catch {
      // Ignore
    }
  };

  // Sidebar toggle state
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    try {
      const saved = localStorage.getItem('markdown_studio_sidebar');
      if (saved !== null) return saved === 'true';
    } catch {
      // Ignore
    }
    return window.innerWidth >= 1024;
  });

  const handleToggleSidebar = () => {
    setIsSidebarOpen((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('markdown_studio_sidebar', String(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  // Modals state
  const [isTemplatesOpen, setIsTemplatesOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);

  // Parse Markdown with memoization
  const renderedHtml = useMemo(() => {
    return parseMarkdown(activeDocument?.content || '');
  }, [activeDocument?.content]);

  // Interactive Task List toggle in Preview
  const handleToggleTask = useCallback(
    (taskIndex: number) => {
      if (!activeDocument) return;
      const updatedMarkdown = toggleTaskAtIndex(activeDocument.content, taskIndex);
      updateContent(updatedMarkdown);
    },
    [activeDocument, updateContent]
  );

  // Global Keyboard shortcuts
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const modifier = isMac ? e.metaKey : e.ctrlKey;

      // Toggle shortcuts cheat sheet: Ctrl/Cmd + /
      if (modifier && e.key === '/') {
        e.preventDefault();
        setIsShortcutsOpen((prev) => !prev);
        return;
      }

      // Toggle sidebar: Ctrl/Cmd + \
      if (modifier && e.key === '\\') {
        e.preventDefault();
        handleToggleSidebar();
        return;
      }

      // Alt + Ctrl combinations for view switching
      if (modifier && e.altKey) {
        if (e.key.toLowerCase() === 'n') {
          e.preventDefault();
          createDocument();
        } else if (e.key.toLowerCase() === 'e') {
          e.preventDefault();
          handleSetViewMode('editor');
        } else if (e.key.toLowerCase() === 's') {
          e.preventDefault();
          handleSetViewMode('split');
        } else if (e.key.toLowerCase() === 'p') {
          e.preventDefault();
          handleSetViewMode('preview');
        }
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [createDocument]);

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600 mb-3" />
        <p className="text-sm font-medium">Loading Markdown Studio...</p>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans">
      {/* Top Navbar */}
      <Navbar
        documentTitle={activeDocument?.title || 'Untitled Document'}
        onUpdateTitle={updateTitle}
        saveStatus={saveStatus}
        viewMode={viewMode}
        onChangeViewMode={handleSetViewMode}
        isSyncEnabled={isSyncEnabled}
        onToggleSync={toggleSync}
        theme={theme}
        onSetTheme={setTheme}
        onOpenTemplates={() => setIsTemplatesOpen(true)}
        onOpenExport={() => setIsExportOpen(true)}
        onOpenImport={() => setIsImportOpen(true)}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        onNewDocument={() => createDocument()}
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={handleToggleSidebar}
      />

      {/* Main Workspace */}
      <main className="flex-1 flex overflow-hidden relative">
        {/* Document Management Sidebar */}
        <Sidebar
          isOpen={isSidebarOpen}
          documents={documents}
          activeDocumentId={activeDocumentId}
          onSelectDocument={selectDocument}
          onCreateDocument={() => createDocument()}
          onDeleteDocument={deleteDocument}
          onDuplicateDocument={duplicateDocument}
          onUpdateTitle={updateTitle}
          onOpenTemplates={() => setIsTemplatesOpen(true)}
        />

        {/* Editor & Preview Panes */}
        <div className="flex-1 flex overflow-hidden">
          {/* Editor Pane */}
          {(viewMode === 'editor' || viewMode === 'split') && (
            <div className={`h-full flex flex-col ${viewMode === 'split' ? 'w-1/2 border-r border-slate-200 dark:border-slate-800' : 'w-full'}`}>
              <Editor
                content={activeDocument?.content || ''}
                onChangeContent={updateContent}
                onForceSave={forceSave}
                onPrint={printDocument}
                onScroll={handleEditorScroll}
                textareaRef={editorRef}
              />
            </div>
          )}

          {/* Live Preview Pane */}
          {(viewMode === 'preview' || viewMode === 'split') && (
            <div className={`h-full flex flex-col ${viewMode === 'split' ? 'w-1/2' : 'w-full'}`}>
              <Preview
                html={renderedHtml}
                onToggleTask={handleToggleTask}
                onScroll={handlePreviewScroll}
                containerRef={previewRef}
                onToast={addToast}
              />
            </div>
          )}
        </div>
      </main>

      {/* Modals */}
      <TemplatesModal
        isOpen={isTemplatesOpen}
        onClose={() => setIsTemplatesOpen(false)}
        onSelectTemplate={(template: Template, mode: 'replace' | 'new') => {
          applyTemplate(template.content, template.name, mode);
        }}
      />

      {activeDocument && (
        <ExportModal
          isOpen={isExportOpen}
          onClose={() => setIsExportOpen(false)}
          document={activeDocument}
          renderedHtml={renderedHtml}
          onToast={addToast}
        />
      )}

      <ImportModal
        isOpen={isImportOpen}
        onClose={() => setIsImportOpen(false)}
        onImportMarkdown={importMarkdownFile}
        onImportBackup={importBackupData}
        onToast={addToast}
      />

      <ShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
};
