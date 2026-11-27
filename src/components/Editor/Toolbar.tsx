import React from 'react';
import {
  Bold,
  Italic,
  Strikethrough,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  CheckSquare,
  Quote,
  Code,
  FileCode,
  Link,
  Image,
  Table,
  Minus,
  Undo2,
  Redo2,
} from 'lucide-react';
import {
  applySurround,
  applyHeading,
  applyLinePrefix,
  applyNumberedList,
  insertCodeBlockSnippet,
  insertHorizontalRuleSnippet,
  FormatActionContext,
} from './formatHelpers';

interface ToolbarProps {
  textareaRef: React.RefObject<HTMLTextAreaElement | null>;
  onContentChange: (newContent: string) => void;
  onOpenLinkModal: () => void;
  onOpenImageModal: () => void;
  onOpenTableModal: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  textareaRef,
  onContentChange,
  onOpenLinkModal,
  onOpenImageModal,
  onOpenTableModal,
}) => {
  const getContext = (): FormatActionContext | null => {
    if (!textareaRef.current) return null;
    return {
      textarea: textareaRef.current,
      onUpdate: onContentChange,
    };
  };

  const handleBold = () => {
    const ctx = getContext();
    if (ctx) applySurround(ctx, '**', '**', 'bold text');
  };

  const handleItalic = () => {
    const ctx = getContext();
    if (ctx) applySurround(ctx, '*', '*', 'italic text');
  };

  const handleStrike = () => {
    const ctx = getContext();
    if (ctx) applySurround(ctx, '~~', '~~', 'strikethrough text');
  };

  const handleInlineCode = () => {
    const ctx = getContext();
    if (ctx) applySurround(ctx, '`', '`', 'code');
  };

  const handleHeading = (level: number) => {
    const ctx = getContext();
    if (ctx) applyHeading(ctx, level);
  };

  const handleBulletList = () => {
    const ctx = getContext();
    if (ctx) applyLinePrefix(ctx, '- ');
  };

  const handleNumberedList = () => {
    const ctx = getContext();
    if (ctx) applyNumberedList(ctx);
  };

  const handleTaskList = () => {
    const ctx = getContext();
    if (ctx) applyLinePrefix(ctx, '- [ ] ');
  };

  const handleQuote = () => {
    const ctx = getContext();
    if (ctx) applyLinePrefix(ctx, '> ');
  };

  const handleCodeBlock = () => {
    const ctx = getContext();
    if (ctx) insertCodeBlockSnippet(ctx);
  };

  const handleHorizontalRule = () => {
    const ctx = getContext();
    if (ctx) insertHorizontalRuleSnippet(ctx);
  };

  const handleUndo = () => {
    if (textareaRef.current) {
      textareaRef.current.focus();
      document.execCommand('undo');
    }
  };

  const handleRedo = () => {
    if (textareaRef.current) {
      textareaRef.current.focus();
      document.execCommand('redo');
    }
  };

  return (
    <div className="flex items-center flex-wrap gap-0.5 px-3 py-1.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80 select-none">
      {/* Undo / Redo */}
      <div className="flex items-center gap-0.5 pr-1 mr-1 border-r border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={handleUndo}
          className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition"
          title="Undo (Ctrl+Z)"
        >
          <Undo2 className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={handleRedo}
          className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition"
          title="Redo (Ctrl+Y)"
        >
          <Redo2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Headings */}
      <div className="flex items-center gap-0.5 pr-1 mr-1 border-r border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={() => handleHeading(1)}
          className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition"
          title="Heading 1 (Ctrl+1)"
        >
          <Heading1 className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => handleHeading(2)}
          className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition"
          title="Heading 2 (Ctrl+2)"
        >
          <Heading2 className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => handleHeading(3)}
          className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition"
          title="Heading 3 (Ctrl+3)"
        >
          <Heading3 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Text Styles */}
      <div className="flex items-center gap-0.5 pr-1 mr-1 border-r border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={handleBold}
          className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition font-bold"
          title="Bold (Ctrl+B)"
        >
          <Bold className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={handleItalic}
          className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition italic"
          title="Italic (Ctrl+I)"
        >
          <Italic className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={handleStrike}
          className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition"
          title="Strikethrough (Ctrl+Shift+X)"
        >
          <Strikethrough className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={handleInlineCode}
          className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition"
          title="Inline Code (`)"
        >
          <Code className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Lists */}
      <div className="flex items-center gap-0.5 pr-1 mr-1 border-r border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={handleBulletList}
          className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition"
          title="Bulleted List"
        >
          <List className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={handleNumberedList}
          className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition"
          title="Numbered List"
        >
          <ListOrdered className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={handleTaskList}
          className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition"
          title="Task List"
        >
          <CheckSquare className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Blocks & Inserts */}
      <div className="flex items-center gap-0.5">
        <button
          type="button"
          onClick={handleQuote}
          className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition"
          title="Blockquote"
        >
          <Quote className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={handleCodeBlock}
          className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition"
          title="Code Block"
        >
          <FileCode className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={onOpenLinkModal}
          className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition"
          title="Insert Link (Ctrl+K)"
        >
          <Link className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={onOpenImageModal}
          className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition"
          title="Insert Image"
        >
          <Image className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={onOpenTableModal}
          className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition"
          title="Insert Table"
        >
          <Table className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={handleHorizontalRule}
          className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition"
          title="Horizontal Rule"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
