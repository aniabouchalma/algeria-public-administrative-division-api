/**
 * Communes feature: routes.
 */
import { Router, Request, Response, NextFunction } from 'express';
import { normalize } from '../../core/normalize';
import {
  communes,
  communeById,
  wilayaById,
  dairaById,
  applyPage,
  pagination,
} from '../../core/repository';

export const communesRouter = Router();

function parseId(raw: string): number | null {
  const id = Number.parseInt(raw, 10);
  return Number.isFinite(id) && id > 0 ? id : null;
}

function communeWithContext(c: (typeof communes)[number]) {
  const w = wilayaById.get(c.wilaya_id);
  return {
    ...c,
    wilaya_name: w ? w.nom_francais : undefined,
    wilaya_name_ar: w ? w.nom_arabe : undefined,
  };
}

// GET /api/communes?q=&wilaya_id=&daira_id=&post_code=&limit=&offset=
communesRouter.get('/', (req: Request, res: Response, next: NextFunction) => {
  try {
    let result = communes;
    if (req.query.wilaya_id !== undefined) {
      const wid = Number(req.query.wilaya_id);
      if (!Number.isFinite(wid)) return res.status(400).json({ error: 'wilaya_id must be a number (1-69).' });
      result = result.filter((c) => c.wilaya_id === wid);
    }
    if (req.query.daira_id !== undefined) {
      const did = Number(req.query.daira_id);
      if (!Number.isFinite(did)) return res.status(400).json({ error: 'daira_id must be a number.' });
      result = result.filter((c) => c.daira_id === did);
    }
    if (req.query.post_code !== undefined) {
      const pc = String(req.query.post_code).trim();
      result = result.filter((c) => c.post_code === pc || c.post_code.startsWith(pc));
    }
    if (req.query.q) {
      const raw = req.query.q as string;
      const nq = normalize(raw);
      result = result.filter(
        (c) =>
          normalize(c.nom_francais).includes(nq) ||
          c.nom_arabe.includes(raw) ||
          normalize(c.daira).includes(nq) ||
          c.post_code.includes(raw)
      );
    }
    const mapped = result.map(communeWithContext);
    const page = applyPage(mapped, pagination(req.query as Record<string, unknown>));
    res.json({ count: mapped.length, data: page });
  } catch (err) { next(err); }
});

// GET /api/communes/:id
communesRouter.get('/:id', (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseId(req.params.id);
    if (id === null) return res.status(400).json({ error: 'Commune id must be a positive integer.' });
    const commune = communeById.get(id);
    if (!commune) return res.status(404).json({ error: `Commune ${id} not found / Commune ${id} introuvable` });
    const w = wilayaById.get(commune.wilaya_id);
    const d = commune.daira_id != null ? dairaById.get(commune.daira_id) : undefined;
    res.json({
      ...commune,
      wilaya: w ? { id: w.id, nom_francais: w.nom_francais, nom_arabe: w.nom_arabe } : null,
      daira_detail: d ? { id: d.id, nom_francais: d.nom_francais, nom_arabe: d.nom_arabe } : null,
    });
  } catch (err) { next(err); }
});
