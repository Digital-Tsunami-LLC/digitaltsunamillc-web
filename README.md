# digitaltsunamillc.com

Marketing site for Digital Tsunami LLC. Built with Astro and deployed on Netlify, using the same setup as dtcybersecurity.com.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Where things live

- `src/data/site.js`: phone, email, address, hours, service list, sister-site links and vendors. Edit this one file to change them site-wide.
- `src/pages/`: one file per page. Service pages use `src/layouts/Service.astro`.
- `src/components/ContactForm.astro`: the Netlify contact form.
- `public/_redirects`: 301 redirects from every URL on the old WordPress site.

## Launch switch (search engines)

Until launch, every page is `noindex` and `robots.txt` blocks crawling. On launch day set the environment variable
`PUBLIC_SITE_LIVE=true` in Netlify (Project configuration > Environment variables) and redeploy.

## Forms

| Form name | Page | Notifications |
|---|---|---|
| `contact` | /contact | info@digitaltsunamillc.com |

Notifications are set in Netlify (Project configuration > Notifications > Form submission notifications), not in code.

## DNS (at launch)

DNS stays at GoDaddy. Only the website records change:
- `www` CNAME → the Netlify project's `*.netlify.app` address
- apex `@` A record → Netlify's load balancer (see Netlify > Domain management for the current IP)

Do not touch MX, TXT (SPF/DKIM/DMARC), autodiscover or `training` records.
