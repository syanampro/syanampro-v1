---
title: "pm2 restart succeeded, but the old code is still running"
category: "Tutorial"
publishedDate: 2026-12-25
status: "published"
title_en: "pm2 restart succeeded, but the old code is still running"
title_id: "pm2 restart berhasil, tapi kode lama masih jalan"
category_en: "Tutorial"
category_id: "Tutorial"
summary: "Setelah deploy, situs tidak berubah dan PM2 crash-loop dengan EADDRINUSE. Penyebabnya proses yatim yang memegang port. Cara menemukan dan memperbaikinya."
summary_en: "After a deploy the site did not change and PM2 kept crash-looping with EADDRINUSE. The cause was an orphaned process holding the port. How to find and fix it."
summary_id: "Setelah deploy, situs tidak berubah dan PM2 crash-loop dengan EADDRINUSE. Penyebabnya proses yatim yang memegang port. Cara menemukan dan memperbaikinya."
tags: ["pm2", "nodejs", "deploy", "linux"]
tags_en: ["pm2", "nodejs", "deploy", "linux"]
tags_id: ["pm2", "nodejs", "deploy", "linux"]
content_en: |
  A deploy looked fine: the build passed and `pm2 restart` printed a success table. But the site still showed the old version, and `pm2 list` showed a restart counter in the hundreds. This note is about that situation. It is based on one incident on my own server, so treat the cause as what I observed, not as a rule for every setup.

  ## The symptoms

  - The new build is on disk, but the browser still serves the old pages.
  - `pm2 list` shows the app as `online` one moment and `errored` the next, with a restart count that keeps growing.
  - The error log says `EADDRINUSE`: the port is already taken.

  ## What was happening

  The PM2 entry started the app with `npm start`. When I ran `pm2 restart`, PM2 stopped the `npm` wrapper, but the `node` process that `npm` had started kept running. In my case it stayed alive, kept holding the port, and went on serving the old build. PM2 then tried to start a new process, found the port busy, crashed, and tried again, over and over.

  The restart said nothing was wrong because, from PM2's point of view, it had restarted the process it knew about. The process actually serving requests was one it no longer tracked.

  ## Find the process that holds the port

  ```bash
  ss -ltnp | grep :3000        # who listens on the port (use your own port)
  ls -l /proc/<PID>/cwd        # which project folder that process runs from
  ```

  Check the working directory before you kill anything. On a server with several Node apps, many processes look alike, and killing the wrong one takes another site down.

  ## Fix it for good

  1. Stop the PM2 entry, then end the orphan: `pm2 delete <name>` and `kill <PID>`.
  2. Start the app from an ecosystem file that runs Node directly, not through `npm`:

  ```js
  // ecosystem.config.cjs
  module.exports = {
    apps: [{
      name: 'my-app',
      script: './dist/server/entry.mjs',   // or the framework's own binary
      exec_mode: 'fork',
      instances: 1,
      env: { NODE_ENV: 'production', PORT: 3000 },
    }],
  };
  ```

  3. Start it and save the process list: `pm2 start ecosystem.config.cjs`, then `pm2 save`.
  4. From now on, deploy with `pm2 startOrReload ecosystem.config.cjs --update-env`. PM2's docs describe this command as starting the app if it is not running and reloading it if it is.

  `script` should point at the program that actually serves requests. For a framework with its own binary, that means the binary in `node_modules`, with the start command in `args`. Check how your framework's output is meant to be run.

  ## Why running Node directly helps

  When PM2 starts Node itself, there is no wrapper in between. The process PM2 tracks is the process that holds the port, so stopping, restarting, and reloading all act on the right thing.

  ## A habit that catches this early

  After every deploy, confirm that the new version is really being served, not just that PM2 says `online`. A quick `curl` for something that changed in this release is enough. Also glance at the restart counter: a number that keeps climbing is a warning.

  ## Takeaway

  A green restart does not prove that your new code is running. Run Node directly under PM2, deploy with `startOrReload`, and verify the response after each deploy.

  > **Note:** This article was written with the help of AI (Claude), based on my own real experience with this problem on a server I run. The cause described is what I observed in my setup, so verify it in yours. I am still learning and will keep updating what I know. The notes on this site are part of that learning, so they may change as I learn more.
