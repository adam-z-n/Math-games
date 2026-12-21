// Run after any change: npm run build
// 1. Writes the app name, color and icons from themes/app.js into index.html and the manifest.
// 2. Writes sw.js with the full file list and a version stamp, so iPads pick up the update.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import app from '../themes/app.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const at = (...p) => join(root, ...p);
const dir = 'icons';

const head = `<!-- theme:start (written by npm run build) -->
<title>${app.name}</title>
<meta name="apple-mobile-web-app-title" content="${app.shortName}">
<meta name="theme-color" content="${app.color}">
<link rel="icon" href="${dir}/icon-180.png">
<link rel="apple-touch-icon" href="${dir}/icon-180.png">
<!-- theme:end -->`;
const html = readFileSync(at('index.html'), 'utf8');
writeFileSync(at('index.html'), html.replace(/<!-- theme:start[\s\S]*theme:end -->/, () => head));

writeFileSync(at('manifest.webmanifest'), JSON.stringify({
  name: app.name, short_name: app.shortName, start_url: './', scope: './', display: 'standalone',
  background_color: app.color, theme_color: app.color,
  icons: [180, 512].map((s) => ({ src: `${dir}/icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png' })),
}, null, 2) + '\n');

const walk = (d) => readdirSync(at(d)).sort().flatMap((f) => {
  const p = `${d}/${f}`;
  return statSync(at(p)).isDirectory() ? walk(p) : [p];
});
const files = ['index.html', 'manifest.webmanifest',
  ...['css', 'js', 'fonts', 'themes', dir].flatMap(walk).filter((f) => /\.(js|css|woff2|png)$/.test(f))];
const hash = createHash('sha256');
files.forEach((f) => hash.update(f).update(readFileSync(at(f))));
const version = hash.digest('hex').slice(0, 10);

writeFileSync(at('sw.js'), `// Written by npm run build. Don't edit by hand.
const CACHE = 'math-games-${version}';
const FILES = ${JSON.stringify(['./', ...files], null, 2)};

self.addEventListener('install', (e) => {
  // 'reload' skips the browser cache, so a new version never mixes with old files.
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('math-games-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request)));
});
`);
console.log(`Built "${app.name}": ${files.length} files, version ${version}`);
