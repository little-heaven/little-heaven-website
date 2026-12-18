# Little Heaven — Parenthood Company Website

> **Everything Parenthood Needs. In One Place.**
> *Care. Discover. Nurture. Grow.*

Marketing and enquiry website for **Little Heaven**, a parenthood company based in Bengaluru. It is not a nanny agency site. Nanny care is one service among many, inside a wider ecosystem of baby care, mother wellness, consultations, development, children's interests, family experiences, products and community.

---

> **Design approach, per-page SEO/AEO notes and the Journal plan:** see [docs/DESIGN_APPROACH.md](docs/DESIGN_APPROACH.md). To add a blog post, add one entry to `lib/blog.js`.

## 1. Brand concept (from the developer brief)

**Three pillars**

| Pillar | Covers |
|---|---|
| Care & Wellness | Baby Care, Mother Wellness, Consultations |
| Growth & Experiences | Play & Learning, Children's Interests, Family Moments |
| Family & Lifestyle | Products, Community |

**Discovery-to-growth journey:** Explore → Discover → Identify → Nurture → Develop. The aim is never to label a child or force a specialisation, only to offer exposure and encouragement.

**Vision:** *As the baby grows, Little Heaven grows with the family.*

**Design direction:** warm, premium, elegant, welcoming and family-oriented. It must not look like a typical nanny, babysitting or childcare-recruitment site.

**Rules from the brief**
- Present Little Heaven as a parenthood company, not just a nanny service.
- Each available service has a clear description and a simple booking or enquiry journey.
- The architecture must scale to new services, memberships, product categories and locations.
- **Mother & Baby Essentials is shown as "Coming Soon"**, never as an available service.

**Operating model:** Little Heaven operates **city by city**. Right now **all services are open in Bengaluru, Karnataka**. The site says this in the header promo bar, hero, a dedicated "Where we operate" section on the home page, every service page, the about page, the FAQ, the contact page and the footer. More cities will be added as the company grows; add one to `CITIES` in [lib/data.js](lib/data.js).

---

## 2. Services (three care groups, one catalogue)

Every service lives **once**, in [lib/audience.js](lib/audience.js), with one name and one page (`/guide/<slug>`). A service that serves more than one group (for example Nanny care or Nutrition consultation) appears on each group's page under the same name.

| Care group | Page | Services |
|---|---|---|
| **Baby Care** (birth to about 5 years) | `/for/baby` | Nanny care (day & 24-hr), Baby massage, Baby hydrotherapy, Baby sleep consultation, Play & early learning, Speech & communication activities, Toddler programmes, School-readiness experiences, Sports & physical abilities, Arts & creativity, Skills & hobby classes |
| **Mom Care** | `/for/mom` | Postnatal massage, Breastfeeding & lactation support, Postnatal movement & pelvic floor, Postnatal emotional wellbeing support (**coming soon**) |
| **Baby & Mom Care** | `/for/baby-and-mom` | Nutrition consultation, Online paediatric & gynaecologist consultations, Parent & baby workshops, Parent circles & meetups, Expert talks & Q&As, Family assistance, Family outings & activities, Milestone celebrations, Mom & Baby Essentials (**coming soon**); plus the shared Nanny care, Breastfeeding & lactation support and Postnatal emotional wellbeing support |

The original eight category pages (`/services/*`) were retired. Their URLs redirect to the matching care group or service page (see `next.config.mjs`).

**Prices.** Only the nanny trials (₹3,499 Day, ₹4,999 24-hr) and the ₹1,999 consultations were set by the business. All other "Starts from" prices are proposals benchmarked to market research in [docs/PRICING_RESEARCH.md](docs/PRICING_RESEARCH.md). Confirm them before launch.

> Inclusions, exclusions and policy points (for example, no cry-it-out sleep training) are proposals. Review the copy with the team, and have clinical pages reviewed by a qualified clinician.

---

## 3. Tech stack and framework details

| Area | Choice |
|---|---|
| Framework | **Next.js 15** (App Router), React |
| Language | JavaScript (JSX), path alias `@/` set in `jsconfig.json` |
| Rendering | Fully **static** (SSG): every page is prerendered at build time |
| Styling | Plain CSS in `app/globals.css` (CSS variables, no CSS framework) |
| Fonts | `next/font/google`: **Young Serif** (headings) and **Nunito** (body) |
| Images | `next/image` via `components/Photo.jsx` (see section 6) |
| SEO | Per-page metadata, JSON-LD (`Organization`), `sitemap.xml`, `robots.txt` |
| Booking | No backend. The enquiry form opens a pre-filled **WhatsApp** message |
| Hosting | Any Node host (Vercel, Netlify, etc.). All pages are pre-built |

