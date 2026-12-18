# 🎀 Girly Wilaya Search

**Algeria, but make it pink.** A girly, fully interactive search engine and clickable map for the
**69 wilayas**, **550 dairas** and **1541 communes** of Algeria — with a complete public REST API,
in-app API documentation, and three full pages of information for every single wilaya.

No database. No API keys. No rate limits. Just data, Express, React and a lot of pink. 💗

---

## 🌐 Live deployments

| What | Where |
| --- | --- |
| **Frontend** (this website) | https://girly-wilaya-search.vercel.app |
| **Backend** (REST API) | https://girly-wilaya-search-api.vercel.app |

Both are hosted on [Vercel](https://vercel.com) as two projects pointing at this one repository
(`frontend/` and `backend/` root directories). Full details in [docs/HOSTING.md](docs/HOSTING.md).

## ✨ Features

- **Search motor** — ranked, forgiving search across wilayas, dairas and communes:
  accent-insensitive (`bejaia` finds Béjaïa), Arabic names, wilaya codes (`16`), postal codes
  (`31001`), apostrophe/hyphen tolerant (`m ghair` → El M'Ghair) and typo-tolerant
  (`bezjaia` still finds Bejaia). Live autocomplete, keyboard navigation and recent searches.
- **Interactive clickable map** — all 69 wilayas **drawn** on a hand-styled SVG map: hover for a
  tooltip, click to open a wilaya, drag to pan, scroll/button zoom, and a live search box that
  spotlights matching wilayas on the map. Colors show which reform created each wilaya
  (1984 / 2019 / 2025).
- **3 pages of information on each wilaya** — page 1: overview (identity, counts, postal range,
  mini-map, creation law); page 2: every daira with expandable commune lists; page 3: the full
  commune directory with postal codes, in-wilaya filter and pagination.
- **API docs, API guide and the way to search** — rendered inside the app at `/docs`,
  `/docs/api`, `/docs/guide` and `/docs/search`, and mirrored as markdown in [`docs/`](docs/).
- **Installable** — the frontend is a PWA (manifest + service worker): install it from your
  browser and keep using visited pages offline. The repo itself is trivially installable with npm.
- **No database** — the backend serves everything from typed TypeScript modules loaded in memory.
- **Trilingual names** — French, Arabic and English names for every wilaya.

## 🧱 Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | React 18, TypeScript (`.tsx`/`.ts`), Vite, React Router, hand-crafted CSS design system, PWA |
| Backend | Node.js, Express 4, TypeScript, Vercel serverless entry |
| Data | Static typed modules generated from open datasets (see [attribution](docs/ATTRIBUTION.md)) |
| Database | **None.** Zero. Not needed. |

## 📁 Repository structure (feature-based)

```
algeria-public-administrative-division-api/
├── frontend/                      # React + TypeScript app (Vite) — “Girly Wilaya Search”
│   ├── public/                    # PWA manifest, service worker, icons
│   ├── src/
│   │   ├── components/            # shared UI (header, footer, sparkles, code blocks...)
│   │   ├── services/              # API client
│   │   └── features/              # one folder per feature
│   │       ├── home/              # landing + search + stats
│   │       ├── search/            # search bar, autocomplete, results page, highlight
│   │       ├── map/               # clickable SVG map data + components + map page
│   │       ├── wilaya/            # the 3-page wilaya profile
│   │       └── docs/              # in-app API docs, API guide, search guide
│   └── vercel.json                # SPA rewrites for hosting
├── backend/                       # Express + TypeScript API
│   ├── api/index.ts               # Vercel serverless entry (exports the Express app)
│   ├── src/
│   │   ├── core/                  # types, normalization, in-memory repository
│   │   ├── data/                  # generated typed data modules (no database!)
│   │   ├── features/              # wilayas, dairas, communes, search, stats, landing
│   │   └── middleware/            # logger, 404, error handler
│   └── vercel.json                # catch-all rewrite to the serverless function
├── docs/                          # API_DOCS.md, API_GUIDE.md, SEARCH_GUIDE.md, HOSTING.md, ATTRIBUTION.md
├── LICENSE                        # MIT
└── package.json                    # npm workspaces: install backend + frontend at once
```

## 🚀 Install and run locally

Requirements: **Node.js 18+** and npm. That is all — there is no database to install.

```bash
# 1. clone
git clone https://github.com/aniabouchalma/algeria-public-administrative-division-api.git
cd algeria-public-administrative-division-api

# 2. install everything at once (npm workspaces)
npm install
# ...or per folder, if you prefer:
#    cd backend && npm install     |     cd frontend && npm install

# 3. run the backend (Express, http://localhost:4000)
npm run dev:backend

# 4. in a second terminal, run the frontend (Vite, http://localhost:3000)
npm run dev:frontend
```

The Vite dev server **proxies `/api/*` to the Express backend** on port 4000, so the app always
calls same-origin URLs in development. Open <http://localhost:3000> and enjoy the pink.

Production builds: `npm run build` compiles both apps (`backend/dist`, `frontend/dist`).

## 💻 A taste of the API

```bash
# global counters and reform history
curl https://girly-wilaya-search-api.vercel.app/api/stats

# ranked search: names, Arabic, codes, postal codes, with typos allowed
curl "https://girly-wilaya-search-api.vercel.app/api/search?q=bezjaia"

# full profile of wilaya 16 (Alger) with its 13 dairas
curl https://girly-wilaya-search-api.vercel.app/api/wilayas/16

# communes of Oran filtered by postal prefix
curl "https://girly-wilaya-search-api.vercel.app/api/communes?post_code=3100"
```

Complete reference: **[docs/API_DOCS.md](docs/API_DOCS.md)** ·
quickstart: **[docs/API_GUIDE.md](docs/API_GUIDE.md)** ·
search ranking explained: **[docs/SEARCH_GUIDE.md](docs/SEARCH_GUIDE.md)** ·
or browse the same docs inside the app at `https://girly-wilaya-search.vercel.app/docs`.

## 🗺️ Where the map comes from

The wilaya boundaries are derived from OpenStreetMap data — **© OpenStreetMap contributors**,
licensed under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The simplified SVG map
rendering in `frontend/src/features/map/map-paths.json` is a produced work generated by
`scripts/build-map.mjs`; attribution is kept in the map page footer, the data file itself and
[docs/ATTRIBUTION.md](docs/ATTRIBUTION.md).

Names, codes and postal codes come from the open
[wilayas-dairas-communes dataset](https://github.com/keciramounir97/wilayas-dairas-communes-api)
(MIT). Creation years, laws and mother-wilaya links come from the
[geoalgeria](https://github.com/yasserstudio/geoalgeria) administrative metadata (MIT), compiled
from the Journal Officiel records of Law 84-09 (1984), Law 19-12 (2019) and Law 26-06 (2025).

## 📄 License

MIT — see [LICENSE](LICENSE). Data licenses and attribution details in
[docs/ATTRIBUTION.md](docs/ATTRIBUTION.md).

---

Made with ♥ in pink & purple.
