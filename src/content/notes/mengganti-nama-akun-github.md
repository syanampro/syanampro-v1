---
title: "Renaming your GitHub account without the mess"
category: "Tutorial"
publishedDate: 2026-12-24
status: "published"
title_en: "Renaming your GitHub account without the mess"
title_id: "Mengganti nama akun GitHub tanpa kekacauan"
category_en: "Tutorial"
category_id: "Tutorial"
summary: "Langkah mengganti nama akun GitHub, memperbaiki remote git di setiap perangkat, dan menghubungkan ulang email commit."
summary_en: "Steps to rename a GitHub account, fix git remotes on every device, and reconnect your commit email."
summary_id: "Langkah mengganti nama akun GitHub, memperbaiki remote git di setiap perangkat, dan menghubungkan ulang email commit."
tags: ["github","git","workflow"]
tags_en: ["github","git","workflow"]
tags_id: ["github","git","workflow"]
content_en: |
  I recently changed my GitHub username so it matches the name I use everywhere else. The rename itself takes a minute. The cleanup afterwards is where people get stuck, so here is the order that worked for me.

  ## 1. Free the name you want

  You cannot take a username that another account holds, even an empty one you own. I owned both names, so I renamed the empty account out of the way first, then renamed the other account to the freed name. If the target name belongs to someone else, you have to pick a different one.

  ## 2. Rename

  Go to **Settings, Account, Change username** and confirm. GitHub warns you about what changes. The important parts:

  - Links to your repositories and your profile page under the old name redirect for a while.
  - Git remotes using the old name keep working through the same redirect, **until someone registers the old name**. After that, they break.
  - Anything that hard-codes the old name (Actions workflows, badges, package manifests, documentation) is not rewritten for you.

  ## 3. Update the remote on every device

  Do not rely on the redirect. In each local repository:

  ```sh
  git remote -v
  git remote set-url origin https://github.com/NEW-NAME/REPO.git
  git fetch
  ```

  If you have many repositories, loop over them and print the result so you can see which ones changed. Repeat on every laptop and server that has a clone.

  ## 4. Reconnect your email

  Commits are linked to a profile by email address. If you deleted an old account that used the same email, GitHub may keep the address reserved for a short while. In my case adding it to the new account was refused at first and worked later without me changing anything. Add it under **Settings, Emails**, verify it from the message GitHub sends, and check your spam folder if it does not arrive.

  Commits you made earlier stay linked to whatever account they were linked to at the time. New commits connect to the new profile once the email is verified. Do not rewrite history just to change authors.

  ## 5. Search for the old name

  Look for it in README files, `package.json`, deployment configs, and any link on your website:

  ```sh
  grep -rIn "old-name" . --exclude-dir=node_modules --exclude-dir=.git
  ```

  ## Checklist

  1. Free the target name.
  2. Rename the account.
  3. Fix `origin` in every clone, on every device.
  4. Verify the email on the new account.
  5. Search your projects and website for the old name.

  > **Note:** This article was written with the help of AI (Claude), based on my own real experience. Steps follow GitHub's behaviour as I saw it; check GitHub's current documentation before renaming an important account. I am still learning and will keep updating what I know. The notes on this site are part of that learning, so they may change as I learn more.
content_id: |
  Belum lama ini saya mengganti username GitHub supaya sama dengan nama yang saya pakai di mana-mana. Penggantian namanya hanya semenit. Yang bikin orang tersangkut adalah pembersihan sesudahnya, jadi inilah urutan yang berhasil untuk saya.

  ## 1. Kosongkan nama yang diinginkan

  Kamu tidak bisa memakai username yang dipegang akun lain, bahkan akun kosong milikmu sendiri. Dua nama itu milik saya, jadi akun kosongnya saya ganti namanya lebih dulu, baru akun satunya saya ganti ke nama yang sudah bebas. Kalau nama incaranmu dipegang orang lain, kamu harus memilih nama lain.

  ## 2. Ganti nama

  Buka **Settings, Account, Change username** lalu konfirmasi. GitHub akan memberi peringatan tentang apa yang berubah. Bagian pentingnya:

  - Tautan ke repositori dan halaman profilmu dengan nama lama dialihkan untuk sementara.
  - Remote git dengan nama lama tetap jalan lewat pengalihan yang sama, **sampai ada orang yang mendaftarkan nama lama itu**. Setelah itu, remote tersebut rusak.
  - Semua yang menuliskan nama lama secara tetap (workflow Actions, badge, manifest paket, dokumentasi) tidak diubah otomatis.

  ## 3. Perbarui remote di setiap perangkat

  Jangan bergantung pada pengalihan. Di tiap repositori lokal:

  ```sh
  git remote -v
  git remote set-url origin https://github.com/NAMA-BARU/REPO.git
  git fetch
  ```

  Kalau repositorinya banyak, buat perulangan dan cetak hasilnya supaya kelihatan mana yang sudah berubah. Ulangi di setiap laptop dan server yang punya salinan.

  ## 4. Hubungkan ulang email

  Commit dikaitkan ke profil lewat alamat email. Kalau kamu menghapus akun lama yang memakai email yang sama, GitHub bisa menahan alamat itu sebentar. Pada saya, menambahkannya ke akun baru awalnya ditolak lalu berhasil kemudian tanpa saya mengubah apa pun. Tambahkan di **Settings, Emails**, verifikasi lewat pesan dari GitHub, dan cek folder spam kalau tidak datang.

  Commit lama tetap terkait ke akun yang berlaku saat itu. Commit baru akan terhubung ke profil baru setelah email terverifikasi. Jangan menulis ulang riwayat hanya untuk mengganti penulis.

  ## 5. Cari nama lama

  Periksa README, `package.json`, konfigurasi deploy, dan tautan di situs webmu:

  ```sh
  grep -rIn "nama-lama" . --exclude-dir=node_modules --exclude-dir=.git
  ```

  ## Daftar periksa

  1. Kosongkan nama yang dituju.
  2. Ganti nama akun.
  3. Perbaiki `origin` di setiap salinan, di setiap perangkat.
  4. Verifikasi email di akun baru.
  5. Cari nama lama di proyek dan situsmu.

  > **Catatan:** Tulisan ini dibuat dengan bantuan AI (Claude), berdasarkan pengalaman nyata saya. Langkah ini mengikuti perilaku GitHub yang saya alami; periksa dokumentasi GitHub terbaru sebelum mengganti nama akun yang penting. Saya juga masih terus belajar dan akan selalu memperbarui ilmu yang saya terapkan. Catatan di situs ini adalah bagian dari proses belajar saya, jadi isinya bisa berubah seiring bertambahnya pemahaman.
---
