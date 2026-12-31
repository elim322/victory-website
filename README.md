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

## Adding the Guagua, Lemery and Tanauan photos

These three malls have no photo yet, so the site shows a black and red panel with the place name. To replace a panel, add a photo at exactly this path and rebuild:

| Mall | File |
|---|---|
| Victory Mall Guagua | `public/img/malls/guagua.jpg` |
| Victory Town Center Lemery | `public/img/malls/lemery.jpg` |
| Victory Mall & Market, Tanauan | `public/img/malls/tanauan.jpg` |

- **Size:** 2400 × 1600 pixels, landscape. The smallest that stays sharp is 1920 × 1280.
- **Format:** JPG, under 600 KB. The name must be lowercase and end in `.jpg`, not `.jpeg` or `.JPG`.
- **Framing:** keep the building and its sign near the middle. The edges are cropped differently on cards, phones and the wide page header, and the mall name sits over the bottom left of that header.

Nothing else needs editing. One file updates the home page, the malls list and the mall's own page; the Guagua photo also appears on What's new. To go back to the panel, delete the file.

## Tests

The browser tests use Playwright. Run `npx playwright install chromium` once, or set `CHROME_PATH` to an installed Chrome.
