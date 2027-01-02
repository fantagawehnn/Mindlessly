# Mindlessly

Mindlessly is an offline-first, mobile-friendly personal learning app. It combines a continuous knowledge feed with structured study projects, language learning, a personal library and local progress tracking.

> **Project status:** active development. The current integration branch is `main`. The app is a browser-based PWA, not a native Android or iOS application.

## Product areas

- **Start:** a continuous, personalized mixed feed with knowledge, study and language-learning content.
- **Entdecken:** knowledge discovery, topic exploration and external catalogue results.
- **Lernen:** due study reviews, learning projects, exam preparation and the separate Czech learning area.
- **Bibliothek:** saved knowledge, books, articles, notes and personal collections.
- **Profil:** progress, settings, backups, installation and local storage status.

## Architecture and data

- The application shell and much of the UI are in `index.html`; feature modules live in `lib/`.
- Learning state is stored locally in the browser using IndexedDB and localStorage.
- The service worker caches the app shell and selected local assets for offline use.
- Backups are user-managed JSON files and may include original documents. Keep them private.
- There is no required cloud account or default cloud synchronization in the standalone app.
- Optional document text recognition runs locally: through Tesseract on the computer when available, or through a browser-loaded Tesseract.js worker.
- Optional AI assistance for study content is designed to use a local Ollama instance on the computer. Free-text grading is not sent to a cloud AI service by this app.

External discovery, metadata lookup and first-time OCR engine download require an internet connection. Previously cached app content and saved local data remain available offline, subject to browser storage availability.

## Run locally

Requirements: Python 3 and a modern browser.

1. Clone the repository.
2. From the repository root, run `python start.py` (Windows: `py start.py`).
3. Open [http://localhost:8765](http://localhost:8765).

The Python server binds to loopback (`127.0.0.1`) and serves the project files. If Tesseract OCR is installed and detected, it also exposes the local OCR endpoint. Do not expose this development server to a network or the public internet.

## Install as a PWA

The repository includes `manifest.json` and `sw.js`. Serve the app over HTTPS (for example, through a static hosting provider), then use the browser's install option. A local Python server is for development and is not a native app package.

## Development and tests

Requirements: Node.js 20 or newer. CI currently uses Node.js 22.

- `npm test`: static and smoke tests.
- `npm run test:e2e`: Playwright browser tests; Playwright must be installed locally.
- `npm run test:all`: both test suites.

The GitHub Actions quality workflow installs Playwright 1.58.2 and Chromium before running `npm run test:all`. To reproduce the browser test setup locally:

```bash
npm install --no-save --package-lock=false playwright@1.58.2
npx playwright install chromium
npm run test:all
```

Automated tests cover JavaScript syntax, key app flows, navigation, responsive overflow, selected imports, backup behavior and offline loading. They do not replace manual testing on real Android/iOS devices or validation with representative user documents.

## Privacy and security

- Browser data belongs to the browser profile and device. Clearing site data can remove learning progress and original files; export a backup first.
- Imported files, notes and backups may contain sensitive personal or study information. Do not commit them to the repository.
- The local OCR endpoint currently has no request-body size limit. Keep the local server private and process only trusted files.
- Backup import validates the basic structure but does not yet enforce strict limits on total file size, embedded file count or aggregate payload size.
- A strict Content Security Policy is not yet configured. The app currently relies on inline scripts and styles, so CSP adoption requires a planned refactor.
- See [SECURITY.md](SECURITY.md) for the current review, risk priorities and responsible disclosure guidance.

## Documentation

- [German user guide](ANLEITUNG.md)
- [Technical and security audit](APP_AUDIT.md)
- [Security review and hardening backlog](SECURITY.md)
- [Design guide](DESIGN_GUIDE.md)
- [Design system](DESIGN_SYSTEM.md)
- [Repository instructions](AGENTS.md)
