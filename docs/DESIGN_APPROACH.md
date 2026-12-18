> **Superseded structure.** This document describes the original eight category pages (`/services/*`), which were folded into three care groups (Baby Care, Mom Care, Baby & Mom Care) with one page per service. The SEO and AEO reasoning below is still useful. For the current structure see the README and [lib/audience.js](../lib/audience.js).

# Little Heaven: design approach, page by page, with SEO and AEO notes

Last updated: 15 Dec 2026. Keyword data: OpenRush (search index and live Google SERP, India / Bengaluru).

## 1. The approach: task-first, like an app

Inspired by modern mobile "home" screens (a short header, one row of quick actions, an icon-tile grid, a recent-items list and a bottom tab bar). It is adapted for parents, not copied.

**Why:** a parent arrives with one need ("I need a nanny", "I'm recovering after birth", "my toddler needs activities"). The page should answer that in the first screen, with one clear next step.

**Principles**

1. **Need before brand.** Lead with what the parent wants to do, not with what we are.
2. **One action per item.** Every item ends in exactly one of three verbs: **BOOK NOW** (fixed price), **ENQUIRE** (needs a conversation) or **NOTIFY ME** (coming soon). No vague "Learn more".
3. **Same pattern everywhere.** Icon tile = a category. Row with a pill = a specific service. Learned once, understood on every page.
4. **Prices are visible.** Tiles and rows show "From ₹3,499" or "₹1,999" where we have a fixed price, which builds trust and answers "how much?", the most common question.
5. **Short screens on phones.** Hero photo and the four-word strip hide on phones so service tiles are visible within the first scroll. Photos return on tablet and desktop.
6. **Always reachable.** Phones get an app-style bottom tab bar: Home, Services, a floating **Book** button, WhatsApp (brand green) and Chat. Tablet and desktop keep the WhatsApp and Chat bar.
7. **Warm, not corporate.** Royal Sapphire palette, Young Serif headings, Nunito body, real family photos, plain language.
8. **City-wise honesty.** "All services open in Bengaluru, Karnataka" is stated in the header, the promo strip, the home page and the footer.

### Home screen anatomy

| Block | Mobile | Desktop | Purpose |
|---|---|---|---|
| Promo strip | Location + tagline | Tagline + "Explore services" | Trust and location |
| Header | Logo, BOOK NOW | Logo, location pill, BOOK NOW | Primary action always visible |
| Category bar | Horizontal scroll | Full row, ends with Journal | Jump straight to a category |
| Hero | Headline, one line, 2 buttons | Same plus photo and the Care / Discover / Nurture / Grow strip | Say what we are in one glance |
| **What do you need today?** | Swipeable need cards | Row of five | Need-based entry: nanny, mum recovery, doctor, toddler play, meet parents |
| **Services tiles** | 2 columns, icon + name + price chip | 4 columns, adds a one-line description | The 8 categories, with status (From ₹, Enquire, Coming soon) |
| **Popular with new parents** | List rows | List rows | Six top services, each with one action pill |
| How it works | 3 steps | 3 steps | Remove fear of the process |
| Three pillars | Cards | Cards | The "world around parenthood" story |
| City band | Chips | Chips | Where we operate |
| Discovery journey | 5 steps | 5 steps | Explore → Discover → Identify → Nurture → Develop |
| Quick answers | 5 Q&As | 5 Q&As | AEO block |
| CTA | Explore / Enquire | Explore / Enquire | Close |

"As the baby grows, Little Heaven grows with the family" and "What you can expect" moved to the About page to keep Home short.

## 2. What parents actually search (OpenRush, India, Dec 2026)

| Search term | Monthly searches | Intent | Note |
|---|---|---|---|
| nanny in india | 4,400 | commercial | Low competition |
| nanny services bangalore | 1,000 (2,400 in Nov) | commercial | Our main local term |
| caretaker in bangalore | 880 | commercial | Broader, not baby-specific |
| nanny agency bangalore | 140 | commercial | We are not a plain agency; use sparingly |
| part time nanny in bangalore | 90 | informational | Day Nanny page copy covers it |
| home care services bangalore | 2,400 | commercial | Mostly elderly and nursing; avoid chasing |
| lactation consultants in bangalore | 590 | commercial | Fits Mother Wellness |
| postnatal care bangalore | 260 | commercial | Small but exactly our service |
| breastfeeding india / in india | 6,600 | informational | Best blog topic |
| lactation india | 3,600 | informational | Blog |
| exclusive breastfeeding in india | 480 | informational | Blog |
| best breast pump in india | 1,900 | commercial | Future Essentials page |
| baby carrier / baby walker / baby stroller | about 60,500 each | transactional | Very competitive; future Essentials, not now |

