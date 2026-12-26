// Membuat gambar pratinjau (Open Graph, 1200x630) per catatan dan per bahasa.
// Dijalankan otomatis sebelum `astro build` (lihat "build" di package.json); hasil: public/images/og/{lang}/{slug}.png
import { readFileSync, readdirSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';

const root = process.cwd();
const outDir = join(root, 'public/images/og');
const font = (w) => readFileSync(join(root, `src/assets/fonts/geist-${w}.ttf`));
const fonts = [
	{ name: 'Geist', data: font(500), weight: 500, style: 'normal' },
	{ name: 'Geist', data: font(700), weight: 700, style: 'normal' },
];

const avatarPng = await sharp(join(root, 'public/images/profile/syanampro.webp')).resize(128, 128).png().toBuffer();
const avatar = `data:image/png;base64,${avatarPng.toString('base64')}`;

const h = (type, style, children) => ({ type, props: { style, children } });

function card({ title, category, summary }) {
	const size = title.length <= 36 ? 80 : title.length <= 64 ? 66 : 54;
	return h('div', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', height: '100%', boxSizing: 'border-box', padding: '72px', background: '#0f172a', color: '#f8fafc', fontFamily: 'Geist' }, [
		h('div', { display: 'flex', flexDirection: 'column' }, [
			h('div', { display: 'flex', fontSize: 26, fontWeight: 500, color: '#94a3b8', letterSpacing: 3, textTransform: 'uppercase', marginBottom: 28 }, category),
			h('div', { display: 'flex', fontSize: size, fontWeight: 700, lineHeight: 1.12, letterSpacing: -1.5, lineClamp: 3 }, title),
			summary ? h('div', { display: 'flex', fontSize: 28, fontWeight: 500, color: '#94a3b8', lineHeight: 1.4, marginTop: 28, lineClamp: 2 }, summary) : '',
		]),
		h('div', { display: 'flex', alignItems: 'center' }, [
			{ type: 'img', props: { src: avatar, width: 64, height: 64, style: { borderRadius: 32, marginRight: 20 } } },
			h('div', { display: 'flex', flexDirection: 'column' }, [
				h('div', { display: 'flex', fontSize: 30, fontWeight: 700 }, 'Syaiful Anam'),
				h('div', { display: 'flex', fontSize: 24, fontWeight: 500, color: '#94a3b8' }, 'syanampro · syaifulanam.com'),
			]),
		]),
	]);
}

rmSync(outDir, { recursive: true, force: true });
const notesDir = join(root, 'src/content/notes');
let count = 0;
for (const file of readdirSync(notesDir).filter((f) => f.endsWith('.md'))) {
	const slug = file.replace(/\.md$/, '');
	const { data } = matter(readFileSync(join(notesDir, file), 'utf8'));
	if ((data.status || 'draft') !== 'published') continue;
	for (const lang of ['en', 'id']) {
		const title = data[`title_${lang}`] || data.title;
		const summary = data[`summary_${lang}`] || data.summary || '';
		const svg = await satori(card({ title, category: data.category || 'Notes', summary }), { width: 1200, height: 630, fonts });
		const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
		mkdirSync(join(outDir, lang), { recursive: true });
		writeFileSync(join(outDir, lang, `${slug}.png`), png);
		count++;
	}
}
console.log(`og: ${count} gambar dibuat di public/images/og`);
