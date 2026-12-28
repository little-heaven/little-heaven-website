# Little Heaven: SEO launch checklist (phases 1 and 2)

## Phase 1: Foundations

### A. Ship what is already built
- [ ] `git push` (commit 5cdf9b5: meta titles/descriptions, real contact details, address, GSTIN).
- [ ] Enter the 15 titles/descriptions in the CRM (plan edit screen, "Search (SEO)") or ask Claude to write them to MongoDB. Source: `data/services.json` (`metaTitle`, `metaDescription`). The live site reads MongoDB, not this file.
- [ ] Vercel (website project) env vars: `NEXT_PUBLIC_CRM_URL=https://little-heaven-crm.vercel.app`, `MONGODB_URI`, `MONGODB_DB=little_heaven`, then redeploy.
- [ ] Confirm GSTIN 29AAZFT2848L1Z1 and legal name are right for Little Heaven (the GSTIN was taken from trripah.com).

### B. Google Search Console
1. Go to search.google.com/search-console and add a **Domain** property for `littleheaven.in`.
2. Verify with the DNS TXT record Google shows (add it where the domain's DNS is managed). Alternative: URL-prefix property, copy the verification token, set `GOOGLE_SITE_VERIFICATION` in Vercel, redeploy.
3. Sitemaps, then submit: `https://littleheaven.in/sitemap.xml`
4. URL Inspection, then "Request indexing" for: `https://littleheaven.in/`, `https://littleheaven.in/packages`, and the 5 package pages.

### C. Google Analytics
1. analytics.google.com, create a GA4 property and a Web data stream for `littleheaven.in`.
2. Copy the Measurement ID (`G-XXXXXXXXXX`), set `NEXT_PUBLIC_GA_ID` in Vercel, redeploy.

## Phase 2: Off-site listings

### Use identical details everywhere (name, address, phone must match exactly)
- **Name:** Little Heaven
- **Phone / WhatsApp:** +91 72041 64314
- **Email:** team@littleheaven.in
- **Website:** https://littleheaven.in
- **Address:** Tejas Arcade, 527/B, Dr Rajkumar Rd, Rajajinagar, Bengaluru, Karnataka 560010
- **Hours:** Every day, 8 am to 8 pm
- **Service area:** Bengaluru (Indiranagar, Koramangala, HSR Layout, Whitefield, Jayanagar, JP Nagar, Marathahalli, Bellandur, Sarjapur Road, Hebbal, Yelahanka, Electronic City)

### Short description (about 150 characters)
Newborn, baby and mother care at home in Bengaluru: trained caregivers, postnatal massage, lactation support and expert consultations.

### Long description
Little Heaven is a parenthood company in Bengaluru. We bring trained, verified caregivers and experts to your home: newborn and infant care, toddler care, postnatal mother care, baby and postnatal massage, lactation support, physiotherapy, nutrition consultations and more. Choose a care package or add single services, see prices up front, and book on WhatsApp.

### Google Business Profile (do this first)
1. business.google.com, add business "Little Heaven".
2. Because services happen at the customer's home, choose **"I deliver goods and services to my customers"** (service-area business). Hide the street address if you do not want customers visiting Tejas Arcade; set the service area to Bengaluru.
3. Primary category: pick the closest available (for example "Child care agency" or "Baby care"; "Postnatal care" / "Home health care service" as additional). Check what Google offers when you set it up.
4. Add phone, website, hours, the descriptions above, 5+ photos (team, caregiver at work with consent, logo).
5. Services tab: add the main services with prices (from the website).
6. Verify (video or phone, as Google requires).
7. After each service, send the client the profile's review link and ask for a written review.

### Directories (same details each time)
| Directory | Link | Notes |
|---|---|---|
| Justdial | justdial.com/free-listing | Categories: baby care services, nanny, postnatal care |
| Sulekha | sulekha.com (add business) | Categories: baby sitters/nanny, baby massage |
| LBB | lbb.in (suggest a listing) | Pitch for parent/baby roundups |
| UrbanPro | urbanpro.com (register as a trainer/provider) | Services with prices |
| Meetup | meetup.com | Only when there are real events or a parent circle |

### Rules
- Never invent credentials in listings (no IBCLC, doctor or nurse claims unless confirmed).
- Do not describe hydrotherapy as "at home" until that is confirmed.
- Keep prices in listings the same as the website.
