import { defineConfig } from 'astro/config';

// Directory output with trailing slashes returns 200 without an extra redirect
// on both Cloudflare Pages and Vercel.
export default defineConfig({
  trailingSlash: 'always',
  build: { format: 'directory' },
});
