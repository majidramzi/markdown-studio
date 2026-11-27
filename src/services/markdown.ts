import { Marked } from 'marked';
import DOMPurify from 'dompurify';
import hljs from 'highlight.js';

// Escape HTML utility
export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Generate URL slug for heading IDs
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]*>/g, '')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

// Create dedicated Marked instance
const markedInstance = new Marked();

let taskCheckboxCounter = 0;

markedInstance.use({
  renderer: {
    heading(token) {
      const depth = token.depth;
      const text = this.parser.parseInline(token.tokens);
      const slug = slugify(token.text);
      const idAttr = slug ? ` id="${slug}"` : '';

      return `<h${depth}${idAttr} class="studio-heading group relative flex items-center">
        <span>${text}</span>
        ${slug ? `<a href="#${slug}" class="heading-anchor opacity-0 group-hover:opacity-100 transition-opacity ml-2 text-slate-400 hover:text-blue-500 font-normal select-none" title="Direct link to heading">#</a>` : ''}
      </h${depth}>\n`;
    },

    code(token) {
      const rawLang = (token.lang || '').trim();
      const code = token.text || '';
      let highlighted = '';
      let displayLang = rawLang || 'text';

      const cleanLang = rawLang.toLowerCase();

      if (cleanLang && hljs.getLanguage(cleanLang)) {
        try {
          highlighted = hljs.highlight(code, { language: cleanLang, ignoreIllegals: true }).value;
        } catch {
          highlighted = escapeHtml(code);
        }
      } else if (!cleanLang) {
        try {
          const auto = hljs.highlightAuto(code);
          highlighted = auto.value;
          if (auto.language) {
            displayLang = auto.language;
          }
        } catch {
          highlighted = escapeHtml(code);
        }
      } else {
        highlighted = escapeHtml(code);
      }

      return `<div class="code-block-wrapper my-4 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 text-slate-100 shadow-sm" data-lang="${escapeHtml(displayLang)}">
        <div class="code-block-header flex items-center justify-between px-3.5 py-1.5 bg-slate-800/90 text-xs font-mono text-slate-300 border-b border-slate-700/60 select-none">
          <span class="font-medium text-slate-300 flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full bg-blue-400"></span>
            ${escapeHtml(displayLang)}
          </span>
          <button type="button" class="copy-code-btn inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-sans font-medium text-slate-300 bg-slate-700/60 hover:bg-slate-700 hover:text-white transition active:scale-95" title="Copy code snippet">
            <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
            <span>Copy</span>
          </button>
        </div>
        <pre class="p-4 text-sm font-mono leading-relaxed overflow-x-auto m-0 bg-transparent"><code class="hljs language-${escapeHtml(displayLang)}">${highlighted}</code></pre>
      </div>\n`;
    },

    table(token) {
      let headerHtml = '';
      for (const cell of token.header) {
        const alignAttr = cell.align ? ` style="text-align: ${cell.align}"` : '';
        headerHtml += `<th class="px-4 py-2.5 font-semibold text-slate-700 dark:text-slate-200"${alignAttr}>${this.parser.parseInline(cell.tokens)}</th>`;
      }

      let bodyHtml = '';
      for (const row of token.rows) {
        let rowContent = '';
        for (const cell of row) {
          const alignAttr = cell.align ? ` style="text-align: ${cell.align}"` : '';
          rowContent += `<td class="px-4 py-2.5 text-slate-600 dark:text-slate-300"${alignAttr}>${this.parser.parseInline(cell.tokens)}</td>`;
        }
        bodyHtml += `<tr class="border-b border-slate-200 dark:border-slate-800 last:border-b-0 hover:bg-slate-50/50 dark:hover:bg-slate-900/40 transition-colors">${rowContent}</tr>`;
      }

      return `<div class="table-container my-4 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
        <table class="min-w-full divide-y divide-slate-200 dark:divide-slate-800 text-sm text-left">
          <thead class="bg-slate-100 dark:bg-slate-800/80">
            <tr>${headerHtml}</tr>
          </thead>
          <tbody class="divide-y divide-slate-100 dark:divide-slate-800/50 bg-white dark:bg-slate-950">
            ${bodyHtml}
          </tbody>
        </table>
      </div>\n`;
    },

    blockquote(token) {
      const bodyHtml = this.parser.parse(token.tokens);

      // Check for GitHub Alerts: [!NOTE], [!TIP], [!IMPORTANT], [!WARNING], [!CAUTION]
      const match = bodyHtml.match(/^<p>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:\s*<br\s*\/?>)?([\s\S]*?)<\/p>([\s\S]*)$/i);
      if (match) {
        const type = match[1].toUpperCase();
        const firstParagraphRest = match[2].trim();
        const rest = match[3] || '';
        const bodyContent = firstParagraphRest ? `<p>${firstParagraphRest}</p>${rest}` : rest;

        return `<div class="github-alert github-alert-${type.toLowerCase()} my-4 p-4 rounded-lg border-l-4" data-alert="${type.toLowerCase()}">
          <div class="github-alert-title font-semibold text-sm mb-1.5 flex items-center gap-2">
            <span class="github-alert-badge uppercase text-xs font-bold px-1.5 py-0.5 rounded tracking-wide">${type}</span>
          </div>
          <div class="github-alert-content text-sm space-y-2">
            ${bodyContent}
          </div>
        </div>\n`;
      }

      return `<blockquote class="border-l-4 border-slate-300 dark:border-slate-700 pl-4 py-1 my-4 italic text-slate-700 dark:text-slate-300">
        ${bodyHtml}
      </blockquote>\n`;
    },

    checkbox(token) {
      const idx = taskCheckboxCounter++;
      const checkedAttr = token.checked ? 'checked=""' : '';
      return `<input type="checkbox" class="task-checkbox cursor-pointer mr-2 rounded border-slate-300 dark:border-slate-600 text-blue-600 focus:ring-blue-500 focus:ring-offset-0 align-middle" data-task-index="${idx}" ${checkedAttr} />`;
    },

    link(token) {
      const href = token.href || '#';
      const title = token.title ? ` title="${escapeHtml(token.title)}"` : '';
      const text = this.parser.parseInline(token.tokens);

      // External link vs anchor
      const isAnchor = href.startsWith('#');
      const targetAttr = isAnchor ? '' : ' target="_blank" rel="noopener noreferrer"';

      return `<a href="${href}" class="text-blue-600 dark:text-blue-400 underline decoration-blue-300 dark:decoration-blue-700 underline-offset-2 hover:decoration-blue-500 font-medium"${targetAttr}${title}>${text}</a>`;
    },

    image(token) {
      const src = token.href || '';
      const alt = escapeHtml(token.text || '');
      const title = token.title ? ` title="${escapeHtml(token.title)}"` : '';

      return `<span class="image-wrapper block my-4">
        <img src="${src}" alt="${alt}"${title} loading="lazy" class="max-w-full h-auto rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm mx-auto" onerror="this.onerror=null; this.classList.add('image-failed'); this.setAttribute('data-failed', 'Image failed to load');" />
        ${alt ? `<span class="block text-center text-xs text-slate-500 dark:text-slate-400 mt-1.5 italic">${alt}</span>` : ''}
      </span>`;
    },

    hr() {
      return `<hr class="my-6 border-t border-slate-200 dark:border-slate-800" />\n`;
    },
  },
});

export function sanitizeHtml(rawHtml: string): string {
  // Ensure DOMPurify works in both browser and JSDOM test environments
  const purifier = typeof DOMPurify.sanitize === 'function' ? DOMPurify : (DOMPurify as unknown as (win: unknown) => typeof DOMPurify)(window);

  return purifier.sanitize(rawHtml, {
    ADD_TAGS: ['input', 'button', 'svg', 'path', 'rect', 'circle', 'line', 'details', 'summary', 'kbd', 'mark', 'span'],
    ADD_ATTR: [
      'target',
      'rel',
      'data-lang',
      'data-task-index',
      'data-alert',
      'data-failed',
      'checked',
      'viewBox',
      'fill',
      'stroke',
      'stroke-width',
      'stroke-linecap',
      'stroke-linejoin',
      'aria-label',
      'loading',
      'align',
      'style',
    ],
    FORBID_TAGS: ['script', 'iframe', 'object', 'embed', 'base', 'form'],
    FORBID_ATTR: ['onerror', 'onload', 'onclick', 'onmouseover', 'onfocus', 'onblur'],
    ALLOW_DATA_ATTR: true,
  });
}

export function parseMarkdown(markdown: string): string {
  taskCheckboxCounter = 0;
  if (!markdown) return '';
  const rawHtml = markedInstance.parse(markdown) as string;
  return sanitizeHtml(rawHtml);
}

// Toggle a task checkbox inside the markdown content at the given index
export function toggleTaskAtIndex(markdown: string, targetIndex: number): string {
  const regex = /^([ \t]*[-*+]\s+\[)([ xX])(\])/gm;
  let currentIndex = 0;

  return markdown.replace(regex, (match, prefix, checkState, suffix) => {
    if (currentIndex === targetIndex) {
      currentIndex++;
      const isCurrentlyChecked = checkState.toLowerCase() === 'x';
      const nextState = isCurrentlyChecked ? ' ' : 'x';
      return `${prefix}${nextState}${suffix}`;
    }
    currentIndex++;
    return match;
  });
}
