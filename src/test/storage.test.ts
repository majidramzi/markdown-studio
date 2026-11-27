import { describe, it, expect, beforeEach } from 'vitest';
import * as storage from '../services/storage';
import { MarkdownDocument } from '../types';

describe('Document Persistence & Storage', () => {
  beforeEach(async () => {
    await storage.clearAll();
  });

  it('saves and retrieves a document', async () => {
    const doc: MarkdownDocument = {
      id: 'doc-test-1',
      title: 'Test Note',
      content: '# Hello Storage',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    await storage.saveDocument(doc);
    const retrieved = await storage.getDocument('doc-test-1');

    expect(retrieved).not.toBeNull();
    expect(retrieved?.id).toBe('doc-test-1');
    expect(retrieved?.title).toBe('Test Note');
    expect(retrieved?.content).toBe('# Hello Storage');
  });

  it('lists all saved documents ordered by updatedAt descending', async () => {
    const doc1: MarkdownDocument = {
      id: 'doc-1',
      title: 'Older Document',
      content: 'Older content',
      createdAt: 1000,
      updatedAt: 1000,
    };
    const doc2: MarkdownDocument = {
      id: 'doc-2',
      title: 'Newer Document',
      content: 'Newer content',
      createdAt: 2000,
      updatedAt: 2000,
    };

    await storage.saveDocument(doc1);
    await storage.saveDocument(doc2);

    const all = await storage.getAllDocuments();
    expect(all.length).toBe(2);
    // Newer document should be first
    expect(all[0].id).toBe('doc-2');
  });

  it('deletes a document', async () => {
    const doc: MarkdownDocument = {
      id: 'doc-to-delete',
      title: 'Delete Me',
      content: 'Goodbye',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    await storage.saveDocument(doc);
    await storage.deleteDocument('doc-to-delete');

    const result = await storage.getDocument('doc-to-delete');
    expect(result).toBeNull();
  });

  it('tracks and updates the active document ID', async () => {
    await storage.setActiveDocumentId('active-doc-42');
    const activeId = await storage.getActiveDocumentId();
    expect(activeId).toBe('active-doc-42');
  });

  it('exports and imports backup data', async () => {
    const doc: MarkdownDocument = {
      id: 'backup-doc-1',
      title: 'Backup Document',
      content: 'Backup Content',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    await storage.saveDocument(doc);
    await storage.setActiveDocumentId(doc.id);

    const backup = await storage.exportAllData();
    expect(backup.version).toBe(1);
    expect(backup.documents.length).toBe(1);
    expect(backup.activeDocumentId).toBe('backup-doc-1');

    // Clear and restore
    await storage.clearAll();
    expect((await storage.getAllDocuments()).length).toBe(0);

    const restoredDocs = await storage.importData(backup);
    expect(restoredDocs.length).toBe(1);
    expect(restoredDocs[0].title).toBe('Backup Document');
  });
});
