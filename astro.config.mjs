import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { copyFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = 'https://www.victorymalls.com';

// Directory output with trailing slashes returns 200 without an extra redirect
// on both Cloudflare Pages and Vercel.
export default defineConfig({
  site,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap(),
    {
      name: 'sitemap-xml',
      hooks: {
        // @astrojs/sitemap writes sitemap-index.xml; expose the same URL list at /sitemap.xml.
        'astro:build:done': ({ dir }) => {
          const root = fileURLToPath(dir);
          const index = join(root, 'sitemap-index.xml');
          const single = join(root, 'sitemap-0.xml');
          const out = join(root, 'sitemap.xml');
          if (existsSync(single) && !existsSync(join(root, 'sitemap-1.xml'))) {
            copyFileSync(single, out);
          } else if (existsSync(index)) {
            copyFileSync(index, out);
          }
        },
      },
    },
  ],
});
