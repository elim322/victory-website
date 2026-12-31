import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { redirects } from '../src/data/redirects.mjs';
import { serve } from './serve.mjs';

const dist = new URL('../dist/', import.meta.url);
const pages = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html'));
const html = Object.fromEntries(pages.map((f) => [f, readFileSync(new URL(f, dist), 'utf8')]));
let site;
before(async () => { site = await serve(); });
after(() => site.server.close());

test('every old URL is a 301 to a page that exists', async () => {
  for (const [from, to] of redirects) {
    const first = await fetch(site.base + from, { redirect: 'manual' });
    assert.equal(first.status, 301, from);
    assert.equal(first.headers.get('location'), to, from);
    if (from.includes('&')) {
      const encoded = await fetch(site.base + from.replaceAll('&', '%26'), { redirect: 'manual' });
      assert.equal(encoded.status, 301, from + ' (%26)');
      assert.equal(encoded.headers.get('location'), to, from + ' (%26)');
    }
    const page = await fetch(site.base + to);
    assert.equal(page.status, 200, to);
    const anchor = to.split('#')[1];
    if (anchor) assert.match(await page.text(), new RegExp(`id="${anchor}"`), to);
  }
});

test('Cloudflare _redirects has the same rules as vercel.json', () => {
  const unescape = (s) => s.replace(/\\([.()+*?:])/g, '$1');
  const vercel = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'))
    .redirects.map((r) => `${unescape(r.source)} ${r.destination} ${r.statusCode}`);
  const lines = readFileSync(new URL('_redirects', dist), 'utf8').split('\n').filter((l) => l.startsWith('/'));
  assert.equal(redirects.length, 72);
  assert.deepEqual(lines, vercel);
  for (const [from, to] of redirects) {
    assert.ok(lines.includes(`${from} ${to} 301`), from);
    if (from.includes('&')) assert.ok(lines.includes(`${from.replaceAll('&', '%26')} ${to} 301`), from);
  }
});

test('_redirects stays within Cloudflare Pages limits', () => {
  const lines = readFileSync(new URL('_redirects', dist), 'utf8').split('\n').filter((l) => l.startsWith('/'));
  assert.ok(lines.length <= 2000);
  for (const line of lines) {
    assert.ok(line.length <= 1000, line);
    assert.doesNotMatch(line.split(' ')[0], /[*:]/, 'only static redirects count towards the 2,000 limit');
  }
  assert.equal(new Set(redirects.map(([from]) => from)).size, redirects.length);
});

test('every page has a www.victorymalls.com canonical, and the sitemap is absolute', () => {
  for (const [file, body] of Object.entries(html)) {
    if (file === '404.html') continue;
    const path = file === 'index.html' ? '/' : `/${file.replace(/index\.html$/, '')}`;
    assert.match(body, new RegExp(`<link rel="canonical" href="https://www\\.victorymalls\\.com${path.replaceAll('/', '\\/')}"`));
  }
  const map = readFileSync(new URL('sitemap.xml', dist), 'utf8');
  const locs = [...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(locs.length >= 10);
  for (const loc of locs) assert.match(loc, /^https:\/\/www\.victorymalls\.com\//);
  assert.match(readFileSync(new URL('robots.txt', dist), 'utf8'), /Sitemap:\s*https:\/\/www\.victorymalls\.com\/sitemap\.xml/);
});

test('closed malls redirect to the malls list', () => {
  const closed = redirects.filter(([from]) => /vcm|centralmall|tarlac|events2/i.test(from));
  assert.equal(closed.length, 36);
  for (const [from, to] of closed) assert.equal(to, '/malls/', from);
});

test('internal links, images and anchors resolve', async () => {
  const seen = new Set();
  for (const body of Object.values(html)) {
    for (const [, url] of body.matchAll(/(?:href|src)="(\/[^"]*)"/g)) seen.add(url.replaceAll('&amp;', '&').replaceAll('&#38;', '&'));
    for (const [, set] of body.matchAll(/srcset="([^"]*)"/g)) set.split(', ').forEach((s) => seen.add(s.split(' ')[0]));
  }
  for (const url of seen) {
    const res = await fetch(site.base + url, { redirect: 'manual' });
    assert.equal(res.status, 200, url);
    const anchor = url.split('#')[1];
    if (anchor) assert.match(await res.text(), new RegExp(`id="${anchor}"`), url);
  }
});

test('only the eight current malls are listed', () => {
  assert.equal(pages.filter((f) => /^malls\/.+\/index\.html$/.test(f)).length, 8);
  for (const [file, body] of Object.entries(html)) assert.doesNotMatch(body, /central mall|samson road|uptown market|tarlac|victory plaza/i, file);
});

test('each page has one h1, a title and a description', () => {
  for (const [file, body] of Object.entries(html)) {
    assert.equal(body.match(/<h1/g)?.length, 1, file);
    assert.match(body, /<title>[^<]+<\/title>/, file);
    assert.match(body, /<meta name="description" content="[^"]+"/, file);
  }
});

test('leasing offers the PDF and email address, with no online form', () => {
  const leasing = html['leasing/index.html'];
  assert.match(leasing, /href="\/docs\/leasing-application-form\.pdf"/);
  assert.match(leasing, /href="mailto:rmangio@victorymalls\.com"/);
  assert.match(leasing, />rmangio@victorymalls\.com</);
  assert.doesNotMatch(leasing, /vcmcaloocan/i);
  for (const [file, body] of Object.entries(html)) assert.doesNotMatch(body, /<form[^>]*method="post"/i, file);
});
