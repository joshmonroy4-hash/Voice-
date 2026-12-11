# Nova 2.0

This project has a public frontend and a private Node.js backend.

## Important safety
API usage may cost money. Ask a parent/guardian to review and manage the API account and billing. Never put an API key in GitHub, HTML, or browser JavaScript. Keep `.env` private.

## Backend deployment
1. Deploy this folder as a Node.js web service on a host that supports secret environment variables.
2. Build/install command: `npm install`
3. Start command: `npm start`
4. Configure these environment variables in the host dashboard:
   - `OPENAI_API_KEY`: secret key (never commit it)
   - `OPENAI_MODEL`: `gpt-6.2-astra`
   - `FRONTEND_ORIGIN`: exact GitHub Pages origin, e.g. `https://YOUR-USERNAME.github.io`
5. Deploy, then open `https://YOUR-BACKEND-HOST/api/health`. Expect JSON containing `ok: true`.

## GitHub Pages frontend
1. Copy `public/index.html` to the root of your existing GitHub Pages repository and name it `index.html`.
2. In that file replace `https://YOUR-NOVA-SERVER.example` in `API_BASE` with your deployed backend base URL (no trailing slash).
3. Commit the file and wait for GitHub Pages to publish.

## Test
First send a typed message like `What is Python?`, then test the microphone. Use a supported browser and allow microphone access.

GitHub Pages only hosts static files; it cannot run `server.js`. The backend is required to keep the API key private. This starter retains the latest 12 chat messages in browser memory, has basic request limits, and is intended for personal testing, not public launch.
