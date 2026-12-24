import type { APIRoute } from 'astro';
import { getAllNotes } from '../../lib/notes';
import { siteOf, xmlResponse } from '../../lib/sitemap';

export const prerender = true;

const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async ({ site }) => {
	const base = siteOf(site);
	const notes = await getAllNotes('id');
	const items = notes.map((n) => `  <item>
    <title>${esc(n.title)}</title>
    <link>${base}/id/notes/${n.slug}</link>
    <guid>${base}/id/notes/${n.slug}</guid>
    <pubDate>${new Date(n.publishedDate).toUTCString()}</pubDate>
    <description>${esc(n.summary)}</description>
  </item>`).join('\n');
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>Syaiful Anam – Catatan</title>
  <link>${base}/id/notes</link>
  <description>Catatan Syaiful Anam (syanampro) tentang rekayasa perangkat lunak, keamanan, dan membangun di web.</description>
  <language>id</language>
${items}
</channel>
</rss>
`;
	const res = xmlResponse(body);
	res.headers.set('Content-Type', 'application/rss+xml; charset=utf-8');
	return res;
};
