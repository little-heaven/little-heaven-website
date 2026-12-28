// Audience view of the service catalogue: three audience groups, and one research page per service.
// Every service lists who it is for (`audiences`), what is included, what is NOT included, how it works,
// and the sources behind it.
// A service that serves more than one audience appears on each of those audience pages.
//
// Source of truth: the final service catalogue (5 core packages, individual services and add-ons,
// expert consultations, coming soon). Prices come from the same catalogue.
import { SITE_URL, OPEN_CITY } from "@/lib/data";

export const AUDIENCES = [
  {
    slug: "baby",
    title: "Baby Care",
    heading: "Baby Care",
    intro: "Care for your newborn, infant or toddler: hourly and full-day care, massage and bathing, sensory play, babysitting and night support.",
    rule: "From birth to about five years.",
    faqs: [
      ["What ages do the baby services cover?", "Newborn & Infant Care is for birth to under one year, and Toddler & Childcare is for one to five years. Each service page shows who it suits."],
      ["Are the caregivers verified and trained?", "Yes. Every caregiver is ID and background verified, and trained in newborn care, hygiene and safety before placement."],
      ["How long can I book a caregiver for?", "Newborn & Infant Care is 2, 4 or 8 hours. Toddler & Childcare is 8, 10 or 24 hours. Hourly babysitting and night support can be booked separately."],
      ["Do you give medical advice for my baby?", "No. For health concerns, speak to your paediatrician. You can also book a Paediatrician consultation with us."],
    ],
  },
  {
    slug: "mom",
    title: "Mom Care",
    heading: "Mom Care",
    intro: "Recovery and wellbeing after birth: postnatal massage, yoga and fitness, physiotherapy, feeding support, nutrition and emotional wellbeing.",
    rule: "For your recovery, feeding and wellbeing.",
    faqs: [
      ["When can I start postnatal massage?", "Get your doctor's clearance first, especially after a caesarean. Timing depends on how you delivered and how you are recovering."],
      ["How many sessions can I book?", "Postnatal Mother Care can be a single session, or a package of 15 or 30 sessions."],
      ["Is it safe to exercise after birth?", "Gentle breathing and pelvic floor work can start early, as your doctor advises. Higher-intensity workouts wait for your doctor's clearance."],
      ["Where can I get support for low mood after birth?", "Book Postnatal Emotional Wellbeing support. If you feel very low or anxious, also talk to your doctor. Tele-MANAS (14416) is free. If you have thoughts of harming yourself, call 112 now."],
    ],
  },
  {
    slug: "baby-and-mom",
    title: "Baby & Mom Care",
    heading: "Baby & Mom Care",
    intro: "Care that looks after you both: Baby and Mom Care, Personalised Mother & Baby Care, extra caregiver hours, milestone celebrations and expert consultations.",
    rule: "For both of you.",
    faqs: [
      ["What is the difference between the two packages?", "Baby and Mom Care is a ready-made 15 or 30 day package. Personalised Mother & Baby Care is built around your family, with flexible hours and a dedicated care coordinator."],
      ["Can I add expert consultations?", "Yes. Paediatrician, gynaecologist, lactation, nutrition and physiotherapy consultations can be booked on their own or added to a personalised plan."],
      ["Can I add more caregiver hours?", "Yes. Additional Caregiver Hours can be booked per hour on top of any package."],
      ["When will workshops and essentials launch?", "Parent & Baby Workshops and Mom & Baby Essentials are coming soon. Message us and we'll let you know as soon as they are ready."],
    ],
  },
];

// ---- Service data lives in data/services.json (one readable file; edit it to change the site) ----
import catalogue from "@/data/services.json";

// The JSON uses readable objects. The pages expect these shapes, so map them once here.
// `custom` holds the team's private CRM fields; it never goes to the browser or the page.
const mapService = ({ custom, ...s }) => ({
  ...s,
  care: s.safetyNote,
  sources: (s.sources || []).map((x) => [x.title, x.url]),
  faqs: (s.faqs || []).map((x) => [x.q, x.a]),
});
export const SERVICES = catalogue.services.map(mapService);
export let PACKAGE_COMPARISON = catalogue.packageComparison;

