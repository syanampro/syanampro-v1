---
title: "Syncing two phones without running a server"
category: "Opini"
publishedDate: 2026-12-25
status: "published"
title_en: "Syncing two phones without running a server"
title_id: "Menyinkronkan dua HP tanpa menjalankan server"
category_en: "Opini"
category_id: "Opini"
summary: "Backup bukan sinkronisasi. Cara saya merancang sinkron dua HP untuk aplikasi pribadi local-first: snapshot terenkripsi di drive sendiri, tanpa backend."
summary_en: "A backup is not sync. How I designed two-phone sync for a personal local-first app: an encrypted snapshot in my own drive, with no backend."
summary_id: "Backup bukan sinkronisasi. Cara saya merancang sinkron dua HP untuk aplikasi pribadi local-first: snapshot terenkripsi di drive sendiri, tanpa backend."
tags: ["local-first", "sync", "mobile", "desain"]
tags_en: ["local-first", "sync", "mobile", "design"]
tags_id: ["local-first", "sync", "mobile", "desain"]
content_en: |
  I have a personal app that keeps all its data on the phone, in a local database. When I started using two phones, I needed the data to follow me. The obvious answer was a server. I decided against it. This note explains the design I chose and, more importantly, the reasons and the limits. It is a design opinion about one specific situation, not a general recipe.

  ## A backup is not sync

  A backup copies your data somewhere safe so you can restore it later. Sync keeps two live copies agreeing with each other while both keep changing. They look similar, but sync has to answer questions a backup never faces: which version wins, what happens to deleted items, and what happens when both phones changed the same thing.

  ## The situation that made it simple

  I use the two phones **one at a time**, one active and the other waiting. That removes the hardest case, two devices editing at the same moment. It means I can accept a simple merge rule instead of building something heavy. If your situation is different, for example several people editing together, this design is not enough.

  ## The design

  - **No backend.** The app does not talk to a server I run. I did not want to host, secure, and maintain one for a personal tool.
  - **A snapshot file in my own cloud drive.** The app writes one file into a folder in my existing drive account. On Android, the Storage Access Framework lets the app receive permission for a single folder, without the app implementing the drive's own sign-in.
  - **Encrypted before it leaves the phone.** The drive only ever holds an opaque blob. The key stays on the device in the system's secure storage, not in the synced file, and I keep a recovery copy offline.
  - **Merge, not overwrite.** Pressing sync downloads the other phone's snapshot, merges it with the local data, and uploads the result.

  The account is mine, the file is unreadable to the drive, and there is nothing for me to run.

  ## The merge rules

  - **Last write wins, per row.** Each record carries an update time. When both copies have the same record, the newer one is kept. This is simple and good enough when only one phone is active at a time.
  - **Deletes need tombstones.** If phone A deletes a record and phone B still has it, a merge will bring it back, because B has a row and A has nothing. The fix is to record the deletion itself as a small "this was deleted" entry that travels with the data. I learned this from a real bug: a deleted record kept coming back until I added tombstones.
  - **Random IDs for new records.** Two phones creating rows offline should not collide on an ID.
  - **Natural keys for built-in defaults.** If both phones create the same default category on first run, you get duplicates. A uniqueness rule on the name, with an insert that ignores repeats, stopped that.

  ## Small interface details that mattered

  The sync metadata records which device uploaded last. The home screen shows something like "last synced at 10:42, from the other phone". That one line answers the question I would otherwise worry about: which phone has the newest data right now?

  ## What this design gives up

  - **Simultaneous edits can lose changes.** With last-write-wins, if both phones edit the same record before syncing, one edit disappears. I accept that because of how I use them.
  - **Clocks matter.** Update times come from each phone's clock. A phone with a wrong clock can win merges it should not.
  - **Whole-file sync.** Uploading a full snapshot is fine for a personal app's data size. It would not suit large or fast-growing data.
  - **No real-time updates.** Sync happens when I ask for it.

  ## When I would choose a server instead

  If several people edit the same data, if I needed changes to appear instantly, or if the data became large, I would build a proper backend and a real conflict strategy. The design here fits because the problem is small and narrow, not because servers are bad.

  ## Takeaway

  Start by describing how you actually use your devices. For one person on two phones, one at a time, an encrypted snapshot, per-row last-write-wins, and tombstones were enough, with nothing to host.

  > **Note:** This article was written with the help of AI (Claude), based on my own real experience building and using this sync design. It describes one design for one situation, not a general recommendation. I am still learning and will keep updating what I know. The notes on this site are part of that learning, so they may change as I learn more.
