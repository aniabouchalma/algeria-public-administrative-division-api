# API Reference — Wilaya Search API

Base URLs:

- **Production:** `https://girly-wilaya-search-api.vercel.app`
- **Local dev:** `http://localhost:4000`

All endpoints are `GET` only, return JSON (`application/json; charset=utf-8` and open CORS
(`Access-Control-Allow-Origin: *`), and require no authentication.

---

## Endpoint summary

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| GET | `/` | Girly HTML banner listing the API |
| GET | `/api` | JSON index of every endpoint |
| GET | `/api/health` | Health check (status, service, time) |
| GET | `/api/stats` | Global counters, wilayas by era, reform history |
| GET | `/api/search` | The search engine (`q`, `type`, `limit`, `grouped`) |
| GET | `/api/wilayas` | List wilayas (`q`, `id`, `sort`, `limit`, `offset`) |
| GET | `/api/wilayas/:id` | Full wilaya profile with its dairas |
| GET | `/api/wilayas/:id/dairas` | Dairas of one wilaya |
| GET | `/api/wilayas/:id/communes` | Communes of one wilaya (`q`) |
| GET | `/api/dairas` | List dairas (`q`, `wilaya_id`, `limit`, `offset`) |
| GET | `/api/dairas/:id` | One daira with its communes |
| GET | `/api/dairas/:id/communes` | Communes of one daira |
| GET | `/api/communes` | List communes (`q`, `wilaya_id`, `daira_id`, `post_code`, `limit`, `offset`) |
| GET | `/api/communes/:id` | One commune with its wilaya and daira |

List endpoints respond with the envelope `{ "count": <total>, "data": [ ... ] }` where `count`
is the number of matches **before** pagination. Errors respond `{ "error": "..." }` with status
400 (bad input) or 404 (not found).

---

## 1. `GET /`

A girly HTML banner for humans. Bots get the same pink page.

## 2. `GET /api`

```bash
curl https://girly-wilaya-search-api.vercel.app/api
```

```json
{
  "name": "Wilaya Search API",
  "description": "REST API for Algeria's administrative divisions: 69 wilayas, 550 dairas, 1541 communes.",
  "counts": { "wilayas": 69, "dairas": 550, "communes": 1541 },
  "endpoints": [ { "method": "GET", "path": "/api/search", "description": "..." } ],
  "example": "https://girly-wilaya-search-api.vercel.app/api/wilayas/16"
}
```

## 3. `GET /api/health`

```json
{ "status": "ok", "service": "wilaya-search-api", "time": "2026-12-19T10:00:00.000Z" }
```

## 4. `GET /api/stats`

```json
{
  "wilayas": 69,
  "dairas": 550,
  "communes": 1541,
  "wilayas_by_creation": { "1984": 48, "2019": 10, "2025": 11 },
  "reforms": [
    { "year": 1984, "law": "Law 84-09, February 4, 1984", "description": "Original 48 wilayas established" },
    { "year": 2019, "law": "Law 19-12, December 11, 2019", "journal_officiel": "JO No. 78, December 18, 2019, p.13", "description": "10 southern delegated wilayas promoted to full wilayas (49-58)" },
    { "year": 2025, "law": "Law 26-06, April 4, 2026", "journal_officiel": "JO No. 25, April 5, 2026", "announced": "2025-11-16", "transition_end": "2026-12-31", "full_autonomy": "2027-01-01", "description": "11 Hauts Plateaux delegated wilayas promoted to full wilayas (59-69)" }
  ],
  "data_source": "static typed modules (no database)"
}
```

## 5. `GET /api/search` — the search engine

**Parameters**

| Name | Type | Description |
| ---- | ---- | ----------- |
| `q` | string, required | Search term (max 80 chars). Matches French/English/Arabic names, wilaya codes and postal codes. |
| `type` | `all` \| `wilaya` \| `daira` \| `commune` | Restrict to one entity type. Default `all`. |
| `limit` | 1–100 | Maximum results. Default 20. |
| `grouped` | `true` \| `false` | Group results by type: `{ data: { wilayas, dairas, communes } }`. Default `false`. |

```bash
curl "https://girly-wilaya-search-api.vercel.app/api/search?q=bezjaia&limit=3"
```

```json
{
  "query": "bezjaia", "type": "all", "count": 4,
  "data": [
    { "type": "wilaya", "score": 30, "id": 6, "wilaya_id": 6, "data": { "id": 6, "nom_francais": "Bejaia", "...": "..." } },
    { "type": "daira",  "score": 24, "id": 88, "wilaya_id": 6, "data": { "..." : "..." } }
  ]
}
```

Each hit carries `type`, `score` (see [SEARCH_GUIDE.md](SEARCH_GUIDE.md) for the ranking),
`id`, `wilaya_id` (always the parent wilaya, so you can link straight to
`/wilaya/<wilaya_id>` in the app) and the full record under `data`.

## 6. `GET /api/wilayas`

**Parameters**

| Name | Type | Description |
| ---- | ---- | ----------- |
| `q` | string | Filter by name (accent-insensitive, Arabic aware) or code. |
| `id` | number | Exact wilaya code, 1–69. |
| `sort` | `name` \| `code` | Sort by French name or code. Default `code`. |
| `limit` / `offset` | number | Pagination (`limit` capped at 2000). |

```bash
curl "https://girly-wilaya-search-api.vercel.app/api/wilayas?limit=2"
```

```json
{
  "count": 69,
  "data": [
    {
      "id": 1, "nom_francais": "Adrar", "nom_arabe": "أدرار", "name_en": "Adrar",
      "mother_code": null, "created": 1984, "law": null,
      "dairas_count": 6, "communes_count": 16
    },
    { "id": 2, "...": "..." }
  ]
}
```

## 7. `GET /api/wilayas/:id`

Wilaya identity, counts, mother wilaya (for the 2019/2025 creations), postal range, and the
complete list of its dairas with per-daira commune counts.

```bash
curl https://girly-wilaya-search-api.vercel.app/api/wilayas/16
```

```json
{
  "id": 16, "nom_francais": "Alger", "nom_arabe": "الجزائر", "name_en": "Algiers",
  "mother_code": null, "created": 1984, "law": null,
  "dairas_count": 13, "communes_count": 57,
  "post_codes": { "min": "16001", "max": "16057" },
  "mother": null,
  "dairas": [
    { "wilaya_id": 16, "nom_francais": "Bab El Oued", "nom_arabe": "باب الوادي", "id": 175, "nombre_communes": 5, "communes_count": 5 },
    { "...": "..." }
  ]
}
```

`404` when the code does not exist: `{ "error": "Wilaya 99 not found / Wilaya 99 introuvable" }`

## 8. `GET /api/wilayas/:id/dairas`

```json
{ "wilaya_id": 31, "count": 9, "data": [ { "id": 331, "nom_francais": "Oran", "...": "..." } ] }
```

## 9. `GET /api/wilayas/:id/communes`

Optional `q` filters inside the wilaya (name, Arabic name, daira name or postal code);
`limit`/`offset` paginate.

```bash
curl "https://girly-wilaya-search-api.vercel.app/api/wilayas/16/communes?q=bab"
```

## 10. `GET /api/dairas`

`q` (name filter), `wilaya_id` (parent wilaya), `limit`/`offset`. Each daira includes its
`communes_count` and its `wilaya_name`.

## 11. `GET /api/dairas/:id`

One daira plus its `wilaya` summary and its full `communes` list.

```bash
curl https://girly-wilaya-search-api.vercel.app/api/dairas/164
```

## 12. `GET /api/dairas/:id/communes`

```json
{ "daira_id": 164, "count": 7, "data": [ { "id": 558, "...": "..." } ] }
```

## 13. `GET /api/communes`

**Parameters**

| Name | Type | Description |
| ---- | ---- | ----------- |
| `q` | string | Search on French/Arabic name, daira name or postal code. |
| `wilaya_id` | number | Only communes of this wilaya (1–69). |
| `daira_id` | number | Only communes of this daira. |
| `post_code` | string | Exact or prefix postal match (`31001` or `3100`). |
| `limit` / `offset` | number | Pagination. |

```bash
curl "https://girly-wilaya-search-api.vercel.app/api/communes?post_code=31001"
```

## 14. `GET /api/communes/:id`

```json
{
  "id": 558, "nom_francais": "Bab Ezzouar", "nom_arabe": "باب الزوار",
  "wilaya_id": 16, "daira": "Dar El Beida", "daira_ar": "الدار البيضاء",
  "post_code": "16311", "daira_id": 164,
  "wilaya": { "id": 16, "nom_francais": "Alger", "nom_arabe": "الجزائر" },
  "daira_detail": { "id": 164, "nom_francais": "Dar El Beida", "nom_arabe": "الدار البيضاء" }
}
```

---

Notes:

- Some communes of the 11 wilayas created in 2025 have `daira: null` / `daira_id: null` —
  the source dataset has not assigned them to a daira yet. The API returns them as-is and the
  UI shows them with a dashed "daira not yet assigned" style.
- Everything is served from memory (no database): the API is read-only and stateless, which is
  what makes it so easy to host anywhere, including Vercel's serverless runtime. See
  [HOSTING.md](HOSTING.md).
