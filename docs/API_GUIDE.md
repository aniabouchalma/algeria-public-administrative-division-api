# API Guide — from zero to integration

This guide gets you calling the Wilaya Search API in minutes, in three languages, and shows you
how to run and host the whole thing yourself.

- **Production API:** `https://girly-wilaya-search-api.vercel.app`
- **Production site:** `https://girly-wilaya-search.vercel.app`
- **Local API** (after `npm run dev:backend`): `http://localhost:4000`

The API is public, read-only, CORS-open and needs **no key**. There is **no database**: the
backend loads 69 wilayas, 550 dairas and 1541 communes from static typed modules into memory.

---

## 1. Quickstart with curl

```bash
# global counters and reform history
curl https://girly-wilaya-search-api.vercel.app/api/stats

# one wilaya profile, dairas included
curl https://girly-wilaya-search-api.vercel.app/api/wilayas/16

# ranked search (names, Arabic, codes, postal codes, with typos allowed)
curl "https://girly-wilaya-search-api.vercel.app/api/search?q=touggourt&grouped=true"

# communes of Oran with postal code prefix
curl "https://girly-wilaya-search-api.vercel.app/api/communes?post_code=3100"
```

## 2. Quickstart with JavaScript (browser or Node 18+)

```js
const API = 'https://girly-wilaya-search-api.vercel.app';

// ranked search results
async function searchWilaya(term) {
  const res = await fetch(`${API}/api/search?q=${encodeURIComponent(term)}&limit=8`);
  if (!res.ok) throw new Error(`API error ${res.status}`);
  const body = await res.json();
  return body.data; // [{ type: 'wilaya' | 'daira' | 'commune', score, data }]
}

// fill a <select> with every wilaya
async function fillWilayaSelect(select) {
  const res = await fetch(`${API}/api/wilayas?sort=name`);
  const { data } = await res.json();
  for (const w of data) {
    const option = document.createElement('option');
    option.value = w.id;
    option.textContent = `${String(w.id).padStart(2, '0')} - ${w.nom_francais} (${w.nom_arabe})`;
    select.append(option);
  }
}

// communes of a wilaya, filtered by postal prefix
async function communes(code, postPrefix) {
  const res = await fetch(`${API}/api/wilayas/${code}/communes?limit=50`);
  const { data } = await res.json();
  return postPrefix ? data.filter((c) => c.post_code.startsWith(postPrefix)) : data;
}
```

CORS is open to every origin, so this runs straight from any browser page.

## 3. Quickstart with Python

```python
import json, urllib.request

API = 'https://girly-wilaya-search-api.vercel.app'

def get(path):
    with urllib.request.urlopen(API + path) as r:
        return json.load(r)

stats = get('/api/stats')
print(f"{stats['wilayas']} wilayas, {stats['dairas']} dairas, {stats['communes']} communes")

oran = get('/api/wilayas/31')
print(oran['nom_francais'], oran['nom_arabe'], oran['communes_count'], 'communes')

hits = get('/api/search?q=bezjaia')['data']
print([h['data']['nom_francais'] for h in hits])
```

## 4. What the API promises

- **No authentication** — public data, no keys, no tokens.
- **No database** — stateless, fast cold starts, deployable anywhere.
- **CORS open** — `Access-Control-Allow-Origin: *` on every endpoint.
- **Read-only** — a single HTTP method, GET. Nothing to break.
- **Pagination** — `limit` and `offset` on every list endpoint (`limit` capped at 2000).
- **Friendly errors** — JSON `{ "error": "..." }` with status 400 or 404.
- **Consistent envelope** — list endpoints return `{ count, data }`.

## 5. Field names you will meet

| Field | Meaning |
| ----- | ------- |
| `id` | Wilaya code 1–69 (or daira / commune id) |
| `nom_francais` | French name |
| `nom_arabe` | Arabic name |
| `name_en` | English name (wilayas) |
| `mother_code` | Wilaya this one was split from (for 2019/2025 creations), else `null` |
| `created` / `law` | Creation year and Journal Officiel law (`Law 19-12`, `Law 26-06`) |
| `post_code` | 5-digit Algerian postal code (communes) |
| `wilaya_id` / `daira_id` | Parent references |
| `dairas_count` / `communes_count` | Computed totals |

## 6. Run it yourself

Requirements: Node.js 18+ and npm. No database, no environment variables.

```bash
git clone https://github.com/aniabouchalma/algeria-public-administrative-division-api.git
cd algeria-public-administrative-division-api

# install both workspaces at once
npm install

# backend on http://localhost:4000
npm run dev:backend

# frontend on http://localhost:3000 (proxies /api to the backend)
npm run dev:frontend
```

Production builds:

```bash
npm run build        # backend -> backend/dist, frontend -> frontend/dist
npm run start        # run the compiled backend
```

## 7. Host it yourself

The repository is deployed twice on Vercel — both projects point at the same repo, each with its
own root directory:

| Project | Root directory | What Vercel does |
| ------- | -------------- | ---------------- |
| `girly-wilaya-search-api` | `backend/` | Builds the Express API as a serverless function (`api/index.ts` + `vercel.json` rewrites) |
| `girly-wilaya-search` | `frontend/` | Builds the Vite app and serves it with SPA rewrites (`frontend/vercel.json`) |

The frontend reads the backend URL from `frontend/.env.production` (`VITE_API_URL=...`), which is
committed because it is a public URL. Change it if you host the API under your own domain, then
redeploy.

Step-by-step instructions (including hosting on other platforms): **[HOSTING.md](HOSTING.md)**.

## 8. Where to go next

- Full endpoint reference: **[API_DOCS.md](API_DOCS.md)**
- Search ranking and tricks: **[SEARCH_GUIDE.md](SEARCH_GUIDE.md)**
- The same docs, prettier: `https://girly-wilaya-search.vercel.app/docs`
