// @ts-check
import { defineConfig } from 'astro/config';
import dotenv from 'dotenv';
import netlify from '@astrojs/netlify';

// Load environment variables
dotenv.config();

// Use localhost for development, production URL for build
const siteUrl = import.meta.env.PROD
  ? 'https://synmx.digital360.id'
  : 'http://localhost:4321';

export default defineConfig({
  site: siteUrl,
  output: 'server',
  adapter: netlify(),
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