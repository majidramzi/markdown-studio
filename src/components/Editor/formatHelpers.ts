export interface FormatActionContext {
  textarea: HTMLTextAreaElement;
  onUpdate: (value: string) => void;
}

export function applySurround(
  { textarea, onUpdate }: FormatActionContext,
  prefix: string,
  suffix: string,
  placeholder = 'text'
) {
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const val = textarea.value;

  const selectedText = val.substring(start, end);
  const replacement = selectedText ? `${prefix}${selectedText}${suffix}` : `${prefix}${placeholder}${suffix}`;

  const nextValue = val.substring(0, start) + replacement + val.substring(end);
  onUpdate(nextValue);

  requestAnimationFrame(() => {
    textarea.focus();
    if (selectedText) {
      textarea.setSelectionRange(start + prefix.length, end + prefix.length);
    } else {
      textarea.setSelectionRange(start + prefix.length, start + prefix.length + placeholder.length);
    }
  });
}

export function applyHeading({ textarea, onUpdate }: FormatActionContext, level: number) {
  const start = textarea.selectionStart;
  const val = textarea.value;

  const lineStart = val.lastIndexOf('\n', start - 1) + 1;
  let lineEnd = val.indexOf('\n', start);
  if (lineEnd === -1) lineEnd = val.length;

  const line = val.substring(lineStart, lineEnd);
  const cleanLine = line.replace(/^#{1,6}\s+/, '');
  const prefix = '#'.repeat(level) + ' ';

  const newLine = line.startsWith(prefix) ? cleanLine : prefix + cleanLine;
  const nextValue = val.substring(0, lineStart) + newLine + val.substring(lineEnd);
  onUpdate(nextValue);

  requestAnimationFrame(() => {
    textarea.focus();
    const newCursor = lineStart + newLine.length;
    textarea.setSelectionRange(newCursor, newCursor);
  });
}

export function applyLinePrefix({ textarea, onUpdate }: FormatActionContext, prefix: string) {
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const val = textarea.value;

  const lineStart = val.lastIndexOf('\n', start - 1) + 1;
  let lineEnd = val.indexOf('\n', end);
  if (lineEnd === -1) lineEnd = val.length;

  const lines = val.substring(lineStart, lineEnd).split('\n');
  const allPrefixed = lines.every((l) => l.startsWith(prefix));

  const newLines = lines.map((l) => {
    if (allPrefixed) {
      return l.startsWith(prefix) ? l.substring(prefix.length) : l;
    } else {
      // Clean existing list markers if any
      const cleaned = l.replace(/^(\s*)([-*+]\s+|(\d+\.)\s+|[-*+]\s+\[[ xX]\]\s+|>+\s+)/, '$1');
      return `${prefix}${cleaned}`;
    }
  });

  const replacement = newLines.join('\n');
  const nextValue = val.substring(0, lineStart) + replacement + val.substring(lineEnd);
  onUpdate(nextValue);

  requestAnimationFrame(() => {
    textarea.focus();
    textarea.setSelectionRange(lineStart, lineStart + replacement.length);
  });
}

export function applyNumberedList({ textarea, onUpdate }: FormatActionContext) {
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const val = textarea.value;

  const lineStart = val.lastIndexOf('\n', start - 1) + 1;
  let lineEnd = val.indexOf('\n', end);
  if (lineEnd === -1) lineEnd = val.length;

  const lines = val.substring(lineStart, lineEnd).split('\n');
  const allNumbered = lines.every((l) => /^\d+\.\s+/.test(l));

  const newLines = lines.map((l, index) => {
    if (allNumbered) {
      return l.replace(/^\d+\.\s+/, '');
    } else {
      const cleaned = l.replace(/^(\s*)([-*+]\s+|(\d+\.)\s+|[-*+]\s+\[[ xX]\]\s+|>+\s+)/, '$1');
      return `${index + 1}. ${cleaned}`;
    }
  });

  const replacement = newLines.join('\n');
  const nextValue = val.substring(0, lineStart) + replacement + val.substring(lineEnd);
  onUpdate(nextValue);

  requestAnimationFrame(() => {
    textarea.focus();
    textarea.setSelectionRange(lineStart, lineStart + replacement.length);
  });
}

export function insertTableTemplate({ textarea, onUpdate }: FormatActionContext, rows = 3, cols = 3) {
  const start = textarea.selectionStart;
  const val = textarea.value;

  const headers = Array.from({ length: cols }, (_, i) => `Header ${i + 1}`).join(' | ');
  const separators = Array.from({ length: cols }, () => '---').join(' | ');
  const dataRows = Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => `Cell ${r + 1},${c + 1}`).join(' | ')
  ).map((r) => `| ${r} |`).join('\n');

  const tableMarkdown = `\n| ${headers} |\n| ${separators} |\n${dataRows}\n\n`;

  const nextValue = val.substring(0, start) + tableMarkdown + val.substring(start);
  onUpdate(nextValue);

  requestAnimationFrame(() => {
    textarea.focus();
    const newPos = start + tableMarkdown.length;
    textarea.setSelectionRange(newPos, newPos);
  });
}

export function insertCodeBlockSnippet({ textarea, onUpdate }: FormatActionContext, lang = 'javascript') {
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const val = textarea.value;
  const selectedText = val.substring(start, end) || '// Your code here\nconsole.log("Hello, world!");';

  const snippet = `\n\`\`\`${lang}\n${selectedText}\n\`\`\`\n`;
  const nextValue = val.substring(0, start) + snippet + val.substring(end);
  onUpdate(nextValue);

  requestAnimationFrame(() => {
    textarea.focus();
    const cursor = start + snippet.length;
    textarea.setSelectionRange(cursor, cursor);
  });
}

export function insertHorizontalRuleSnippet({ textarea, onUpdate }: FormatActionContext) {
  const start = textarea.selectionStart;
  const val = textarea.value;
  const snippet = '\n\n---\n\n';
  const nextValue = val.substring(0, start) + snippet + val.substring(start);
  onUpdate(nextValue);

  requestAnimationFrame(() => {
    textarea.focus();
    const cursor = start + snippet.length;
    textarea.setSelectionRange(cursor, cursor);
  });
}

export function insertLinkSnippet({ textarea, onUpdate }: FormatActionContext, title: string, url: string) {
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const val = textarea.value;

  const linkText = title || val.substring(start, end) || 'Link Text';
  const snippet = `[${linkText}](${url || 'https://'})`;

  const nextValue = val.substring(0, start) + snippet + val.substring(end);
  onUpdate(nextValue);

  requestAnimationFrame(() => {
    textarea.focus();
    const cursor = start + snippet.length;
    textarea.setSelectionRange(cursor, cursor);
  });
}

export function insertImageSnippet({ textarea, onUpdate }: FormatActionContext, alt: string, url: string) {
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const val = textarea.value;

  const altText = alt || val.substring(start, end) || 'Image description';
  const snippet = `![${altText}](${url || 'https://'})`;

  const nextValue = val.substring(0, start) + snippet + val.substring(end);
  onUpdate(nextValue);

  requestAnimationFrame(() => {
    textarea.focus();
    const cursor = start + snippet.length;
    textarea.setSelectionRange(cursor, cursor);
  });
}
