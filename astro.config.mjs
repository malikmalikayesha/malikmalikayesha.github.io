// @ts-check
import { defineConfig } from 'astro/config';

// `site` is used for canonical URLs, Open Graph tags and the sitemap-free SEO bits.
// When you move to a custom domain (for example https://ayeshamalik.dev),
// change it here and add public/CNAME (see README.md).
export default defineConfig({
  site: 'https://malikmalikayesha.github.io',
  build: {
    // The whole stylesheet is small, so it ships inside each page: one request less.
    inlineStylesheets: 'always',
  },
  markdown: {
    // Code blocks in case studies are styled as terminals by global.css.
    syntaxHighlight: false,
  },
});
