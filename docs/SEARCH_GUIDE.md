# The Way to Search — how the search motor thinks

One engine powers everything: the pink search bar at the top of the site, the map spotlight and
the public endpoint `GET /api/search`. Same rules everywhere.

## What you can type

| You type | You find | Why |
| -------- | -------- | --- |
| `bejaia` | Béjaïa | accent-insensitive normalization |
| `algiers` | Alger | English names are indexed |
| `وهران` | Oran | Arabic names are indexed (alef variants unified, diacritics stripped) |
| `16` | wilaya 16 — Alger | wilaya code equality |
| `31001` | Oran commune | postal codes are indexed (prefix works too: `3100`) |
| `m ghair` | El M'Ghair | apostrophes/hyphens become spaces |
| `bezjaia` | Béjaïa | fuzzy matching, Levenshtein distance 1 |
| `constantime` | Constantine | fuzzy matching, distance 1 |
| `bab` | every Bab El Oued, Bab El Assa, Babor... | "contains" matching |

## How results are ranked

Every candidate (wilaya, daira or commune) is scored on its **best matching field**, then all
results are sorted by score. The formula, in the open:

| Match | Points |
| ----- | ------ |
| wilaya code equality (query is exactly `1`–`69`) | **120** |
| name equality (normalized) | **100** |
| name starts with the query | **60** |
| a word of the name starts with the query | **55** |
| name contains the query | **30** |
| fuzzy match (Levenshtein distance ≤ 2, query ≥ 4 chars) | **24 − 6 × distance** |
| postal code contains the query | **20** |

A type bonus is added on top: **+12** for wilayas, **+6** for dairas, **+0** for communes.
That is why `oran` ranks the wilaya Oran first, then its daira Oran, then the commune Oran,
and then communes whose name merely contains "oran" (like Bordj El Kiffan? no — only true
substring matches appear).

## Normalization, the secret sauce

Before matching, both the query and every indexed name go through the same treatment:

1. lowercase + Latin accents stripped (`é`, `è`, `ê` all become `e`)
2. apostrophes and dashes become spaces
3. Arabic diacritics removed, alef variants (`أ إ آ`) unified to `ا`, alef maksura → ya, tatweel dropped
4. whitespace collapsed

So `El Oued`, `el oued` and `EL-OUED` are the same string to the engine, and `تقرت` finds
Touggourt whatever diacritics the dataset used.

## Using the search endpoint

```bash
# flat ranked list (autocomplete style)
curl "https://girly-wilaya-search-api.vercel.app/api/search?q=al&limit=8"

# grouped: { data: { wilayas: [...], dairas: [...], communes: [...] } }
curl "https://girly-wilaya-search-api.vercel.app/api/search?q=el&grouped=true&limit=30"

# only communes
curl "https://girly-wilaya-search-api.vercel.app/api/search?q=bab&type=commune&limit=12"

# Arabic
curl "https://girly-wilaya-search-api.vercel.app/api/search?q=%D9%88%D9%87%D8%B1%D8%A7%D9%86"
```

Every hit includes `wilaya_id` (the parent wilaya), so you can deep-link into the site:
`https://girly-wilaya-search.vercel.app/wilaya/<wilaya_id>`.

## Search on the site

The pink search bar adds a cuter outfit to the same engine:

- **debounce** of 220 ms — the API is called once you stop typing, not on every keypress
- **grouped suggestions** — Wilayas, then Dairas, then Communes, each with a colored badge
- **keyboard** — ↑ ↓ to walk suggestions, Enter to open the focused one, Esc to close
- **recents** — your six latest searches, kept in localStorage only
- **highlights** — the matched part of each name is emphasized
- **map spotlight** — on `/map`, the pink filter box dims non-matching wilayas and makes
  matches glow directly on the map

## Tips

- Short queries (< 2 characters) are ignored by the autocomplete on purpose — they would return
  half of Algeria.
- Postal prefixes like `160` return every commune whose code starts with 160 (all of Alger's
  postal range is 16001–16057, so this is a quick way to skim a wilaya's communes).
- Wilaya codes are exact 1–69: `07` (with a leading zero) will not trigger the code bonus —
  type `7`.
- The search understands parent names too: typing a wilaya name also surfaces its dairas and
  communes.