**Scripts**

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

---

## 4. Project structure

```
app/
  layout.js            Root layout: fonts, SEO metadata, JSON-LD, Nav, Footer, sticky bar
  page.js              Home
  services/[slug]/     One dynamic page for every service category
  about/ faq/ contact/ privacy/ terms/
  sitemap.js robots.js icon.svg
  llms.txt/route.js    /llms.txt summary for AI assistants (built from lib/data.js)
  opengraph-image.js   Link-preview card for the home page (and per-page ones in about/, contact/, faq/, services/[slug]/)
  globals.css          All styles and design tokens
components/
  Nav.jsx              Header: promo bar, main bar, services sub-nav, mobile menu
  Sections.jsx         All page sections (Hero, Pillars, Services, ServiceRows, NannyCare, FAQ, Footer...)
  BookForm.jsx         Enquiry form -> WhatsApp message (+ PlanButton deep links)
  WhatsAppFloat.jsx    Sticky bottom bar: WhatsApp + Chat buttons (every page)
  Photo.jsx Icon.jsx Logo.jsx JsonLd.jsx
lib/
  data.js              Single source of truth: brand copy, services, prices, FAQs, contact details
  content.js           Per-category 'Good to know' facts (with source links), FAQs, milestones
  seo.js               Page titles + descriptions, metadata helper, JSON-LD builders
  photos.js            Photo names, alt text and Pexels IDs
  ogImage.js           Renders the 1200x630 link-preview cards
next.config.mjs        Redirects: /packages -> Baby Care nanny section, /addons -> Consultations
```

### Pages

| Route | Purpose |
|---|---|
| `/` | Hero, the three care groups, popular bookings, how it works, growing up, where we operate, FAQ, Journal |
| `/for/baby`, `/for/mom`, `/for/baby-and-mom` | One page per care group: its services, shared services, FAQs |
| `/guide/<service>` | One page per service: "Starts from" price, what is included and not included, how it works, market references, sources, FAQs. `/guide/nanny-care` also holds the trials and packages |
| `/about` | The story, what makes us different, central philosophy |
| `/faq`, `/contact`, `/privacy`, `/terms` | Supporting pages (privacy and terms are draft placeholders) |
| `/blog`, `/blog/<post>` | The Journal |

---|---|
| `/` | Hero, pillars, 8 service cards, discovery journey, "grows with the family", Essentials Coming Soon, brand promises |
| `/services/baby-care` | Baby Care services plus the full **nanny care** block (steps, trials, packages, trust, add-ons) |
| `/services/mother-wellness`, `play-and-learning`, `consultations`, `family-moments`, `childrens-interests`, `products`, `community` | One page per category with a service list and an enquire button |
| `/about` | The story, what makes us different, central philosophy |
| `/faq`, `/contact`, `/privacy`, `/terms` | Supporting pages (privacy and terms are draft placeholders) |

---

## 5. Scalability: how to extend

Services and care groups are data-driven from [lib/audience.js](lib/audience.js).

- **Add a service:** add an object to `SERVICES` (`slug`, `title`, `audiences`, `status`, `short`, `included`, `excluded`, `how`, `providers`, `sources`, `faqs`). It gets a page, a card on each care group page, a nav menu entry, a booking-form option and a sitemap entry automatically. Add its photo at `public/images/services/<slug>.jpg` plus an alt text in `ALT`, and a "from" price in `PRICE_FROM`.
- **Use one name per service.** Never list the same service under a second title. To serve another care group, add it to `audiences`.
- **Make a service bookable:** add its slug to `BOOKABLE` (fixed price, "Book now"). Others show "Enquire now"; `status: "soon"` shows "Notify me".
- **Launch a coming-soon item:** change `status: "soon"` to `"available"`.
- **Move or merge a service:** change the slug and add a redirect in `next.config.mjs`.
- **Add a location:** edit `AREAS` and `CONTACT` in [lib/data.js](lib/data.js).
- **New icon:** add an SVG path to `components/Icon.jsx`.

Nanny trials and packages live in [lib/data.js](lib/data.js) (`trials`, `packages`).

---

## 6. Content to replace before launch

