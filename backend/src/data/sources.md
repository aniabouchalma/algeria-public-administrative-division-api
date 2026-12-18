# Backend data sources

This folder contains generated typed modules (regenerate with `scripts/convert-data.mjs` from the repository root of the tooling used to build this project):

- `wilayas.ts`, `dairas.ts`, `communes.ts` - names, codes and postal codes from the **wilayas-dairas-communes** dataset by keciramounir97, MIT License: https://github.com/keciramounir97/wilayas-dairas-communes-api
- `reforms.ts` plus the `created`, `law`, `mother_code` and `name_en` fields inside `wilayas.ts` - administrative history metadata from **geoalgeria** (Yasser's Studio, MIT License), compiled from the Journal Officiel records of Law 84-09 (1984), Law 19-12 (2019) and Law 26-06 (2025), distributed via https://github.com/namrouche993/algeria-wilayas-geojson

No database is used. The modules are loaded into memory once at startup.
