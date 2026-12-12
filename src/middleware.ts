import { defineMiddleware } from 'astro:middleware';

// Untuk halaman yang dirender server; berkas statis memakai public/_headers (samakan keduanya)
const HEADERS: Record<string, string> = {
  "Strict-Transport-Security": "max-age=31536000",
  "Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://*.google-analytics.com https://www.googletagmanager.com; font-src 'self' data:; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin"
};

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  // server dev butuh websocket & eval untuk hot reload
  if (import.meta.env.PROD) {
    for (const [name, value] of Object.entries(HEADERS)) response.headers.set(name, value);
  }
  return response;
});