**Reading the data**

- Parents write **"Bangalore"** and **"nanny"**. We keep "Bengaluru" as the brand spelling and include "Bangalore" in the Baby Care and Mother Wellness titles, and "Bengaluru (Bangalore)" in the Baby Care description.
- Searches for hydrotherapy, online paediatric consults, toddler classes and mom groups returned no measurable volume in the index. That means they are small, long-tail searches, not that nobody wants them. We use natural wording for those pages and let the Journal capture the informational demand.
- The SERP for "nanny services bangalore" has an **AI Overview, a local map pack, People Also Ask, short videos and related searches**. Results are mostly directories (BookMyBai, Sulekha, JustDial), Facebook groups and a few agencies. Our difference: verified nannies, a trial first, and a full parenthood company behind it.
- **People Also Ask is all about cost** ("How much does a nanny cost in Bangalore?", "per 24 hours?", "per month?"). We added a plain-answer FAQ on the Baby Care page using our real trial prices, with FAQ markup.
- Not covered: the SERP "short videos" and the local map pack. The map pack needs a **Google Business Profile**, which cannot be done in code (see section 5).

## 3. Page by page

For each page: purpose, the one primary action, title and description (as published), main H1, target words, and AEO / SEO elements. Titles get " | Little Heaven" added automatically.

### Home `/`
- **Purpose:** route a parent to the right service in one tap. **Primary action:** BOOK NOW / pick a need.
- **Title:** Little Heaven | Parenthood Company in Bengaluru
- **Description:** Everything parenthood needs, in one place. Nanny services, baby care, postnatal care, consultations, child development and parent community in Bengaluru.
- **H1:** Everything Parenthood Needs. In One Place.
- **Words:** parenthood company, nanny services, baby care, postnatal care, Bengaluru.
- **AEO / SEO:** Organization and WebSite JSON-LD, FAQPage markup for the 5 quick answers, "Now open in Bengaluru, Karnataka" in plain text, share card.

### Baby Care `/services/baby-care`
- **Purpose:** book a nanny trial, then a package; hydrotherapy and massage. **Action:** BOOK NOW (trial) / ENQUIRE.
- **Title:** Nanny & Baby Care Services in Bangalore
- **Description:** Verified nannies for day and 24-hour newborn care, plus baby hydrotherapy and sleep routines at home in Bengaluru (Bangalore). 4-day trial from ₹3,499.
- **Words:** nanny services Bangalore, newborn care, 24-hour nanny, day nanny, baby hydrotherapy, nanny trial.
- **AEO:** FAQ on cost (matches the People Also Ask questions), Service + Breadcrumb + FAQ JSON-LD, sourced AAP safe-sleep facts, answer-first paragraphs.

### Mother Wellness `/services/mother-wellness`
- **Title:** Postnatal Care & Lactation Help, Bangalore
- **Description:** Postnatal mom care, massage, lactation and breastfeeding guidance and gentle recovery support at home in Bengaluru. Book alone or with nanny care.
- **Words:** postnatal care Bangalore, lactation consultant, breastfeeding guidance, recovery at home.
- **AEO:** WHO postnatal and breastfeeding facts with source links, FAQ markup.

### Play & Learning `/services/play-and-learning`
- **Title:** Baby & Toddler Play Classes in Bengaluru
- **Words:** toddler classes, sensory play, speech activities, school readiness. Evidence: UNICEF, OECD and Head Start play-based learning.

### Consultations `/services/consultations`
- **Title:** Online Paediatric & Nutrition Consultations
- **Words:** online paediatrician, nutrition consultation for mothers and babies, ₹1,999. Medical disclaimer shown.

### Family Moments `/services/family-moments`
- **Title:** Family Events & Parent Workshops, Bengaluru
- **Words:** parent workshops, family outings, milestone celebrations.

### Children's Interests `/services/childrens-interests`
- **Title:** Discover Your Child's Interests, Bengaluru
- **Words:** sports, arts, hobby classes for kids. Evidence: AAP and Johns Hopkins on sport sampling; no early labels.

