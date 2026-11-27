import { useState, useEffect, useRef, useCallback } from 'react';
import { MarkdownDocument, BackupData } from '../types';
import * as storage from '../services/storage';
import { readFileAsText } from '../services/exporter';
import { INITIAL_DOCUMENT_CONTENT } from '../templates/initialDocument';

export function useDocuments(onToast?: (msg: string, type: 'success' | 'info' | 'error' | 'warning') => void) {
  const [documents, setDocuments] = useState<MarkdownDocument[]>([]);
  const [activeDocumentId, setActiveDocumentIdState] = useState<string>('');
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'unsaved'>('saved');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Keep a ref to active document for immediate debounced saving
  const activeDocRef = useRef<MarkdownDocument | null>(null);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Current active document object
  const activeDocument = documents.find((d) => d.id === activeDocumentId) || null;
  activeDocRef.current = activeDocument;

  // Initialize from storage
  useEffect(() => {
    let isMounted = true;

    async function init() {
      try {
        const storedDocs = await storage.getAllDocuments();
        let targetId = await storage.getActiveDocumentId();

        if (storedDocs.length === 0) {
          // Create initial welcome document
          const initialDoc: MarkdownDocument = {
            id: 'welcome-guide',
            title: 'Welcome to Markdown Studio',
            content: INITIAL_DOCUMENT_CONTENT,
            createdAt: Date.now(),
            updatedAt: Date.now(),
          };
          await storage.saveDocument(initialDoc);
          await storage.setActiveDocumentId(initialDoc.id);

          if (isMounted) {
            setDocuments([initialDoc]);
            setActiveDocumentIdState(initialDoc.id);
            setIsLoading(false);
          }
          return;
        }

        // Validate active document exists
        if (!targetId || !storedDocs.some((d) => d.id === targetId)) {
          targetId = storedDocs[0].id;
          await storage.setActiveDocumentId(targetId);
        }

        if (isMounted) {
          setDocuments(storedDocs);
          setActiveDocumentIdState(targetId);
          setIsLoading(false);
        }
      } catch (err) {
        console.error('Failed to initialize documents from storage:', err);
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    init();

    return () => {
      isMounted = false;
    };
  }, []);

  // Flush pending save to storage
  const flushSave = useCallback(async (docToSave: MarkdownDocument) => {
    try {
      setSaveStatus('saving');
      await storage.saveDocument(docToSave);
      setSaveStatus('saved');
    } catch (err) {
      console.error('Failed to auto-save document:', err);
      setSaveStatus('unsaved');
    }
  }, []);

  // Save on window unload if pending
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (activeDocRef.current) {
        // Synchronously try localStorage write on sudden unload
        try {
          const raw = localStorage.getItem('markdown_studio_documents');
          const docs: MarkdownDocument[] = raw ? JSON.parse(raw) : [];
          const idx = docs.findIndex((d) => d.id === activeDocRef.current?.id);
          if (idx >= 0 && activeDocRef.current) {
            docs[idx] = activeDocRef.current;
          } else if (activeDocRef.current) {
            docs.unshift(activeDocRef.current);
          }
          localStorage.setItem('markdown_studio_documents', JSON.stringify(docs));
        } catch {
          // Ignore
        }
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);

  // Debounced auto-save handler
  const scheduleAutoSave = useCallback((updatedDoc: MarkdownDocument) => {
    setSaveStatus('unsaved');

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      flushSave(updatedDoc);
    }, 400);
  }, [flushSave]);

  // Update content of current document
  const updateContent = useCallback((newContent: string) => {
    if (!activeDocRef.current) return;

    const updated: MarkdownDocument = {
      ...activeDocRef.current,
      content: newContent,
      updatedAt: Date.now(),
    };

    setDocuments((prev) =>
      prev.map((d) => (d.id === updated.id ? updated : d))
    );

    scheduleAutoSave(updated);
  }, [scheduleAutoSave]);

  // Update title of current document
  const updateTitle = useCallback((newTitle: string) => {
    if (!activeDocRef.current) return;
    const cleanTitle = newTitle.trim() || 'Untitled Document';

    const updated: MarkdownDocument = {
      ...activeDocRef.current,
      title: cleanTitle,
      updatedAt: Date.now(),
    };

    setDocuments((prev) =>
      prev.map((d) => (d.id === updated.id ? updated : d))
    );

    scheduleAutoSave(updated);
  }, [scheduleAutoSave]);

  // Force manual save (e.g. Ctrl+S)
  const forceSave = useCallback(async () => {
    if (!activeDocRef.current) return;
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    await flushSave(activeDocRef.current);
    onToast?.('Document saved locally', 'success');
  }, [flushSave, onToast]);

  // Create a brand new document
  const createDocument = useCallback(async (title = 'Untitled Document', content = '') => {
    const newDoc: MarkdownDocument = {
      id: `doc-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title,
      content,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    await storage.saveDocument(newDoc);
    await storage.setActiveDocumentId(newDoc.id);

    setDocuments((prev) => [newDoc, ...prev]);
    setActiveDocumentIdState(newDoc.id);
    setSaveStatus('saved');
    onToast?.(`Created "${title}"`, 'success');

    return newDoc;
  }, [onToast]);

  // Select an existing document
  const selectDocument = useCallback(async (id: string) => {
    if (id === activeDocumentId) return;

    // Flush any pending save on current document first
    if (debounceTimerRef.current && activeDocRef.current) {
      clearTimeout(debounceTimerRef.current);
      await flushSave(activeDocRef.current);
    }

    await storage.setActiveDocumentId(id);
    setActiveDocumentIdState(id);
    setSaveStatus('saved');
  }, [activeDocumentId, flushSave]);

  // Delete a document
  const deleteDocument = useCallback(async (id: string) => {
    await storage.deleteDocument(id);

    const remaining = documents.filter((d) => d.id !== id);
    setDocuments(remaining);

    onToast?.('Document deleted', 'info');

    if (remaining.length === 0) {
      // If none left, create a fresh empty document
      const emptyDoc: MarkdownDocument = {
        id: `doc-${Date.now()}`,
        title: 'Untitled Document',
        content: '# Untitled Document\n\nStart writing here...',
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      await storage.saveDocument(emptyDoc);
      await storage.setActiveDocumentId(emptyDoc.id);
      setDocuments([emptyDoc]);
      setActiveDocumentIdState(emptyDoc.id);
    } else if (activeDocumentId === id) {
      // Pick the next available document
      const nextDoc = remaining[0];
      await storage.setActiveDocumentId(nextDoc.id);
      setActiveDocumentIdState(nextDoc.id);
    }
  }, [activeDocumentId, documents, onToast]);

  // Duplicate a document
  const duplicateDocument = useCallback(async (id: string) => {
    const source = documents.find((d) => d.id === id);
    if (!source) throw new Error('Source document not found');

    const copyDoc: MarkdownDocument = {
      id: `doc-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: `${source.title} (Copy)`,
      content: source.content,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    await storage.saveDocument(copyDoc);
    await storage.setActiveDocumentId(copyDoc.id);

    setDocuments((prev) => [copyDoc, ...prev]);
    setActiveDocumentIdState(copyDoc.id);
    setSaveStatus('saved');
    onToast?.(`Duplicated "${copyDoc.title}"`, 'success');

    return copyDoc;
  }, [documents, onToast]);

  // Apply template
  const applyTemplate = useCallback(async (content: string, title?: string, mode: 'replace' | 'new' = 'replace') => {
    if (mode === 'new') {
      await createDocument(title || 'New Document', content);
    } else {
      if (!activeDocRef.current) {
        await createDocument(title || 'New Document', content);
        return;
      }
      const updated: MarkdownDocument = {
        ...activeDocRef.current,
        title: title || activeDocRef.current.title,
        content,
        updatedAt: Date.now(),
      };
      setDocuments((prev) => prev.map((d) => (d.id === updated.id ? updated : d)));
      scheduleAutoSave(updated);
      onToast?.(`Template loaded into current document`, 'success');
    }
  }, [createDocument, scheduleAutoSave, onToast]);

  // Import local Markdown or text file
  const importMarkdownFile = useCallback(async (file: File) => {
    try {
      const text = await readFileAsText(file);
      const fileNameWithoutExt = file.name.replace(/\.[^/.]+$/, '');
      const newDoc = await createDocument(fileNameWithoutExt || 'Imported Document', text);
      onToast?.(`Imported "${file.name}"`, 'success');
      return newDoc;
    } catch (err) {
      console.error('File import error:', err);
      onToast?.('Failed to import file', 'error');
      throw err;
    }
  }, [createDocument, onToast]);

  // Import JSON backup
  const importBackupData = useCallback(async (jsonString: string) => {
    try {
      const parsed: BackupData = JSON.parse(jsonString);
      const importedDocs = await storage.importData(parsed);
      setDocuments(importedDocs);
      const activeId = (await storage.getActiveDocumentId()) || importedDocs[0]?.id || '';
      setActiveDocumentIdState(activeId);
      onToast?.(`Imported ${importedDocs.length} documents from backup`, 'success');
    } catch (err) {
      console.error('Backup import error:', err);
      onToast?.('Failed to restore backup: Invalid JSON file', 'error');
      throw err;
    }
  }, [onToast]);

  return {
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
  };
}
