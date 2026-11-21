# Rebranding: SyanamPro → SynmX

Acuan lokal proyek pribadi (tidak masuk memory/kalender). Prinsip: **SynmX is the future. SyanamPro is the history that remains.** Evolusi brand, bukan penghapusan.

## Identitas

| | Current | Legacy |
|---|---|---|
| Brand | SynmX ("A Lifelong Builder") | SyanamPro |
| Website | https://synmx.digital360.id | https://syanam.pro |
| Owner | Syaiful Anam, Principal Engineer at Digital360 (Business System Manager, Vido Garment, part-time) | idem |
| Fokus | Software engineering, AI, business systems, digital innovation | - |

Digital360 = ekosistem/afiliasi pekerjaan, BUKAN pemilik brand SynmX.

## Struktur halaman (target)

`/` · `/about` · `/projects` · `/experience` · `/articles` · `/lab` · `/contact` · `/brand-history` (opsional, tidak di nav utama)

Homepage: SynmX sebagai headline (bukan SyanamPro). Hero: "SynmX — A Lifelong Builder. Building software, intelligent systems, and digital solutions that create meaningful impact." CTA: Explore Projects, About Me.

About, bagian "The Evolution of SynmX": *SynmX, formerly known as SyanamPro, is the evolution of my personal technology brand. ... While the name has evolved, the person, experience, and commitment to building meaningful digital solutions remain the same. SyanamPro was the beginning. SynmX is the next chapter.*

## SEO

- Home title: `SynmX – Syaiful Anam | Principal Engineer & Technology Builder`
- About title: `About Syaiful Anam – Founder of SynmX, Formerly SyanamPro`
- Brand History title: `SyanamPro to SynmX – The Evolution of My Personal Brand`
- Home meta: `Syaiful Anam is a Principal Engineer at Digital360 behind SynmX, formerly known as SyanamPro, building scalable web solutions, digital infrastructure, and business automation.`
- Keyword primer: Syaiful Anam, SynmX, Software Engineer Syaiful Anam. Sekunder: SyanamPro, SyanamPro SynmX, AI Developer, Software Engineering, Business Systems, Digital Innovation. Tanpa stuffing.
- JSON-LD `Person` (home + about): `@id` `https://synmx.digital360.id/#person`, `alternateName` ["SynmX","SyanamPro"], `jobTitle` Software Engineer, `sameAs` hanya profil terverifikasi. Tanpa schema Organization.
- Open Graph: type website, title `SynmX – Syaiful Anam`, description `A Lifelong Builder. Building software, AI solutions, business systems, and digital innovation.`, url `https://synmx.digital360.id/`, site_name `SynmX`, image = foto profil yang sudah ada (URL absolut), bukan `og-image.png`.

## SyanamPro di website klien

- Jangan hapus nama SyanamPro dari artikel lama; jangan ubah author massal; jangan utak-atik backlink lama.
- Artikel baru boleh tetap author SyanamPro selama transisi; bertahap ke `Syaiful Anam (SynmX, formerly SyanamPro)`.
- `syanam.pro`: 301 redirect ke halaman relevan HANYA jika domain masih dikuasai. Jika tidak, jangan klaim backlink berpindah.

## Technical checklist

HTTPS · canonical `https://synmx.digital360.id` · sitemap (hanya URL canonical) · robots.txt · Search Console · GA4 · Person schema valid · OG + Twitter card · title/meta unik per halaman · H1 tepat · alt text · internal linking Home/About/Projects/Brand History · responsif & cepat.

## Tone visual

Tanpa logo khusus (diputuskan 21 Nov 2026): identitas visual = foto profil `public/images/profile/syanampro.webp` yang sekarang; wordmark teks "SynmX" cukup. Favicon/OG image bisa dari foto atau teks.

Modern, minimalist, technical, professional, innovative, personal. Hindari kesan company/agency; harus terasa seperti portfolio software engineer.

## Dilarang

Menghapus sejarah SyanamPro · mengklaim SynmX tak terkait SyanamPro · dua brand aktif yang bersaing · redirect semua URL lama ke homepage · backlink palsu · profil sosial bukan milik sendiri · klaim ranking Google pasti sama.

## Acceptance criteria

1. SynmX identitas utama. 2. SyanamPro tercantum "former brand" di About. 3. Hubungan Syaiful Anam–SynmX–SyanamPro konsisten. 4. Metadata SEO identitas baru. 5. Person schema valid. 6. Sitemap + robots ada. 7. Terverifikasi di Search Console. 8. Tidak ada perubahan massal artikel/author klien. 9. Semua tautan berfungsi. 10. Siap diindeks.

---

## Kondisi repo saat ini (dicek 21 Nov 2026)

- Stack: Astro 5 SSR + adapter Netlify, i18n manual EN + `/id`. Dark mode, font SF Pro, accent slate `#0f172a`.
- Halaman: `/` , `/journey`, `/notes` (+`[slug]`), `/connect`, plus versi `/id/*`. Belum ada `/about`, `/projects`, `/experience`, `/articles`, `/lab`, `/contact`, `/brand-history`.
- Branding lama: `site` di `astro.config.mjs` = `https://syanam.pro`; title home "Syaiful Anam a.k.a syanampro - Lifelong Builder"; hero "a.k.a. syanampro"; OG image `/images/profile/syanampro.webp`; sitemap, robots, 403/404/500 dan Footer masih memuat syanam.pro/syanampro.
- LinkedIn di Footer: `https://id.linkedin.com/in/syanampro` (brief menulis `www.linkedin.com/in/syanampro/`; verifikasi mana yang benar).
- Sudah ada: favicon `public/favicon.ico` (32x32) dan OG/Twitter image default = foto profil `syanampro.webp` (path relatif; jadikan absolut saat pindah domain). Belum ada: JSON-LD. Logo tidak dibuat.

## Pertanyaan terbuka

1. Struktur halaman: pakai nama brief (`/about`, `/projects`, ...) atau petakan ke yang ada (`/journey`, `/notes`, `/connect`)?
2. Hosting target `synmx.digital360.id`: tetap Netlify atau pindah?
3. `syanam.pro` masih dikuasai (untuk 301)?
4. Konten halaman/bahasa ID tetap dipertahankan?

## Acuan LinkedIn (21 Nov 2026)

Headline: Principal Engineer at Digital360 | Building Scalable Web Solutions, Digital Infrastructure & Business Automation. Pengalaman: Principal Engineer Digital360 (Okt 2020-kini); Business System Manager Vido Garment (part-time, Okt 2022-kini); IT Support Gravcode Studio (2017-2020). LinkedIn belum menyebut SynmX, perlu disamakan.
