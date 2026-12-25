---
title: "Moving uploads and backups to Cloudflare R2"
category: "Tutorial"
publishedDate: 2026-12-25
status: "published"
title_en: "Moving uploads and backups to Cloudflare R2"
title_id: "Memindahkan file upload dan backup ke Cloudflare R2"
category_en: "Tutorial"
category_id: "Tutorial"
summary: "Cara saya memindahkan file upload besar dan backup database ke Cloudflare R2 dengan rclone, termasuk error 403 yang sempat menghambat."
summary_en: "How I moved large uploads and database backups to Cloudflare R2 with rclone, including the 403 error that held me up."
summary_id: "Cara saya memindahkan file upload besar dan backup database ke Cloudflare R2 dengan rclone, termasuk error 403 yang sempat menghambat."
tags: ["cloudflare", "r2", "rclone", "backup"]
tags_en: ["cloudflare", "r2", "rclone", "backup"]
tags_id: ["cloudflare", "r2", "rclone", "backup"]
content_en: |
  I have used Cloudflare R2 for two jobs: moving a large pile of user-uploaded files off a server disk, and keeping daily database backups somewhere other than the server itself. This note covers what worked and the one error that cost me time. Bucket names, sizes, and schedules are left out on purpose, and the examples use placeholders.

  ## Why R2

  - **No egress fees.** Reading your files back out does not cost per gigabyte, which matters for backups you may need to restore.
  - **S3-compatible.** Tools that speak S3, such as `rclone`, the AWS SDKs, and Laravel's S3 disk, work with an endpoint change.
  - **Public buckets on your own domain.** Static assets can be served directly from a bucket through a custom domain.

  Prices and free allowances change, so check the official [R2 pricing page](https://developers.cloudflare.com/r2/pricing/) before you rely on a number.

  ## Set up rclone

  Create an API token in the Cloudflare dashboard (R2, then API tokens). You can scope a token to specific buckets with the Object Read & Write permission. Then add a remote to your `rclone` config:

  ```ini
  [r2]
  type = s3
  provider = Cloudflare
  access_key_id = YOUR_ACCESS_KEY_ID
  secret_access_key = YOUR_SECRET_ACCESS_KEY
  endpoint = https://ACCOUNT_ID.r2.cloudflarestorage.com
  acl = private
  ```

  Cloudflare's [rclone guide](https://developers.cloudflare.com/r2/examples/rclone/) recommends a recent `rclone` (1.59 or newer) and says that with object-level tokens you should also add `no_check_bucket = true`.

  ## The 403 that cost me time

  With a token scoped to a single bucket, every `rclone` operation failed with `403 AccessDenied`, even though the same keys worked from other tools.

  What I tried first, and what the docs say:

  1. **`no_check_bucket = true`.** This is the documented fix for object-level tokens. Try it first.
  2. **`list_version = 1`.** In my setup, switching `rclone` to the older `ListObjects` call fixed it. I did not find this setting in Cloudflare's docs, and I did not isolate whether it was the real cause or whether something else changed at the same time. Treat it as something to try if the documented fix does not help, not as a guaranteed cure.

  ```ini
  no_check_bucket = true
  list_version = 1
  ```

  A useful habit: run a small command with verbose output (`rclone lsf r2:my-bucket -vv`) and read which request is being denied, instead of guessing.

  ## Moving a large pile of uploads

  The goal was to move files off a server disk without downtime and without losing track of what was copied.

  - **Use `rclone copy`, not `move`.** Copy leaves the source untouched, so you can verify first and delete later.
  - **Rerun until nothing is left.** `copy` skips files that already match, so it is safe to stop and start again. A big transfer will be interrupted at some point, and rerunning the same command resumes it.
  - **Verify before you trust it.** Run `rclone check` on the source and the bucket, and read the summary for differences or errors.
  - **Fix permissions on the source first.** Some of my failed copies were not a network problem at all. A few files were unreadable to the user running `rclone`.
  - **Update the paths in your database.** The files are only useful once your app knows where they are now. I generated a manifest of old and new paths and used it to update the database, instead of guessing.

  In Laravel, the app side is a filesystem disk that points at R2 through the S3 driver, with the endpoint set to your R2 address. Uploads then go to the bucket instead of local storage.

  ## Daily database backups

  The pattern is small:

  1. Dump each database and compress it (`mysqldump ... | gzip`).
  2. Upload the files with `rclone copy` into a path that includes the server name and the date, so backups from several servers stay apart.
  3. Delete old backups after a retention period, using `rclone delete --min-age`.
  4. Run it from `cron`, and use a lock (`flock`) so a slow run cannot overlap with the next one.
  5. Write a log, and check it sometimes.

  A backup you have never restored is only a hope. Restore one now and then to a scratch database and confirm it opens.

  ## Keep it safe

  - Use a token scoped to the one bucket it needs, not an account-wide admin token.
  - Keep keys out of Git. Put them in the `rclone` config or a secrets manager, never in the repository.
  - Make backup buckets private. Only a bucket meant to serve public assets should have a public domain.

  ## Worth trying?

  Yes, if you want cheap storage you can read back freely, and you are comfortable with S3-style tooling. The only real surprise for me was the permission error above. Everything else was ordinary, which is what you want from backups.

  > **Note:** This article was written with the help of AI (Claude), based on my own real experience moving files and running backups on R2. Limits, prices, and settings change, so verify them on Cloudflare's pages. I am still learning and will keep updating what I know. The notes on this site are part of that learning, so they may change as I learn more.
content_id: |
  Saya memakai Cloudflare R2 untuk dua keperluan: memindahkan tumpukan besar file unggahan pengguna dari disk server, dan menyimpan backup database harian di tempat selain server itu sendiri. Catatan ini berisi yang berhasil dan satu error yang menyita waktu saya. Nama bucket, ukuran, dan jadwal sengaja tidak saya tulis, dan contohnya memakai placeholder.

  ## Kenapa R2

  - **Tanpa biaya egress.** Membaca kembali file tidak dikenai biaya per gigabyte, penting untuk backup yang mungkin perlu dipulihkan.
  - **Kompatibel S3.** Alat yang berbicara S3, seperti `rclone`, SDK AWS, dan disk S3 di Laravel, bisa dipakai dengan mengganti endpoint.
  - **Bucket publik di domain sendiri.** Aset statis bisa disajikan langsung dari bucket lewat custom domain.

  Harga dan kuota gratis bisa berubah, jadi cek [halaman harga R2](https://developers.cloudflare.com/r2/pricing/) sebelum mengandalkan angka tertentu.

  ## Menyiapkan rclone

  Buat API token di dashboard Cloudflare (R2, lalu API tokens). Token bisa dibatasi ke bucket tertentu dengan izin Object Read & Write. Lalu tambahkan remote di konfigurasi `rclone`:

  ```ini
  [r2]
  type = s3
  provider = Cloudflare
  access_key_id = ACCESS_KEY_ID_KAMU
  secret_access_key = SECRET_ACCESS_KEY_KAMU
  endpoint = https://ACCOUNT_ID.r2.cloudflarestorage.com
  acl = private
  ```

  [Panduan rclone](https://developers.cloudflare.com/r2/examples/rclone/) dari Cloudflare menyarankan `rclone` yang baru (1.59 ke atas) dan menyebut bahwa untuk token tingkat objek sebaiknya menambahkan `no_check_bucket = true`.

  ## Error 403 yang menyita waktu

  Dengan token yang dibatasi ke satu bucket, semua operasi `rclone` gagal dengan `403 AccessDenied`, padahal kunci yang sama berfungsi di alat lain.

  Yang saya coba, dan yang dikatakan dokumentasi:

  1. **`no_check_bucket = true`.** Ini perbaikan yang tertulis di dokumentasi untuk token tingkat objek. Coba ini lebih dulu.
  2. **`list_version = 1`.** Di setup saya, mengganti `rclone` ke pemanggilan `ListObjects` yang lebih lama memperbaikinya. Setelan ini tidak saya temukan di dokumentasi Cloudflare, dan saya tidak memisahkan apakah itu penyebab sebenarnya atau ada hal lain yang berubah bersamaan. Anggap ini sesuatu untuk dicoba kalau perbaikan resmi tidak membantu, bukan obat yang pasti manjur.

  ```ini
  no_check_bucket = true
  list_version = 1
  ```

  Kebiasaan yang berguna: jalankan perintah kecil dengan output rinci (`rclone lsf r2:my-bucket -vv`) dan baca permintaan mana yang ditolak, daripada menebak.

  ## Memindahkan tumpukan besar file upload

  Tujuannya memindahkan file dari disk server tanpa downtime dan tanpa kehilangan catatan apa yang sudah tersalin.

  - **Pakai `rclone copy`, bukan `move`.** Copy membiarkan sumber utuh, jadi Anda bisa memverifikasi dulu dan menghapus belakangan.
  - **Ulangi sampai tidak ada yang tersisa.** `copy` melewati file yang sudah sama, jadi aman dihentikan dan dijalankan lagi. Transfer besar pasti terputus suatu saat, dan menjalankan perintah yang sama akan melanjutkannya.
  - **Verifikasi sebelum percaya.** Jalankan `rclone check` pada sumber dan bucket, lalu baca ringkasannya untuk melihat selisih atau error.
  - **Perbaiki izin file di sumber lebih dulu.** Sebagian salinan yang gagal pada saya bukan masalah jaringan. Beberapa file tidak bisa dibaca oleh user yang menjalankan `rclone`.
  - **Perbarui path di database.** File baru berguna setelah aplikasi tahu lokasinya sekarang. Saya membuat manifest path lama dan baru lalu memakainya untuk memperbarui database, bukan menebak.

  Di Laravel, sisi aplikasinya berupa filesystem disk yang menunjuk ke R2 lewat driver S3 dengan endpoint alamat R2 Anda. Setelah itu unggahan masuk ke bucket, bukan ke penyimpanan lokal.

  ## Backup database harian

  Polanya kecil:

  1. Dump tiap database dan kompres (`mysqldump ... | gzip`).
  2. Unggah dengan `rclone copy` ke path yang memuat nama server dan tanggal, supaya backup dari beberapa server tidak tercampur.
  3. Hapus backup lama setelah masa retensi, dengan `rclone delete --min-age`.
  4. Jalankan dari `cron`, dan pakai kunci (`flock`) agar proses yang lambat tidak tumpang tindih dengan proses berikutnya.
  5. Tulis log, dan sesekali periksa.

  Backup yang tidak pernah dipulihkan baru sebatas harapan. Pulihkan satu sesekali ke database percobaan dan pastikan bisa dibuka.

  ## Tetap aman

  - Pakai token yang dibatasi ke bucket yang dibutuhkan saja, bukan token admin seluruh akun.
  - Jauhkan kunci dari Git. Simpan di konfigurasi `rclone` atau pengelola rahasia, jangan di repositori.
  - Jadikan bucket backup privat. Hanya bucket untuk aset publik yang boleh punya domain publik.

  ## Layak dicoba?

  Ya, kalau Anda ingin penyimpanan murah yang bisa dibaca kembali dengan bebas dan nyaman dengan alat ala S3. Satu-satunya kejutan bagi saya adalah error izin di atas. Sisanya biasa saja, dan itu justru yang diharapkan dari backup.

  > **Catatan:** Tulisan ini dibuat dengan bantuan AI (Claude), berdasarkan pengalaman nyata saya memindahkan file dan menjalankan backup di R2. Batasan, harga, dan setelan bisa berubah, jadi pastikan lagi di halaman Cloudflare. Saya juga masih terus belajar dan akan selalu memperbarui ilmu yang saya terapkan. Catatan di situs ini adalah bagian dari proses belajar saya, jadi isinya bisa berubah seiring bertambahnya pemahaman.
---
