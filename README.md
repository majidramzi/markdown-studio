# Markdown Studio 📝⚡

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Build & Deploy](https://github.com/majidramzi/markdown-studio/actions/workflows/deploy.yml/badge.svg)](https://github.com/majidramzi/markdown-studio/actions/workflows/deploy.yml)
[![Version](https://img.shields.io/badge/version-1.0.0-informational.svg)]()
[![React 19](https://img.shields.io/badge/React-19-61dafb.svg)]()
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6.svg)]()
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8.svg)]()

> A professional in-browser Markdown editor with instantaneous live preview, syntax highlighting, offline persistence, rich starter templates, and flexible document export.

---

## 🌐 Live Demo

Explore the live application deployed on GitHub Pages:

🔗 **[https://majidramzi.github.io/markdown-studio/](https://majidramzi.github.io/markdown-studio/)**

---

## 📸 Screenshots

| Light Theme | Dark Theme |
|:---:|:---:|
| ![Light Theme Preview](https://raw.githubusercontent.com/majidramzi/markdown-studio/main/public/preview-light.png) | ![Dark Theme Preview](https://raw.githubusercontent.com/majidramzi/markdown-studio/main/public/preview-dark.png) |

*Split view interface showing real-time Markdown editing on the left and live GitHub Flavored Markdown preview on the right.*

---

## 🌟 Features

- **⚡ Real-Time Live Preview**: Instant synchronized rendering of your Markdown content without any perceived latency.
- **🎨 GitHub Flavored Markdown**: Full support for GitHub Alerts (`[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`, `[!CAUTION]`), responsive tables, task lists, and anchor navigation.
- **💻 Syntax-Highlighted Code Blocks**: Multi-language code rendering powered by `highlight.js` with language badges and one-click copy buttons.
- **🔄 Proportional Dual-Pane Scroll Sync**: Smooth synchronized scrolling between the editor and live preview with loop prevention.
- **💾 Automatic Local Persistence**: Zero configuration, 100% offline-first autosave utilizing IndexedDB with transparent `localStorage` fallback.
- **📁 Complete Document Management**: Create, search, rename, duplicate, and delete documents with relative last-modified timestamps.
- **📤 Comprehensive Export Options**:
  - Download raw Markdown (`.md`)
  - Export self-contained standalone HTML (`.html`) with embedded styling
  - Browser Print & Save as PDF with dedicated print-optimized stylesheets
  - Full JSON backup & restore of all documents
  - One-click Markdown or rendered HTML clipboard copying
- **📥 Untrusted File Import**: Drag-and-drop or file-picker import for `.md`, `.markdown`, `.txt`, and `.json` backup files.
- **🌓 Adaptive Theme Engine**: Seamless support for Light, Dark, and System (auto-detect) color schemes.
- **⌨️ Keyboard Shortcuts**: Familiar shortcuts for text formatting, list continuation, heading levels, and cheat-sheet access.
- **📊 Real-Time Document Telemetry**: Word count, character count, line count, and reading time calculation.

---

## ✍️ Markdown Support

Markdown Studio fully supports:

| Syntax Element | Description | Shortcut |
| :--- | :--- | :--- |
| **Headings** | `# H1` through `###### H6` with automated slugified anchors | `Ctrl/Cmd + 1..3` |
| **Emphasis** | Bold (`**text**`), Italic (`*text*`), Strikethrough (`~~text~~`) | `Ctrl/Cmd + B`, `Ctrl/Cmd + I` |
| **Lists** | Unordered bullets, numbered ordered lists, and smart continuation on Enter | `Ctrl/Cmd + Shift + 8 / 7` |
| **Task Lists** | Checklists (`- [ ]`, `- [x]`) with interactive toggling in preview | `Ctrl/Cmd + Shift + 9` |
| **Tables** | GFM Markdown tables with left, center, and right text alignment | Table Generator Dialog |
| **Code Blocks** | Syntax-highlighted blocks with copy button and language tag | `Ctrl/Cmd + Shift + C` |
| **Inline Code** | Monospace inline code spans (`` `code` ``) | `` ` `` |
| **Blockquotes** | Nested blockquotes with italicized text styling | `Ctrl/Cmd + Shift + .` |
| **GitHub Alerts** | Modern GitHub callout boxes (`[!NOTE]`, `[!TIP]`, `[!WARNING]`, etc.) | Custom Blockquote Syntax |
| **Links & Images** | Safe hyperlink URLs and responsive image embeddings | `Ctrl/Cmd + K` |
| **Horizontal Rules** | Thematic page dividers (`---`) | `Ctrl/Cmd + Shift + H` |

---

## 📑 Built-in Starter Templates

Kickstart any project with 6 professionally curated templates:

1. **GitHub README**: Badges, project overview, tech stack table, installation steps, and MIT license.
2. **Project Documentation**: System architecture, directory structure, environment variables, and deployment guides.
3. **Meeting Notes**: Agenda, attendees checklist, discussion summary, and assigned action items.
4. **Technical Documentation**: RFC specification, API contracts, JSON request schemas, and benchmark metrics.
5. **Daily Notes**: Daily planner with top priorities, time blocks, focus tasks, and evening reflection.
6. **Changelog**: Standard "Keep a Changelog" format adhering to Semantic Versioning.

---

## 💻 Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Language**: [TypeScript 5](https://www.typescriptlang.org/)
- **Build Tool**: [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 3.4](https://tailwindcss.com/) with `@tailwindcss/typography`
- **Markdown Engine**: [marked](https://marked.js.org/)
- **Sanitization**: [DOMPurify](https://github.com/cure53/DOMPurify)
- **Syntax Highlighting**: [highlight.js](https://highlightjs.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Testing**: [Vitest](https://vitest.dev/) with JSDOM and `@testing-library/jest-dom`

---

## 🚀 Installation & Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) version 18.0.0 or higher
- [npm](https://www.npmjs.com/) version 9.0.0 or higher

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/majidramzi/markdown-studio.git
cd markdown-studio

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev
```

The application will be accessible at `http://localhost:5173/markdown-studio/`.

---

## 🧪 Testing

Markdown Studio includes a comprehensive unit and integration test suite:

```bash
# Run tests once
npm run test

# Run tests in watch mode
npm run test:watch
```

Test suites verify:
- Markdown parsing and custom extension renderers (tables, alerts, task lists)
- DOMPurify HTML sanitization against XSS payloads and disallowed tags
- Highlight.js syntax tokenization and language classes
- Local persistence (IndexedDB and localStorage fallback)
- Standalone HTML export generation and document statistics
- Integrity and parse validation for all 6 starter templates

---

## 📦 Production Build

To generate an optimized production bundle:

```bash
npm run build
```

The static output will be generated in the `dist/` directory, ready to be served by any static web server or CDN.

To preview the built production app locally:

```bash
npm run preview
```

---

## 🚢 Deployment to GitHub Pages

The repository includes an automated GitHub Actions deployment workflow located at `.github/workflows/deploy.yml`.

### Deployment Steps:

1. Push your changes to the `main` branch.
2. In your GitHub repository settings, navigate to **Settings** > **Pages**.
3. Under **Build and deployment** > **Source**, select **GitHub Actions**.
4. The workflow will automatically install dependencies, execute the test suite, build the project with base path `/markdown-studio/`, and deploy to GitHub Pages.

Live URL: `https://majidramzi.github.io/markdown-studio/`

---

## 🔒 Privacy & Security

Markdown Studio is engineered with security and user privacy as foundational principles:

- **100% Client-Side Execution**: All processing, parsing, rendering, and persistence occur strictly within the client's browser environment.
- **Zero Server Uploads**: No user document, title, content, or telemetry is ever transmitted to an external server or third-party service.
- **Strict HTML Sanitization**: All rendered Markdown output is sanitized using `DOMPurify` before insertion into the DOM.
- **XSS Vector Protection**:
  - Direct execution of `<script>` tags is blocked.
  - Inline JavaScript execution handlers (`onload`, `onerror`, `onclick`) are stripped.
  - Pseudo-protocols such as `javascript:` or `vbscript:` are sanitized from hyperlink targets.
- **Untrusted File Boundary**: Imported Markdown or text files are treated as untrusted input and subjected to full sanitization.

---

## 📂 Project Structure

```text
markdown-studio/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages deployment workflow
├── src/
│   ├── components/
│   │   ├── Editor/
│   │   │   ├── Editor.tsx       # Core editor with smart handlers
│   │   │   ├── formatHelpers.ts # Markdown formatting utility functions
│   │   │   ├── LineNumbers.tsx  # Gutter line numbers component
│   │   │   ├── StatusBar.tsx    # Cursor and telemetry status bar
│   │   │   └── Toolbar.tsx      # Quick formatting actions toolbar
│   │   ├── Modals/
│   │   │   ├── ExportModal.tsx  # Export, PDF, and backup modal
│   │   │   ├── ImportModal.tsx  # File drag-and-drop import modal
│   │   │   ├── LinkImageModal.tsx # URL insertion helper
│   │   │   ├── ShortcutsModal.tsx# Keyboard shortcuts cheatsheet
│   │   │   ├── TableInsertModal.tsx# Table dimension generator
│   │   │   └── TemplatesModal.tsx# Template selector and preview
│   │   ├── Preview/
│   │   │   └── Preview.tsx      # GFM live preview with interactive tasks
│   │   ├── Sidebar.tsx          # Document management panel
│   │   ├── Navbar.tsx           # Navigation, view modes, and actions
│   │   └── Toast/
│   │       └── ToastContainer.tsx# Toast feedback alerts
│   ├── hooks/
│   │   ├── useDocuments.ts      # Document CRUD and debounced persistence
│   │   ├── useScrollSync.ts     # Proportional scroll synchronization
│   │   └── useTheme.ts          # Light/Dark/System theme management
│   ├── services/
│   │   ├── exporter.ts          # HTML, Markdown, and JSON export utilities
│   │   ├── markdown.ts          # Marked parser, GFM alerts, highlight.js, DOMPurify
│   │   ├── stats.ts             # Word, char, line, and reading time counter
│   │   └── storage.ts           # IndexedDB storage layer with fallback
│   ├── templates/
│   │   ├── index.ts             # Starter document templates
│   │   └── initialDocument.ts   # Interactive welcome guide
│   ├── test/
│   │   ├── setup.ts             # Vitest & JSDOM environment initialization
│   │   ├── markdown.test.ts     # Markdown parser and extension tests
│   │   ├── security.test.ts     # DOMPurify XSS prevention tests
│   │   ├── storage.test.ts      # IndexedDB and localStorage persistence tests
│   │   ├── exporter.test.ts     # Standalone HTML and statistics tests
│   │   └── templates.test.ts    # Template integrity tests
│   ├── types/
│   │   └── index.ts             # TypeScript interface and type declarations
│   ├── App.tsx                  # Main application orchestrator
│   ├── index.css                # Tailwind directives and GFM styling
│   ├── main.tsx                 # React DOM mount point
│   └── vite-env.d.ts            # Vite client type references
├── index.html                   # HTML entry point with meta tags & fonts
├── package.json                 # Project dependencies and npm scripts
├── postcss.config.js            # PostCSS configuration
├── tailwind.config.js           # Tailwind typography and theme configuration
├── tsconfig.json                # TypeScript compiler configuration
├── tsconfig.node.json           # Node configuration for Vite
└── vite.config.ts               # Vite configuration with Vitest setup
```

---

## 🤝 Contribution Guidelines

Contributions are welcome! To contribute:

1. Fork the repository.
2. Create a feature branch:
   ```bash
   git checkout -b feature/my-new-feature
   ```
3. Commit your changes with clear, descriptive messages:
   ```bash
   git commit -m "feat: add table column formatting options"
   ```
4. Verify tests and build pass locally:
   ```bash
   npm run test
   npm run build
   ```
5. Push to the branch:
   ```bash
   git push origin feature/my-new-feature
   ```
6. Open a Pull Request detailing your changes.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