### Products `/services/products` (coming soon)
- **Title:** Mother & Baby Essentials: Coming Soon. **Action:** NOTIFY ME (WhatsApp).
- **Later:** product pages should target "best breast pump in india" and similar buying guides once products exist.

### Community `/services/community`
- **Title:** Parent Community & Meetups in Bengaluru
- **Words:** parent circles, meetups, expert talks. Evidence: peer-support research (noted as mixed and mainly for mothers).

### The Journal `/blog` and `/blog/[slug]` (new)
- **Purpose:** warm, useful reading for mothers **and** fathers; the main way to win informational and answer-engine searches.
- **Title:** The Journal: Parenting Tips for Mums & Dads
- **Topics:** For Mums, For Dads, For Both of You, Little Ones.
- **Per post:** unique title (45–60 characters) and description (130–155), a direct 1–2 sentence **answer** box first, short headings, optional Q&A with FAQ markup, a sources line for health claims, a medical disclaimer, links to the related service. BlogPosting + Breadcrumb JSON-LD, its own share card, included in sitemap and llms.txt automatically.
- **Voice:** warm, short sentences, no guilt, no scare words, speaks to both parents.

### About `/about`, FAQs `/faq`, Contact `/contact`
- **About:** story, vision, "grows with the family", what to expect. **Title:** About Us: The Parenthood Company.
- **FAQs:** every question has answer-first text and FAQPage markup. Includes the city question.
- **Contact:** the Book / Enquire form (category, then service, then details, then WhatsApp). Action wording matches the buttons that lead here.
- **Privacy, Terms:** placeholder text, `noindex` until real text is added.

## 4. SEO and AEO benefits of this approach

- **Clear intent per page.** One topic, one H1, one action, which is what search engines and AI assistants reward.
- **Answer-first writing.** A direct sentence at the top of home FAQs, service intros and blog posts is easy for AI answers and featured snippets to quote.
- **Structured data everywhere:** Organization, WebSite, Service, BlogPosting, Breadcrumb, FAQPage.
- **Prices and place in plain text** ("from ₹3,499", "Bengaluru, Karnataka") support local and "how much" queries.
- **Internal links by need:** need cards, tiles, list rows, category bar, footer and blog "Related" links.
- **Crawl signals:** sitemap (12 pages plus blog posts), robots with named AI crawlers, `/llms.txt`, canonical tags, `en-IN`.
- **Share cards:** every page and blog post has its own 1200×630 image, title and description.
- **Speed and usability:** static pages, optimised images, large tap targets, no horizontal scroll at 320–1440 px.

## 5. What still needs you (cannot be done in code)

1. **Real domain.** Set `SITE_URL` in `lib/data.js`. Then run OpenRush `audit_site` and `inspect_ai_visibility` on the live domain (they cannot read localhost).
2. **Google Business Profile** for Little Heaven, Bengaluru (service-area business). This is the way into the local map pack, which shows on "nanny services bangalore".
3. **Real phone, email, WhatsApp number, address, GST** (all placeholders now).
4. **Real reviews and a short video** later. Both appear in the results parents see.
5. **Real Privacy and Terms**, then remove `noindex`.

## 6. Journal plan (start tomorrow)

Adding a post is one entry in `lib/blog.js` (instructions at the top of the file). A post dated in the future stays hidden until that date (India time).

Suggested first ten, chosen from the search data and the People Also Ask questions:

| # | Working title | Topic | Aim |
|---|---|---|---|
| 1 | Breastfeeding in the first week: what's normal | Mums | "breastfeeding india", lactation |
| 2 | How much does a nanny cost in Bangalore? A plain guide | Together | People Also Ask on cost |
| 3 | A dad's first week: 7 things that really help | Dads | Father audience |
| 4 | Newborn sleep: safe sleep basics (AAP) | Little ones | Trust, safety |
| 5 | When to call a lactation consultant | Mums | "lactation consultants in bangalore" |
| 6 | Postnatal recovery: what the first six weeks look like | Mums | "postnatal care bangalore" |
| 7 | How to choose and trial a nanny: a parent's checklist | Together | Nanny trial, trust |
| 8 | Sharing night feeds: a simple plan for two | Together | Both parents |
| 9 | Milestones by age, without the pressure (CDC) | Little ones | Milestones |
| 10 | Play ideas for babies under one, at home | Little ones | Play & Learning |

Each post: answer box first, 600–1,000 words, one source for each health claim, a link to the matching service and a closing line that invites a WhatsApp message.
