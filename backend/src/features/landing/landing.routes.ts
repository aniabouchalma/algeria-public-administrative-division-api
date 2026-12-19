/**
 * Landing feature: a girly HTML banner at "/" and a JSON endpoint index at "/api".
 */
import { Router, Request, Response } from 'express';
import { wilayas, dairas, communes } from '../../core/repository';

export const landingRouter = Router();

landingRouter.get('/', (_req: Request, res: Response) => {
  res.type('html').send(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Wilaya Search API</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ctext y='19' font-size='19'%3E%F0%9F%92%97%3C/text%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Quicksand:wght@400;600;700&display=swap" rel="stylesheet">
<style>
  :root { color-scheme: light; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: 'Quicksand', system-ui, sans-serif;
    min-height: 100vh; padding: 48px 20px; text-align: center;
    background:
      radial-gradient(circle at 12% 18%, rgba(255,182,220,.55), transparent 40%),
      radial-gradient(circle at 88% 12%, rgba(216,180,254,.5), transparent 42%),
      radial-gradient(circle at 50% 95%, rgba(253,164,175,.4), transparent 45%),
      #fff5f9;
    color: #4a2b3f;
  }
  .heart { font-size: 46px; animation: beat 1.6s infinite; display: inline-block; }
  @keyframes beat { 0%,100%{transform:scale(1)} 50%{transform:scale(1.18)} }
  h1 { font-size: clamp(28px, 5vw, 44px); margin: 14px 0 6px; }
  h1 span { background: linear-gradient(120deg,#ec4899,#a855f7); -webkit-background-clip: text; background-clip: text; color: transparent; }
  p.tag { font-size: 17px; color: #8a5a75; max-width: 560px; margin: 0 auto; }
  .chips { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; margin: 30px 0 38px; }
  .chip { background: rgba(255,255,255,.85); border: 1px solid #ffd0e6; border-radius: 999px; padding: 12px 22px; box-shadow: 0 8px 24px rgba(236,72,153,.12); }
  .chip strong { display: block; font-size: 26px; color: #ec4899; }
  .chip span { font-size: 13px; letter-spacing: .5px; text-transform: uppercase; color: #a66a8a; }
  .card { max-width: 760px; margin: 0 auto 20px; background: rgba(255,255,255,.9); border: 1px solid #ffd0e6; border-radius: 22px; padding: 26px 26px 20px; box-shadow: 0 12px 32px rgba(168,85,247,.1); text-align: left; }
  .card h2 { font-size: 18px; color: #a855f7; margin-bottom: 12px; }
  table { width: 100%; border-collapse: collapse; font-size: 14px; }
  td { padding: 7px 8px; border-bottom: 1px dashed #ffd9ec; vertical-align: top; }
  td:first-child { font-family: ui-monospace, monospace; color: #be185d; white-space: nowrap; }
  td:last-child { color: #7a5268; }
  footer { margin-top: 34px; font-size: 12.5px; color: #b08aa0; line-height: 1.7; }
  a { color: #db2777; text-decoration: none; font-weight: 600; }
  a:hover { text-decoration: underline; }
</style>
</head>
<body>
  <div class="heart">&#10084;&#65039;</div>
  <h1>Wilaya Search <span>API</span></h1>
  <p class="tag">The pinkest little REST API for Algeria's administrative divisions. No database, no keys, just data and love.</p>
  <div class="chips">
    <div class="chip"><strong>${wilayas.length}</strong><span>Wilayas</span></div>
    <div class="chip"><strong>${dairas.length}</strong><span>Dairas</span></div>
    <div class="chip"><strong>${communes.length}</strong><span>Communes</span></div>
  </div>
  <div class="card">
    <h2>Endpoints</h2>
    <table>
      <tr><td>GET /api</td><td>JSON index of every endpoint</td></tr>
      <tr><td>GET /api/stats</td><td>Global counters and reform history</td></tr>
      <tr><td>GET /api/search?q=</td><td>The search engine (q, type, limit, grouped)</td></tr>
      <tr><td>GET /api/wilayas</td><td>List wilayas (q, id, sort, limit, offset)</td></tr>
      <tr><td>GET /api/wilayas/:id</td><td>Full wilaya profile with its dairas</td></tr>
      <tr><td>GET /api/wilayas/:id/dairas</td><td>Dairas of a wilaya</td></tr>
      <tr><td>GET /api/wilayas/:id/communes</td><td>Communes of a wilaya (q filter)</td></tr>
      <tr><td>GET /api/dairas</td><td>List dairas (q, wilaya_id, limit, offset)</td></tr>
      <tr><td>GET /api/dairas/:id</td><td>Daira with its communes</td></tr>
      <tr><td>GET /api/communes</td><td>List communes (q, wilaya_id, daira_id, post_code)</td></tr>
      <tr><td>GET /api/communes/:id</td><td>Commune detail with wilaya and daira</td></tr>
      <tr><td>GET /api/health</td><td>Health check</td></tr>
    </table>
  </div>
  <footer>
    CORS is open, responses are JSON, and everything runs from static typed modules.<br>
    Names and divisions from the wilayas-dairas-communes dataset (MIT); creation years and laws from
    Journal Officiel records (Laws 84-09, 19-12, 26-06).<br>
    Full documentation lives in the GitHub repository.
  </footer>
</body>
</html>`);
});

/** JSON endpoint index, mounted at /api. */
export const apiIndexRouter = Router();

apiIndexRouter.get('/', (req: Request, res: Response) => {
  const base = `${req.protocol}://${req.get('host')}`;
  res.json({
    name: 'Wilaya Search API',
    description: "REST API for Algeria's administrative divisions: 69 wilayas, 550 dairas, 1541 communes.",
    counts: { wilayas: wilayas.length, dairas: dairas.length, communes: communes.length },
    documentation: 'See docs/API_DOCS.md and docs/API_GUIDE.md in the repository',
    endpoints: [
      { method: 'GET', path: '/api', description: 'This endpoint index' },
      { method: 'GET', path: '/api/health', description: 'Health check' },
      { method: 'GET', path: '/api/stats', description: 'Global counters and reform history' },
      { method: 'GET', path: '/api/search', description: 'Search engine (q, type, limit, grouped)' },
      { method: 'GET', path: '/api/wilayas', description: 'List wilayas (q, id, sort, limit, offset)' },
      { method: 'GET', path: '/api/wilayas/:id', description: 'Full wilaya profile with dairas' },
      { method: 'GET', path: '/api/wilayas/:id/dairas', description: 'Dairas of a wilaya' },
      { method: 'GET', path: '/api/wilayas/:id/communes', description: 'Communes of a wilaya (q)' },
      { method: 'GET', path: '/api/dairas', description: 'List dairas (q, wilaya_id, limit, offset)' },
      { method: 'GET', path: '/api/dairas/:id', description: 'Daira detail with communes' },
      { method: 'GET', path: '/api/dairas/:id/communes', description: 'Communes of a daira' },
      { method: 'GET', path: '/api/communes', description: 'List communes (q, wilaya_id, daira_id, post_code)' },
      { method: 'GET', path: '/api/communes/:id', description: 'Commune detail' },
    ],
    example: `${base}/api/wilayas/16`,
  });
});
