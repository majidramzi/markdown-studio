import { describe, it, expect } from 'vitest';
import { TEMPLATES } from '../templates';
import { parseMarkdown } from '../services/markdown';

describe('Starter Templates', () => {
  const EXPECTED_TEMPLATE_IDS = [
    'github-readme',
    'project-documentation',
    'meeting-notes',
    'technical-documentation',
    'daily-notes',
    'changelog',
  ];

  it('includes all 6 required templates', () => {
    const ids = TEMPLATES.map((t) => t.id);
    for (const expectedId of EXPECTED_TEMPLATE_IDS) {
      expect(ids).toContain(expectedId);
    }
  });

  it('validates each template structure and non-empty content', () => {
    for (const template of TEMPLATES) {
      expect(template.id).toBeTruthy();
      expect(template.name).toBeTruthy();
      expect(template.description).toBeTruthy();
      expect(template.category).toBeTruthy();
      expect(template.content.length).toBeGreaterThan(50);
    }
  });

  it('successfully parses each template without throwing errors', () => {
    for (const template of TEMPLATES) {
      const html = parseMarkdown(template.content);
      expect(html).toBeTruthy();
      expect(typeof html).toBe('string');
      expect(html.length).toBeGreaterThan(50);
    }
  });
});
