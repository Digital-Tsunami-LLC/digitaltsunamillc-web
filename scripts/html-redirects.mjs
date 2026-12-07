// Post-build: 301 old ".html" addresses to the clean URLs, so Google keeps one version of each page.
import { readdirSync, statSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
const DIST = 'dist';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const lines = walk(DIST).filter((f) => f.endsWith('.html') && !f.endsWith('404.html')).map((f) => {
  const from = '/' + relative(DIST, f);
  const to = from === '/index.html' ? '/' : from.replace(/\/index\.html$/, '').replace(/\.html$/, '');
  return `${from}  ${to}  301!`;
}).sort();
const file = join(DIST, '_redirects');
const prev = existsSync(file) ? readFileSync(file, 'utf8') + '\n' : '';
writeFileSync(file, prev + '# Old .html addresses -> clean URLs\n' + lines.join('\n') + '\n');
console.log(`html-redirects: ${lines.length} rules`);
