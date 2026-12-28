// Central SEO: titles, descriptions, and metadata helpers.
// Guidelines: title <= ~45 chars (the "| Little Heaven" suffix is added by the layout template),
// description 120-160 chars, unique per page, written for the person searching.
import { SITE_URL, OPEN_CITY } from "@/lib/data";

export const SITE_NAME = "Little Heaven";
// Page-level openGraph replaces the site-wide one, so the share image is attached explicitly.
const OG_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: "Little Heaven: Everything Parenthood Needs. In One Place." };

export const HOME = {
  title: "Little Heaven | Parenthood Company in Bengaluru",
  description: "Services for baby, mom, and baby & mom in Bengaluru: newborn and toddler care, postnatal recovery, breastfeeding help and expert consultations. Know what's included.",
};

const PAGES = {
  blog: { title: "The Journal: Parenting Tips for Moms & Dads", description: "Warm, practical reading for mothers and fathers in Bengaluru: newborn care, postnatal recovery, baby sleep, play and milestones." },
  "how-it-works": {
    title: "How It Works: Book Care in 5 Easy Steps",
    description: "Choose your care, send an enquiry, we match and confirm, care begins at home in Bengaluru, and we stay with you. See every step of Little Heaven.",
  },
  about: {
    title: "About Us: The Parenthood Company",
    description: "Little Heaven brings Baby Care, Mom Care and Baby & Mom Care together for families in Bengaluru. Read our story, vision and philosophy.",
  },
  packages: {
    title: "Care Packages and Prices in Bengaluru",
    description: "Little Heaven care plans with prices: newborn and infant care from ₹549, toddler and childcare, postnatal mother care, baby and mom care. At home in Bengaluru.",
  },
  book: {
    title: "Book a Service or Make an Enquiry",
    description: "Choose a care group and package, add extras and send your enquiry on WhatsApp. All Little Heaven services are open in Bengaluru, Karnataka. We reply quickly.",
  },
  contact: {
    title: "Contact Little Heaven in Bengaluru",
    description: "Talk to the Little Heaven team on WhatsApp, phone or email. All services are open in Bengaluru, Karnataka. We reply quickly.",
  },
  faq: {
    title: "FAQs: Booking, Care Packages & Services",
    description: "Answers about booking, cities we serve, caregiver verification, care packages, add-ons and consultations at Little Heaven, Bengaluru's parenthood company.",
  },
  privacy: { title: "Privacy Policy", description: "How Little Heaven collects, uses and protects your information when you visit littleheaven.in, enquire or book care in Bengaluru." },
  terms: { title: "Terms of Service", description: "The terms for using the Little Heaven website and booking our home care services for babies and mothers in Bengaluru." },
};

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
