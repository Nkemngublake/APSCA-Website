import type { APIRoute } from 'astro';
import { published } from '../../lib/content';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async ({ site }) => {
  const items = [
    ...(await published('actualites', 'en')).map((e) => ({ e, path: '/en/news/' })),
    ...(await published('conseils', 'en')).map((e) => ({ e, path: '/en/health-tips/' })),
  ].sort((a, b) => b.e.data.date.getTime() - a.e.data.date.getTime());
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>APSCA</title><link>${new URL('/en/', site)}</link><description>News and health tips from APSCA</description><language>en</language>
${items.map(({ e, path }) => `<item><title>${esc(e.data.title)}</title><link>${new URL(path + e.id, site)}</link><guid>${new URL(path + e.id, site)}</guid><pubDate>${e.data.date.toUTCString()}</pubDate><description>${esc(e.data.summary)}</description></item>`).join('\n')}
</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