content_id: |
  Sebuah deploy tampak lancar: build berhasil dan `pm2 restart` menampilkan tabel sukses. Tetapi situs tetap menampilkan versi lama, dan `pm2 list` menunjukkan hitungan restart sampai ratusan. Catatan ini tentang situasi itu. Isinya berdasarkan satu kejadian di server saya sendiri, jadi anggap penyebabnya sebagai yang saya amati, bukan aturan untuk semua setup.

  ## Gejalanya

  - Build baru sudah ada di disk, tetapi browser masih menyajikan halaman lama.
  - `pm2 list` menunjukkan aplikasi `online` sesaat lalu `errored`, dengan hitungan restart yang terus naik.
  - Log error berisi `EADDRINUSE`: port sudah dipakai.

  ## Yang terjadi

  Entri PM2 menjalankan aplikasi dengan `npm start`. Saat saya menjalankan `pm2 restart`, PM2 menghentikan pembungkus `npm`, tetapi proses `node` yang dijalankan `npm` tetap hidup. Pada kasus saya, proses itu tetap memegang port dan terus melayani build lama. PM2 lalu mencoba memulai proses baru, menemukan port terpakai, crash, dan mencoba lagi, berulang-ulang.

  Restart tidak memberi tanda masalah karena dari sudut pandang PM2, ia sudah me-restart proses yang ia kenal. Proses yang sebenarnya melayani permintaan adalah proses yang tidak lagi ia lacak.

  ## Cari proses yang memegang port

  ```bash
  ss -ltnp | grep :3000        # siapa yang mendengarkan port (pakai port Anda)
  ls -l /proc/<PID>/cwd        # folder proyek tempat proses itu berjalan
  ```

  Periksa working directory sebelum mematikan apa pun. Di server dengan beberapa aplikasi Node, banyak proses tampak mirip, dan mematikan yang salah akan menjatuhkan situs lain.

  ## Perbaiki secara permanen

  1. Hentikan entri PM2, lalu akhiri proses yatimnya: `pm2 delete <nama>` dan `kill <PID>`.
  2. Jalankan aplikasi dari file ecosystem yang menjalankan Node langsung, bukan lewat `npm`:

  ```js
  // ecosystem.config.cjs
  module.exports = {
    apps: [{
      name: 'my-app',
      script: './dist/server/entry.mjs',   // atau binary milik framework
      exec_mode: 'fork',
      instances: 1,
      env: { NODE_ENV: 'production', PORT: 3000 },
    }],
  };
  ```

  3. Jalankan dan simpan daftar proses: `pm2 start ecosystem.config.cjs`, lalu `pm2 save`.
  4. Mulai sekarang, deploy dengan `pm2 startOrReload ecosystem.config.cjs --update-env`. Dokumentasi PM2 menggambarkan perintah ini sebagai memulai aplikasi bila belum berjalan dan me-reload bila sudah berjalan.

  `script` harus menunjuk ke program yang benar-benar melayani permintaan. Untuk framework yang punya binary sendiri, artinya binary di `node_modules`, dengan perintah start di `args`. Periksa cara output framework Anda seharusnya dijalankan.

  ## Kenapa menjalankan Node langsung membantu

  Saat PM2 menjalankan Node sendiri, tidak ada pembungkus di tengah. Proses yang dilacak PM2 adalah proses yang memegang port, jadi stop, restart, dan reload bekerja pada hal yang benar.

  ## Kebiasaan yang menangkap masalah ini lebih awal

  Setelah setiap deploy, pastikan versi baru benar-benar yang disajikan, bukan sekadar PM2 menulis `online`. Satu `curl` untuk sesuatu yang berubah di rilis ini sudah cukup. Lirik juga hitungan restart: angka yang terus naik adalah peringatan.

  ## Kesimpulan

  Restart yang hijau tidak membuktikan kode baru sedang berjalan. Jalankan Node langsung di bawah PM2, deploy dengan `startOrReload`, dan verifikasi responsnya setelah tiap deploy.

  > **Catatan:** Tulisan ini dibuat dengan bantuan AI (Claude), berdasarkan pengalaman nyata saya dengan masalah ini di server yang saya kelola. Penyebab yang dijelaskan adalah yang saya amati di setup saya, jadi periksa lagi di setup Anda. Saya juga masih terus belajar dan akan selalu memperbarui ilmu yang saya terapkan. Catatan di situs ini adalah bagian dari proses belajar saya, jadi isinya bisa berubah seiring bertambahnya pemahaman.
---
