# SEO to-do (rule: never drop pages, enrich every page and make it unique)

Status: [x] done, [~] started, [ ] to do

## A. Schema markup (every page group)
- [~] `lib/schema.js` helpers: WebPage, CollectionPage + ItemList, Place, BlogPosting, Article (age guides), HowTo
- [x] Blog index: Blog + ItemList; blog posts: BlogPosting with wordCount, section, keywords, about, citation
- [x] Area pages: CollectionPage about a Place with an ItemList of services; areas index
- [x] Service-in-area and add-on pages: WebPage + Service (areaServed, offer)
- [x] Journal guides by area: BlogPosting about the Service and the Place; index pages as collections
- [x] Age guides: Article with citations and mentions
- [x] About, Contact, How it works (HowTo), Privacy, Terms, Book
- [x] Validate every page's JSON-LD parses, and check types per group

## B. Internal links (every page)
- [~] `lib/links.js` and `components/RelatedLinks.jsx`
- [x] Service guide -> its 12 area pages, add-on page, age guides
- [x] Area page -> journal guides for the area, age guides, nearby areas
- [x] Service-in-area -> journal guide, add-on page, age guides, packages that include it, nearby areas
- [x] Add-on page -> journal guide, service page, age guides
- [x] Journal guide by area -> service, area, add-on, age guides, same service in nearby areas, other guides in the area
- [x] Journal posts -> related services in popular areas, age guides
- [x] Age guides -> services in popular areas
- [ ] Check no page is an orphan (every sitemap URL has at least 3 internal links in)

## C. Competitor research (done, see docs/COMPETITOR-RESEARCH.md; Bengaluru, Delhi, Mumbai)
- [x] Pick the target searches per page group (service, service + area, add-on, journal topics)
- [x] Find who ranks on page 1 for each; list competitors
- [x] For each ranked page, list its sections (headings), FAQs, schema, media, trust signals
- [x] Build a table: section -> how many top pages have it -> do we have it
- [x] Turn the gaps into section templates per page group

## C2. Keyword research per service (done, see COMPETITOR-RESEARCH.md)
- [x] Demand for all service and package groups (India-wide)
- [ ] Narrower seeds for yoga, nutrition, hydrotherapy; Bengaluru-only volumes

## D. Enrich the pages (unique data on each page, from section C)
- [ ] Add-on pages (5% unique): add-on specific sections, who it suits, how it combines, sample plan
- [ ] Area pages (9% unique): area specific sections (locality notes, visit timings, FAQs)
- [ ] Journal guides by area (8% unique): remove repeated blocks, add area and service specific sections
- [ ] Service-in-area pages (26% unique): more area specific data
- [ ] Service guides: sections competitors have (price table, comparison, reviews/proof, process, safety)
- [ ] Re-run the duplicate-content audit (`docs` script) and track the unique % per group

## E. Journal (blog) enrichment
- [ ] Audit the 28 posts against the sections top-ranked articles have (key takeaways, contents list, steps, when to see a doctor, sources, author and reviewer, FAQs, related reading)
- [ ] Add missing sections to each post; add a "reviewed by" line once a clinician signs off
- [ ] Add more posts for gaps found in competitor research
- [ ] Internal links from every post to services, areas and age guides

## F. Still open from before
- [ ] Google Search Console: verify and submit https://www.littleheaven.in/sitemap.xml
- [ ] Google Business Profile and directory listings
- [ ] Confirm GSTIN, cancellation and refund policy, and which areas are really served
- [ ] Clinician review of health content
- [ ] Reviews and proof from real customers
