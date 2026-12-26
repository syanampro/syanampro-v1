import type { APIRoute } from 'astro';
import { getAllNotes } from '../lib/notes';
import { pairEntries, siteOf, urlset, w3cDate, xmlResponse } from '../lib/sitemap';

export const prerender = true;

// Halaman statis (path versi Inggris; versi /id dibuat otomatis).
const PAGES = ['/', '/about', '/journey', '/notes', '/connect', '/privacy'];

export const GET: APIRoute = async ({ site }) => {
	const base = siteOf(site);
	// lastmod hanya diisi untuk halaman yang isinya berasal dari catatan (beranda dan daftar catatan):
	// tanggal terbaru dari catatan terbit. Halaman lain tidak punya tanggal ubah yang akurat, jadi dikosongkan.
	const notes = await getAllNotes('en');
	const latest = notes.map((n) => w3cDate(n.updatedDate || n.publishedDate)).filter(Boolean).sort().pop() || '';
	const withNotes = new Set(['/', '/notes']);
	return xmlResponse(urlset(PAGES.map((p) => pairEntries(base, p, withNotes.has(p) ? latest : '')).join('\n')));
};
