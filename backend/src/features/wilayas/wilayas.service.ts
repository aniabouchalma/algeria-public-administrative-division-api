/**
 * Wilayas feature: service layer.
 */
import type { Wilaya } from '../../core/types';
import { normalize } from '../../core/normalize';
import {
  wilayas,
  dairasByWilaya,
  communesByWilaya,
  wilayaById,
  wilayaSummary,
  WilayaSummary,
} from '../../core/repository';

export function listWilayas(opts: { q?: string; id?: number; sort?: string }): WilayaSummary[] {
  let result: WilayaSummary[] = wilayas.map(wilayaSummary);
  if (opts.id !== undefined && Number.isFinite(opts.id)) {
    result = result.filter((w) => w.id === opts.id);
  }
  if (opts.q) {
    const nq = normalize(opts.q);
    result = result.filter(
      (w) =>
        normalize(w.nom_francais).includes(nq) ||
        normalize(w.name_en).includes(nq) ||
        w.nom_arabe.includes(opts.q as string) ||
        String(w.id) === String(opts.q).trim()
    );
  }
  if (opts.sort === 'name') result.sort((a, b) => a.nom_francais.localeCompare(b.nom_francais, 'fr'));
  else result.sort((a, b) => a.id - b.id);
  return result;
}

export function wilayaDetail(id: number) {
  const wilaya = wilayaById.get(id);
  if (!wilaya) return null;
  const dairasList = dairasByWilaya.get(id) ?? [];
  const communesList = communesByWilaya.get(id) ?? [];
  const postCodes = communesList.map((c) => c.post_code).filter(Boolean).sort();
  const mother = wilaya.mother_code != null ? wilayaById.get(wilaya.mother_code) : undefined;
  return {
    ...wilayaSummary(wilaya),
    post_codes: postCodes.length ? { min: postCodes[0], max: postCodes[postCodes.length - 1] } : null,
    mother: mother ? { id: mother.id, nom_francais: mother.nom_francais, nom_arabe: mother.nom_arabe } : null,
    dairas: dairasList.map((d) => ({ ...d, communes_count: (communesByWilaya.get(id) ?? []).filter((c) => c.daira_id === d.id).length })),
  };
}

export function wilayaDairas(id: number) {
  if (!wilayaById.has(id)) return null;
  return (dairasByWilaya.get(id) ?? []).map((d) => ({
    ...d,
    communes_count: (communesByWilaya.get(id) ?? []).filter((c) => c.daira_id === d.id).length,
  }));
}

export function wilayaCommunes(id: number, q?: string) {
  if (!wilayaById.has(id)) return null;
  let list = communesByWilaya.get(id) ?? [];
  if (q) {
    const nq = normalize(q);
    list = list.filter(
      (c) => normalize(c.nom_francais).includes(nq) || c.nom_arabe.includes(q) || normalize(c.daira).includes(nq) || c.post_code.includes(q)
    );
  }
  return list;
}