// Swap in a fresher catalogue (from the CRM's database, or the slim copy the server sends to client components).
// SERVICES is updated in place, so every helper below sees the new data straight away.
export function applyCatalogue(raw) {
  if (!raw || !Array.isArray(raw.services) || raw.services.length < 5) return;
  // Plans switched off in the CRM (enabled: false) are hidden everywhere on the site.
  SERVICES.splice(0, SERVICES.length, ...raw.services.filter((x) => x.enabled !== false).map(mapService));
  if (raw.packageComparison) PACKAGE_COMPARISON = raw.packageComparison;
}
// The part of the catalogue that client components need (no FAQs, sources or steps), to keep page payloads small.
export const slimCatalogue = () => ({
  services: SERVICES.map(({ care, sources, faqs, how, compare, about, ...rest }) => rest),
});

// Short labels for the sub-navigation buttons.
export const NAV_LABEL = { baby: "Baby Care", mom: "Mom Care", "baby-and-mom": "Baby & Mom Care" };

// Photos live in public/images/services/<name>.jpg (credits in public/images/CREDITS.md).
// A service uses its own `photo` name, or its slug when none is set.
const PHOTO_ALT = {
  "nanny-care": "A caregiver gently tending a newborn in a cot",
  "baby-massage": "Hands gently massaging a baby's hand",
  "baby-hydrotherapy": "A happy baby sitting in a white bathtub",
  "baby-sleep-consult": "A sleeping baby in a white cot",
  "cognitive-play": "A baby exploring a colourful shape-sorter toy",
  "toddler-programmes": "Toddlers playing together in a bright playroom",
  "postnatal-massage": "A woman resting under a towel at a calm spa",
  breastfeeding: "A mother breastfeeding her baby outdoors",
  "postnatal-movement": "A mother stretching at home with her daughter",
  "postnatal-emotional": "A mother and child by a window in soft light",
  nutrition: "A fresh bowl of fruit and vegetables",
  "online-consult": "A doctor on a video consultation at a laptop",
  "parent-baby-workshops": "A father playing with his baby on the floor",
  "family-support": "A grandmother embracing a young mother at home",
  milestones: "A baby with a first birthday cake",
  essentials: "Natural baby care products in a woven basket",
};
export const servicePhoto = (slug) => {
  const s = SERVICES.find((x) => x.slug === slug);
  const name = s?.photo || slug;
  return PHOTO_ALT[name] ? { src: `/images/services/${name}.jpg`, alt: PHOTO_ALT[name] } : null;
};

// Prices live in data/services.json: `price` (display text), `priceAmount`, `priceUnit`, `priceNote`, and for
// packages `plans` (one entry per duration). Services also carry a `duration` badge.
const inr = (n) => "₹" + n.toLocaleString("en-IN");
export const hasPrice = (s) => !!s && typeof s.priceAmount === "number";
export const priceFrom = (slug) => {
  const s = SERVICES.find((x) => x.slug === slug);
  if (!hasPrice(s)) return null;
  return { value: inr(s.priceAmount), unit: s.priceUnit, from: !!s.priceFrom };
};
// Duration badges: one per package plan, or the single duration of a service.
export const durationBadges = (s) => (s.plans?.length ? s.plans.map((p) => p.label) : s.duration ? [s.duration] : []);
// A one-line price for summaries, e.g. "₹399 per session" or "From ₹549 per visit".
export const priceLine = (s) => {
  if (!hasPrice(s)) return s.status === "soon" ? "Coming soon" : "Pricing on enquiry";
  return `${s.priceFrom ? "From " : ""}${inr(s.priceAmount)}${s.priceUnit ? " " + s.priceUnit : ""}`;
};

