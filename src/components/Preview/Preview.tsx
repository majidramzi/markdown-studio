import React, { useEffect } from 'react';
import { copyToClipboard } from '../../services/exporter';

interface PreviewProps {
  html: string;
  onToggleTask?: (taskIndex: number) => void;
  onScroll?: () => void;
  containerRef: React.RefObject<HTMLDivElement | null>;
  onToast?: (msg: string, type: 'success' | 'info' | 'error' | 'warning') => void;
}

export const Preview: React.FC<PreviewProps> = ({
  html,
  onToggleTask,
  onScroll,
  containerRef,
  onToast,
}) => {
  // Setup event delegation for code copy buttons and task list checkboxes
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleClick = async (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      // 1. Copy code button click
      const copyBtn = target.closest('.copy-code-btn') as HTMLButtonElement | null;
      if (copyBtn) {
        e.preventDefault();
        const wrapper = copyBtn.closest('.code-block-wrapper');
        const codeElement = wrapper?.querySelector('pre code');
        const codeText = codeElement?.textContent || '';

        if (codeText) {
          const success = await copyToClipboard(codeText);
          if (success) {
            const originalHtml = copyBtn.innerHTML;
            copyBtn.innerHTML = `
              <svg class="w-3.5 h-3.5 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              <span class="text-emerald-400">Copied!</span>
            `;
            onToast?.('Code snippet copied to clipboard', 'success');

            setTimeout(() => {
              if (copyBtn) copyBtn.innerHTML = originalHtml;
            }, 2000);
          }
        }
        return;
      }

      // 2. Task list checkbox toggle
      if (target.classList.contains('task-checkbox')) {
        const indexStr = target.getAttribute('data-task-index');
        if (indexStr !== null) {
          const taskIndex = parseInt(indexStr, 10);
          if (!isNaN(taskIndex) && onToggleTask) {
            onToggleTask(taskIndex);
          }
        }
      }
    };

    container.addEventListener('click', handleClick);
    return () => container.removeEventListener('click', handleClick);
  }, [containerRef, onToggleTask, onToast]);

  return (
    <div
      ref={containerRef}
      onScroll={onScroll}
      id="preview-pane"
      className="flex-1 h-full overflow-y-auto p-6 md:p-8 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 min-w-0"
    >
      <article
        id="markdown-rendered-content"
        className="prose prose-slate dark:prose-invert max-w-none studio-markdown-body"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
};
