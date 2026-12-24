import type { APIRoute } from 'astro';
import { pairEntries, siteOf, urlset, xmlResponse } from '../lib/sitemap';

export const prerender = true;

// Halaman statis (path versi Inggris; versi /id dibuat otomatis). Tanpa lastmod: tidak ada tanggal ubah yang akurat.
const PAGES = ['/', '/about', '/journey', '/notes', '/connect', '/privacy'];

export const GET: APIRoute = ({ site }) => {
	const base = siteOf(site);
	return xmlResponse(urlset(PAGES.map((p) => pairEntries(base, p)).join('\n')));
};
