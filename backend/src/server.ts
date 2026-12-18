/**
 * Local development / standalone server entry.
 * On Vercel the same app is exported from api/index.ts instead.
 */
import app from './app';

const PORT = Number(process.env.PORT || 4000);

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Wilaya Search API listening on http://localhost:${PORT}`);
});