Search for `TODO` and "dummy" in [lib/data.js](lib/data.js) (the domain is already set to `https://littleheaven.in`):

- `WHATSAPP_NUMBER`: currently a placeholder.
- `SITE_URL`: your real domain (used by the sitemap, canonical URLs and Open Graph).
- `COMPANY` (legal name, address, GSTIN) and `CONTACT` (phone, email, hours): all dummy.
- Privacy policy and Terms: placeholder text; get them reviewed.
- Photos: drop files into `public/images/`. `hero.jpg` is picked up automatically on the home page. Otherwise it is skipped.

---

## 7. Key UI behaviours

- **Sticky bottom bar** on every page: *WhatsApp* (opens a WhatsApp chat) and *Chat with us* (jumps to the enquiry form).
- **Navigation:** the main bar has About, FAQs, Contact and Book/Enquire. A services sub-nav lists the 8 categories (on mobile they are inside the menu).
- **Book vs Enquire:** each service shows the action the client will actually take. **Book Now** for fixed-price services (nanny trials, priced consultations), **Enquire** for services that need a conversation (packages, pricing on enquiry), **Notify Me** for coming-soon items. The rule is `actionOf()` in [lib/data.js](lib/data.js); set `action: "book"` on a service to make it directly bookable. Buttons open `/contact?plan=...&mode=book|enquire#book`; the form pre-selects the service and mode, and has a Book / Enquire toggle. Booking adds a preferred start date. Submitting opens WhatsApp with "I'd like to BOOK…" or "I'd like to ENQUIRE about…".

---

## 8. Page content and sources

Each service page has: intro, service list with enquiry buttons, a sourced **Good to know** section, **How it works**, and **FAQs**. Play & Learning also has a milestone check-in section, and Consultations has "questions worth bringing". The facts are short paraphrases of public guidance, each linked to its source on the page. They are general information, not medical advice (a disclaimer appears on each page).

