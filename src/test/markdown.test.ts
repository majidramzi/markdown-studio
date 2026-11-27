import { describe, it, expect } from 'vitest';
import { parseMarkdown, toggleTaskAtIndex, slugify, escapeHtml } from '../services/markdown';

describe('Markdown Parsing & Extensions', () => {
  it('parses headings with anchor IDs', () => {
    const md = '# Main Title\n## Secondary Section';
    const html = parseMarkdown(md);

    expect(html).toContain('<h1 id="main-title"');
    expect(html).toContain('Main Title');
    expect(html).toContain('<h2 id="secondary-section"');
    expect(html).toContain('Secondary Section');
  });

  it('parses bold, italic, and strikethrough styling', () => {
    const md = 'This is **bold**, *italic*, and ~~strikethrough~~.';
    const html = parseMarkdown(md);

    expect(html).toContain('<strong>bold</strong>');
    expect(html).toContain('<em>italic</em>');
    expect(html).toContain('<del>strikethrough</del>');
  });

  it('parses tables into structured HTML with wrapper', () => {
    const md = `
| Header 1 | Header 2 |
| :--- | ---: |
| Left aligned | Right aligned |
    `;
    const html = parseMarkdown(md);

    expect(html).toContain('table-container');
    expect(html).toContain('<table');
    expect(html).toContain('Header 1');
    expect(html).toContain('Header 2');
    expect(html).toContain('Left aligned');
  });

  it('parses task lists with checkboxes', () => {
    const md = '- [ ] Todo item\n- [x] Completed item';
    const html = parseMarkdown(md);

    expect(html).toContain('type="checkbox"');
    expect(html).toContain('data-task-index="0"');
    expect(html).toContain('data-task-index="1"');
    expect(html).toContain('checked=""');
  });

  it('renders syntax-highlighted code blocks with language headers', () => {
    const md = `\`\`\`typescript
const greeting: string = "Hello, world!";
\`\`\``;
    const html = parseMarkdown(md);

    expect(html).toContain('code-block-wrapper');
    expect(html).toContain('typescript');
    expect(html).toContain('copy-code-btn');
    expect(html).toContain('hljs');
  });

  it('renders GitHub Alert callouts', () => {
    const md = `> [!NOTE]
> Important context here.

> [!WARNING]
> Dangerous action ahead.`;

    const html = parseMarkdown(md);

    expect(html).toContain('github-alert github-alert-note');
    expect(html).toContain('github-alert-badge');
    expect(html).toContain('NOTE');
    expect(html).toContain('Important context here.');

    expect(html).toContain('github-alert github-alert-warning');
    expect(html).toContain('WARNING');
    expect(html).toContain('Dangerous action ahead.');
  });

  it('correctly toggles task checkboxes in Markdown source', () => {
    const md = `# Tasks\n- [ ] Task 1\n- [x] Task 2\n- [ ] Task 3`;

    // Toggle index 0: [ ] -> [x]
    const toggled0 = toggleTaskAtIndex(md, 0);
    expect(toggled0).toContain('- [x] Task 1');

    // Toggle index 1: [x] -> [ ]
    const toggled1 = toggleTaskAtIndex(md, 1);
    expect(toggled1).toContain('- [ ] Task 2');
  });

  it('slugifies heading texts accurately', () => {
    expect(slugify('Hello World!')).toBe('hello-world');
    expect(slugify('Section 1.2: Advanced TypeScript')).toBe('section-12-advanced-typescript');
  });

  it('escapes HTML special characters correctly', () => {
    expect(escapeHtml('<script>alert("xss")</script>')).toBe('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;');
  });
});
