# girly-wilaya-search — backend

Node.js + Express + TypeScript REST API for Algeria's administrative divisions: 69 wilayas,
550 dairas, 1541 communes, plus a ranked search engine. **No database** — the data lives in
generated typed modules loaded into memory.

```bash
npm install
npm run dev        # tsx watch — http://localhost:4000
npm run build      # tsc -> dist/
npm start          # node dist/src/server.js
```

- Local server entry: `src/server.ts`
- Vercel serverless entry: `api/index.ts` (with the catch-all rewrite in `vercel.json`)
- Feature structure: one folder per feature under `src/features/` (wilayas, dairas, communes,
  search, stats, landing); `src/core` holds types, normalization and the in-memory repository.
- Data sources and regeneration notes: `src/data/sources.md`, repository [docs/ATTRIBUTION.md](../docs/ATTRIBUTION.md).

API reference: [docs/API_DOCS.md](../docs/API_DOCS.md) or `GET /api` on the running server.
