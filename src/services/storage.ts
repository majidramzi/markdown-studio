import { MarkdownDocument, BackupData } from '../types';

const DB_NAME = 'MarkdownStudioDB';
const DB_VERSION = 1;
const STORE_NAME = 'documents';
const LOCAL_STORAGE_KEY = 'markdown_studio_documents';
const ACTIVE_ID_KEY = 'markdown_studio_active_id';

let dbPromise: Promise<IDBDatabase> | null = null;

function isIndexedDBAvailable(): boolean {
  try {
    return typeof window !== 'undefined' && 'indexedDB' in window && window.indexedDB !== null;
  } catch {
    return false;
  }
}

function openDB(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    if (!isIndexedDBAvailable()) {
      return reject(new Error('IndexedDB is not available'));
    }

    try {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          store.createIndex('updatedAt', 'updatedAt', { unique: false });
        }
      };

      request.onsuccess = () => {
        resolve(request.result);
      };

      request.onerror = () => {
        reject(request.error);
      };
    } catch (err) {
      reject(err);
    }
  });

  return dbPromise;
}

// Fallback localStorage implementation
function getLocalStorageDocuments(): MarkdownDocument[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalStorageDocuments(docs: MarkdownDocument[]): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(docs));
  } catch (err) {
    console.error('LocalStorage write failed:', err);
  }
}

export async function getAllDocuments(): Promise<MarkdownDocument[]> {
  if (isIndexedDBAvailable()) {
    try {
      const db = await openDB();
      return new Promise((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME, 'readonly');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.getAll();

        request.onsuccess = () => {
          const results = (request.result || []) as MarkdownDocument[];
          // Sort descending by updatedAt
          results.sort((a, b) => b.updatedAt - a.updatedAt);
          resolve(results);
        };

        request.onerror = () => reject(request.error);
      });
    } catch (err) {
      console.warn('Falling back to localStorage for getAllDocuments', err);
    }
  }

  const docs = getLocalStorageDocuments();
  docs.sort((a, b) => b.updatedAt - a.updatedAt);
  return docs;
}

export async function getDocument(id: string): Promise<MarkdownDocument | null> {
  if (isIndexedDBAvailable()) {
    try {
      const db = await openDB();
      return new Promise((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME, 'readonly');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.get(id);

        request.onsuccess = () => {
          resolve((request.result as MarkdownDocument) || null);
        };

        request.onerror = () => reject(request.error);
      });
    } catch (err) {
      console.warn('Falling back to localStorage for getDocument', err);
    }
  }

  const docs = getLocalStorageDocuments();
  return docs.find((d) => d.id === id) || null;
}

export async function saveDocument(doc: MarkdownDocument): Promise<void> {
  // Always update updatedAt
  const documentToSave = {
    ...doc,
    updatedAt: Date.now(),
  };

  if (isIndexedDBAvailable()) {
    try {
      const db = await openDB();
      await new Promise<void>((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME, 'readwrite');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.put(documentToSave);

        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
      });
      return;
    } catch (err) {
      console.warn('Falling back to localStorage for saveDocument', err);
    }
  }

  const docs = getLocalStorageDocuments();
  const index = docs.findIndex((d) => d.id === doc.id);
  if (index >= 0) {
    docs[index] = documentToSave;
  } else {
    docs.unshift(documentToSave);
  }
  saveLocalStorageDocuments(docs);
}

export async function deleteDocument(id: string): Promise<void> {
  if (isIndexedDBAvailable()) {
    try {
      const db = await openDB();
      await new Promise<void>((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME, 'readwrite');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.delete(id);

        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
      });
      return;
    } catch (err) {
      console.warn('Falling back to localStorage for deleteDocument', err);
    }
  }

  const docs = getLocalStorageDocuments();
  const filtered = docs.filter((d) => d.id !== id);
  saveLocalStorageDocuments(filtered);
}

export async function getActiveDocumentId(): Promise<string | null> {
  try {
    return localStorage.getItem(ACTIVE_ID_KEY);
  } catch {
    return null;
  }
}

export async function setActiveDocumentId(id: string): Promise<void> {
  try {
    localStorage.setItem(ACTIVE_ID_KEY, id);
  } catch (err) {
    console.error('Failed to set active document id:', err);
  }
}

export async function exportAllData(): Promise<BackupData> {
  const documents = await getAllDocuments();
  const activeId = (await getActiveDocumentId()) || (documents[0]?.id ?? '');

  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    activeDocumentId: activeId,
    documents,
  };
}

export async function importData(backup: BackupData): Promise<MarkdownDocument[]> {
  if (!backup || !Array.isArray(backup.documents)) {
    throw new Error('Invalid backup file structure.');
  }

  for (const doc of backup.documents) {
    if (!doc.id || !doc.title) continue;
    await saveDocument({
      ...doc,
      updatedAt: doc.updatedAt || Date.now(),
      createdAt: doc.createdAt || Date.now(),
    });
  }

  if (backup.activeDocumentId) {
    await setActiveDocumentId(backup.activeDocumentId);
  }

  return await getAllDocuments();
}

export async function clearAll(): Promise<void> {
  if (isIndexedDBAvailable()) {
    try {
      const db = await openDB();
      await new Promise<void>((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME, 'readwrite');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.clear();
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
      });
    } catch (err) {
      console.warn('Error clearing IndexedDB:', err);
    }
  }

  try {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    localStorage.removeItem(ACTIVE_ID_KEY);
  } catch {
    // Ignore
  }
}
