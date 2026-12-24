---
title: "A two-language Astro site (EN and ID)"
category: "Tutorial"
publishedDate: 2026-12-24
status: "published"
title_en: "A two-language Astro site (EN and ID)"
title_id: "Situs Astro dua bahasa (EN dan ID)"
category_en: "Tutorial"
category_id: "Tutorial"
summary: "Cara situs ini melayani bahasa Inggris dan Indonesia: struktur folder, hreflang, URL kanonikal, dan sitemap yang menautkan pasangan halaman."
summary_en: "How this site serves English and Indonesian: folder layout, hreflang, canonical URLs, and a sitemap that links the pairs."
summary_id: "Cara situs ini melayani bahasa Inggris dan Indonesia: struktur folder, hreflang, URL kanonikal, dan sitemap yang menautkan pasangan halaman."
tags: ["astro","seo","i18n"]
tags_en: ["astro","seo","i18n"]
tags_id: ["astro","seo","i18n"]
content_en: |
  This site is in English and Indonesian. I kept the setup plain: no translation library, just a clear structure and the right tags for search engines.

  ## Folder layout

  English pages live at the root and Indonesian pages under `/id`:

  ```text
  src/pages/about.astro        ->  /about
  src/pages/id/about.astro     ->  /id/about
  ```

  Each page receives a `lang` value and a shared layout. Text that belongs to a specific language sits in the page itself, so there is no hidden dictionary to maintain. The cost is that every page exists twice, and you must keep the pair in step. Astro also has built-in i18n routing, which is worth a look if you have many pages or more than two languages.

  ## Tell search engines about the pair

  Every page declares its own canonical address and links to its alternatives:

  ```html
  <link rel="canonical" href="https://example.com/about" />
  <link rel="alternate" hreflang="en" href="https://example.com/about" />
  <link rel="alternate" hreflang="id" href="https://example.com/id/about" />
  <link rel="alternate" hreflang="x-default" href="https://example.com/about" />
  ```

  Two rules that people forget: each page lists **itself** among the alternatives, and the links must be **reciprocal**. If the English page points to the Indonesian one, the Indonesian one must point back.

  ## A sitemap that carries the pairs

  My sitemap builder takes one English path and emits two URL entries. Each entry includes the full `xhtml:link` set, so Google sees the relationship in the sitemap as well as in the page. Writing it once as a function means the pair cannot drift apart.

  ## Content in both languages

  For notes, each Markdown file holds both languages in the frontmatter (`content_en` and `content_id`, plus titles and summaries). One file means one place to edit and one publication date. A note that exists in only one language would be an exception to handle deliberately.

  ## Small details that matter

  - Set `<html lang>` correctly on each page.
  - Put a language switcher on every page that links to the matching page, not to the home page.
  - Translate the page title and description, not only the body.
  - Keep the URL slugs the same between languages unless you have a reason.

  ## Checklist

  1. Same page, same slug, under `/id`.
  2. Self-referencing canonical on every page.
  3. Reciprocal `hreflang` including `x-default`.
  4. Sitemap entries with alternates.
  5. Title, description, and `lang` translated.

  > **Note:** This article was written with the help of AI (Claude), based on my own real experience. Check the result with Search Console's international targeting reports once your pages are indexed. I am still learning and will keep updating what I know. The notes on this site are part of that learning, so they may change as I learn more.
content_id: |
  Situs ini berbahasa Inggris dan Indonesia. Saya menjaga penyiapannya sederhana: tanpa pustaka terjemahan, hanya struktur yang jelas dan tag yang tepat untuk mesin pencari.

  ## Struktur folder

  Halaman bahasa Inggris ada di root, halaman bahasa Indonesia di bawah `/id`:

  ```text
  src/pages/about.astro        ->  /about
  src/pages/id/about.astro     ->  /id/about
  ```

  Tiap halaman menerima nilai `lang` dan memakai layout bersama. Teks yang khusus satu bahasa ada di halamannya sendiri, jadi tidak ada kamus tersembunyi yang harus dirawat. Harganya, setiap halaman ada dua kali dan pasangannya harus dijaga tetap selaras. Astro juga punya routing i18n bawaan, yang layak dilihat kalau halamanmu banyak atau bahasamu lebih dari dua.

  ## Beri tahu mesin pencari soal pasangannya

  Setiap halaman menyatakan alamat kanonikalnya sendiri dan menautkan alternatifnya:

  ```html
  <link rel="canonical" href="https://example.com/about" />
  <link rel="alternate" hreflang="en" href="https://example.com/about" />
  <link rel="alternate" hreflang="id" href="https://example.com/id/about" />
  <link rel="alternate" hreflang="x-default" href="https://example.com/about" />
  ```

  Dua aturan yang sering terlupa: setiap halaman mencantumkan **dirinya sendiri** di antara alternatif, dan tautannya harus **timbal balik**. Kalau halaman Inggris menunjuk ke yang Indonesia, yang Indonesia harus menunjuk balik.

  ## Sitemap yang membawa pasangan

  Pembuat sitemap saya menerima satu path Inggris dan menghasilkan dua entri URL. Tiap entri memuat set `xhtml:link` lengkap, sehingga Google melihat hubungannya di sitemap maupun di halaman. Karena ditulis sekali sebagai fungsi, pasangan itu tidak bisa saling menyimpang.

  ## Konten dalam dua bahasa

  Untuk catatan, satu berkas Markdown memuat kedua bahasa di frontmatter (`content_en` dan `content_id`, beserta judul dan ringkasan). Satu berkas berarti satu tempat untuk mengedit dan satu tanggal terbit. Catatan yang hanya ada dalam satu bahasa perlu ditangani sebagai pengecualian yang disengaja.

  ## Detail kecil yang berarti

  - Atur `<html lang>` dengan benar di setiap halaman.
  - Pasang pengalih bahasa di semua halaman yang menaut ke halaman padanannya, bukan ke beranda.
  - Terjemahkan judul dan deskripsi halaman, bukan hanya isinya.
  - Samakan slug URL antar bahasa kecuali ada alasan.

  ## Daftar periksa

  1. Halaman sama, slug sama, di bawah `/id`.
  2. Canonical yang menunjuk ke dirinya sendiri di setiap halaman.
  3. `hreflang` timbal balik termasuk `x-default`.
  4. Entri sitemap dengan alternatif.
  5. Judul, deskripsi, dan `lang` sudah diterjemahkan.

  > **Catatan:** Tulisan ini dibuat dengan bantuan AI (Claude), berdasarkan pengalaman nyata saya. Periksa hasilnya di laporan Search Console setelah halamanmu terindeks. Saya juga masih terus belajar dan akan selalu memperbarui ilmu yang saya terapkan. Catatan di situs ini adalah bagian dari proses belajar saya, jadi isinya bisa berubah seiring bertambahnya pemahaman.
---
