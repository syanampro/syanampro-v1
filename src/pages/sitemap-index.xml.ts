import type { APIRoute } from 'astro';
import { siteOf, xmlResponse } from '../lib/sitemap';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
	const base = siteOf(site);
	return xmlResponse(`<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap-index.xsl"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${base}/sitemap-pages.xml</loc></sitemap>
  <sitemap><loc>${base}/sitemap-notes.xml</loc></sitemap>
</sitemapindex>
`);
};
