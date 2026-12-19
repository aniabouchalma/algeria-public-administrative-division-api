/**
 * Dairas feature: service + routes.
 */
import { Router, Request, Response, NextFunction } from 'express';
import { normalize } from '../../core/normalize';
import {
  dairas,
  dairaById,
  communesByDaira,
  wilayaById,
  wilayaSummary,
  applyPage,
  pagination,
} from '../../core/repository';

export const dairasRouter = Router();

function dairaWithWilaya(d: (typeof dairas)[number]) {
  const w = wilayaById.get(d.wilaya_id);
  return {
    ...d,
    communes_count: (communesByDaira.get(d.id) ?? []).length,
    wilaya_name: w ? w.nom_francais : undefined,
  };
}

function parseId(raw: string): number | null {
  const id = Number.parseInt(raw, 10);
  return Number.isFinite(id) && id > 0 ? id : null;
}

// GET /api/dairas?q=&wilaya_id=&limit=&offset=
dairasRouter.get('/', (req: Request, res: Response, next: NextFunction) => {
  try {
    let result = dairas;
    if (req.query.wilaya_id !== undefined) {
      const wid = Number(req.query.wilaya_id);
      if (!Number.isFinite(wid)) return res.status(400).json({ error: 'wilaya_id must be a number (1-69).' });
      result = result.filter((d) => d.wilaya_id === wid);
    }
    if (req.query.q) {
      const nq = normalize(req.query.q as string);
      result = result.filter((d) => normalize(d.nom_francais).includes(nq) || d.nom_arabe.includes(req.query.q as string));
    }
    const mapped = result.map(dairaWithWilaya);
    const page = applyPage(mapped, pagination(req.query as Record<string, unknown>));
    res.json({ count: mapped.length, data: page });
  } catch (err) { next(err); }
});

// GET /api/dairas/:id - detail + communes
dairasRouter.get('/:id', (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseId(req.params.id);
    if (id === null) return res.status(400).json({ error: 'Daira id must be a positive integer.' });
    const daira = dairaById.get(id);
    if (!daira) return res.status(404).json({ error: `Daira ${id} not found / Daira ${id} introuvable` });
    const communesList = communesByDaira.get(id) ?? [];
    const w = wilayaById.get(daira.wilaya_id);
    res.json({
      ...daira,
      communes_count: communesList.length,
      wilaya: w ? { id: w.id, nom_francais: w.nom_francais, nom_arabe: w.nom_arabe } : null,
      communes: communesList,
    });
  } catch (err) { next(err); }
});

// GET /api/dairas/:id/communes
dairasRouter.get('/:id/communes', (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseId(req.params.id);
    if (id === null) return res.status(400).json({ error: 'Daira id must be a positive integer.' });
    if (!dairaById.has(id)) return res.status(404).json({ error: `Daira ${id} not found / Daira ${id} introuvable` });
    const list = communesByDaira.get(id) ?? [];
    res.json({ daira_id: id, count: list.length, data: list });
  } catch (err) { next(err); }
});
