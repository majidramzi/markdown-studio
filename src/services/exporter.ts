import { slugify } from './markdown';

export function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function downloadMarkdown(title: string, markdown: string): void {
  const safeFilename = `${slugify(title) || 'untitled'}.md`;
  downloadFile(markdown, safeFilename, 'text/markdown;charset=utf-8');
}

export function generateStandaloneHtml(title: string, renderedHtml: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title || 'Markdown Studio Export'}</title>
  <style>
    :root {
      --bg: #ffffff;
      --text: #1e293b;
      --border: #e2e8f0;
      --code-bg: #0f172a;
      --code-text: #f8fafc;
      --quote-border: #cbd5e1;
      --link: #2563eb;
      --table-header: #f8fafc;
    }
    @media (prefers-color-scheme: dark) {
      :root {
        --bg: #0b0f19;
        --text: #f1f5f9;
        --border: #1e293b;
        --quote-border: #334155;
        --link: #60a5fa;
        --table-header: #1e293b;
      }
    }
    * {
      box-sizing: border-box;
    }
    body {
      max-width: 860px;
      margin: 0 auto;
      padding: 2.5rem 1.5rem;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      font-size: 16px;
      line-height: 1.7;
      color: var(--text);
      background-color: var(--bg);
      text-rendering: optimizeLegibility;
      -webkit-font-smoothing: antialiased;
    }
    h1, h2, h3, h4, h5, h6 {
      color: inherit;
      font-weight: 600;
      line-height: 1.25;
      margin-top: 1.5em;
      margin-bottom: 0.75em;
    }
    h1 { font-size: 2.25rem; border-bottom: 1px solid var(--border); padding-bottom: 0.3em; }
    h2 { font-size: 1.75rem; border-bottom: 1px solid var(--border); padding-bottom: 0.3em; }
    h3 { font-size: 1.35rem; }
    h4 { font-size: 1.15rem; }
    p, ul, ol, dl, table, blockquote, pre {
      margin-top: 0;
      margin-bottom: 1.25rem;
    }
    a {
      color: var(--link);
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
    }
    code {
      font-family: "JetBrains Mono", "SFMono-Regular", Consolas, Menlo, monospace;
      font-size: 0.875em;
      background-color: rgba(125, 125, 125, 0.12);
      padding: 0.2em 0.4em;
      border-radius: 4px;
    }
    pre {
      padding: 1rem 1.25rem;
      overflow-x: auto;
      border-radius: 8px;
      background-color: var(--code-bg);
      color: var(--code-text);
      font-size: 0.875rem;
      line-height: 1.6;
    }
    pre code {
      background: none;
      padding: 0;
      color: inherit;
      font-size: inherit;
    }
    blockquote {
      border-left: 4px solid var(--quote-border);
      padding-left: 1rem;
      margin-left: 0;
      color: #64748b;
      font-style: italic;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 1.5rem 0;
      font-size: 0.9375rem;
    }
    th, td {
      border: 1px solid var(--border);
      padding: 0.65rem 1rem;
      text-align: left;
    }
    th {
      background-color: var(--table-header);
      font-weight: 600;
    }
    img {
      max-width: 100%;
      height: auto;
      border-radius: 6px;
    }
    hr {
      border: none;
      border-top: 1px solid var(--border);
      margin: 2rem 0;
    }
    .copy-code-btn { display: none !important; }
    .heading-anchor { display: none !important; }
    .github-alert {
      padding: 1rem 1.25rem;
      border-radius: 8px;
      border-left: 4px solid #3b82f6;
      background-color: rgba(59, 130, 246, 0.08);
      margin: 1.25rem 0;
    }
    .github-alert-tip { border-left-color: #10b981; background-color: rgba(16, 185, 129, 0.08); }
    .github-alert-important { border-left-color: #8b5cf6; background-color: rgba(139, 92, 246, 0.08); }
    .github-alert-warning { border-left-color: #f59e0b; background-color: rgba(245, 158, 11, 0.08); }
    .github-alert-caution { border-left-color: #ef4444; background-color: rgba(239, 68, 68, 0.08); }
    .github-alert-badge {
      display: inline-block;
      font-size: 0.75rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    @media print {
      body {
        max-width: 100%;
        padding: 0;
        color: #000;
        background: #fff;
      }
      pre {
        background: #f8fafc;
        color: #000;
        border: 1px solid #cbd5e1;
      }
    }
  </style>
</head>
<body>
  ${renderedHtml}
</body>
</html>`;
}

export function downloadHtml(title: string, renderedHtml: string): void {
  const fullHtml = generateStandaloneHtml(title, renderedHtml);
  const safeFilename = `${slugify(title) || 'untitled'}.html`;
  downloadFile(fullHtml, safeFilename, 'text/html;charset=utf-8');
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    } else {
      // Fallback using textarea
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-9999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const success = document.execCommand('copy');
      document.body.removeChild(textArea);
      return success;
    }
  } catch (err) {
    console.error('Copy to clipboard failed:', err);
    return false;
  }
}

export function printDocument(): void {
  window.print();
}

export function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      resolve((e.target?.result as string) || '');
    };
    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };
    reader.readAsText(file);
  });
}
