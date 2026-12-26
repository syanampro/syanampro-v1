// Helper SEO untuk catatan: tanggal ISO dan skema Article (schema.org).
export const isoDate = (value?: string | Date) => {
	if (!value) return '';
	const d = new Date(value);
	return Number.isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 10);
};

interface ArticleInput {
	slug: string;
	title: string;
	summary: string;
	publishedDate: string | Date;
	updatedDate?: string;
	tags: string[];
}

export function articleSchema(note: ArticleInput, lang: 'en' | 'id', site: URL | undefined, image?: string) {
	const base = (site?.toString() || 'https://syaifulanam.com/').replace(/\/$/, '');
	const url = `${base}${lang === 'id' ? '/id' : ''}/notes/${note.slug}`;
	const published = isoDate(note.publishedDate);
	return {
		'@context': 'https://schema.org',
		'@type': 'Article',
		headline: note.title,
		description: note.summary,
		inLanguage: lang,
		datePublished: published,
		dateModified: isoDate(note.updatedDate) || published,
		mainEntityOfPage: { '@type': 'WebPage', '@id': url },
		url,
		image: image || `${base}/images/og.jpg`,
		keywords: note.tags.join(', '),
		author: { '@type': 'Person', '@id': `${base}/#person`, name: 'Syaiful Anam', url: base },
		publisher: { '@type': 'Person', '@id': `${base}/#person`, name: 'Syaiful Anam' },
	};
}
