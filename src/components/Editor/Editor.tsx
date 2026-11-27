import React, { useState, useEffect, useCallback } from 'react';
import { Toolbar } from './Toolbar';
import { LineNumbers } from './LineNumbers';
import { StatusBar } from './StatusBar';
import { LinkImageModal } from '../Modals/LinkImageModal';
import { TableInsertModal } from '../Modals/TableInsertModal';
import { CursorPosition, DocumentStats } from '../../types';
import { calculateDocumentStats } from '../../services/stats';
import {
  applySurround,
  applyHeading,
  applyLinePrefix,
  insertTableTemplate,
  insertCodeBlockSnippet,
  insertLinkSnippet,
  insertImageSnippet,
} from './formatHelpers';

interface EditorProps {
  content: string;
  onChangeContent: (content: string) => void;
  onForceSave: () => void;
  onPrint: () => void;
  onScroll?: () => void;
  textareaRef: React.RefObject<HTMLTextAreaElement | null>;
}

export const Editor: React.FC<EditorProps> = ({
  content,
  onChangeContent,
  onForceSave,
  onPrint,
  onScroll,
  textareaRef,
}) => {
  const [scrollTop, setScrollTop] = useState(0);
  const [cursor, setCursor] = useState<CursorPosition>({ line: 1, column: 1, selectionLength: 0 });
  const [stats, setStats] = useState<DocumentStats>(() => calculateDocumentStats(content));

  // Dialog states
  const [linkModalOpen, setLinkModalOpen] = useState(false);
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [tableModalOpen, setTableModalOpen] = useState(false);
  const [selectedTextForModal, setSelectedTextForModal] = useState('');

  // Update stats on content change
  useEffect(() => {
    setStats(calculateDocumentStats(content));
  }, [content]);

  // Update cursor position
  const updateCursorPosition = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;

    const start = el.selectionStart;
    const end = el.selectionEnd;
    const textBefore = el.value.substring(0, start);
    const lines = textBefore.split('\n');
    const line = lines.length;
    const column = lines[lines.length - 1].length + 1;
    const selectionLength = Math.abs(end - start);

    setCursor({ line, column, selectionLength });
  }, [textareaRef]);

  // Handle textarea scroll
  const handleScroll = (e: React.UIEvent<HTMLTextAreaElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
    onScroll?.();
  };

  // Keyboard shortcut and smart typing handler
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const el = textareaRef.current;
    if (!el) return;

    const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
    const modifier = isMac ? e.metaKey : e.ctrlKey;

    // Save: Ctrl/Cmd + S
    if (modifier && e.key.toLowerCase() === 's') {
      e.preventDefault();
      onForceSave();
      return;
    }

    // Print: Ctrl/Cmd + P
    if (modifier && e.key.toLowerCase() === 'p') {
      e.preventDefault();
      onPrint();
      return;
    }

    // Bold: Ctrl/Cmd + B
    if (modifier && e.key.toLowerCase() === 'b') {
      e.preventDefault();
      applySurround({ textarea: el, onUpdate: onChangeContent }, '**', '**', 'bold text');
      return;
    }

    // Italic: Ctrl/Cmd + I
    if (modifier && e.key.toLowerCase() === 'i') {
      e.preventDefault();
      applySurround({ textarea: el, onUpdate: onChangeContent }, '*', '*', 'italic text');
      return;
    }

    // Link: Ctrl/Cmd + K
    if (modifier && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      const sel = el.value.substring(el.selectionStart, el.selectionEnd);
      setSelectedTextForModal(sel);
      setLinkModalOpen(true);
      return;
    }

    // Strikethrough: Ctrl/Cmd + Shift + X
    if (modifier && e.shiftKey && e.key.toLowerCase() === 'x') {
      e.preventDefault();
      applySurround({ textarea: el, onUpdate: onChangeContent }, '~~', '~~', 'strikethrough text');
      return;
    }

    // Code block: Ctrl/Cmd + Shift + C
    if (modifier && e.shiftKey && e.key.toLowerCase() === 'c') {
      e.preventDefault();
      insertCodeBlockSnippet({ textarea: el, onUpdate: onChangeContent });
      return;
    }

    // Headings: Ctrl/Cmd + 1..3
    if (modifier && ['1', '2', '3'].includes(e.key)) {
      e.preventDefault();
      applyHeading({ textarea: el, onUpdate: onChangeContent }, parseInt(e.key));
      return;
    }

    // Blockquote: Ctrl/Cmd + Shift + .
    if (modifier && e.shiftKey && e.key === '.') {
      e.preventDefault();
      applyLinePrefix({ textarea: el, onUpdate: onChangeContent }, '> ');
      return;
    }

    // Tab key indentation
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const val = el.value;

      if (start !== end) {
        // Multi-line indent/unindent
        const lineStart = val.lastIndexOf('\n', start - 1) + 1;
        let lineEnd = val.indexOf('\n', end);
        if (lineEnd === -1) lineEnd = val.length;

        const lines = val.substring(lineStart, lineEnd).split('\n');
        let newLines: string[];

        if (e.shiftKey) {
          // Unindent
          newLines = lines.map((l) => (l.startsWith('  ') ? l.slice(2) : l.startsWith(' ') ? l.slice(1) : l));
        } else {
          // Indent
          newLines = lines.map((l) => '  ' + l);
        }

        const replacement = newLines.join('\n');
        const nextValue = val.substring(0, lineStart) + replacement + val.substring(lineEnd);
        onChangeContent(nextValue);

        requestAnimationFrame(() => {
          el.setSelectionRange(lineStart, lineStart + replacement.length);
        });
      } else {
        // Single cursor indent
        const nextValue = val.substring(0, start) + '  ' + val.substring(end);
        onChangeContent(nextValue);
        requestAnimationFrame(() => {
          el.setSelectionRange(start + 2, start + 2);
        });
      }
      return;
    }

    // Auto-closing quotes and brackets
    const pairs: Record<string, string> = {
      '(': ')',
      '[': ']',
      '{': '}',
      '`': '`',
      '"': '"',
      "'": "'",
    };

    if (pairs[e.key]) {
      const openChar = e.key;
      const closeChar = pairs[e.key];
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const val = el.value;

      if (start !== end) {
        e.preventDefault();
        const selected = val.substring(start, end);
        const replacement = `${openChar}${selected}${closeChar}`;
        const nextValue = val.substring(0, start) + replacement + val.substring(end);
        onChangeContent(nextValue);

        requestAnimationFrame(() => {
          el.setSelectionRange(start + 1, end + 1);
        });
        return;
      }
    }

    // Smart Enter key (auto-indent lists, tasks, quotes)
    if (e.key === 'Enter') {
      const start = el.selectionStart;
      const val = el.value;
      const lineStart = val.lastIndexOf('\n', start - 1) + 1;
      const currentLine = val.substring(lineStart, start);

      // 1. Task lists: `- [ ] ` or `- [x] `
      const taskMatch = currentLine.match(/^(\s*)([-*+]\s+\[[ xX]\]\s+)(.*)$/);
      if (taskMatch) {
        e.preventDefault();
        const indent = taskMatch[1];
        const taskText = taskMatch[3];

        if (taskText.trim() === '') {
          // Empty task item: clear line
          const nextValue = val.substring(0, lineStart) + indent + val.substring(start);
          onChangeContent(nextValue);
          requestAnimationFrame(() => {
            el.setSelectionRange(lineStart + indent.length, lineStart + indent.length);
          });
        } else {
          // Continue task list
          const nextItem = '\n' + indent + '- [ ] ';
          const nextValue = val.substring(0, start) + nextItem + val.substring(start);
          onChangeContent(nextValue);
          requestAnimationFrame(() => {
            const pos = start + nextItem.length;
            el.setSelectionRange(pos, pos);
          });
        }
        return;
      }

      // 2. Unordered lists: `- ` or `* ` or `+ `
      const bulletMatch = currentLine.match(/^(\s*)([-*+]\s+)(.*)$/);
      if (bulletMatch) {
        e.preventDefault();
        const indent = bulletMatch[1];
        const bullet = bulletMatch[2];
        const itemText = bulletMatch[3];

        if (itemText.trim() === '') {
          // Empty bullet item: clear
          const nextValue = val.substring(0, lineStart) + indent + val.substring(start);
          onChangeContent(nextValue);
          requestAnimationFrame(() => {
            el.setSelectionRange(lineStart + indent.length, lineStart + indent.length);
          });
        } else {
          const nextItem = '\n' + indent + bullet;
          const nextValue = val.substring(0, start) + nextItem + val.substring(start);
          onChangeContent(nextValue);
          requestAnimationFrame(() => {
            const pos = start + nextItem.length;
            el.setSelectionRange(pos, pos);
          });
        }
        return;
      }

      // 3. Ordered lists: `1. `
      const numMatch = currentLine.match(/^(\s*)(\d+)\.\s+(.*)$/);
      if (numMatch) {
        e.preventDefault();
        const indent = numMatch[1];
        const num = parseInt(numMatch[2]);
        const itemText = numMatch[3];

        if (itemText.trim() === '') {
          // Empty number item: clear
          const nextValue = val.substring(0, lineStart) + indent + val.substring(start);
          onChangeContent(nextValue);
          requestAnimationFrame(() => {
            el.setSelectionRange(lineStart + indent.length, lineStart + indent.length);
          });
        } else {
          const nextItem = '\n' + indent + (num + 1) + '. ';
          const nextValue = val.substring(0, start) + nextItem + val.substring(start);
          onChangeContent(nextValue);
          requestAnimationFrame(() => {
            const pos = start + nextItem.length;
            el.setSelectionRange(pos, pos);
          });
        }
        return;
      }

      // 4. Blockquotes: `> `
      const quoteMatch = currentLine.match(/^(\s*>+\s*)(.*)$/);
      if (quoteMatch) {
        e.preventDefault();
        const quotePrefix = quoteMatch[1];
        const quoteText = quoteMatch[2];

        if (quoteText.trim() === '') {
          const nextValue = val.substring(0, lineStart) + val.substring(start);
          onChangeContent(nextValue);
          requestAnimationFrame(() => {
            el.setSelectionRange(lineStart, lineStart);
          });
        } else {
          const nextItem = '\n' + quotePrefix;
          const nextValue = val.substring(0, start) + nextItem + val.substring(start);
          onChangeContent(nextValue);
          requestAnimationFrame(() => {
            const pos = start + nextItem.length;
            el.setSelectionRange(pos, pos);
          });
        }
        return;
      }

      // 5. Normal indentation preservation
      const indentMatch = currentLine.match(/^(\s+)/);
      if (indentMatch) {
        e.preventDefault();
        const indent = indentMatch[1];
        const nextItem = '\n' + indent;
        const nextValue = val.substring(0, start) + nextItem + val.substring(start);
        onChangeContent(nextValue);
        requestAnimationFrame(() => {
          const pos = start + nextItem.length;
          el.setSelectionRange(pos, pos);
        });
        return;
      }
    }
  };

  const lineCount = content ? content.split('\n').length : 1;

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-white dark:bg-slate-950 min-w-0">
      {/* Formatting Toolbar */}
      <Toolbar
        textareaRef={textareaRef}
        onContentChange={onChangeContent}
        onOpenLinkModal={() => {
          const el = textareaRef.current;
          const sel = el ? el.value.substring(el.selectionStart, el.selectionEnd) : '';
          setSelectedTextForModal(sel);
          setLinkModalOpen(true);
        }}
        onOpenImageModal={() => {
          const el = textareaRef.current;
          const sel = el ? el.value.substring(el.selectionStart, el.selectionEnd) : '';
          setSelectedTextForModal(sel);
          setImageModalOpen(true);
        }}
        onOpenTableModal={() => setTableModalOpen(true)}
      />

      {/* Editor Body with Line Numbers */}
      <div className="flex-1 flex overflow-hidden relative">
        <LineNumbers lineCount={lineCount} scrollTop={scrollTop} />

        <textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => onChangeContent(e.target.value)}
          onKeyDown={handleKeyDown}
          onScroll={handleScroll}
          onClick={updateCursorPosition}
          onKeyUp={updateCursorPosition}
          onSelect={updateCursorPosition}
          placeholder="Type your markdown here..."
          className="flex-1 h-full p-4 font-mono text-sm leading-relaxed bg-transparent text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 resize-none border-0 focus:outline-none overflow-y-auto selection:bg-blue-500/20 selection:text-blue-900 dark:selection:text-blue-100"
          spellCheck="false"
          autoCapitalize="none"
          autoCorrect="off"
        />
      </div>

      {/* Status Bar */}
      <StatusBar stats={stats} cursor={cursor} />

      {/* Modals */}
      <LinkImageModal
        isOpen={linkModalOpen}
        type="link"
        initialText={selectedTextForModal}
        onClose={() => setLinkModalOpen(false)}
        onSubmit={(text, url) => {
          if (textareaRef.current) {
            insertLinkSnippet({ textarea: textareaRef.current, onUpdate: onChangeContent }, text, url);
          }
        }}
      />

      <LinkImageModal
        isOpen={imageModalOpen}
        type="image"
        initialText={selectedTextForModal}
        onClose={() => setImageModalOpen(false)}
        onSubmit={(alt, url) => {
          if (textareaRef.current) {
            insertImageSnippet({ textarea: textareaRef.current, onUpdate: onChangeContent }, alt, url);
          }
        }}
      />

      <TableInsertModal
        isOpen={tableModalOpen}
        onClose={() => setTableModalOpen(false)}
        onSubmit={(rows, cols) => {
          if (textareaRef.current) {
            insertTableTemplate({ textarea: textareaRef.current, onUpdate: onChangeContent }, rows, cols);
          }
        }}
      />
    </div>
  );
};
