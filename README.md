# Mindlessly

Mindlessly is an offline-first, mobile-friendly learning and personal knowledge app. The current development version is maintained on the `mindlessly-development` branch.

## Main areas

- **Start and discovery:** mixed learning cards, topic preferences, saved items and spaced review.
- **Czech:** vocabulary, personal word lists, grammar explanations and mixed practice.
- **Study:** local projects, document import, review cards and different practice modes.
- **Knowledge library:** personal book and research-article records with notes and search.
- **Automatic learning content:** Google Books and public RSS sources are used to find source material; the local language model turns suitable material into longer learning cards.
- **Personal progress:** daily goals, reading history, learning statistics and local settings.

## Offline-first behavior

The app stores learning data in the browser's IndexedDB. Opening the app, reading existing cards, reviewing learning material, and using locally saved progress do not require the AI computer to be online. If the local AI computer is unavailable, generation is unavailable temporarily; the app continues to work and the user can retry later. Do not clear browser data before exporting a backup.

## Private two-person access (Vercel)

The hosted app is protected by Google sign-in. Only the two exact, verified email addresses in `MINDLESSLY_ALLOWED_EMAILS` can open the app or call its hosted API. No user database or paid authentication service is needed; sessions are signed and stored in an HttpOnly cookie for seven days.

1. Create a Google OAuth 2.0 Web application in Google Cloud Console.
2. Add the authorized redirect URI `https://YOUR-DOMAIN/api/auth/callback`.
3. Set these Vercel environment variables for Production (and Preview only if needed):
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`
   - `MINDLESSLY_APP_URL` (canonical HTTPS origin, without a trailing slash)
   - `MINDLESSLY_ALLOWED_EMAILS` (exactly two email addresses, separated by a comma)
   - `MINDLESSLY_SESSION_SECRET` (random secret with at least 32 characters)
4. Deploy the branch. Visit the app and sign in with one of the two allowed Google accounts.

Generate a session secret with `openssl rand -base64 48`. Never commit these values to Git. The app does not become private until all five environment variables are set and the protected deployment is live. Local development on `localhost:8765` remains available without the hosted sign-in layer. Each person's browser keeps its own learning data; this access restriction does not synchronize data between the two people.

## Run locally

Requirements: Python 3 and a modern browser.

1. Clone the repository.
2. From the repository root, run `python start.py` (or `py start.py` on Windows).
3. Open [http://localhost:8765](http://localhost:8765).

## Optional local AI computer (no paid API)

AI generation runs on a computer controlled by the app owner. The Vercel endpoint is used only for the free Google Books title search; it no longer runs paid model generation.

Requirements: Node.js 20+, Ollama, and a model that fits the computer.

1. Install Ollama from [ollama.com](https://ollama.com).
2. Download a model, for example: `ollama pull qwen2.5:7b`.
3. In the repository root, start the bridge: `node local-ai/server.js`.
4. Copy the access token printed in the terminal.
5. In Mindlessly open **Profil → Lokale KI → Rechner verbinden / ändern** and enter `http://127.0.0.1:8766` and the token.
6. Use **Verbindung testen** to check Ollama and the selected model.

The model can be changed with the `OLLAMA_MODEL` environment variable. The bridge listens on port 8766 and connects to Ollama on port 11434 by default. It binds to `127.0.0.1` so the AI endpoint is not exposed to the local network by default; a tunnel running on the same computer can still reach it. Keep the token private. The randomly generated token changes when the bridge restarts unless you set `MINDLESSLY_AI_TOKEN` yourself.

### Use the AI computer from a phone

A phone cannot normally reach `127.0.0.1` on a different computer. To connect from another device, create a private HTTPS tunnel to port 8766 (for example with Cloudflare Tunnel), then enter the HTTPS tunnel URL and the same token in Mindlessly on that device. The bridge requires the token for both health checks and generation requests. Do not share the tunnel URL or token publicly. A temporary tunnel URL may change when the tunnel restarts.

If the AI computer is switched off or disconnected, the app still opens and all already stored content remains available. Only new AI generation is paused until the computer is reachable again. The bridge token protects AI generation, but it is not a two-person login system for the app itself; restricting the entire app to two named people requires a separate private access layer before public deployment.

## Install as an app

The project includes a web app manifest and service worker. For installation on a phone, serve the repository over HTTPS and use the browser's install option. A local Python server is not a native Android package.

## Development checks

Run `npm test` with Node.js 20 or newer. These smoke tests check JavaScript syntax, the service worker, the PWA manifest, local assets, the offline entry points and the local AI bridge.

## Privacy and content quality

Learning data and personal notes are stored locally in the browser unless an explicitly configured synchronization mechanism is used. Backups and imported course files may contain private material; do not commit them to this repository.

The local AI bridge sends prompts and source descriptions from the app to the Ollama process on the configured computer. Source discovery uses Google Books and public Google News RSS feeds. AI-generated content must be checked against its linked source before it is treated as fact.
