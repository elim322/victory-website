# Victory Malls website

Static site built with [Astro](https://astro.build). Needs Node 22.12 or later.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the site to dist/
npm test         # run after a build; needs Chrome (see below)
```

## Deploying

Build command `npm run build`, output folder `dist`. On Cloudflare Pages, redirects come from `dist/_redirects`; on Vercel, from `vercel.json`. The build writes both from `src/data/redirects.mjs`, so edit only that file.

## Changing content

| What | Where |
|---|---|
| Mall details, hours, directions | `src/data/malls.js` |
| Stores | `src/data/tenants.json` |
| Photo sources and licenses | `src/data/images.json`, listed in `docs/image-sources.md` |
| Where each store name came from | `docs/tenant-sources.md` |
| News and events | `src/pages/whats-new.astro` |

A store in more than one mall has one entry per mall, spelled the same way each time.

## Tests

The browser tests use Playwright. Run `npx playwright install chromium` once, or set `CHROME_PATH` to an installed Chrome.
