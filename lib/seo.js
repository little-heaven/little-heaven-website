// Central SEO: titles, descriptions, and metadata helpers.
// Guidelines: title <= ~45 chars (the "| Little Heaven" suffix is added by the layout template),
// description 120-160 chars, unique per page, written for the person searching.
import { SITE_URL, getCategory, OPEN_CITY } from "@/lib/data";

export const SITE_NAME = "Little Heaven";
// Page-level openGraph replaces the site-wide one, so the share image is attached explicitly.
const OG_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: "Little Heaven: Everything Parenthood Needs. In One Place." };

export const HOME = {
  title: "Little Heaven | Parenthood Company in Bengaluru",
  description: "Services for baby, mom, and baby & mom in Bengaluru: nanny care, postnatal recovery, breastfeeding help, consultations, play and parent community. Know what's included.",
};

// Hand-written copy for each service category (keyed by slug).
// New categories without an entry fall back to an auto-generated title/description.
const SERVICES = {
  "baby-care": {
    title: "Nanny & Baby Care Services in Bangalore",
    description: "Verified nannies for day and 24-hour newborn care, plus baby hydrotherapy and sleep routines at home in Bengaluru (Bangalore). 4-day trial from ₹3,499.",
  },
  "mother-wellness": {
    title: "Postnatal Care & Lactation Help, Bangalore",
    description: "Postnatal mom care, massage, lactation and breastfeeding guidance and gentle recovery support at home in Bengaluru. Book alone or with nanny care.",
  },
  "play-and-learning": {
    title: "Baby & Toddler Play Classes in Bengaluru",
    description: "Play-led sensory, speech and toddler programmes, plus school-readiness activities, for little ones in Bengaluru. Age-appropriate and parent-friendly.",
  },
  consultations: {
    title: "Online Paediatric & Nutrition Consultations",
    description: "Online paediatrician and gynaecologist consultations and nutrition guidance for mothers and babies, from home in Bengaluru. ₹1,999 per consultation.",
  },
  "family-moments": {
    title: "Family Events & Parent Workshops, Bengaluru",
    description: "Parent and baby workshops, family outings and milestone celebrations in Bengaluru, hosted by the Little Heaven team. Simple, thoughtful, stress-free.",
  },
  "childrens-interests": {
    title: "Discover Your Child's Interests, Bengaluru",
    description: "Explore sports, arts, learning and new skills. We connect children in Bengaluru with the right classes, coaches and mentors, without early labels.",
  },
  products: {
    title: "Mother & Baby Essentials: Coming Soon",
    description: "A carefully selected range of trusted mother and baby products from Little Heaven, launching soon. Message us and we'll notify you the moment it's ready.",
  },
  community: {
    title: "Parent Community & Meetups in Bengaluru",
    description: "Parent circles, meetups and expert talks for new and experienced parents in Bengaluru. Connect with families who understand the joys and the challenges.",
  },
};

const PAGES = {
  blog: { title: "The Journal: Parenting Tips for Mums & Dads", description: "Warm, practical reading for mothers and fathers in Bengaluru: newborn care, postnatal recovery, baby sleep, play and milestones." },
  about: {
    title: "About Us: The Parenthood Company",
    description: "Little Heaven brings care, wellness, child development and community together for families in Bengaluru. Read our story, vision and philosophy.",
  },
  contact: {
    title: "Book a Service or Make an Enquiry",
    description: "Book a fixed-price service or send an enquiry on WhatsApp. All Little Heaven services are open in Bengaluru, Karnataka. We reply quickly.",
  },
  faq: {
    title: "FAQs: Booking, Nanny Care & Services",
    description: "Answers about booking, cities we serve, nanny verification, trials, packages and consultations at Little Heaven, Bengaluru's parenthood company.",
  },
  privacy: { title: "Privacy Policy", description: "How Little Heaven collects, uses and protects your information.", noindex: true },
  terms: { title: "Terms of Service", description: "The terms for using Little Heaven's website and services.", noindex: true },
};

export function serviceSeo(slug) {
  const c = getCategory(slug);
  if (SERVICES[slug]) return SERVICES[slug];
  return {
    title: `${c.title} in Bengaluru`,
    description: `${c.short} ${c.intro}`.slice(0, 157).replace(/\s+\S*$/, "") + "…",
  };
}

// Build a complete Next.js metadata object for a page.
export function buildMeta({ title, description, path, noindex = false, image }) {
  const url = path || "/";
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "en_IN", siteName: SITE_NAME, url, title: fullTitle, description, images: [{ ...OG_IMAGE, url: image || OG_IMAGE.url }] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image || "/twitter-image"] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

// Pages with their own share card (about, contact, faq) use /<page>/opengraph-image.
const OWN_CARD = new Set(["about", "contact", "faq", "blog"]);
export const pageMeta = (key) => buildMeta({ ...PAGES[key], path: `/${key}`, image: OWN_CARD.has(key) ? `/${key}/opengraph-image` : undefined });
export const serviceMeta = (slug) => buildMeta({ ...serviceSeo(slug), path: `/services/${slug}`, image: `/services/${slug}/opengraph-image/card` });

// ---- JSON-LD helpers ----
export const breadcrumbLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE_URL + path })),
});

export const faqLd = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

export const serviceLd = (c) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: c.title,
  serviceType: c.title,
  description: serviceSeo(c.slug).description,
  provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  areaServed: { "@type": "City", name: OPEN_CITY },
});
