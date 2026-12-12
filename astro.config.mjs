// @ts-check
import { defineConfig } from 'astro/config';
import dotenv from 'dotenv';
import cloudflare from '@astrojs/cloudflare';

// Load environment variables
dotenv.config();

// Use localhost for development, production URL for build
const siteUrl = import.meta.env.PROD
  ? 'https://synmx.saamn.date'
  : 'http://localhost:4321';

export default defineConfig({
  site: siteUrl,
  output: 'server',
  adapter: cloudflare({ imageService: 'compile' }),
  trailingSlash: 'ignore',
  // Muat halaman tujuan lebih awal (tautan yang terlihat di layar) agar klik terasa instan
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true
    },
    gfm: true,
  }
});