import { describe, it, expect } from 'vitest';
import { generateStandaloneHtml } from '../services/exporter';
import { calculateDocumentStats } from '../services/stats';

describe('Exporter & Document Statistics', () => {
  it('generates a complete standalone HTML document with embedded styles', () => {
    const title = 'Sample Report';
    const bodyHtml = '<h1>Sample Report</h1><p>This is a paragraph.</p>';
    const fullHtml = generateStandaloneHtml(title, bodyHtml);

    expect(fullHtml).toContain('<!DOCTYPE html>');
    expect(fullHtml).toContain('<title>Sample Report</title>');
    expect(fullHtml).toContain('<style>');
    expect(fullHtml).toContain('@media print');
    expect(fullHtml).toContain(bodyHtml);
  });

  it('calculates document statistics accurately', () => {
    const text = 'The quick brown fox jumps over the lazy dog.\nSecond line with five words.';
    const stats = calculateDocumentStats(text);

    expect(stats.words).toBe(14);
    expect(stats.lines).toBe(2);
    expect(stats.characters).toBe(text.length);
    expect(stats.readingTimeMinutes).toBeGreaterThanOrEqual(1);
  });

  it('handles empty document content gracefully', () => {
    const stats = calculateDocumentStats('');
    expect(stats.words).toBe(0);
    expect(stats.characters).toBe(0);
    expect(stats.lines).toBe(0);
    expect(stats.readingTimeMinutes).toBe(0);
  });
});
