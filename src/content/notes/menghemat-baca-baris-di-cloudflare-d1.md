---
title: "Saving rows read on Cloudflare D1"
category: "Tutorial"
publishedDate: 2026-12-25
status: "published"
title_en: "Saving rows read on Cloudflare D1"
title_id: "Menghemat baca baris di Cloudflare D1"
category_en: "Tutorial"
category_id: "Tutorial"
summary: "Kuota baca harian D1 habis dan aplikasi berhenti. Cara saya mengukur, menemukan query yang boros, lalu memangkasnya dengan index, tabel rekap, dan cache."
summary_en: "I ran out of D1's daily read allowance and the app stopped. How I measured, found the wasteful queries, and cut them with indexes, a summary table, and caching."
summary_id: "Kuota baca harian D1 habis dan aplikasi berhenti. Cara saya mengukur, menemukan query yang boros, lalu memangkasnya dengan index, tabel rekap, dan cache."
tags: ["cloudflare", "d1", "sqlite", "performance"]
tags_en: ["cloudflare", "d1", "sqlite", "performance"]
tags_id: ["cloudflare", "d1", "sqlite", "performance"]
content_en: |
  I built a small web app for a residential community on Cloudflare Workers and D1. One day it stopped working: logins failed and the Worker returned errors. The cause was not traffic. A single heavy query had used up the day's free read allowance. This note is about how I found it and what I changed. The app's data is private, so the examples are generic.

  ## What D1 counts

  D1 bills by **rows read**, meaning how many rows a query scans, not how many it returns. A query that returns three rows can still read thousands if it has to scan a table to find them. Per Cloudflare's [pricing page](https://developers.cloudflare.com/d1/platform/pricing/), the Workers Free plan allows 5 million rows read and 100,000 rows written per day.

  The limit is enforced. According to Cloudflare's [changelog](https://developers.cloudflare.com/changelog/post/2026-09-01-d1-free-tier-limit-enforcement/), from September 2026 queries on the free plan fail once the daily allowance is exceeded. The allowance resets at 00:00 UTC, which is 07:00 in Western Indonesian Time. Check the pricing page again before relying on these numbers, because they can change.

  ## Step 1: measure instead of guessing

  Every D1 query result carries a `meta` object with `rows_read` and `rows_written`. Print it while developing:

  ```js
  const res = await env.DB.prepare(sql).bind(...args).all();
  console.log(res.meta.rows_read, sql.slice(0, 60));
  ```

  Run each page or endpoint once with realistic data and write down the number. The surprise is usually one query, not many. In mine, a yearly summary read tens of thousands of rows for a single request.

  ## Step 2: find the pattern behind the big numbers

  The expensive queries had three things in common:

  - **A filter with no index.** `WHERE household_id = ?` on an unindexed column scans the whole table. Cloudflare's docs confirm that an index reduces rows read.
  - **Generated combinations.** I built a report by joining every household with every month, then looking up payments. That created tens of thousands of rows before a single payment was checked. Start from the rows that actually exist, such as recorded payments, and count those.
  - **Recomputing the same answer on every request.** A summary that changes a few times a day was being rebuilt from raw rows on each page load.

  ## Step 3: three fixes that worked

  1. **Add indexes on the columns you filter and join by.** This is the cheapest fix and usually the biggest. D1 is SQLite underneath, so `EXPLAIN QUERY PLAN` usually shows whether an index is used, but the number in `meta.rows_read` is the check I trust.
  2. **Keep a small summary table.** Instead of summing raw rows per request, maintain a table of totals that is updated when a payment is written, using a trigger. Reading a handful of summary rows is far cheaper than scanning the history.
  3. **Cache finished reports.** For a report that is expensive and rarely changes, store the result and rebuild it only when the underlying data changes.

  In my own test with realistic data for a whole community, a public lookup page went from millions of rows read to under a thousand after adding the right index. The yearly summary dropped from tens of thousands of rows to under ten thousand. These figures come from my test setup, so measure your own app rather than copying mine.

  ## Gotchas I hit with triggers

  These are my observations, not documented rules, so verify them on your side:

  - `meta.changes` can include the writes made by a trigger. If you use it to confirm that one row was written, the count may be higher than you expect. Using `RETURNING` to see what was actually inserted was more reliable for me.
  - An outer `INSERT OR IGNORE` overrides a conflict clause inside a trigger, as SQLite defines it. If a trigger relies on `ON CONFLICT`, check that the outer statement does not change its behavior.

  ## A safe order for changing production

  1. Take a backup first.
  2. Apply the schema change (indexes, summary table, triggers) before deploying code that depends on it.
  3. Backfill the summary table once from existing data and compare its totals with the old calculation.
  4. Deploy, then watch `rows_read` on the busy endpoints.

  If the allowance is already used up, writes may be blocked as well, so wait for the reset before applying changes.

  ## Takeaway

  Treat rows read like a budget. Measure each endpoint once, fix the one or two queries that dominate, and keep the numbers in your head when you design a report. A free plan is generous for a small app, but only if no query scans the whole table on every visit.

  > **Note:** This article was written with the help of AI (Claude), based on my own real experience hitting this limit and fixing it. Limits, prices, and behavior change, so verify them on Cloudflare's pages. I am still learning and will keep updating what I know. The notes on this site are part of that learning, so they may change as I learn more.
