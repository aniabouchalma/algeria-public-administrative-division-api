# Hosting Guide — frontend + backend on Vercel

Both apps live in this one repository and are both hosted on [Vercel](https://vercel.com), as two
separate projects, each pointing at its own root directory. Nothing else is required: there is
no database to provision and no environment secret to store (the only env var is a public URL).

## Current live deployments

| Piece | Project name | Root directory | URL |
| ----- | ------------ | -------------- | --- |
| Backend (REST API) | `girly-wilaya-search-api` | `backend/` | https://girly-wilaya-search-api.vercel.app |
| Frontend (website + PWA) | `girly-wilaya-search` | `frontend/` | https://girly-wilaya-search.vercel.app |

Pushing to the default branch of this repository triggers a redeploy of both projects.

## How each piece is wired

### Backend — Express as a Vercel serverless function

- `backend/api/index.ts` exports the Express app (`export default app`).
- `backend/vercel.json` rewrites **every** route to that function:

  ```json
  { "version": 2, "rewrites": [{ "source": "/(.*)", "destination": "/api/index" }] }
  ```

- Vercel compiles the TypeScript entry and its imports (including the generated data modules)
  with its Node runtime — no manual build step.
- Requests like `GET /api/wilayas/16` therefore reach Express, and `GET /` returns the girly
  HTML banner.
- CORS is open (`cors()`), so the frontend can call the API from any origin.

### Frontend — Vite build with SPA rewrites

- Vercel auto-detects the **Vite** framework preset for `frontend/` and runs `npm run build`.
- `frontend/vercel.json` rewrites every non-asset path to `/index.html` so client-side routes
  like `/wilaya/16` or `/docs/api` survive a hard refresh:

  ```json
  { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
  ```

- The API origin is baked at build time from `frontend/.env.production`:

  ```dotenv
  VITE_API_URL=https://girly-wilaya-search-api.vercel.app
  ```

  This file is committed on purpose: the URL is public, and committing it keeps the build
  reproducible. To point the site at a different API host, edit this file (or override the env
  var in the Vercel project settings) and redeploy.
- The PWA service worker registers only on HTTPS, so installs and offline caching work out of
  the box on the `*.vercel.app` domain.

## Reproduce this deployment yourself

1. Fork or push this repository to GitHub.
2. In Vercel, create a project from the repo:
   - **Project 1 (API):** name `your-name-api`, Root Directory `backend`. Deploy.
   - **Project 2 (site):** name `your-name`, Root Directory `frontend`. Before deploying,
     set `VITE_API_URL` to project 1's URL (or edit `frontend/.env.production` and commit).
3. Optional: assign custom domains in each project's settings — the backend API domain goes into
   `frontend/.env.production`, the frontend domain needs no config.

## Hosting elsewhere

The apps are deliberately ordinary:

- **Backend:** a standard Node.js/Express app. `npm run build` compiles to `backend/dist`,
  `npm start` runs `node dist/src/server.js`. It runs anywhere Node 18+ runs (Railway, Render,
  Fly.io, a VPS, Docker...). On Vercel, the `api/index.ts` serverless entry is used instead.
- **Frontend:** `npm run build` produces static files in `frontend/dist`. Serve them with any
  static host and configure the same catch-all rewrite to `index.html` (nginx: `try_files
  $uri /index.html;` — Netlify: a `_redirects` file with `/* /index.html 200`).
- **No database step**: there is none, on any platform. The dataset ships in the code.

## One process for everything (single-origin self-hosting)

The Express app can also serve the built frontend directly, so the whole site (API + SPA + PWA)
runs as one process on one origin — no CORS, no second project, ideal for a VPS or Docker:

```bash
npm run build                      # compiles backend/dist and frontend/dist
cd backend
SERVE_DIST=../frontend/dist PORT=4000 npm start
```

Set `SERVE_DIST` to the built frontend folder and Express serves its static files first and
falls back to `index.html` for client-side routes (`/wilaya/16`, `/docs/api`...), while every
`/api/*` path keeps hitting the API. The frontend needs no `VITE_API_URL` in this mode: an
empty base makes the app call same-origin relative URLs, exactly like the dev server.

## Updating the deployed apps

- Any push to the default branch redeploys both projects (Vercel watches the repo).
- Data updates: regenerate `backend/src/data/*.ts` from the source datasets, commit, push —
  the API redeploy picks them up automatically.
- Map updates: the SVG paths in `frontend/src/features/map/map-paths.json` are a produced work
  generated from the OSM-derived boundaries; keep the credits field intact when regenerating.
