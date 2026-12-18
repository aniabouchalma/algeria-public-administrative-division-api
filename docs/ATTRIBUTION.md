# Attribution & Data Sources

This project stands on open data. Each source keeps its own license; nothing was re-licensed.

## Names, codes and postal codes (backend data modules)

- **Source:** [wilayas-dairas-communes-api](https://github.com/keciramounir97/wilayas-dairas-communes-api) by keciramounir97
- **License:** MIT
- **Used for:** the 69 wilayas, 550 dairas, 1541 communes, French/Arabic names and postal codes
  in `backend/src/data/wilayas.ts`, `dairas.ts`, `communes.ts` (generated).

## Administrative history (creation years, laws, mother wilayas, English names)

- **Source:** [geoalgeria](https://github.com/yasserstudio/geoalgeria) administrative metadata
  (via [namrouche993/algeria-wilayas-geojson](https://github.com/namrouche993/algeria-wilayas-geojson)),
  compiled from Journal Officiel records — Law 84-09 (1984), Law 19-12 (2019), Law 26-06 (2025).
- **License:** MIT
- **Used for:** the `created`, `law`, `mother_code` and `name_en` fields and `reforms.ts`.

## Wilaya boundary geometry (the interactive map)

- **Source:** OpenStreetMap-derived wilaya boundaries, distributed by
  [geoalgeria](https://github.com/yasserstudio/geoalgeria) and
  [namrouche993/algeria-wilayas-geojson](https://github.com/namrouche993/algeria-wilayas-geojson)
  (`v69/wilaya-boundaries.geojson`); the original SVG reference map is
  [chemsallioua/Algeria69WilayaMap](https://github.com/chemsallioua/Algeria69WilayaMap) (MIT).
- **License:** geometry is **ODbL 1.0** — © OpenStreetMap contributors.
  <https://opendatacommons.org/licenses/odbl/1-0/>
- **Usage here:** the repository does **not** redistribute the boundary database. The file
  `frontend/src/features/map/map-paths.json` is a **produced work** (a simplified SVG map
  rendering generated with a projection + Douglas-Peucker script), which ODbL permits under any
  license provided OSM is credited. Credit is shown:
  - in the map page footer ("Map data © OpenStreetMap contributors"),
  - inside the generated file itself (`credits` field),
  - and in the wilaya page mini-map caption.
- If you regenerate or redistribute modified boundary data (not just a rendered map), the
  derivative database must remain under ODbL per its share-alike clause.

## Icons, fonts and design

- App icons and logo are original works drawn for this project (MIT, same as the repo).
- Fonts served from Google Fonts: **Quicksand** and **Pacifico** (SIL Open Font License).

## Code

- All application code (Express backend, React frontend, scripts, docs) is MIT — see the
  repository [LICENSE](../LICENSE).
