import { defineConfig } from 'astro/config';

// SITE and BASE are set automatically by the GitHub Pages workflow.
// For a custom domain later, set SITE to e.g. https://islands.example.com and BASE to "/".
export default defineConfig({
  site: process.env.SITE || 'https://example.github.io',
  base: process.env.BASE || '/',
  trailingSlash: 'ignore',
  build: { assets: 'assets' },
});