content_id: |
  Saya membuat aplikasi web kecil untuk lingkungan warga di Cloudflare Workers dan D1. Suatu hari aplikasinya berhenti: login gagal dan Worker mengembalikan error. Penyebabnya bukan lonjakan pengunjung. Satu query berat menghabiskan kuota baca gratis hari itu. Catatan ini tentang cara saya menemukannya dan apa yang saya ubah. Data aplikasinya bersifat pribadi, jadi contoh di sini dibuat umum.

  ## Apa yang dihitung D1

  D1 menghitung **rows read**, yaitu berapa baris yang dipindai query, bukan berapa baris yang dikembalikan. Query yang mengembalikan tiga baris tetap bisa membaca ribuan baris kalau harus memindai satu tabel untuk menemukannya. Menurut [halaman harga](https://developers.cloudflare.com/d1/platform/pricing/) Cloudflare, paket Workers Free membolehkan 5 juta baris dibaca dan 100.000 baris ditulis per hari.

  Batas itu benar-benar ditegakkan. Menurut [changelog](https://developers.cloudflare.com/changelog/post/2026-09-01-d1-free-tier-limit-enforcement/) Cloudflare, mulai September 2026 query di paket gratis akan gagal begitu kuota harian terlampaui. Kuota di-reset pukul 00:00 UTC, yaitu 07:00 WIB. Cek lagi halaman harga sebelum mengandalkan angka-angka ini, karena bisa berubah.

  ## Langkah 1: ukur, jangan menebak

  Setiap hasil query D1 membawa objek `meta` berisi `rows_read` dan `rows_written`. Cetak saat mengembangkan:

  ```js
  const res = await env.DB.prepare(sql).bind(...args).all();
  console.log(res.meta.rows_read, sql.slice(0, 60));
  ```

  Jalankan tiap halaman atau endpoint sekali dengan data yang realistis dan catat angkanya. Kejutannya biasanya satu query, bukan banyak. Pada saya, ringkasan tahunan membaca puluhan ribu baris untuk satu permintaan.

  ## Langkah 2: cari pola di balik angka besar

  Query yang boros punya tiga kesamaan:

  - **Filter tanpa index.** `WHERE household_id = ?` pada kolom tanpa index memindai seluruh tabel. Dokumentasi Cloudflare menegaskan bahwa index mengurangi rows read.
  - **Kombinasi yang dibangkitkan.** Saya membuat laporan dengan menggabungkan setiap keluarga dengan setiap bulan, lalu mencari pembayarannya. Itu menghasilkan puluhan ribu baris sebelum satu pembayaran pun dicek. Mulailah dari baris yang benar-benar ada, seperti pembayaran yang tercatat, lalu hitung dari situ.
  - **Menghitung ulang jawaban yang sama di setiap permintaan.** Ringkasan yang berubah beberapa kali sehari dibangun ulang dari baris mentah setiap halaman dibuka.

  ## Langkah 3: tiga perbaikan yang berhasil

  1. **Tambahkan index pada kolom yang dipakai untuk filter dan join.** Ini perbaikan termurah dan biasanya paling besar. D1 berbasis SQLite, jadi `EXPLAIN QUERY PLAN` biasanya menunjukkan apakah index dipakai, tetapi angka `meta.rows_read` adalah pemeriksaan yang paling saya percaya.
  2. **Simpan tabel rekap kecil.** Daripada menjumlahkan baris mentah di setiap permintaan, rawat tabel total yang diperbarui saat pembayaran ditulis, memakai trigger. Membaca beberapa baris rekap jauh lebih murah daripada memindai seluruh riwayat.
  3. **Cache laporan yang sudah jadi.** Untuk laporan yang mahal dan jarang berubah, simpan hasilnya dan bangun ulang hanya saat data dasarnya berubah.

  Dalam pengujian saya dengan data realistis satu lingkungan penuh, halaman cek publik turun dari jutaan baris dibaca menjadi di bawah seribu setelah index yang tepat dipasang. Ringkasan tahunan turun dari puluhan ribu baris menjadi di bawah sepuluh ribu. Angka ini berasal dari pengujian saya, jadi ukur aplikasi Anda sendiri, jangan menyalin angka saya.

  ## Jebakan trigger yang saya temui

  Ini pengamatan saya, bukan aturan resmi, jadi periksa sendiri:

  - `meta.changes` bisa ikut menghitung tulisan yang dilakukan trigger. Kalau Anda memakainya untuk memastikan satu baris tertulis, angkanya bisa lebih besar dari perkiraan. Memakai `RETURNING` untuk melihat apa yang benar-benar dimasukkan lebih bisa diandalkan pada saya.
  - `INSERT OR IGNORE` di luar menimpa klausa konflik di dalam trigger, sesuai definisi SQLite. Kalau trigger bergantung pada `ON CONFLICT`, pastikan pernyataan luarnya tidak mengubah perilakunya.

  ## Urutan aman mengubah produksi

  1. Buat backup dulu.
  2. Terapkan perubahan skema (index, tabel rekap, trigger) sebelum men-deploy kode yang bergantung padanya.
  3. Isi tabel rekap sekali dari data yang ada, lalu bandingkan totalnya dengan perhitungan lama.
  4. Deploy, lalu pantau `rows_read` pada endpoint yang ramai.

  Kalau kuota sudah habis, tulisan pun bisa ikut terblokir, jadi tunggu reset sebelum menerapkan perubahan.

  ## Kesimpulan

  Perlakukan rows read seperti anggaran. Ukur tiap endpoint sekali, perbaiki satu atau dua query yang mendominasi, dan ingat angkanya saat merancang laporan. Paket gratis cukup longgar untuk aplikasi kecil, selama tidak ada query yang memindai seluruh tabel di setiap kunjungan.

  > **Catatan:** Tulisan ini dibuat dengan bantuan AI (Claude), berdasarkan pengalaman nyata saya mengalami batas ini dan memperbaikinya. Batasan, harga, dan perilaku bisa berubah, jadi pastikan lagi di halaman Cloudflare. Saya juga masih terus belajar dan akan selalu memperbarui ilmu yang saya terapkan. Catatan di situs ini adalah bagian dari proses belajar saya, jadi isinya bisa berubah seiring bertambahnya pemahaman.
---
