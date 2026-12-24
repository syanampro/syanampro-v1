---
title: "How I work with an AI coding assistant"
category: "Opini"
publishedDate: 2026-12-24
status: "published"
title_en: "How I work with an AI coding assistant"
title_id: "Cara saya bekerja dengan asisten AI coding"
category_en: "Opini"
category_id: "Opini"
summary: "Aturan, kebiasaan, dan pemeriksaan yang saya pakai saat AI menulis kode bersama saya, termasuk kesalahan nyata yang dibuatnya dan cara saya menangkapnya."
summary_en: "The rules, habits, and checks I use when an AI writes code with me, including a real mistake it made and how I caught it."
summary_id: "Aturan, kebiasaan, dan pemeriksaan yang saya pakai saat AI menulis kode bersama saya, termasuk kesalahan nyata yang dibuatnya dan cara saya menangkapnya."
tags: ["ai","claude","workflow"]
tags_en: ["ai","claude","workflow"]
tags_id: ["ai","claude","workflow"]
content_en: |
  I use an AI coding assistant (Claude Code) for a large share of my work, including most of this site. People ask how that works in practice. These are the habits that make it useful and safe for me.

  ## 1. Give it a memory

  A fresh session knows nothing about me. So I keep a plain text memory file with my preferences, conventions, and the current state of each project, and it loads at the start of every session. It saves repeating myself and keeps the assistant consistent.

  ## 2. Write rules down, not just say them

  Rules I rely on:

  - **No commit or push without being told.** The assistant prepares the change, I say when it ships.
  - **Surgical changes.** Touch only what the request needs. No drive-by refactors.
  - **Ask when the request has two reasonable meanings.** A question first is cheaper than a rewrite.
  - **Private things stay out of notes and public repositories.**

  ## 3. Make it prove the work

  "Done" must mean verified. After a change I expect a real check: build the site, fetch the live page, take a screenshot on a phone-sized screen, run the test. Several of my layout problems were caught only by a screenshot, never by reading the code.

  ## 4. Check its claims

  AI assistants can be confidently wrong. A real example from this very site: while setting up my PGP key, the assistant read a status column from GnuPG wrongly and told me my key had no passphrase. I questioned it, it re-checked the actual output, found the key was protected, and corrected itself. If I had not asked, I would have acted on a false statement. Ask "how do you know?" whenever a claim matters.

  ## 5. Keep secrets out of the conversation

  I never paste passwords or private keys into a chat. Secrets stay out of the conversation entirely, and I handle them myself.

  ## 6. Decide what stays human

  I decide what to build and what to leave out. I review anything that touches production, money, or other people's data. I write or approve the words that carry my name. The assistant is fast at execution and at finding things I overlooked, but taste and responsibility remain mine.

  ## What I would tell a beginner

  1. Start with small tasks and review every diff.
  2. Write your rules in a file, so every session starts from them.
  3. Ask for verification, not just a result.
  4. Question anything that sounds too sure.
  5. Never hand over your secrets.

  > **Note:** This article was written with the help of AI (Claude), based on my own real experience. This is how I work today; the tools and my habits will keep changing. I am still learning and will keep updating what I know. The notes on this site are part of that learning, so they may change as I learn more.
content_id: |
  Sebagian besar pekerjaan saya memakai asisten AI coding (Claude Code), termasuk sebagian besar situs ini. Orang sering bertanya bagaimana praktiknya. Ini kebiasaan yang membuatnya berguna dan aman buat saya.

  ## 1. Beri ia ingatan

  Sesi baru tidak tahu apa pun tentang saya. Jadi saya menyimpan berkas memori teks biasa berisi preferensi, konvensi, dan keadaan terkini tiap proyek, dan berkas itu dimuat di awal setiap sesi. Ini menghemat pengulangan dan menjaga asisten tetap konsisten.

  ## 2. Tulis aturan, jangan hanya diucapkan

  Aturan yang saya andalkan:

  - **Tidak commit atau push tanpa diperintah.** Asisten menyiapkan perubahan, saya yang menentukan kapan dirilis.
  - **Perubahan bedah.** Sentuh hanya yang diminta. Tanpa refactor sambil lewat.
  - **Bertanya kalau permintaan bisa berarti dua hal.** Satu pertanyaan lebih murah daripada menulis ulang.
  - **Hal pribadi tidak masuk catatan maupun repositori publik.**

  ## 3. Suruh ia membuktikan hasil kerjanya

  "Selesai" harus berarti terverifikasi. Setelah perubahan, saya mengharapkan pemeriksaan nyata: build situs, ambil halaman yang sudah live, tangkap layar di ukuran HP, jalankan tes. Beberapa masalah tata letak saya hanya tertangkap lewat tangkapan layar, tidak pernah lewat membaca kode.

  ## 4. Periksa klaimnya

  Asisten AI bisa salah dengan penuh percaya diri. Contoh nyata dari situs ini: saat menyiapkan kunci PGP, asisten salah membaca satu kolom status GnuPG dan bilang kunci saya tidak punya passphrase. Saya mempertanyakannya, ia memeriksa ulang keluaran sebenarnya, menemukan bahwa kunci itu terlindungi, lalu mengoreksi dirinya. Kalau saya tidak bertanya, saya akan bertindak berdasarkan pernyataan yang salah. Tanyakan "dari mana kamu tahu?" setiap kali sebuah klaim penting.

  ## 5. Jauhkan rahasia dari percakapan

  Saya tidak pernah menempel kata sandi atau kunci privat ke chat. Rahasia sama sekali tidak masuk percakapan, dan saya menanganinya sendiri.

  ## 6. Putuskan apa yang tetap dipegang manusia

  Saya yang menentukan apa yang dibuat dan apa yang ditinggalkan. Saya memeriksa apa pun yang menyentuh produksi, uang, atau data orang lain. Saya menulis atau menyetujui kata-kata yang membawa nama saya. Asisten cepat dalam eksekusi dan dalam menemukan hal yang saya lewatkan, tetapi selera dan tanggung jawab tetap milik saya.

  ## Pesan untuk pemula

  1. Mulai dari tugas kecil dan periksa setiap diff.
  2. Tulis aturanmu di berkas, supaya tiap sesi dimulai darinya.
  3. Minta verifikasi, bukan hanya hasil.
  4. Pertanyakan apa pun yang terdengar terlalu yakin.
  5. Jangan pernah menyerahkan rahasiamu.

  > **Catatan:** Tulisan ini dibuat dengan bantuan AI (Claude), berdasarkan pengalaman nyata saya. Begini cara saya bekerja saat ini; alat dan kebiasaan saya akan terus berubah. Saya juga masih terus belajar dan akan selalu memperbarui ilmu yang saya terapkan. Catatan di situs ini adalah bagian dari proses belajar saya, jadi isinya bisa berubah seiring bertambahnya pemahaman.
---
