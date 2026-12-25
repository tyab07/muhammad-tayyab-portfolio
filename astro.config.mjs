import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
  process.env.URL || (process.env.CF_PAGES_URL && 'https://' + process.env.CF_PAGES_URL.split('//')[1].split('.').slice(-3).join('.'));

export default defineConfig({
  site: site || undefined,
  integrations: site ? [sitemap({
    customPages: [new URL('/Muhammad-Tayyab-Resume.pdf', site).href],
    serialize(item) {
      if (new URL(item.url).pathname !== '/') return item;
      return { ...item, img: [{ url: new URL('/muhammad-tayyab.png', site).href }] };
    },
  })] : [],
  devToolbar: {enabled: false},
  trailingSlash: 'always',
});
