import { defineConfig } from 'astro/config';

// Live at https://islandhoppers.co.uk (custom domain, so the base path is "/").
// SITE and BASE can be overridden with environment variables for a test build.
export default defineConfig({
  site: process.env.SITE || 'https://islandhoppers.co.uk',
  base: process.env.BASE || '/',
  trailingSlash: 'ignore',
  build: { assets: 'assets' },
});
