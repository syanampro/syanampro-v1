import type { APIRoute } from 'astro';
import { getAllNotes } from '../lib/notes';
import { pairEntries, siteOf, urlset, w3cDate, xmlResponse } from '../lib/sitemap';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
	const base = siteOf(site);
	const notes = await getAllNotes('en'); // hanya yang berstatus published

	return xmlResponse(urlset(notes.map((n) => pairEntries(base, `/notes/${n.slug}`, w3cDate(n.updatedDate || n.publishedDate))).join('\n')));
};
