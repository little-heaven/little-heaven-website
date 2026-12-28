# Little Heaven website: project rules

## SEO: one title and description per page
- Every package, service, expert and coming-soon page (`/guide/[slug]`) must have its own unique `<title>` and meta description. Never reuse one across plans.
- By default they are built in `app/guide/[slug]/page.js` (`generateMetadata`) from the service title, `short` text and price. To write them by hand, add `metaTitle` and/or `metaDescription` to that service in `data/services.json`.
- Titles: about 60 characters or fewer, service name first, city included when it fits. Descriptions: about 150 characters, say what the plan is, give the price or "From" price, and mention Bengaluru.
- Other pages (home, /packages, /for/*, /blog/*, etc.) set theirs through `lib/seo.js` (`PAGES`) or `buildMeta`. A new page needs its own entry there, plus a line in `lib/sitemaps.js` (in the right group: pages, services, areas or blog).
- When adding a service, check no other page has the same title or description.

## Data
- Services, prices, durations, plans: `data/services.json` is the single source of truth. Prices render through `components/PriceTag.jsx` in Roboto; durations through `components/DurationBadges.jsx`.
- Bump `CONTENT_UPDATED` in `lib/data.js` when content changes (sitemap lastmod).

## Git
- Commit messages end with `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`. Do not push unless asked.