content_id: |
  Saya punya aplikasi pribadi yang menyimpan seluruh datanya di HP, dalam database lokal. Ketika mulai memakai dua HP, saya butuh data ikut berpindah. Jawaban yang paling jelas adalah server. Saya memutuskan tidak memakainya. Catatan ini menjelaskan rancangan yang saya pilih dan, yang lebih penting, alasan serta batasannya. Ini pendapat desain untuk satu situasi tertentu, bukan resep umum.

  ## Backup bukan sinkronisasi

  Backup menyalin data ke tempat aman supaya bisa dipulihkan nanti. Sinkronisasi menjaga dua salinan yang hidup tetap sepakat saat keduanya terus berubah. Keduanya tampak mirip, tetapi sinkronisasi harus menjawab pertanyaan yang tidak pernah dihadapi backup: versi mana yang menang, bagaimana nasib item yang dihapus, dan apa yang terjadi kalau kedua HP mengubah hal yang sama.

  ## Situasi yang membuatnya sederhana

  Saya memakai kedua HP **satu per satu**, satu aktif dan yang lain menunggu. Itu menghilangkan kasus tersulit, yaitu dua perangkat mengedit pada saat yang sama. Artinya saya boleh memakai aturan penggabungan yang sederhana, bukan membangun sesuatu yang berat. Kalau situasi Anda berbeda, misalnya beberapa orang mengedit bersamaan, rancangan ini tidak cukup.

  ## Rancangannya

  - **Tanpa backend.** Aplikasi tidak bicara dengan server yang saya jalankan. Saya tidak mau menyewa, mengamankan, dan merawat satu server untuk alat pribadi.
  - **Satu file snapshot di drive saya sendiri.** Aplikasi menulis satu file ke folder di akun drive yang sudah saya punya. Di Android, Storage Access Framework memungkinkan aplikasi menerima izin untuk satu folder, tanpa aplikasi membuat sendiri proses login drive.
  - **Dienkripsi sebelum keluar dari HP.** Drive hanya pernah menyimpan blob yang tidak terbaca. Kuncinya tetap di perangkat dalam penyimpanan aman sistem, bukan di file yang disinkronkan, dan saya menyimpan salinan pemulihan secara offline.
  - **Gabung, bukan timpa.** Menekan sinkron akan mengunduh snapshot dari HP lain, menggabungkannya dengan data lokal, lalu mengunggah hasilnya.

  Akunnya milik saya, file itu tidak terbaca oleh drive, dan tidak ada yang harus saya jalankan.

  ## Aturan penggabungan

  - **Tulisan terakhir menang, per baris.** Setiap catatan membawa waktu pembaruan. Bila kedua salinan punya catatan yang sama, yang lebih baru dipertahankan. Sederhana dan cukup selama hanya satu HP yang aktif.
  - **Penghapusan butuh tombstone.** Kalau HP A menghapus sebuah catatan dan HP B masih memilikinya, penggabungan akan memunculkannya lagi, karena B punya baris dan A tidak punya apa-apa. Solusinya adalah mencatat penghapusan itu sendiri sebagai entri kecil "ini sudah dihapus" yang ikut berpindah bersama data. Saya mempelajarinya dari bug nyata: catatan yang sudah dihapus terus muncul kembali sampai saya menambahkan tombstone.
  - **ID acak untuk catatan baru.** Dua HP yang membuat baris saat offline tidak boleh bertabrakan di ID.
  - **Kunci alami untuk data bawaan.** Kalau kedua HP membuat kategori bawaan yang sama saat pertama kali jalan, hasilnya duplikat. Aturan keunikan pada nama, dengan insert yang mengabaikan pengulangan, menghentikannya.

  ## Detail antarmuka kecil yang berarti

  Metadata sinkron mencatat perangkat mana yang terakhir mengunggah. Layar beranda menampilkan sesuatu seperti "terakhir sinkron pukul 10.42, dari HP lain". Satu baris itu menjawab pertanyaan yang kalau tidak akan membuat saya ragu: HP mana yang datanya paling baru sekarang?

  ## Yang dikorbankan rancangan ini

  - **Edit bersamaan bisa menghilangkan perubahan.** Dengan tulisan-terakhir-menang, jika kedua HP mengedit catatan yang sama sebelum sinkron, satu edit akan hilang. Saya menerimanya karena cara saya memakai kedua HP.
  - **Jam perangkat berpengaruh.** Waktu pembaruan berasal dari jam masing-masing HP. HP dengan jam yang salah bisa memenangkan penggabungan yang seharusnya tidak dimenangkannya.
  - **Sinkron seluruh file.** Mengunggah snapshot penuh tidak masalah untuk ukuran data aplikasi pribadi. Ini tidak cocok untuk data besar atau yang cepat tumbuh.
  - **Tidak real-time.** Sinkron terjadi saat saya memintanya.

  ## Kapan saya memilih server

  Kalau beberapa orang mengedit data yang sama, kalau perubahan harus muncul seketika, atau kalau datanya membesar, saya akan membangun backend yang benar dengan strategi konflik yang sungguhan. Rancangan ini cocok karena masalahnya kecil dan sempit, bukan karena server itu buruk.

  ## Kesimpulan

  Mulailah dengan menggambarkan bagaimana Anda sebenarnya memakai perangkat. Untuk satu orang dengan dua HP yang dipakai bergantian, snapshot terenkripsi, tulisan-terakhir-menang per baris, dan tombstone sudah cukup, tanpa ada yang perlu di-hosting.

  > **Catatan:** Tulisan ini dibuat dengan bantuan AI (Claude), berdasarkan pengalaman nyata saya membangun dan memakai rancangan sinkron ini. Isinya menggambarkan satu rancangan untuk satu situasi, bukan rekomendasi umum. Saya juga masih terus belajar dan akan selalu memperbarui ilmu yang saya terapkan. Catatan di situs ini adalah bagian dari proses belajar saya, jadi isinya bisa berubah seiring bertambahnya pemahaman.
---
