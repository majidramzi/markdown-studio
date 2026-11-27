export interface MarkdownDocument {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
}

export type ViewMode = 'split' | 'editor' | 'preview';

export type Theme = 'light' | 'dark' | 'system';

export interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  iconName: string;
  content: string;
}

export interface DocumentStats {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  lines: number;
  readingTimeMinutes: number;
}

export interface CursorPosition {
  line: number;
  column: number;
  selectionLength: number;
}

export type ToastType = 'success' | 'info' | 'error' | 'warning';

export interface ToastNotification {
  id: string;
  message: string;
  type: ToastType;
  duration?: number;
}

export interface BackupData {
  version: number;
  exportedAt: string;
  activeDocumentId: string;
  documents: MarkdownDocument[];
}
