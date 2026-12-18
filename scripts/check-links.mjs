import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const origin = 'https://alamsal.com.np';
const pages = readdirSync('dist', { recursive: true }).filter(
  (path) => path.endsWith('.html') && !path.startsWith('_worker.js'),
);
const ids = new Map();
const refs = [];
for (const file of pages) {
  const path = '/' + file.replaceAll('\\', '/').replace(/index\.html$/, '');
  const html = readFileSync(join('dist', file), 'utf8');
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, 'Expected one page heading on ' + path);
  assert.ok(
    path === '/404.html'
      ? html.includes('name="robots" content="noindex"')
      : html.includes('rel="canonical" href="' + origin + path + '"'),
    'Check canonical URL on ' + path,
  );
  assert.ok(
    !/example\.com|blog-placeholder|Replace placeholders/.test(html),
    'Template content on ' + path,
  );
  ids.set(path, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1])));
  for (const [, href] of html.matchAll(/\s(?:src|href|srcset)="([^"]*)"/g)) {
    const target = new URL(href, origin + path);
    if (target.origin === origin) refs.push({ path, target });
  }
}
for (const { path, target } of refs) {
  const targetPath = decodeURIComponent(target.pathname);
  const file = join('dist', targetPath, targetPath.endsWith('/') ? 'index.html' : '');
  assert.ok(existsSync(file), 'Broken internal URL on ' + path + ' to ' + target);
  if (target.hash)
    assert.ok(
      ids.get(targetPath)?.has(target.hash.slice(1)),
      'Missing anchor on ' + path + ' to ' + target,
    );
}
assert.ok(ids.has('/') && ids.has('/research/'));
assert.ok(readFileSync('dist/Ashutosh-Lamsal-CV.pdf', 'ascii').startsWith('%PDF'));
assert.ok(readFileSync('dist/publication.bib', 'utf8').includes('@article'));
console.log('Verified ' + pages.length + ' pages and ' + refs.length + ' internal references.');