export const getService = (slug) => SERVICES.find((s) => s.slug === slug);
export const getAudience = (slug) => AUDIENCES.find((a) => a.slug === slug);
export const KIND_LABEL = { package: "Core care packages", service: "Individual services & add-ons", expert: "Expert consultations", soon: "Coming soon" };
const KIND_ORDER = ["package", "service", "expert", "soon"];
export const servicesFor = (audience) =>
  SERVICES.filter((s) => s.audiences.includes(audience)).sort((a, b) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind));

// Browser title for a service page: adds the city when it fits the ~60 character search-result limit.
export const serviceTitle = (s) => (`${s.title} in Bengaluru`.length <= 58 ? `${s.title} in Bengaluru` : s.title);

export const serviceLd = (s) => {
  const photo = servicePhoto(s.slug);
  const url = `${SITE_URL}/guide/${s.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: s.title,
        description: s.short,
        serviceType: s.kind === "expert" ? "Expert consultation" : s.kind === "package" ? "Care package" : "Parenting care service",
        category: s.audiences.map((a) => getAudience(a).title).join(", "),
        audience: s.audiences.map((a) => ({ "@type": "PeopleAudience", audienceType: getAudience(a).title })),
        provider: { "@type": "Organization", name: "Little Heaven", url: SITE_URL },
        areaServed: { "@type": "City", name: OPEN_CITY },
        ...(photo ? { image: SITE_URL + photo.src } : {}),
        ...(s.included?.length ? { hasOfferCatalog: { "@type": "OfferCatalog", name: `What is included in ${s.title}`, itemListElement: s.included.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x } })) } } : {}),
        ...(hasPrice(s) ? { offers: (s.plans?.length ? s.plans : [{ label: s.title, amount: s.priceAmount }]).map((o) => ({ "@type": "Offer", name: o.label, price: o.amount, priceCurrency: "INR", availability: "https://schema.org/InStock", areaServed: { "@type": "City", name: OPEN_CITY } })) } : {}),
        url,
        mainEntityOfPage: url,
      },
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: s.title,
        description: s.short,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${url}#service` },
        dateModified: "2026-12-21",
        speakable: { "@type": "SpeakableSpecification", cssSelector: [".pdp-short", ".pdp-answer"] },
      },
    ],
  };
};

// What a visitor can do with a service:
//   "enquire" every available service starts with a quick conversation (pricing is shared on enquiry)
//   "notify"  coming soon
export const actionOf = (s) => (s.status === "soon" ? "notify" : "enquire");
export const ACTION_LABEL = { enquire: "ENQUIRE", notify: "NOTIFY ME" };
export const planOf = (s) => s.title;

// Booking-form options: care group -> services. Each service keeps one name everywhere.
export const enquiryOptions = AUDIENCES.map((a) => ({
  slug: a.slug,
  title: a.title,
  items: servicesFor(a.slug).map((s) =>
    s.status === "soon"
      ? { label: `${s.title} (notify me when it launches)`, value: s.title, action: "enquire" }
      : { label: s.title, value: s.title, action: "enquire" }
  ),
}));

/* ------------------------------------------------------------------
   FAQs: every service page shows at least 10. Hand-written questions on a service come first; the rest
   are built from the service's own data (inclusions, exclusions, steps, duration), so they always match the page.
------------------------------------------------------------------- */
const clean = (x) => x.replace(/[.\s]+$/, "");
const list = (a) => a.map(clean).join("; ");
const WHO = { baby: "babies and young children", mom: "new mothers", "baby-and-mom": "a mother and her baby together" };

