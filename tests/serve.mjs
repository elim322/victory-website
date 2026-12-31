// Static server for dist/ that applies the redirects in vercel.json, as Vercel does.
import http from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const { redirects } = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url)));
const rules = redirects.map((r) => ({ ...r, match: new RegExp(`^${r.source}$`) }));
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.pdf': 'application/pdf', '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
};

export const serve = (port = 0) => new Promise((resolve) => {
  const server = http.createServer((req, res) => {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const rule = rules.find((r) => r.match.test(path));
    if (rule) return res.writeHead(rule.statusCode, { location: rule.destination }).end();
    const file = join(dist, normalize(path), path.endsWith('/') ? 'index.html' : '');
    const found = existsSync(file) && statSync(file).isFile();
    if (!found) return res.writeHead(404, { 'content-type': types['.html'] }).end(readFileSync(join(dist, '404.html')));
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
  });
  server.listen(port, () => resolve({ server, base: `http://localhost:${server.address().port}` }));
});

if (process.argv[1] === new URL(import.meta.url).pathname) console.log((await serve(Number(process.env.PORT ?? 4400))).base);
