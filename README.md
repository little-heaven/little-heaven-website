# Little Heaven — Parenthood Company Website

> **Everything Parenthood Needs. In One Place.**
> *Care. Discover. Nurture. Grow.*

Marketing and enquiry website for **Little Heaven**, a parenthood company based in Bengaluru. It is not a nanny agency site. Nanny care is one service among many, inside a wider ecosystem of baby care, mother wellness, consultations, development, children's interests, family experiences, products and community.

---

## 1. Brand concept (from the developer brief)

**Three pillars**

| Pillar | Covers |
|---|---|
| Care & Wellness | Baby Care, Mother Wellness, Consultations |
| Growth & Experiences | Development, Children's Interests, Experiences |
| Family & Lifestyle | Products, Community |

**Discovery-to-growth journey:** Explore → Discover → Identify → Nurture → Develop. The aim is never to label a child or force a specialisation, only to offer exposure and encouragement.

**Vision:** *As the baby grows, Little Heaven grows with the family.*

**Design direction:** warm, premium, elegant, welcoming and family-oriented. It must not look like a typical nanny, babysitting or childcare-recruitment site.

**Rules from the brief**
- Present Little Heaven as a parenthood company, not just a nanny service.
- Each available service has a clear description and a simple booking or enquiry journey.
- The architecture must scale to new services, memberships, product categories and locations.
- **Mother & Baby Essentials is shown as "Coming Soon"**, never as an available service.

---

## 2. Services

All services are planned and available except Products.

| Category (nav) | Services |
|---|---|
| **Baby Care** | **Nanny care** (day and 24-hr, 4-day trials, 3 packages, add-ons; the complete nanny offering), Baby hydrotherapy, Baby massage & sleep routine |
| **Mother Wellness** | Postnatal mom care & massage, Breastfeeding & recovery guidance, Gentle postnatal movement & wellbeing |
| **Development** | Cognitive & sensory play, Speech & communication, Toddler programmes, School-readiness |
| **Consultations** | Nutrition (₹1,999), Online paediatric & gynaecologist (₹1,999), Lactation & sleep consultations |
| **Experiences** | Family experiences, Parent & baby workshops, Milestone celebrations |
| **Children's Interests** | Sports, Arts & creativity, Learning, Skills & emerging interests, Hobbies & specialised training |
| **Products** | Mother & Baby Essentials (**Coming Soon**) |
| **Community** | Parent circles & meetups, Expert talks & Q&As, Family assistance |

**Pricing on the site (real, from the original brief):** Day Nanny trial ₹3,499 · 24-hr Nanny trial ₹4,999 · each consultation add-on ₹1,999. Nanny packages 1–3 are "get a quote". Every other service shows "Pricing on enquiry". No prices have been invented.

> The service lists beyond nanny care, hydrotherapy and consultations were drafted from the brief's themes. Review the copy and details with the team before launch.

---

## 3. Tech stack and framework details

| Area | Choice |
|---|---|
| Framework | **Next.js 15** (App Router), React |
| Language | JavaScript (JSX), path alias `@/` set in `jsconfig.json` |
| Rendering | Fully **static** (SSG): every page is prerendered at build time |
| Styling | Plain CSS in `app/globals.css` (CSS variables, no CSS framework) |
| Fonts | `next/font/google`: **Fraunces** (headings) and **Quicksand** (body) |
| Images | `next/image` via `components/Photo.jsx` (see section 6) |
| SEO | Per-page metadata, JSON-LD (`Organization`), `sitemap.xml`, `robots.txt` |
| Booking | No backend. The enquiry form opens a pre-filled **WhatsApp** message |
| Hosting | Any Node or static host (Vercel, Netlify, etc.) |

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
  globals.css          All styles and design tokens
components/
  Nav.jsx              Header: promo bar, main bar, services sub-nav, mobile menu
  Sections.jsx         All page sections (Hero, Pillars, Services, ServiceRows, NannyCare, FAQ, Footer...)
  BookForm.jsx         Enquiry form -> WhatsApp message (+ PlanButton deep links)
  WhatsAppFloat.jsx    Sticky bottom bar: WhatsApp + Chat buttons (every page)
  Photo.jsx Icon.jsx Logo.jsx
lib/
  data.js              Single source of truth: brand copy, services, prices, FAQs, contact details
next.config.mjs        Redirects: /packages -> Baby Care nanny section, /addons -> Consultations
```

### Pages

| Route | Purpose |
|---|---|
| `/` | Hero, pillars, 8 service cards, discovery journey, "grows with the family", Essentials Coming Soon, brand promises |
| `/services/baby-care` | Baby Care services plus the full **nanny care** block (steps, trials, packages, trust, add-ons) |
| `/services/mother-wellness`, `development`, `consultations`, `experiences`, `childrens-interests`, `products`, `community` | One page per category with a service list and an enquire button |
| `/about` | The story, what makes us different, central philosophy |
| `/faq`, `/contact`, `/privacy`, `/terms` | Supporting pages (privacy and terms are draft placeholders) |

---

## 5. Scalability: how to extend

Everything is data-driven from [lib/data.js](lib/data.js).

- **Add a service:** add an object to a category's `services` array. It appears on that category page, in the booking-form dropdown, and in the JSON-LD offers automatically.
- **Add a category:** add an object to `categories` (`slug`, `title`, `icon`, `pillar`, `short`, `intro`, `services`). It gets a page, a nav link, a footer link, a home card and a sitemap entry automatically.
- **Launch a coming-soon item:** change `status: "soon"` to `"available"`.
- **Add a membership or location:** add a category or edit `AREAS` and `CONTACT`. The structure doesn't need to change.
- **New icon:** add an SVG path to `components/Icon.jsx`.

Service fields: `id`, `title`, `text`, `points[]`, `status` (`available` | `soon`), optional `price` (number), `priceNote`, `icon`.

---

## 6. Content to replace before launch

Search for `TODO` and "dummy" in [lib/data.js](lib/data.js):

- `WHATSAPP_NUMBER`: currently a placeholder.
- `SITE_URL`: your real domain (used by the sitemap, canonical URLs and Open Graph).
- `COMPANY` (legal name, address, GSTIN) and `CONTACT` (phone, email, hours): all dummy.
- Privacy policy and Terms: placeholder text; get them reviewed.
- Photos: drop files into `public/images/`. `hero.jpg` is picked up automatically on the home page. Otherwise it is skipped.

---

## 7. Key UI behaviours

- **Sticky bottom bar** on every page: *WhatsApp* (opens a WhatsApp chat) and *Chat with us* (jumps to the enquiry form).
- **Navigation:** the main bar has About, FAQs, Contact and Book/Enquire. A services sub-nav lists the 8 categories (on mobile they are inside the menu).
- **Enquiry flow:** every service's *Enquire* button opens `/contact?plan=...#book` with that service pre-selected. Submitting opens WhatsApp with the details filled in.

---

## 8. Git

```bash
git remote -v   # origin -> https://github.com/little-heaven/little-heaven-website.git
git push -u origin main
```
