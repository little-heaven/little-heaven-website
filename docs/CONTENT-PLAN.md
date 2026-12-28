# Plan: make all 1,110 pages unique (never drop a page)

Rule from areas.js stays: write only what is true for Little Heaven. No invented landmarks, distances, reviews or credentials.

## 1. Split the data by what clients need and search

Every service belongs to one or more client needs. Needs drive wording, FAQs and links.

| Need (what the parent is thinking) | Services | What people search (India, monthly) |
|---|---|---|
| Rest and recovery (mum) | postnatal massage, postnatal mother care, postpartum physiotherapy, postnatal yoga, mother and baby massage combo | prenatal massage 1,300; home physiotherapy 14,800; home visit physiotherapy 6,600 |
| Feeding and nutrition | breastfeeding, lactation consultant, maternal nutrition, nutritionist | consultant lactation 9,900; breastfeeding consultant 9,900 |
| Sleep and night support | night nanny, newborn and infant care, additional caregiver hours | nanny for newborn 2,900; infant nanny 2,900; newborn night nanny 110 |
| Baby comfort and bonding | baby massage, baby hydrotherapy, baby bathing, massage and bathing combo | infant massage 1,900; how to massage newborn 390; massage for gas 210 |
| Mind and wellbeing | postnatal emotional wellbeing | postpartum depression counselling 2,900; Edinburgh scale 1,300 |
| Play and development | sensory activities, milestones, workshops, toddler childcare, hourly babysitting | baby milestones 12,100; baby feeding chart 2,900 |
| Doctors at home | paediatrician, gynaecologist, physiotherapist, nutritionist, lactation consultant | home visit terms; hospital sites dominate |
| Full packages | baby and mom care, personalised care, postnatal mother care, newborn and infant care, essentials | cost and "japa / malish" wording in Delhi and Mumbai |

Code: `lib/needs.js` (needs and which services sit in each).

## 2. Who owns which content (so pages stop repeating each other)

| Page group | Count | Owns (unique content) | Links out to |
|---|---|---|---|
| Service guide | 28 | what, price, duration, who it suits, steps, safety, sources, FAQs, comparison | its need group, 12 area pages, add-on, ages, journal |
| Area page | 13 | what we offer in that area, nearby localities (from areas.js), area FAQs | every service in that area, journal guides, ages |
| Service in area | 312 | curated copy for that service and that area (areaServiceCopy.js), area FAQs | the full guide (does not repeat it), same-need services in the area, the same service in other areas |
| Add-on | 192 | which package it pairs with, sample plan | package pages, service guide |
| Journal guide by area | 517 | a parent question answered for that service in that area | the page it explains, related guides |
| Ages | 7 | stage milestones, safety, doctor questions | services for that stage |
| Journal posts | 29 | how-to and explainers for search questions | services, ages |
| Main pages | 12 | their own purpose | hubs |

Principle: a topic is written once on the page that owns it; other pages carry a one-line summary and a link, not a copy.

## 3. Internal links (target: at least 12 content links on every page)

- Service guide: services in the same need, 12 area links, add-on links, ages, journal posts.
- Service in area: same-need services in that area (up to 6), the same service in all 11 other areas, add-on page, journal guide, ages.
- Add-on page: same-need add-ons in that area, the package pages that include it.
- Area page: every service by need group, journal guides, ages, nearby areas.
- Journal guide: the service page, the area page, same-need guides in the same area.
- Ages: services by need.

## 4. Order of work

1. [x] Research: competitors, keyword demand (docs/COMPETITOR-RESEARCH.md)
2. [~] Needs map and more internal links (this step)
3. [ ] Search-question FAQs per service: cost in Bengaluru, when to start, how long, what to keep ready, C-section, safety (answers use only our data)
4. [ ] Service guide: "When to start" and "What to keep ready" blocks per need
5. [ ] Journal: one post per demand cluster (infant massage how-to, massage for gas and colic, nanny vs night nanny vs japa, lactation consultant explained, postnatal visit schedule, Edinburgh scale explained)
6. [ ] Each of the 29 posts: takeaways, when to see a doctor, references, last reviewed (needs a clinician name)
7. [ ] Re-run duplicate audit and link audit; record the numbers in this file
