import { Template } from '../types';

export const TEMPLATES: Template[] = [
  {
    id: 'github-readme',
    name: 'GitHub README',
    description: 'Modern open-source repository README with badges, features, setup, and license.',
    category: 'Developer',
    iconName: 'FileCode',
    content: `# Modern Project Name

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg)]()
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)]()
[![Version](https://img.shields.io/badge/version-1.0.0-informational.svg)]()

> A modern, lightning-fast developer tool designed to supercharge your workflow.

---

## 🚀 Overview

**Project Name** delivers high-performance in-browser capabilities with zero friction. Built with modern web standards, it offers unmatched reliability, responsive design, and instantaneous live updates.

> [!NOTE]
> This application runs 100% on the client side. No server configuration or database setup is required.

## ✨ Features

- [x] **Zero Latency**: Real-time updates with instantaneous preview
- [x] **Full GFM Support**: Tables, checklists, code blocks, and alerts
- [x] **Offline First**: Auto-saves locally using IndexedDB with fallback
- [x] **Extensible Architecture**: Clean TypeScript codebase with modular plugins
- [ ] **Collaborative Sync**: Peer-to-peer real-time document sharing (coming soon)

## 🛠️ Tech Stack

| Component | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | React 19 + TypeScript | Type-safe declarative UI |
| **Build Tool** | Vite | Ultra-fast HMR and bundling |
| **Styling** | Tailwind CSS | Modern responsive utility-first CSS |
| **Markdown** | marked + DOMPurify | Fast parsing & safe HTML sanitization |
| **Syntax** | highlight.js | Multi-language code highlighting |

## 📦 Installation & Quick Start

Clone the repository and install dependencies using your preferred package manager:

\`\`\`bash
# Clone the repository
git clone https://github.com/example/modern-project.git
cd modern-project

# Install dependencies
npm install

# Start local development server
npm run dev
\`\`\`

## ⚙️ Configuration

Create a \`.env\` file in the root directory:

\`\`\`env
VITE_APP_TITLE="Markdown Studio"
VITE_ENABLE_ANALYTICS=false
\`\`\`

## 🧪 Running Tests

Ensure all unit and integration tests pass:

\`\`\`bash
# Run Vitest test suite
npm run test

# Run tests in watch mode
npm run test:watch
\`\`\`

## 🤝 Contributing

Contributions are warmly welcome! Please check out our [Contributing Guidelines](CONTRIBUTING.md) to get started:

1. Fork the Project
2. Create your Feature Branch (\`git checkout -b feature/AmazingFeature\`)
3. Commit your Changes (\`git commit -m 'feat: add some AmazingFeature'\`)
4. Push to the Branch (\`git push origin feature/AmazingFeature\`)
5. Open a Pull Request

## 📄 License

Distributed under the MIT License. See \`LICENSE\` for more information.
`,
  },
  {
    id: 'project-documentation',
    name: 'Project Documentation',
    description: 'System architecture, directory structure, environment variables, and deployment.',
    category: 'Technical',
    iconName: 'BookOpen',
    content: `# System Architecture & Project Documentation

**Document Version:** 2.4.0  
**Last Updated:** November 2026  
**Status:** Active Production  

---

## 1. Executive Summary

This document describes the architectural layout, core modules, data management lifecycle, and operational practices for the project.

> [!TIP]
> Keep this document up-to-date with any schema changes or newly integrated external microservices.

## 2. Directory Structure

\`\`\`text
project-root/
├── src/
│   ├── components/      # UI components (Atomic design)
│   ├── hooks/           # Custom React hooks
│   ├── services/        # Storage, Markdown parser, Exporters
│   ├── templates/       # Document starter templates
│   ├── types/           # TypeScript interfaces & types
│   ├── App.tsx          # Main application orchestrator
│   └── main.tsx         # Root DOM mount
├── public/              # Static assets & icons
├── vite.config.ts       # Vite & test runner configuration
└── tailwind.config.js   # Utility style extensions
\`\`\`

## 3. Data Flow & Security Model

The system utilizes an offline-first storage hierarchy:

1. **State Tier**: In-memory React state for real-time reactivity
2. **Debounce Buffer**: 500ms delay to prevent excessive disk/storage thrashing
3. **Primary Storage**: Browser **IndexedDB** for structured document objects
4. **Resilience Fallback**: \`localStorage\` fallback if IndexedDB is restricted

\`\`\`typescript
interface DocumentMetadata {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
}
\`\`\`

## 4. Environment Variables

| Variable | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| \`VITE_APP_ENV\` | \`string\` | \`development\` | Runtime environment (\`production\` / \`development\`) |
| \`VITE_BASE_PATH\` | \`string\` | \`/\` | Router and asset base URL path |
| \`VITE_STORAGE_PREFIX\` | \`string\` | \`studio_\` | IndexedDB database key prefix |

## 5. Deployment Procedures

Production builds are completely static and can be deployed to any static host (GitHub Pages, Vercel, Netlify):

\`\`\`bash
npm run build
\`\`\`

Output files are emitted to \`dist/\`.
`,
  },
  {
    id: 'meeting-notes',
    name: 'Meeting Notes',
    description: 'Structured meeting record with attendees, discussion points, and action items.',
    category: 'Productivity',
    iconName: 'Users',
    content: `# Meeting Notes: Sprint Planning & Architecture Review

**Date & Time:** November 27, 2026 — 10:00 AM UTC  
**Meeting Host:** Alex Rivera (Lead Architect)  
**Scribe:** Jordan Taylor  

---

## 👥 Attendees

- [x] **Alex Rivera** (Tech Lead)
- [x] **Jordan Taylor** (Product Manager)
- [x] **Sam Chen** (Senior Frontend Engineer)
- [x] **Morgan Smith** (UX & Visual Design)
- [ ] **Taylor Brooks** (QA Specialist — PTO)

---

## 📋 Agenda

1. Review previous sprint deliverables & velocity metrics
2. Live demo of the Markdown live preview engine
3. Discuss security boundaries for untrusted HTML imports
4. Prioritize tasks for the upcoming v1.1 milestone

---

## 💬 Discussion Summary

### Key Points

- **Markdown Parser Performance**: Parsing 10,000-line markdown documents averages under 12ms using marked with compiled renderers.
- **Security Audit**: DOMPurify effectively sanitizes all script injection attempts and disallowed attributes.
- **Export Formats**: Users requested clean standalone HTML export with self-contained styles.

> [!IMPORTANT]
> The upcoming release will enforce strict CSP headers for all embedded content.

---

## ✅ Action Items & Owners

- [ ] **Sam**: Implement synchronized scrolling between editor and preview panes *(Due: Dec 2)*
- [x] **Morgan**: Finalize dark mode color contrast ratios according to WCAG 2.1 AA *(Completed)*
- [ ] **Alex**: Configure GitHub Actions auto-deployment to GitHub Pages *(Due: Nov 29)*
- [ ] **Jordan**: Draft user guide documentation and shortcut cheatsheet *(Due: Dec 4)*

---

## 📅 Next Meeting

- **Next Sync:** Wednesday, December 4, 2026 at 10:00 AM UTC
- **Topic:** Sprint Demo & Release Candidate Sign-off
`,
  },
  {
    id: 'technical-documentation',
    name: 'Technical Documentation',
    description: 'Technical specification with API contracts, data models, and error handling.',
    category: 'Technical',
    iconName: 'Cpu',
    content: `# Technical Specification: Document Sync & Export Engine

**Author:** Core Engineering Team  
**Reviewers:** Security & Architecture Guild  
**Target Milestone:** v1.0.0  

---

## 1. Problem Statement

Modern browser-based markdown tools often suffer from state synchronization loss during sudden tab closures, lack of offline reliability, and inadequate sanitization of user-imported files.

## 2. API Contract & Interface Definitions

### Storage Layer API

\`\`\`typescript
export interface StorageService {
  getAllDocuments(): Promise<MarkdownDocument[]>;
  getDocument(id: string): Promise<MarkdownDocument | null>;
  saveDocument(doc: MarkdownDocument): Promise<void>;
  deleteDocument(id: string): Promise<void>;
  exportBackup(): Promise<string>;
  importBackup(payload: string): Promise<boolean>;
}
\`\`\`

### Export Response Format

\`\`\`json
{
  "version": 1,
  "exportedAt": "2026-11-27T10:00:00.000Z",
  "activeDocumentId": "doc-001",
  "documents": [
    {
      "id": "doc-001",
      "title": "Getting Started",
      "content": "# Hello World",
      "createdAt": 1732700000000,
      "updatedAt": 1732700000000
    }
  ]
}
\`\`\`

## 3. Error Codes & Handling Strategy

| Error Code | Meaning | Remediation Strategy |
| :--- | :--- | :--- |
| \`ERR_QUOTA_EXCEEDED\` | Storage quota reached | Warn user and offer JSON export backup |
| \`ERR_PARSE_FAILURE\` | Malformed document structure | Fall back to raw text preservation |
| \`ERR_UNTRUSTED_CONTENT\` | Disallowed tags stripped | DOMPurify automatically cleans markup |

> [!WARNING]
> Never bypass DOMPurify sanitization rules for client-provided markdown strings.

## 4. Benchmark Measurements

\`\`\`sql
-- Example persistence telemetry schema
CREATE TABLE telemetry_metrics (
  event_id UUID PRIMARY KEY,
  document_size_bytes INT NOT NULL,
  parse_duration_ms NUMERIC(6, 2) NOT NULL,
  render_duration_ms NUMERIC(6, 2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
\`\`\`
`,
  },
  {
    id: 'daily-notes',
    name: 'Daily Notes',
    description: 'Daily planning log with priorities, schedule, task tracker, and reflection.',
    category: 'Productivity',
    iconName: 'Calendar',
    content: `# Daily Planner & Log — November 27, 2026

> "Focus on being productive instead of busy." — Tim Ferriss

---

## 🎯 Top 3 Priorities for Today

1. [ ] Finalize Markdown Studio UI components and responsive layout
2. [ ] Verify DOMPurify sanitization across all XSS test payloads
3. [ ] Configure GitHub Pages deployment pipeline

---

## ⏰ Time Blocks & Schedule

| Time | Activity | Goal |
| :--- | :--- | :--- |
| **09:00 - 10:00** | Code Review & Triage | Merge open pull requests |
| **10:00 - 12:00** | Deep Work: Editor Logic | Keyboard shortcuts & smart indentation |
| **12:00 - 13:00** | Lunch & Walk | Recharge |
| **13:00 - 15:30** | Feature Build | PDF print styles and export modal |
| **15:30 - 17:00** | Testing & Documentation | Vitest test suites & comprehensive README |

---

## 📝 Today's Tasks

- [x] Setup Tailwind typography plugin
- [x] Implement highlight.js custom syntax rendering
- [ ] Add copy-to-clipboard button with visual feedback toast
- [ ] Test IndexedDB backup and JSON export functions
- [ ] Review keyboard navigation accessibility

---

## 💡 Quick Scratchpad & Ideas

- Consider adding a word-frequency breakdown in document stats modal.
- Test export in Safari, Chrome, and Firefox to ensure print CSS behaves identically.

---

## 🌙 Evening Reflection

- **What went well today?**
  
- **What could be improved tomorrow?**
  
`,
  },
  {
    id: 'changelog',
    name: 'Changelog',
    description: 'Standard Keep a Changelog document tracking releases, improvements, and fixes.',
    category: 'Developer',
    iconName: 'GitCommit',
    content: `# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Added
- Integrated synchronized scrolling between editor and preview panes.
- Added one-click copy button to all syntax-highlighted code blocks.
- Added keyboard shortcuts cheat sheet modal (\`Cmd/Ctrl + /\`).

### Changed
- Improved dark mode contrast across blockquotes and GitHub alerts.
- Optimized debounced storage sync from 1000ms to 500ms.

---

## [1.1.0] - 2026-11-20

### Added
- GitHub-style alert callouts (\`[!NOTE]\`, \`[!TIP]\`, \`[!IMPORTANT]\`, \`[!WARNING]\`, \`[!CAUTION]\`).
- Print-friendly stylesheet optimized for "Save as PDF" browser dialog.
- Interactive task list checkboxes in the live preview.
- Support for JSON backup export and restore.

### Fixed
- Fixed table overflow on mobile viewports by adding responsive scroll wrapper.
- Fixed cursor position jumping on certain keyboard shortcut insertions.

---

## [1.0.0] - 2026-11-01

### Added
- Initial public release of **Markdown Studio**.
- Real-time split-screen Markdown preview.
- High-performance syntax highlighting with \`highlight.js\`.
- Robust HTML sanitization with \`DOMPurify\`.
- Automatic offline persistence using IndexedDB and localStorage.
- Built-in templates for README, Docs, Meeting Notes, Tech Specs, Daily Notes, and Changelog.
`,
  },
];
