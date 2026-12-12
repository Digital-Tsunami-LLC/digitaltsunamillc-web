// robots.txt: allows crawling unless PUBLIC_SITE_LIVE is "false".
import { site } from '../data/site.js';

export function GET() {
  const live = import.meta.env.PUBLIC_SITE_LIVE !== 'false';
  const body = live
    ? `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap-index.xml\n\n# AI assistants: plain-Markdown copies of every page\n# Site summary: ${site.url}/llms.txt\n# Markdown site map: ${site.url}/sitemap.md\n`
    : `# Pre-launch preview: not for indexing\nUser-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
