/**
 * Search engine feature: builds a normalized in-memory index over wilayas,
 * dairas and communes, then scores hits with a transparent ranking formula.
 *
 * Ranking (per matched field, best field wins):
 *   exact equality ............ 100
 *   code equality (1-69) ...... 120  (wilaya codes)
 *   starts with ............... 60
 *   a word starts with ........ 55
 *   contains .................. 30
 *   fuzzy (Levenshtein <= 2) .. 24 - 6 * distance
 *   postal code contains ...... 20
 * + type bonus: wilaya +12, daira +6, commune +0
 */
import { normalize, tokens } from '../../core/normalize';
import { wilayas, dairas, communes, wilayaById, wilayaSummary } from '../../core/repository';
import { levenshtein } from './levenshtein';

export type SearchType = 'wilaya' | 'daira' | 'commune';

interface SearchDoc {
  type: SearchType;
  id: number;
  /** normalized searchable fields with weights */
  fields: Array<{ text: string; kind: 'name' | 'en' | 'ar' | 'parent' | 'post' }>;
  /** original record for the response */
  raw: Record<string, unknown>;
  wilaya_id?: number;
}

const docs: SearchDoc[] = [];
for (const w of wilayas) {
  docs.push({
    type: 'wilaya',
    id: w.id,
    wilaya_id: w.id,
    fields: [
      { text: normalize(w.nom_francais), kind: 'name' },
      { text: normalize(w.name_en), kind: 'en' },
      { text: w.nom_arabe, kind: 'ar' },
    ],
    raw: { ...wilayaSummary(w), wilaya_name: w.nom_francais },
  });
}
for (const d of dairas) {
  const w = wilayaById.get(d.wilaya_id);
  docs.push({
    type: 'daira',
    id: d.id,
    wilaya_id: d.wilaya_id,
    fields: [
      { text: normalize(d.nom_francais), kind: 'name' },
      { text: d.nom_arabe, kind: 'ar' },
      { text: w ? normalize(w.nom_francais) : '', kind: 'parent' },
    ],
    raw: { ...d, wilaya_name: w?.nom_francais },
  });
}
for (const c of communes) {
  const w = wilayaById.get(c.wilaya_id);
  docs.push({
    type: 'commune',
    id: c.id,
    wilaya_id: c.wilaya_id,
    fields: [
      { text: normalize(c.nom_francais), kind: 'name' },
      { text: c.nom_arabe, kind: 'ar' },
      { text: normalize(c.daira ?? ''), kind: 'parent' },
      { text: String(c.post_code ?? ''), kind: 'post' },
      { text: w ? normalize(w.nom_francais) : '', kind: 'parent' },
    ],
    raw: { ...c, wilaya_name: w?.nom_francais },
  });
}

export interface SearchOptions {
  q: string;
  type?: SearchType | 'all';
  limit?: number;
}

export interface SearchMatch {
  type: SearchType;
  score: number;
  id: number;
  wilaya_id?: number;
  data: Record<string, unknown>;
}

function fieldScore(query: string, text: string, kind: string, queryTokens: string[]): number {
  if (!text) return 0;
  if (text === query) return 100;
  if (text.startsWith(query)) return 60;
  if (queryTokens.some((t) => t.length > 1 && text.startsWith(t))) return 55;
  if (text.includes(query)) return 30;
  if (kind !== 'post' && query.length >= 4) {
    const dist = levenshtein(query, text, 2);
    if (dist <= 2) return 24 - dist * 6;
    // token-level fuzzy for multi-word names
    for (const t of text.split(' ')) {
      if (t.length < 4 || t.length !== query.length) continue;
      const d2 = levenshtein(query, t, 2);
      if (d2 <= 2) return 24 - d2 * 6;
    }
  }
  if (kind === 'post' && text.includes(query)) return 20;
  return 0;
}

export function search(options: SearchOptions): { matches: SearchMatch[]; total: number } {
  const query = options.q.trim();
  if (!query) return { matches: [], total: 0 };
  const nq = normalize(query);
  const queryTokens = tokens(query);
  const asCode = Number.parseInt(query, 10);
  const codeMatch = Number.isFinite(asCode) && String(asCode) === query.trim() && asCode >= 1 && asCode <= 69;
  const typeFilter = options.type && options.type !== 'all' ? options.type : null;
  const limit = Math.min(Math.max(options.limit ?? 20, 1), 100);

  const matches: SearchMatch[] = [];
  for (const doc of docs) {
    if (typeFilter && doc.type !== typeFilter) continue;
    let best = 0;
    if (doc.type === 'wilaya' && codeMatch && doc.id === asCode) best = 120;
    for (const f of doc.fields) {
      const s = fieldScore(nq || query, f.text, f.kind, queryTokens);
      if (s > best) best = s;
    }
    if (best > 0) {
      const bonus = doc.type === 'wilaya' ? 12 : doc.type === 'daira' ? 6 : 0;
      matches.push({ type: doc.type, score: best + bonus, id: doc.id, wilaya_id: doc.wilaya_id, data: doc.raw });
    }
  }

  matches.sort((a, b) => b.score - a.score || a.id - b.id);
  return { matches: matches.slice(0, limit), total: matches.length };
}
