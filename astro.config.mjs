import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import sitemap from '@astrojs/sitemap';
import keystatic from '@keystatic/astro';

const env = { ...loadEnv('production', process.cwd(), ''), ...process.env };

// `npm run cms` edits content files on disk. That needs Node, so it runs without the Workers adapter.
const localCms = env.KEYSTATIC_LOCAL === 'true';
// In production the editor only exists once its GitHub App is configured.
const productionCms = Boolean(env.PUBLIC_KEYSTATIC_GITHUB_APP_SLUG);

export default defineConfig({
  site: `https://${env.SITE_DOMAIN || 'example.com'}`, // TODO(confirm): domain, set through SITE_DOMAIN
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  session: false,
  // Images are optimised at build time, so no paid or metered Cloudflare Images usage.
  adapter: localCms ? undefined : cloudflare({ imageService: 'compile' }),
  integrations: [
    markdoc(),
    sitemap({ filter: (page) => !/\/(keystatic|api)(\/|$)/.test(new URL(page).pathname) }),
    ...(localCms || productionCms ? [react(), keystatic()] : []),
  ],
  // Keep scripts in files so the Content-Security-Policy needs no 'unsafe-inline' for scripts.
  vite: { build: { assetsInlineLimit: 0 } },
});