export const faqsFor = (s) => {
  const lc = s.kind === "expert" ? `the ${s.title} consultation` : s.title;
  const groups = s.audiences.map((a) => getAudience(a).title).join(" and ");
  const cap = (t) => t[0].toUpperCase() + t.slice(1);
  const whoLine = `It is part of ${groups}` + (s.audiences.length === 1 ? `, for ${WHO[s.audiences[0]]}${s.ages ? ` (${s.ages})` : ""}.` : ", so it suits families in each of these groups.");
  const delivery = s.kind === "expert" ? "online or at home, as you prefer" : "at home";
  const units = s.duration ? `It is offered as ${s.duration}.` : s.booking ? `It is booked ${s.booking.toLowerCase()}.` : "";
  const standalone = s.kind === "package"
    ? "A package is a complete bundle for a set duration. You can add individual services and expert consultations to it from this page."
    : "Yes to both. You can book it on its own, or add it to a core care package.";
  const medical = "No. Little Heaven supports everyday parenting and does not replace your doctor. For any health concern, speak to your doctor. In an emergency, call 112.";

  const gen = s.status === "soon" ? [
    [`What is ${lc}?`, s.short],
    [`What will ${lc} include?`, `Planned inclusions: ${list(s.included)}. Details may change before launch.`],
    [`What will not be included?`, `${list(s.excluded)}.`],
    [`How will ${lc} work?`, `${list(s.how)}.`],
    [`Who is ${lc} for?`, whoLine],
    [`When will ${lc} launch?`, "It is coming soon. Message us on WhatsApp and we will let you know as soon as it is ready."],
    [`How can I be notified about ${lc}?`, "Tap Notify me on this page. We will message you on WhatsApp when it launches."],
    [`Where will ${lc} be available?`, "First in Bengaluru, Karnataka, where all of our services are open. We open city by city."],
    [`How much will ${lc} cost?`, "Pricing will be announced at launch."],
    [`Is ${lc} medical advice?`, medical],
    [`What can I book in the meantime?`, `Our other ${groups} services are open now. Browse them on the care group page, or send an enquiry and we will suggest what suits your family.`],
  ] : [
    [`What is ${lc}?`, s.short],
    [`What is included in ${lc}?`, `${list(s.included)}.`],
    [`What is not included in ${lc}?`, `${list(s.excluded)}.`],
    ...(s.canBeAdded?.length ? [[`What can be added to ${lc}?`, `${list(s.canBeAdded)}. Ask us for a custom plan and we will confirm the details and pricing.`]] : []),
    [`How does ${lc} work?`, `${list(s.how)}.`],
    [`Who is ${lc} for?`, whoLine],
    [`Where is ${lc} available?`, `${cap(lc)} is delivered ${delivery}. All of our services are open in Bengaluru, Karnataka.`],
    [`How long does ${lc} last, and how is it booked?`, units || "Duration and timing are agreed with you when we confirm your booking."],
    [`How do I book ${lc}?`, "Tap Enquire now on this page, or message us on WhatsApp. Tell us what you need, and we will confirm the details and continue on WhatsApp."],
    [`How much does ${lc} cost?`, (hasPrice(s) ? `${priceLine(s)}${s.priceNote ? ". " + s.priceNote.replace(/\.$/, "") : ""}. ` : "") + "We confirm the final price when you enquire, so it matches the care you need. There is nothing to pay to ask."],
    [`Can I book ${lc} on its own or add it to a package?`, standalone],
    [s.kind === "expert" ? "Who will I speak to?" : "Who will look after us?", s.kind === "expert" ? "We match you with the right expert for your question and confirm the time with you before the consultation." : "A caregiver or practitioner matched to your family. Our caregivers are ID and background verified, and trained in newborn care, hygiene and safety."],
    [`What if ${lc} is not the right fit?`, s.kind === "expert" ? "Tell us and we will arrange a different consultation or expert." : "Tell us and we will make changes or arrange a replacement quickly. Your care coordinator is a message away."],
    [`Is ${lc} medical advice or treatment?`, medical],
    ["How do I reach someone if I have a question?", "Message us on WhatsApp. A care coordinator will reply, every day, from 8 am to 8 pm."],
  ];

  const seen = new Set();
  const norm = (q) => q.toLowerCase().replace(/[^a-z0-9]/g, "");
  const own = s.faqs || [];
  const hasLaunch = own.some(([q]) => /launch/i.test(q));
  return [...own, ...gen].filter(([q]) => (hasLaunch && /^when will .* launch/i.test(q) && !own.some((o) => o[0] === q)) ? false : (seen.has(norm(q)) ? false : seen.add(norm(q))));
};
