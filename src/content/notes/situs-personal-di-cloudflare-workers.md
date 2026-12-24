---
title: "Hosting a personal site on Cloudflare Workers"
category: "Tutorial"
publishedDate: 2026-12-24
status: "published"
title_en: "Hosting a personal site on Cloudflare Workers"
title_id: "Hosting situs personal di Cloudflare Workers"
category_en: "Tutorial"
category_id: "Tutorial"
summary: "Cara memindahkan situs Astro ke Cloudflare Workers dengan domain sendiri, plus empat jebakan yang saya temui saat melakukannya."
summary_en: "How I moved an Astro site to Cloudflare Workers with a custom domain, plus four gotchas I hit along the way."
summary_id: "Cara memindahkan situs Astro ke Cloudflare Workers dengan domain sendiri, plus empat jebakan yang saya temui saat melakukannya."
tags: ["cloudflare", "workers", "astro", "hosting"]
tags_en: ["cloudflare", "workers", "astro", "hosting"]
tags_id: ["cloudflare", "workers", "astro", "hosting"]
content_en: |
  This site runs on Cloudflare Workers. I moved it from another host and changed its domain a few times along the way, so I have a good list of what works and what bites. This is the short version.

  ## Why Workers

  - **Static files are free and unlimited.** On the free plan, requests for static assets do not count against the Workers request limit.
  - **One tool does everything.** `wrangler` builds the upload, deploys it, and attaches your domain.
  - **HTTPS and DNS are handled for you.** When I attached a custom domain, Cloudflare created the DNS records itself, and HTTPS worked straight away.

  The limits change over time, so check the official pages before you rely on a number: [pricing](https://developers.cloudflare.com/workers/platform/pricing/) and [limits](https://developers.cloudflare.com/workers/platform/limits/). At the time of writing, the free plan allows 100,000 Worker requests per day, and a small D1 database is free up to a few GB.

  ## What you need

  - A domain whose **nameservers point to Cloudflare**. Custom domains only work for zones in your own Cloudflare account.
  - An Astro (or any static or server-rendered) project, and Node.js.

  ## The setup

  For Astro, add the Cloudflare adapter, build, and describe the deployment in `wrangler.jsonc`:

  ```jsonc
  {
    "name": "my-site",
    "main": "./dist/_worker.js/index.js",
    "compatibility_date": "2026-12-01",
    "compatibility_flags": ["nodejs_compat"],
    "assets": { "binding": "ASSETS", "directory": "./dist" },
    "routes": [{ "pattern": "example.com", "custom_domain": true }],
    "workers_dev": false,
    "preview_urls": false
  }
  ```

  Then deploy:

  ```sh
  npm run build && npx wrangler deploy
  ```

  `workers_dev: false` and `preview_urls: false` keep random `*.workers.dev` addresses from exposing your site.

  Security headers (HSTS, CSP, and so on) go in a plain `public/_headers` file, and they are served with your pages.

  ## Four gotchas I hit

  1. **Removing a domain from the config detaches it at once.** After I changed the domain, the old address started returning errors immediately. If people have the old link, plan a redirect first.
  2. **Your own device may say "site not found" for a while.** A brand new domain can be cached as "does not exist" for up to about half an hour. It worked everywhere else. Test with `curl --resolve example.com:443:<IP> https://example.com/` to bypass your local resolver.
  3. **Pages can look stale right after a deploy.** Cloudflare's edge may serve the previous HTML for a short time (`cf-cache-status: HIT`). Wait a minute, or add a throwaway query string to confirm the new version is live.
  4. **Every domain name is in the code, too.** Canonical URLs, the sitemap, `robots.txt`, and the social preview image all mentioned my old domain. Search your project for the old name after a move.

  ## Is it worth it?

  For a personal site, yes. It is fast, there is almost nothing to maintain, and the free plan comfortably covers a portfolio. I would reach for a bigger setup only when I need things a static site cannot do.

  > **Note:** This article was written with the help of AI (Claude), based on my own real experience moving and running this site. Limits and prices change, so verify them on Cloudflare's pages. I am still learning and will keep updating what I know. The notes on this site are part of that learning, so they may change as I learn more.
content_id: |
  Situs ini berjalan di Cloudflare Workers. Saya memindahkannya dari hosting lain dan beberapa kali mengganti domainnya, jadi saya punya daftar yang cukup jelas tentang apa yang berhasil dan apa yang menjebak. Ini versi ringkasnya.

  ## Kenapa Workers

  - **File statis gratis dan tanpa batas.** Di paket gratis, permintaan untuk aset statis tidak dihitung ke batas permintaan Workers.
  - **Satu alat untuk semuanya.** `wrangler` membangun unggahan, men-deploy, dan memasang domainmu.
  - **HTTPS dan DNS diurus otomatis.** Saat saya memasang domain sendiri, Cloudflare membuat catatan DNS sendiri, dan HTTPS langsung berfungsi.

  Batasannya berubah dari waktu ke waktu, jadi periksa halaman resminya sebelum mengandalkan satu angka: [harga](https://developers.cloudflare.com/workers/platform/pricing/) dan [batasan](https://developers.cloudflare.com/workers/platform/limits/). Saat tulisan ini dibuat, paket gratis mengizinkan 100.000 permintaan Worker per hari, dan database D1 kecil gratis sampai beberapa GB.

  ## Yang kamu butuhkan

  - Domain yang **nameserver-nya diarahkan ke Cloudflare**. Domain kustom hanya bisa dipasang untuk zona yang ada di akun Cloudflare-mu sendiri.
  - Proyek Astro (atau proyek statis atau server-render lain), dan Node.js.

  ## Pengaturannya

  Untuk Astro, tambahkan adapter Cloudflare, build, lalu jelaskan deploy-nya di `wrangler.jsonc`:

  ```jsonc
  {
    "name": "situs-saya",
    "main": "./dist/_worker.js/index.js",
    "compatibility_date": "2026-12-01",
    "compatibility_flags": ["nodejs_compat"],
    "assets": { "binding": "ASSETS", "directory": "./dist" },
    "routes": [{ "pattern": "contoh.com", "custom_domain": true }],
    "workers_dev": false,
    "preview_urls": false
  }
  ```

  Lalu deploy:

  ```sh
  npm run build && npx wrangler deploy
  ```

  `workers_dev: false` dan `preview_urls: false` mencegah alamat acak `*.workers.dev` membuka situsmu.

  Header keamanan (HSTS, CSP, dan lain-lain) cukup ditaruh di berkas `public/_headers`, dan ikut dilayani bersama halamanmu.

  ## Empat jebakan yang saya temui

  1. **Menghapus domain dari konfigurasi langsung melepasnya.** Setelah saya mengganti domain, alamat lama langsung menampilkan error. Kalau orang masih memegang tautan lama, siapkan pengalihan dulu.
  2. **Perangkatmu sendiri bisa bilang "situs tidak ditemukan" untuk sementara.** Domain yang baru dibuat bisa tersimpan di cache sebagai "tidak ada" sampai sekitar setengah jam. Di tempat lain situsnya sudah jalan. Uji dengan `curl --resolve contoh.com:443:<IP> https://contoh.com/` untuk melewati resolver lokalmu.
  3. **Halaman bisa tampak lama sesaat setelah deploy.** Edge Cloudflare mungkin masih menyajikan HTML sebelumnya sebentar (`cf-cache-status: HIT`). Tunggu semenit, atau tambahkan query string acak untuk memastikan versi baru sudah tayang.
  4. **Nama domain juga tertulis di dalam kode.** URL kanonikal, sitemap, `robots.txt`, dan gambar pratinjau media sosial semuanya masih menyebut domain lamaku. Setelah pindah, cari nama lama itu di seluruh proyek.

  ## Layak dicoba?

  Untuk situs personal, ya. Cepat, hampir tidak ada yang perlu dirawat, dan paket gratisnya cukup untuk portofolio. Saya baru akan memakai susunan yang lebih besar kalau butuh hal yang tidak bisa dilakukan situs statis.

  > **Catatan:** Tulisan ini dibuat dengan bantuan AI (Claude), berdasarkan pengalaman nyata saya memindahkan dan menjalankan situs ini. Batasan dan harga bisa berubah, jadi pastikan lagi di halaman Cloudflare. Saya juga masih terus belajar dan akan selalu memperbarui ilmu yang saya terapkan. Catatan di situs ini adalah bagian dari proses belajar saya, jadi isinya bisa berubah seiring bertambahnya pemahaman.
---
