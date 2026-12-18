/**
 * Search feature: routes.
 */
import { Router, Request, Response, NextFunction } from 'express';
import { search, SearchType } from './search.service';

export const searchRouter = Router();

// GET /api/search?q=&type=all|wilaya|daira|commune&limit=20&grouped=true|false
searchRouter.get('/', (req: Request, res: Response, next: NextFunction) => {
  try {
    const q = String(req.query.q ?? '').trim();
    if (!q) {
      return res.status(400).json({ error: 'Missing required query parameter: q', hint: 'Example: /api/search?q=alger' });
    }
    if (q.length > 80) return res.status(400).json({ error: 'Query too long (max 80 characters).' });
    const type = (req.query.type as SearchType | 'all' | undefined) ?? 'all';
    if (!['all', 'wilaya', 'daira', 'commune'].includes(type)) {
      return res.status(400).json({ error: 'Invalid type. Use all, wilaya, daira or commune.' });
    }
    const limit = Math.min(Math.max(Number(req.query.limit ?? 20) || 20, 1), 100);
    const grouped = String(req.query.grouped ?? 'false') === 'true';

    const { matches, total } = search({ q, type, limit });
    if (grouped) {
      const pick = (t: SearchType) => matches.filter((m) => m.type === t);
      return res.json({
        query: q,
        type,
        count: total,
        data: {
          wilayas: pick('wilaya'),
          dairas: pick('daira'),
          communes: pick('commune'),
        },
      });
    }
    res.json({ query: q, type, count: total, data: matches });
  } catch (err) { next(err); }
});
