// Post-build: write a Markdown copy of every public page, plus /sitemap.md and /llms.txt.
// Markdown is generated from the same built HTML, so it always matches the live pages.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parse } from 'node-html-parser';
import TurndownService from 'turndown';

const DIST = 'dist';
const SITE = 'https://www.digitaltsunamillc.com';
const EXCLUDE = new Set(['/thank-you', '/404']);
const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced' });
td.remove(['script', 'style', 'form', 'svg', 'noscript']);
td.addRule('table', {
  filter: 'table',
  replacement: (_c, node) => {
    const collect = (n, out = []) => { for (const c of n.childNodes || []) { if (c.nodeName === 'TR') out.push(c); else collect(c, out); } return out; };
    const rows = collect(node).map((tr) => [...tr.childNodes].filter((c) => c.nodeType === 1).map((c) => c.textContent.trim().replace(/\|/g, '\\|').replace(/\s+/g, ' ')));
    if (!rows.length) return '';
    const head = `| ${rows[0].join(' | ')} |\n| ${rows[0].map(() => '---').join(' | ')} |`;
    return `\n\n${head}\n${rows.slice(1).map((r) => `| ${r.join(' | ')} |`).join('\n')}\n\n`;
  },
});

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const pages = [];
for (const file of walk(DIST).filter((f) => f.endsWith('.html'))) {
  let path = '/' + relative(DIST, file).replace(/\.html$/, '');
  path = path === '/index' ? '/' : path.replace(/\/index$/, '');
  if (EXCLUDE.has(path)) continue;
  const root = parse(readFileSync(file, 'utf8'));
  const title = root.querySelector('title')?.text.trim() ?? '';
  const desc = root.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';
  const main = root.querySelector('main');
  if (!main) continue;
  main.querySelectorAll('form').forEach((f) => f.replaceWith(parse('<p><em>[Contact form, available on the web page]</em></p>')));
  let md = td.turndown(main.innerHTML)
    .replace(/\]\((\/[^)\s]*)\)/g, (_m, u) => `](${SITE}${u})`)
    .replace(/\n{3,}/g, '\n\n').trim();
  const mdPath = path === '/' ? '/index.md' : `${path}.md`;
  const header = `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(desc)}\ncanonical: ${SITE}${path}\n---\n\n`;
  writeFileSync(join(DIST, mdPath), header + md + '\n');
  pages.push({ path, mdPath, title: title.replace(/ \| Digital Tsunami LLC$/, ''), desc });
}

pages.sort((a, b) => a.path.localeCompare(b.path));
const list = (arr) => arr.map((p) => `- [${p.title}](${SITE}${p.mdPath}): ${p.desc} (HTML: ${SITE}${p.path})`).join('\n');
writeFileSync(join(DIST, 'sitemap.md'), `# Digital Tsunami LLC: site map (Markdown)\n\nEvery public page on ${SITE} is available as Markdown. Each entry links the Markdown copy and the canonical web page.\n\n${list(pages)}\n`);
writeFileSync(join(DIST, 'llms.txt'), `# Digital Tsunami LLC

> Managed IT services (MSP), IT consulting, cybersecurity, network and wireless, Microsoft 365 and cloud, backup and recovery, and business VoIP for small businesses and nonprofits. Remote support anywhere in North America; onsite support limited to Indian River, St. Lucie, Martin, Palm Beach and Broward Counties, Florida. Based in Port St. Lucie.

The full Markdown site map is at ${SITE}/sitemap.md.

## Key facts
- Phone: 561-570-5414. Email: info@digitaltsunamillc.com
- Address: 488 SW Copperfield Ave, Port St. Lucie, FL 34953
- Languages: English and Spanish (Spanish-speaking staff available).
- Managed IT includes unlimited support time Monday to Friday, 9:00 AM to 5:00 PM; after-hours and weekend support at a discounted rate.
- Pricing: see ${SITE}/pricing
- Office hours: Monday to Friday, 9:00 AM to 5:00 PM Eastern. 24/7/365 support for contracted clients.
- Related: DT Cyber Security (https://dtcybersecurity.com), security awareness training and phishing testing; the Guided Faith Browser project (https://www.guidedfaithbrowser.org).

## Pages
${list(pages).replace(/ \(HTML: [^)]*\)/g, '')}
`);
console.log(`markdown-export: ${pages.length} pages, sitemap.md, llms.txt`);
