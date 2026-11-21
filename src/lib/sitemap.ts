// Pembuat sitemap bersama: setiap URL memuat set hreflang lengkap (en, id, x-default, termasuk dirinya sendiri).
const XML_HEAD = (xsl: string) => `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="${xsl}"?>`;

export const siteOf = (site?: URL) => (site?.toString().replace(/\/$/, '') || 'https://synmx.digital360.id');

// "/about" -> "/id/about"; "/" -> "/id"
export const idPathOf = (enPath: string) => (enPath === '/' ? '/id' : `/id${enPath}`);

// Tanggal W3C (YYYY-MM-DD) dari string atau Date; kosong bila tidak valid
export const w3cDate = (value?: string | Date) => {
	if (!value) return '';
	const d = new Date(value);
	return Number.isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 10);
};

// Dua entri (EN dan ID) untuk satu halaman, saling merujuk
export function pairEntries(site: string, enPath: string, lastmod = '') {
	const idPath = idPathOf(enPath);
	const alternates = `
    <xhtml:link rel="alternate" hreflang="en" href="${site}${enPath}"/>
    <xhtml:link rel="alternate" hreflang="id" href="${site}${idPath}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${site}${enPath}"/>`;
	const mod = lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : '';
	return [enPath, idPath]
		.map((p) => `  <url>\n    <loc>${site}${p}</loc>${mod}${alternates}\n  </url>`)
		.join('\n');
}

export const urlset = (entries: string, xsl = '/sitemap.xsl') => `${XML_HEAD(xsl)}
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`;

export const xmlResponse = (body: string) =>
	new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
