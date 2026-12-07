// robots.txt: blocks all crawling until PUBLIC_SITE_LIVE is "true" in Netlify.
import { site } from '../data/site.js';

export function GET() {
  const live = import.meta.env.PUBLIC_SITE_LIVE === 'true';
  const body = live
    ? `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap-index.xml\n`
    : `# Pre-launch preview: not for indexing\nUser-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
