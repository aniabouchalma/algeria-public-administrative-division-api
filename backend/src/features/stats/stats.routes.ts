/**
 * Stats feature: global counters and reform history.
 */
import { Router, Request, Response } from 'express';
import { wilayas, dairas, communes, reforms } from '../../core/repository';

export const statsRouter = Router();

statsRouter.get('/', (_req: Request, res: Response) => {
  const byEra = { '1984': 0, '2019': 0, '2025': 0 } as Record<string, number>;
  for (const w of wilayas) {
    const key = String(w.created);
    byEra[key] = (byEra[key] ?? 0) + 1;
  }
  res.json({
    wilayas: wilayas.length,
    dairas: dairas.length,
    communes: communes.length,
    wilayas_by_creation: byEra,
    reforms,
    data_source: 'static typed modules (no database)',
  });
});
