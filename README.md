# Mindlessly

Mindlessly is an offline-first, mobile-friendly learning and personal knowledge app. The current development version is maintained on the `mindlessly-development` branch.

## Main areas

- **Feed and discovery:** short learning cards, topic preferences, saved items and spaced review.
- **Czech:** vocabulary, personal word lists, grammar explanations, singular and plural declension examples, and mixed practice.
- **Study:** local projects, document import, review cards and different practice modes.
- **Knowledge library:** personal book and research-article records with notes and search.
- **Cloud AI content:** source-backed magazine and book cards, book-title search, and longer generated learning cards through a server-side Vercel AI Gateway function.
- **Personal progress:** daily goals, reading history, learning statistics and local settings.

## Run locally

Requirements: Python 3 and a modern browser.

1. Clone the repository.
2. From the repository root, run `python start.py` (or `py start.py` on Windows).
3. Open [http://localhost:8765](http://localhost:8765).

The local server is used for document handling and optional OCR integration. The app itself stores learning data in the browser's IndexedDB. Do not clear browser data before exporting a backup.

## Install as an app

The project includes a web app manifest and service worker. For installation on a phone, serve the repository over HTTPS (for example, GitHub Pages) and use the browser's install option. A local Python server is not a native Android package.

## Development checks

Run `npm test` with Node.js 20 or newer. The smoke tests check JavaScript syntax, the service worker, the PWA manifest, local library assets and key app entry points.

These are static checks, not a substitute for testing on real Android and desktop browsers. Import quality, OCR, offline behavior and backup restoration must still be checked in the target browsers.

## Privacy and content quality

Learning data and personal notes are stored locally in the browser unless an explicitly configured synchronization mechanism is used. Backups and imported course files may contain private material; do not commit them to this public repository.

AI-generated or automatically extracted learning content must be checked against its source documents before it is treated as correct.

## Cloud AI setup

The `api/ai.js` function keeps AI credentials on the server. It uses Google Books for title lookup and Google News RSS for current magazine/sport source discovery; the language model creates learning cards only from the retrieved metadata and source descriptions.

For a Vercel deployment, enable project OpenID Connect for AI Gateway or set `AI_GATEWAY_API_KEY` as a server-only environment variable. The default model is `google/gemini-3.1-flash-lite`; override it with `AI_GATEWAY_MODEL` if needed. Never put gateway credentials in `index.html`, browser storage, or a committed file. Configure a usage budget in AI Gateway before exposing the endpoint publicly.

The local Python preview server does not host the Vercel API function. Cloud generation therefore requires the Vercel deployment. If the gateway is not configured, existing offline learning content remains available and generation shows a setup message.