| Topic | Source |
|---|---|
| Safe sleep, sleep products | [AAP – A Parent's Guide to Safe Sleep](https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/A-Parents-Guide-to-Safe-Sleep.aspx) |
| Tummy time, screens, active play | [WHO – Guidelines for children under 5](https://www.who.int/publications/i/item/guidelines-on-physical-activity-sedentary-behaviour-and-sleep-for-children-under-5-years-of-age) · [WHO – Sit less, play more](https://www.who.int/news/item/24-04-2019-to-grow-up-healthy-children-need-to-sit-less-and-play-more) |
| Postnatal check-ups, first bath | [WHO – Postnatal care, 2022](https://www.who.int/news/item/30-03-2022-who-urges-quality-care-for-women-and-newborns-in-critical-first-weeks-after-childbirth) · [WHO – 2013 recommendations](https://www.ncbi.nlm.nih.gov/books/NBK190090/) |
| Maternal mental health | [WHO – Maternal mental health](https://www.who.int/teams/mental-health-and-substance-use/promotion-prevention/maternal-mental-health) |
| Breastfeeding | [WHO – Infant and young child feeding](https://www.who.int/News-Room/Fact-Sheets/Detail/Infant-and-Young-Child-Feeding) |
| Starting solids | [WHO – Complementary feeding guideline](https://www.who.int/publications/i/item/9789240081864) |
| Developmental milestones, screening | [CDC – Developmental milestones](https://www.cdc.gov/ncbddd/actearly/milestones/) |
| Play and early learning | [UNICEF](https://www.unicef.org/zimbabwe/stories/development-young-child-stimulation-and-early-learning-make-world-difference) · [Head Start](https://headstart.gov/publication/playful-fun-learning-environments-infants-toddlers) · [OECD](https://www.oecd.org/en/publications/quality-early-childhood-education_cd5ca149-en/full-report/component-2.html) |
| Sampling sports, late specialisation | [Johns Hopkins](https://www.hopkinsmedicine.org/health/conditions-and-diseases/sports-injuries/youth-sport-specialization) · [AAP 2019](https://www.aap.org/en/news-room/news-releases/aap/2019/aap-encourages-organized-sports-for-the-fun-of-it/) |
| Peer support for parents | [Scottish Government evidence review](https://www.gov.scot/publications/peer-support-perinatal-mental-health-review-evidence-provision-scotland-internship-project-report/pages/2) |

Guidance changes over time; re-check the links before launch and when updating.

---

## SEO, link previews and AEO

**Titles and descriptions** live in [lib/seo.js](lib/seo.js): one hand-written, unique title (about 30-60 characters, the `| Little Heaven` suffix is added automatically) and description (about 140-155 characters) per page. A new service category without an entry gets an auto-generated fallback.

**Link previews.** Sharing any page on WhatsApp, Facebook, LinkedIn, X or iMessage shows a **photo-style card + title + description**. Every page has Open Graph and Twitter tags. The card image is generated (1200x630): the home page shows the brand tagline; About, Contact, FAQs and each service page show their own title on the card. Privacy and Terms use the home card.

**Search (SEO):** canonical URL on every page, `lang="en-IN"`, `robots.txt`, `sitemap.xml` (12 pages), and Bengaluru, Karnataka geo tags. Privacy and Terms are set to `noindex` until their real text is added (delete the `noindex: true` lines in `lib/seo.js` then).

**Answer engines (AEO):**
- **Structured data (JSON-LD):** Organization + WebSite on every page; `Service`, `BreadcrumbList` and `FAQPage` on service pages; `FAQPage` on the home page and FAQs page (the same Q&As are visible on the page).
- **Direct answers:** a visible "Quick answers" section on the home page and a full FAQ page, written answer-first.
- **`/llms.txt`:** a plain-text summary of the company, services, prices, city and FAQs for AI assistants.
- **`robots.txt`:** explicitly welcomes search engines and AI crawlers (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended and others). To block AI training crawlers, remove their names from `AI_BOTS` in `app/robots.js`.

**Before launch:** set the real domain in `SITE_URL` ([lib/data.js](lib/data.js)). Link previews, the sitemap, canonicals and JSON-LD all use it, and until then they point at a placeholder domain. Replace the dummy company address, GSTIN, phone and email too, because they appear in the structured data and `/llms.txt`. After launch, check previews with the Facebook Sharing Debugger and the LinkedIn Post Inspector, and submit the sitemap in Google Search Console and Bing Webmaster Tools.

## Photos

Real, free-to-use stock photos (pregnancy, motherhood, babies, children, families) from [Pexels](https://www.pexels.com/license/) are in `public/images/`: the home hero, the three pillar cards, a photo beside each service page's heading, and the About page. File names, alt text and Pexels links are in [lib/photos.js](lib/photos.js) and [public/images/CREDITS.md](public/images/CREDITS.md). To swap a photo, replace the file with the same name. Before launch, consider using your own photos (with consent), especially for the home hero.

---

## 9. Developer brief (source document, full content)

*Little Heaven | Website Developer Brief: "Little Heaven: Everything Parenthood Needs. In One Place." Parenthood Company, Brand Concept & Website Developer Brief. Care. Discover. Nurture. Grow. A guide to understanding what Little Heaven stands for, the experience it wants to create for families, and the direction the website should communicate.*

### 1. The story behind Little Heaven

Parenthood is one of life's most beautiful journeys, but it can also be overwhelming. From the moment a baby joins a family, parents face new questions, responsibilities, decisions and experiences. They need guidance, trusted support, reliable services, meaningful activities and people they can depend on.

Today, these needs are often scattered across different providers. Parents may have to search separately for childcare, baby and mother wellness, consultations, developmental activities, trusted products, grooming, learning opportunities and family support.

**We believe parenthood deserves something better.**

Little Heaven was created not simply as a nanny service provider, but as a parenthood company: a trusted ecosystem where families can discover, access and experience support throughout their parenting journey.

### 2. What exactly is Little Heaven?

**Little Heaven is a parenthood-focused service and lifestyle platform** that brings together baby care, mother wellness, expert consultations, developmental activities, children's interests and skill-building opportunities, trusted baby products, family experiences and parent community.

We do not just want to help parents take care of their babies. We want to help families enjoy parenthood and give children opportunities to explore, learn and grow.

**Our three core pillars**

- **Care & Wellness:** Supporting mothers and babies through trusted care services, wellness programmes, consultations and professional assistance.
- **Growth & Experiences:** Helping children explore, learn and develop through age-appropriate activities such as art, music, cognitive play, speech and communication activities, toddler programmes and school-readiness experiences.
- **Family & Lifestyle:** Making family life easier and more enjoyable through trusted baby products, family assistance, social gatherings, parent communities and memorable family experiences.

### 3. Discovering every child's potential

Every child is unique. Some show an early interest in sports, others in music, art, dance, communication, technology, problem-solving or learning. Parents may notice these interests but not know how to recognise a child's strengths, explore them further or find suitable opportunities to nurture them.

**This is another gap Little Heaven wants to fill.**

We envision Little Heaven helping parents and children explore different fields, notice what a child enjoys and support those interests through age-appropriate activities, suitable instructors, mentors and structured programmes.

**Areas children can explore**

- **Sports & physical abilities:** Sports, movement, coordination, discipline and teamwork.
- **Arts & creativity:** Drawing, painting, music, dance, crafts and other creative interests.
- **Learning & intellectual development:** Curiosity, cognitive development, communication, problem-solving and early learning.
- **Skills & emerging interests:** Technology, science, public speaking, creative thinking and other areas children may enjoy exploring.
- **Hobbies & specialised training:** Connecting children with appropriate classes, coaches, instructors and mentors to develop interests over time.

**The discovery-to-growth journey**

1. **Explore:** Introduce children to a range of age-appropriate activities and experiences.
2. **Discover:** Observe their interests, preferences, strengths and enthusiasm.
3. **Identify:** Help parents understand which activities and fields their children naturally enjoy.
4. **Nurture:** Connect children with suitable classes, mentors, coaches and learning opportunities.
5. **Develop:** Support consistent practice, skill development and long-term growth as interests evolve.

The intention is not to label children, force a specialisation or decide their future too early. It is to offer exposure, encouragement and opportunities so children can discover their own paths.

### 4. The bigger vision

We want Little Heaven to become a brand parents associate with every important stage of their parenting journey, not only when they need childcare.

A family might first join when their baby is very young. As the child grows, the family can continue to find care and wellness support, developmental activities, learning and hobby opportunities, community experiences, family assistance and carefully selected products.

**As the baby grows, Little Heaven grows with the family.**

### 5. What makes Little Heaven different?

Traditional providers often focus on one service or one stage of childcare. Little Heaven aims to bring multiple parenting needs together in one trusted ecosystem and build a long-term relationship with families.

Our focus is broader than childcare: it includes care, wellness, childhood development, discovery of interests, skill-building, family lifestyle and meaningful experiences.

### 6. What we want parents to feel

- This is a place created for parents and families.
- I can find trusted support for my baby and myself.
- My child's development, interests and experiences matter here.
- I can discover services without searching across multiple platforms.
- This brand understands both the challenges and joys of parenthood.
- I can connect with a community of parents like me.

### 7. Website message and brand language

**Welcome to Little Heaven.**

**Everything Parenthood Needs. In One Place.**

From your baby's first days to their growing milestones, we're here to make your parenting journey easier, happier and more meaningful.

**Care. Discover. Nurture. Grow.**

From caring for your little one to discovering their interests, nurturing their talents and creating meaningful family experiences, we're here for every step of parenthood.

### 8. Direction for the website developer

The website should **not** look like a typical nanny agency, babysitting website or childcare recruitment platform. It should feel like a premium parenthood ecosystem and lifestyle brand.

- **Brand positioning:** Present Little Heaven as a parenthood company, not just a nanny or childcare service.
- **Visual identity:** Warm, premium, elegant, welcoming and family-oriented.
- **Navigation:** Make it easy to discover Baby Care, Mother Wellness, Development, Consultations, Experiences, Children's Interests, Products and Community.
- **Service discovery:** Give each available service a clear description and a straightforward booking or enquiry journey.
- **Scalability:** Build the website architecture to accommodate new services, memberships, product categories and locations as the company grows.
- **Future offerings:** Present Mother & Baby Essentials as a 'Coming Soon' offering, not as a currently available service.

> **Note:** the brief's navigation names *Development* and *Experiences* were renamed on the site to **Play & Learning** and **Family Moments** at the client's request, because the originals were too broad.

### 9. The central philosophy

Parenting is not just about keeping a child healthy, safe and happy. It is also about helping them discover who they are, what they love and what they may want to become.

Parents should not have to independently search for every class, coach, mentor, service or developmental opportunity. Little Heaven wants to become a bridge between a child's curiosity and the opportunities that can help nurture it.

Our ambition is to support a child's journey from their first milestones to discovering passions, developing skills and building confidence, while supporting parents and the whole family along the way.

**LITTLE HEAVEN: WE ARE NOT JUST BUILDING A SERVICE PLATFORM. WE ARE BUILDING A WORLD AROUND PARENTHOOD.**

---

## 10. Git

```bash
git remote -v   # origin -> https://github.com/little-heaven/little-heaven-website.git
git push -u origin main
```
