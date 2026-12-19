import { Request, Response, NextFunction } from 'express';

/**
 * Minimal request logger: method, path, status and duration, pink-heart flavored.
 */
export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  const start = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - start;
    // eslint-disable-next-line no-console
    console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${ms}ms)`);
  });
  next();
}

/** 404 handler for unknown API routes. */
export function notFound(req: Request, res: Response): void {
  res.status(404).json({
    error: `Route not found: ${req.method} ${req.originalUrl}`,
    hint: 'Call GET /api to list every available endpoint.',
  });
}

/** Central error handler. */
export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction): void {
  // eslint-disable-next-line no-console
  console.error(err);
  res.status(500).json({ error: 'Internal server error', detail: err.message });
}
