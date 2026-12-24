---
title: "How to send me an encrypted email (PGP)"
category: "Tutorial"
publishedDate: 2026-12-24
status: "published"
title_en: "How to send me an encrypted email (PGP)"
title_id: "Cara mengirim email terenkripsi kepada saya (PGP)"
category_en: "Tutorial"
category_id: "Tutorial"
summary: "Panduan singkat mengirim email terenkripsi PGP ke iam@syaifulanam.com dengan Thunderbird, Gmail, Proton Mail, atau terminal."
summary_en: "A short guide to sending a PGP-encrypted email to iam@syaifulanam.com using Thunderbird, Gmail, Proton Mail, or the terminal."
summary_id: "Panduan singkat mengirim email terenkripsi PGP ke iam@syaifulanam.com dengan Thunderbird, Gmail, Proton Mail, atau terminal."
tags: ["security", "pgp", "email", "tutorial"]
tags_en: ["security", "pgp", "email", "tutorial"]
tags_id: ["security", "pgp", "email", "tutorial"]
content_en: |
  Email is like a postcard: anyone who handles it along the way can read it. If you need to send me something private, such as credentials, a contract, or a sensitive question, you can encrypt it so that **only I can open it**. This guide takes about ten minutes the first time and about one minute afterwards.

  ## How it works

  - I publish a **public key**. Anyone can use it to lock a message.
  - Only my **private key**, which I keep, can unlock it.
  - You never need to share a password with me.

  ## What is and is not protected

  - **Protected:** the body of the message (and attachments, if your app encrypts them too).
  - **Not protected:** the subject line, who it is from and to, and when it was sent. Keep the subject boring.

  ## Step 1: get my public key and check it

  1. Download it from [syaifulanam.com/pgp-public-key.asc](/pgp-public-key.asc), or copy it from the [Connect page](/connect).
  2. Check that its **fingerprint** is exactly:

  ```
  E078 193B 3426 B39F 21D7 CD27 17C6 C4FA 63DE 2E0E
  ```

  The fingerprint is the key's identity. If it does not match, do not use the key. Compare it with the one on the Connect page, and ask me through another channel if in doubt.

  ## Step 2: encrypt and send (pick one)

  ### Thunderbird

  1. Open **Tools → OpenPGP Key Manager → File → Import Public Key(s) From File** and choose the file.
  2. Accept the key when asked (after you have checked the fingerprint).
  3. Write a new email to `iam@syaifulanam.com`, open the **Security** menu in the compose window, and choose **Require Encryption**.
  4. Thunderbird may ask you to set up your own key first; follow the prompt (**Account Settings → End-to-End Encryption → Add Key**). Then send.

  ### Gmail in the browser

  1. Install the [Mailvelope](https://mailvelope.com/) browser extension.
  2. In Mailvelope, go to **Keyring → Import** and import my public key.
  3. In Gmail, start a new message and click the Mailvelope button in the compose box. Write the message there, choose `iam@syaifulanam.com`, and encrypt.

  ### Proton Mail

  1. Add `iam@syaifulanam.com` as a contact.
  2. In the contact's **email settings**, upload my public key and turn on **Encrypt emails**.
  3. Send as usual; Proton encrypts it for you.

  ### Terminal (GnuPG)

  ```sh
  curl -O https://syaifulanam.com/pgp-public-key.asc
  gpg --import pgp-public-key.asc
  gpg --fingerprint iam@syaifulanam.com        # compare with the fingerprint above
  echo "Your private message" | gpg --armor --encrypt --recipient iam@syaifulanam.com
  ```

  Paste the output (it starts with `-----BEGIN PGP MESSAGE-----`) into the body of a normal email. GnuPG may ask you to confirm trust in the key the first time. Say yes only if the fingerprint matched.

  ## If something goes wrong

  - **"No public key found":** the key was not imported. Redo Step 1.
  - **My reply looks like random text:** it is encrypted to *you*. You need your own key pair to read it, which Thunderbird and Mailvelope can create.
  - **"unknown" next to my signature:** normal. It only means you have not told your app that you trust my key.

  ## Prefer a signed message from me?

  When I reply, I can sign the message. A valid signature proves it came from my key and was not changed. A tampered message shows **BAD signature**.

  This key is dated 24 December 2026. If I ever replace it, the Connect page will always show the current one.

  > **Note:** This article was written with the help of AI (Claude), based on my own real experience setting up and testing PGP for this site. Menu names in each app can differ between versions. I am still learning and will keep updating what I know. The notes on this site are part of that learning, so they may change as I learn more.
content_id: |
  Email itu seperti kartu pos: siapa pun yang menanganinya di perjalanan bisa membacanya. Kalau kamu perlu mengirim sesuatu yang rahasia, misalnya kredensial, kontrak, atau pertanyaan sensitif, kamu bisa mengenkripsinya supaya **hanya saya yang bisa membukanya**. Panduan ini butuh sekitar sepuluh menit pada pertama kali, dan sekitar satu menit setelahnya.

  ## Cara kerjanya

  - Saya menerbitkan **kunci publik**. Siapa pun bisa memakainya untuk mengunci pesan.
  - Hanya **kunci pribadi** saya, yang saya simpan sendiri, yang bisa membukanya.
  - Kamu tidak perlu membagikan kata sandi apa pun kepada saya.

  ## Apa yang terlindungi dan apa yang tidak

  - **Terlindungi:** isi pesan (dan lampiran, kalau aplikasimu ikut mengenkripsinya).
  - **Tidak terlindungi:** baris subjek, siapa pengirim dan penerimanya, serta waktu pengiriman. Buat subjek yang biasa saja.

  ## Langkah 1: ambil kunci publik saya dan periksa

  1. Unduh dari [syaifulanam.com/pgp-public-key.asc](/pgp-public-key.asc), atau salin dari [halaman Connect](/id/connect).
  2. Pastikan **fingerprint**-nya persis:

  ```
  E078 193B 3426 B39F 21D7 CD27 17C6 C4FA 63DE 2E0E
  ```

  Fingerprint adalah identitas kunci. Kalau tidak sama, jangan pakai kuncinya. Bandingkan dengan yang tertulis di halaman Connect, dan tanyakan kepada saya lewat jalur lain kalau ragu.

  ## Langkah 2: enkripsi dan kirim (pilih salah satu)

  ### Thunderbird

  1. Buka **Tools → OpenPGP Key Manager → File → Import Public Key(s) From File**, lalu pilih berkasnya.
  2. Terima kuncinya saat diminta (setelah kamu memeriksa fingerprint).
  3. Tulis email baru ke `iam@syaifulanam.com`, buka menu **Security** di jendela tulis, lalu pilih **Require Encryption**.
  4. Thunderbird mungkin meminta kamu membuat kunci sendiri dulu; ikuti petunjuknya (**Account Settings → End-to-End Encryption → Add Key**). Setelah itu kirim.

  ### Gmail di browser

  1. Pasang ekstensi browser [Mailvelope](https://mailvelope.com/).
  2. Di Mailvelope, buka **Keyring → Import** dan impor kunci publik saya.
  3. Di Gmail, mulai pesan baru dan klik tombol Mailvelope di kotak tulis. Tulis pesannya di situ, pilih `iam@syaifulanam.com`, lalu enkripsi.

  ### Proton Mail

  1. Tambahkan `iam@syaifulanam.com` sebagai kontak.
  2. Di **pengaturan email** kontak itu, unggah kunci publik saya dan aktifkan **Encrypt emails**.
  3. Kirim seperti biasa; Proton yang mengenkripsinya.

  ### Terminal (GnuPG)

  ```sh
  curl -O https://syaifulanam.com/pgp-public-key.asc
  gpg --import pgp-public-key.asc
  gpg --fingerprint iam@syaifulanam.com        # bandingkan dengan fingerprint di atas
  echo "Pesan rahasiamu" | gpg --armor --encrypt --recipient iam@syaifulanam.com
  ```

  Tempel hasilnya (diawali `-----BEGIN PGP MESSAGE-----`) ke badan email biasa. GnuPG mungkin meminta konfirmasi kepercayaan pada kunci itu saat pertama kali. Jawab ya hanya kalau fingerprint-nya cocok.

  ## Kalau ada yang tidak beres

  - **"No public key found":** kuncinya belum terimpor. Ulangi Langkah 1.
  - **Balasan saya tampak seperti teks acak:** itu terenkripsi untuk *kamu*. Kamu butuh pasangan kunci sendiri untuk membacanya, yang bisa dibuat Thunderbird dan Mailvelope.
  - **Tulisan "unknown" di samping tanda tangan saya:** wajar. Artinya kamu belum memberi tahu aplikasimu bahwa kamu mempercayai kunci saya.

  ## Mau pesan bertanda tangan dari saya?

  Saat membalas, saya bisa menandatangani pesannya. Tanda tangan yang valid membuktikan pesan itu berasal dari kunci saya dan tidak diubah. Pesan yang diutak-atik akan tampil sebagai **BAD signature**.

  Kunci ini bertanggal 24 Desember 2026. Kalau suatu saat saya menggantinya, halaman Connect selalu menampilkan yang terbaru.

  > **Catatan:** Tulisan ini dibuat dengan bantuan AI (Claude), berdasarkan pengalaman nyata saya menyiapkan dan menguji PGP untuk situs ini. Nama menu di tiap aplikasi bisa berbeda antar versi. Saya juga masih terus belajar dan akan selalu memperbarui ilmu yang saya terapkan. Catatan di situs ini adalah bagian dari proses belajar saya, jadi isinya bisa berubah seiring bertambahnya pemahaman.
---
