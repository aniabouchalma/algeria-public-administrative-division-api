/**
 * Wilayas feature: HTTP routes.
 */
import { Router, Request, Response, NextFunction } from 'express';
import { listWilayas, wilayaDetail, wilayaDairas, wilayaCommunes } from './wilayas.service';
import { applyPage, pagination } from '../../core/repository';

function parseId(raw: string): number | null {
  const id = Number.parseInt(raw, 10);
  return Number.isFinite(id) && id > 0 ? id : null;
}

export const wilayasRouter = Router();

// GET /api/wilayas?q=&id=&limit=&offset=&sort=name|code
wilayasRouter.get('/', (req: Request, res: Response, next: NextFunction) => {
  try {
    const items = listWilayas({
      q: req.query.q as string | undefined,
      id: req.query.id !== undefined ? Number(req.query.id) : undefined,
      sort: req.query.sort as string | undefined,
    });
    const page = applyPage(items, pagination(req.query as Record<string, unknown>));
    res.json({ count: items.length, data: page });
  } catch (err) { next(err); }
});

// GET /api/wilayas/:id - full detail (identity, counts, mother wilaya, dairas)
wilayasRouter.get('/:id', (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseId(req.params.id);
    if (id === null) return res.status(400).json({ error: 'Wilaya code must be a positive integer (1-69).' });
    const detail = wilayaDetail(id);
    if (!detail) return res.status(404).json({ error: `Wilaya ${id} not found / Wilaya ${id} introuvable` });
    const { _embedded, ...body } = detail as typeof detail & { _embedded?: unknown };
    res.json(body);
  } catch (err) { next(err); }
});

// GET /api/wilayas/:id/dairas
wilayasRouter.get('/:id/dairas', (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseId(req.params.id);
    if (id === null) return res.status(400).json({ error: 'Wilaya code must be a positive integer (1-69).' });
    const dairas = wilayaDairas(id);
    if (!dairas) return res.status(404).json({ error: `Wilaya ${id} not found / Wilaya ${id} introuvable` });
    res.json({ wilaya_id: id, count: dairas.length, data: dairas });
  } catch (err) { next(err); }
});

// GET /api/wilayas/:id/communes?q=
wilayasRouter.get('/:id/communes', (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseId(req.params.id);
    if (id === null) return res.status(400).json({ error: 'Wilaya code must be a positive integer (1-69).' });
    const list = wilayaCommunes(id, req.query.q as string | undefined);
    if (!list) return res.status(404).json({ error: `Wilaya ${id} not found / Wilaya ${id} introuvable` });
    const page = applyPage(list, pagination(req.query as Record<string, unknown>));
    res.json({ wilaya_id: id, count: list.length, data: page });
  } catch (err) { next(err); }
});
