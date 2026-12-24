# syanampro

Website profil Syaiful Anam (Astro), tayang di https://syaifulanam.com.

## Menjalankan

```sh
npm install
npm run dev      # http://localhost:4321
npm run build
```

## Deploy

Berjalan di Cloudflare Workers (lihat `wrangler.jsonc`).

```sh
npm run build && npx wrangler deploy
```

## Menambah catatan

Simpan file `.md` di `src/content/notes/` dengan `status: published`, lalu build dan deploy.
