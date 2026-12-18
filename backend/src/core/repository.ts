/**
 * In-memory repository built once at startup from the typed data modules.
 * No database is needed - the whole dataset is small enough to be served from memory.
 */
import { wilayas } from '../data/wilayas';
import { dairas } from '../data/dairas';
import { communes } from '../data/communes';
import { reforms } from '../data/reforms';
import type { Wilaya } from './types';
import type { Daira } from './types';
import type { Commune } from './types';
import type { Reform } from './types';

export const wilayaById = new Map<number, Wilaya>();
export const dairaById = new Map<number, Daira>();
export const communeById = new Map<number, Commune>();

export const dairasByWilaya = new Map<number, Daira[]>();
export const communesByWilaya = new Map<number, Commune[]>();
export const communesByDaira = new Map<number, Commune[]>();

for (const w of wilayas) wilayaById.set(w.id, w);
for (const d of dairas) {
  dairaById.set(d.id, d);
  const list = dairasByWilaya.get(d.wilaya_id) ?? [];
  list.push(d);
  dairasByWilaya.set(d.wilaya_id, list);
}
for (const c of communes) {
  communeById.set(c.id, c);
  const byW = communesByWilaya.get(c.wilaya_id) ?? [];
  byW.push(c);
  communesByWilaya.set(c.wilaya_id, byW);
  if (c.daira_id != null) {
    const byD = communesByDaira.get(c.daira_id) ?? [];
    byD.push(c);
    communesByDaira.set(c.daira_id, byD);
  }
}

export { wilayas, dairas, communes, reforms };

/** Wilaya summary enriched with computed counts. */
export interface WilayaSummary extends Wilaya {
  dairas_count: number;
  communes_count: number;
}

export function wilayaSummary(w: Wilaya): WilayaSummary {
  return {
    ...w,
    dairas_count: (dairasByWilaya.get(w.id) ?? []).length,
    communes_count: (communesByWilaya.get(w.id) ?? []).length,
  };
}

/** Parse limit/offset query params. Defaults: offset 0, no limit. */
export function pagination(query: Record<string, unknown>): { limit: number | null; offset: number } {
  const offset = Math.max(0, Number.parseInt(String(query.offset ?? '0'), 10) || 0);
  const rawLimit = String(query.limit ?? '').trim();
  let limit: number | null = null;
  if (rawLimit !== '') {
    const parsed = Number.parseInt(rawLimit, 10);
    if (Number.isFinite(parsed) && parsed > 0) limit = Math.min(parsed, 2000);
  }
  return { limit, offset };
}

export function applyPage<T>(items: T[], { limit, offset }: { limit: number | null; offset: number }): T[] {
  const sliced = offset > 0 ? items.slice(offset) : items;
  return limit === null ? sliced : sliced.slice(0, limit);
}
