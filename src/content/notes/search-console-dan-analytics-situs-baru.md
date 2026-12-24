---
title: "Search Console and Analytics for a new site"
category: "Tutorial"
publishedDate: 2026-12-24
status: "published"
title_en: "Search Console and Analytics for a new site"
title_id: "Search Console dan Analytics untuk situs baru"
category_en: "Tutorial"
category_id: "Tutorial"
summary: "Cara saya memverifikasi domain baru di Google Search Console, mengirim sitemap, memasang Analytics, dan menulis halaman privasi yang jujur."
summary_en: "How I verified a new domain in Google Search Console, submitted a sitemap, added Analytics, and wrote an honest privacy page."
summary_id: "Cara saya memverifikasi domain baru di Google Search Console, mengirim sitemap, memasang Analytics, dan menulis halaman privasi yang jujur."
tags: ["seo","analytics","google"]
tags_en: ["seo","analytics","google"]
tags_id: ["seo","analytics","google"]
content_en: |
  A new site is invisible until Google knows it exists, and you cannot improve what you do not measure. This is the short setup I used for this site.

  ## Search Console

  1. Add a **Domain property** (not a URL prefix). It covers `www`, subdomains, and both `http` and `https` in one place.
  2. Google gives you a `TXT` record. Add it in your DNS provider: type `TXT`, name `@` (the root), and paste the value. If your DNS is on Cloudflare, it is under **DNS, Records**.
  3. Click verify. It worked within minutes for me, but DNS can take longer.
  4. Open **Sitemaps** and submit your sitemap URL. Mine is `sitemap-index.xml`, which lists the other sitemaps.

  Reports fill in slowly. Expect to wait days before pages and search queries appear, and do not panic if the first view is empty.

  ## Analytics

  Create a GA4 property and a **web data stream**. You get a Measurement ID that starts with `G-`. Put Google's tag in the `<head>` of your layout so it loads on every page.

  Two settings worth checking:

  - **Data retention** (Admin, Data collection and modification, Data retention): event data defaults to 2 months. Standard properties can raise it to 14 months. I left mine at 2 months because I only look at recent trends.
  - **Detailed device and location data** is on by default in many regions. That means city-level location and detailed device information, so say so in your privacy page.

  ## If you set a Content Security Policy

  A strict CSP blocks Google's script and the requests it sends. Allow the tag domain in `script-src` and the analytics domains in `img-src` (or `connect-src`, depending on how the tag sends data). Test in the browser console for blocked requests after you add it.

  ## The privacy page

  Because the site uses Analytics, I wrote a short privacy page. It says in plain words what is collected, what is stored on the device (analytics cookies and a theme setting), who else handles the data (the host and Google), how long it is kept, and how to opt out. Write what your site actually does. Do not copy a generic template that claims things you do not do.

  ## Checklist

  1. Domain property verified with a TXT record.
  2. Sitemap submitted.
  3. Analytics tag on every page.
  4. Retention and location settings checked.
  5. CSP allows the tag, if you use one.
  6. Privacy page that matches reality.

  > **Note:** This article was written with the help of AI (Claude), based on my own real experience. Google changes the names of menu items often, so yours may look slightly different. This is not legal advice. I am still learning and will keep updating what I know. The notes on this site are part of that learning, so they may change as I learn more.
content_id: |
  Situs baru tidak terlihat sampai Google tahu ia ada, dan kamu tidak bisa memperbaiki apa yang tidak kamu ukur. Ini penyiapan singkat yang saya pakai untuk situs ini.

  ## Search Console

  1. Tambahkan **properti Domain** (bukan awalan URL). Ini mencakup `www`, subdomain, serta `http` dan `https` sekaligus.
  2. Google memberi sebuah catatan `TXT`. Tambahkan di penyedia DNS-mu: tipe `TXT`, nama `@` (root), lalu tempel nilainya. Kalau DNS-mu di Cloudflare, letaknya di **DNS, Records**.
  3. Klik verifikasi. Pada saya berhasil dalam beberapa menit, tetapi DNS kadang lebih lama.
  4. Buka **Sitemaps** dan kirim URL sitemap. Punya saya `sitemap-index.xml`, yang memuat daftar sitemap lainnya.

  Laporan terisi pelan-pelan. Tunggu beberapa hari sampai halaman dan kueri pencarian muncul, dan jangan panik kalau tampilan pertama masih kosong.

  ## Analytics

  Buat properti GA4 dan sebuah **aliran data web**. Kamu mendapat Measurement ID berawalan `G-`. Pasang tag Google di `<head>` layout supaya termuat di semua halaman.

  Dua pengaturan yang perlu dicek:

  - **Retensi data** (Admin, Pengumpulan dan modifikasi data, Retensi data): data peristiwa bawaannya 2 bulan. Properti standar bisa menaikkannya sampai 14 bulan. Punya saya tetap 2 bulan karena saya hanya melihat tren terbaru.
  - **Data lokasi dan perangkat terperinci** aktif secara bawaan di banyak wilayah. Artinya lokasi sampai tingkat kota dan detail perangkat ikut tercatat, jadi tulis itu di halaman privasimu.

  ## Kalau kamu memasang Content Security Policy

  CSP yang ketat memblokir skrip Google dan permintaan yang dikirimnya. Izinkan domain tag di `script-src` dan domain analytics di `img-src` (atau `connect-src`, tergantung cara tag mengirim data). Setelah menambahkannya, cek konsol browser untuk permintaan yang terblokir.

  ## Halaman privasi

  Karena situs memakai Analytics, saya menulis halaman privasi singkat. Isinya menjelaskan dengan bahasa biasa apa yang dikumpulkan, apa yang tersimpan di perangkat (cookie analitik dan pengaturan tema), siapa lagi yang menangani data (hosting dan Google), berapa lama disimpan, dan cara menolaknya. Tulis apa yang benar-benar dilakukan situsmu. Jangan menyalin templat generik yang mengklaim hal-hal yang tidak kamu lakukan.

  ## Daftar periksa

  1. Properti Domain terverifikasi dengan catatan TXT.
  2. Sitemap terkirim.
  3. Tag Analytics ada di semua halaman.
  4. Retensi dan pengaturan lokasi sudah dicek.
  5. CSP mengizinkan tag, kalau kamu memakainya.
  6. Halaman privasi sesuai kenyataan.

  > **Catatan:** Tulisan ini dibuat dengan bantuan AI (Claude), berdasarkan pengalaman nyata saya. Google sering mengganti nama menu, jadi tampilanmu bisa sedikit berbeda. Ini bukan nasihat hukum. Saya juga masih terus belajar dan akan selalu memperbarui ilmu yang saya terapkan. Catatan di situs ini adalah bagian dari proses belajar saya, jadi isinya bisa berubah seiring bertambahnya pemahaman.
---
