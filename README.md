# Mindlessly

Mindlessly is an offline-first, mobile-friendly learning and personal knowledge app. The current stable development target is `main`; ongoing work is isolated on feature branches and merged after checks.

## Product and design guidance

- **[Design Guide](DESIGN_GUIDE.md):** verbindliche visuelle Regeln für alle App-Bereiche und künftige UI-Arbeiten.
- **[Repository instructions](AGENTS.md):** verpflichtende Arbeitsregeln, damit neue Entwicklungs-Chats den Design Guide vor UI-Änderungen berücksichtigen.

## Main areas

- **Feed and discovery:** short learning cards, topic preferences, saved items and spaced review.
- **Czech:** vocabulary, personal word lists, grammar explanations, singular and plural declension examples, and mixed practice.
- **Study:** local projects, document import, review cards and different practice modes.
- **Knowledge library:** personal book and research-article records with notes and search.
- **Personal progress:** daily goals, reading history, learning statistics and local settings.

## Run locally

Requirements: Python 3 and a modern browser.

1. Clone the repository.
2. From the repository root, run `python start.py` (or `py start.py` on Windows).
3. Open [http://localhost:8765](http://localhost:8765).

The local server is used for document handling and optional OCR integration. The app itself stores learning data in the browser's IndexedDB. Do not clear browser data before exporting a backup.

## Install as an app

The project includes a web app manifest and service worker. The service worker precaches the app shell, fonts, JSZip and the local PDF.js module/worker. For installation on a phone, serve the repository over HTTPS (for example, GitHub Pages) and use the browser's install option. A local Python server is not a native Android package.

## Development checks

Run `npm test` with Node.js 20 or newer. The smoke tests check JavaScript syntax, the service worker, the PWA manifest, local library assets and key app entry points.

These are static checks, not a substitute for testing on real Android and desktop browsers. Import quality, OCR, offline behavior and backup restoration must still be checked in the target browsers.

## Privacy and content quality

Learning data and personal notes are stored locally in the browser unless an explicitly configured synchronization mechanism is used. Backups and imported course files may contain private material; do not commit them to this public repository.

AI-generated or automatically extracted learning content must be checked against its source documents before it is treated as correct.
