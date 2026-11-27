import { describe, it, expect } from 'vitest';
import { parseMarkdown, sanitizeHtml } from '../services/markdown';

describe('Security & HTML Sanitization', () => {
  it('strips <script> tags completely', () => {
    const malicious = '<script>window.pwned = true; alert("XSS");</script>';
    const sanitized = sanitizeHtml(malicious);
    expect(sanitized).not.toContain('<script>');
    expect(sanitized).not.toContain('alert');
  });

  it('strips inline event handlers (onerror, onload, onclick)', () => {
    const malicious = '<img src="invalid.jpg" onerror="alert(1)" onload="alert(2)" />';
    const sanitized = sanitizeHtml(malicious);
    expect(sanitized).not.toContain('onerror');
    expect(sanitized).not.toContain('onload');
    expect(sanitized).not.toContain('alert');
  });

  it('disallows javascript: URL schemes in links', () => {
    const maliciousMd = '[Click Me](javascript:alert("hacked"))';
    const html = parseMarkdown(maliciousMd);
    expect(html).not.toContain('href="javascript:');
  });

  it('strips unsafe embedded frames and objects', () => {
    const malicious = `
      <iframe src="https://evil.com"></iframe>
      <object data="https://evil.com"></object>
      <embed src="https://evil.com"></embed>
    `;
    const sanitized = sanitizeHtml(malicious);
    expect(sanitized).not.toContain('<iframe');
    expect(sanitized).not.toContain('<object');
    expect(sanitized).not.toContain('<embed');
  });

  it('preserves legitimate markdown and safe elements', () => {
    const safeMd = `
# Safe Heading
A paragraph with **bold** and *italic* and \`code\`.
- [x] Done
- [ ] Todo
    `;
    const html = parseMarkdown(safeMd);
    expect(html).toContain('Safe Heading');
    expect(html).toContain('<strong>bold</strong>');
    expect(html).toContain('<em>italic</em>');
    expect(html).toContain('type="checkbox"');
  });
});
