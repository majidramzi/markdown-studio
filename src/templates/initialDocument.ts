export const INITIAL_DOCUMENT_CONTENT = `# Welcome to Markdown Studio 🚀

A modern, fast, and secure in-browser Markdown editor designed for developers and writers.

> [!TIP]
> Everything runs **100% locally** in your browser. Your drafts are automatically saved to IndexedDB and never uploaded to any server.

---

## ⚡ Key Highlights

- [x] **Real-Time Live Preview**: Instant synchronized rendering with zero lag
- [x] **Syntax Highlighting**: Beautiful code blocks powered by \`highlight.js\`
- [x] **GitHub Flavored Markdown**: Tables, task lists, and callout alerts
- [x] **Document Management**: Create, rename, duplicate, and search documents
- [x] **Export Flexibility**: Download as \`.md\`, standalone \`.html\`, or print to **PDF**
- [ ] Try clicking this checkbox directly in the preview pane!

---

## 🛠️ Code Highlighting Example

Here is an example TypeScript snippet with one-click copy support:

\`\`\`typescript
interface MarkdownStudioConfig {
  theme: 'light' | 'dark' | 'system';
  autosaveIntervalMs: number;
  enableScrollSync: boolean;
}

export function initializeStudio(config: MarkdownStudioConfig): void {
  console.log(\`⚡ Initializing Markdown Studio in \${config.theme} mode\`);
}
\`\`\`

---

## 📊 Responsive Tables

| Feature | Shortcut | Status |
| :--- | :--- | :---: |
| **Bold Text** | \`Ctrl / Cmd + B\` | ✅ Supported |
| **Italic Text** | \`Ctrl / Cmd + I\` | ✅ Supported |
| **Insert Link** | \`Ctrl / Cmd + K\` | ✅ Supported |
| **Print / PDF** | \`Ctrl / Cmd + P\` | ✅ Supported |
| **Save Draft** | \`Ctrl / Cmd + S\` | ✅ Auto-saved |

---

## 💡 GitHub Alert Callouts

> [!NOTE]
> Useful information that highlights important context.

> [!WARNING]
> Critical warnings to keep in mind when exporting or modifying documents.

---

## 📝 Next Steps

1. Edit this document or start a fresh one using the **New** button in the top toolbar.
2. Try switching view modes between **Split**, **Editor**, and **Preview**.
3. Explore the pre-built templates for **GitHub README**, **Meeting Notes**, and **Changelog**.

Happy writing!
`;
