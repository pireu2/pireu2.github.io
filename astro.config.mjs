// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://pireu2.github.io',
  trailingSlash: 'always',
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.endsWith('/404/'),
      lastmod: new Date(),
      serialize(item) {
        if (item.url === 'https://pireu2.github.io/') {
          item.priority = 1.0;
        } else if (item.url.endsWith('/projects/')) {
          item.priority = 0.9;
        } else {
          item.priority = 0.7;
        }
        return item;
      },
    }),
  ],
  devToolbar: { enabled: false },
});
