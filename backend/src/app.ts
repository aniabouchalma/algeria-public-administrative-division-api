/**
 * Express application assembly: every feature owns its router,
 * and this file only wires them together (feature-based structure).
 */
import path from 'node:path';
import express from 'express';
import cors from 'cors';
import { requestLogger, notFound, errorHandler } from './middleware/common';
import { landingRouter, apiIndexRouter } from './features/landing/landing.routes';
import { statsRouter } from './features/stats/stats.routes';
import { wilayasRouter } from './features/wilayas/wilayas.routes';
import { dairasRouter } from './features/dairas/dairas.routes';
import { communesRouter } from './features/communes/communes.routes';
import { searchRouter } from './features/search/search.routes';

export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.use(cors()); // public read-only API: open to every origin
  app.use(express.json({ limit: '64kb' }));
  app.use(requestLogger);

  // features
  app.use('/', landingRouter); // GET / (girly HTML banner)
  app.use('/api', apiIndexRouter); // GET /api (JSON endpoint index)
  app.use('/api/stats', statsRouter);
  app.use('/api/search', searchRouter);
  app.use('/api/wilayas', wilayasRouter);
  app.use('/api/dairas', dairasRouter);
  app.use('/api/communes', communesRouter);

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'wilaya-search-api', time: new Date().toISOString() });
  });

  // Self-hosting mode: when SERVE_DIST points at a built frontend,
  // one process serves the whole site (API + SPA) from a single origin.
  const distDir = process.env.SERVE_DIST;
  if (distDir) {
    app.use(express.static(path.resolve(distDir)));
    app.get(/^(?!\/api\/).*/, (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.use(notFound);
  app.use(errorHandler);
  return app;
}

const app = createApp();
export default app;
