// Schema.org (JSON-LD) helpers, one per page group, so every page describes itself the same way.
// All pages point back to the Organization and WebSite nodes defined once in app/layout.js.
import { SITE_URL, CONTENT_UPDATED } from "@/lib/data";

const ORG = { "@id": `${SITE_URL}/#organization` };
const WEB = { "@id": `${SITE_URL}/#website` };
const CITY = { "@type": "City", name: "Bengaluru", containedInPlace: { "@type": "AdministrativeArea", name: "Karnataka" } };
export const SPEAKABLE = { "@type": "SpeakableSpecification", cssSelector: ["h1", ".answer", ".lede", ".pdp-short"] };

export const pageLd = ({ type = "WebPage", path, name, description, extra = {} }) => ({
  "@context": "https://schema.org",
  "@type": type,
  "@id": `${SITE_URL}${path}#webpage`,
  url: `${SITE_URL}${path}`,
  name, description,
  inLanguage: "en-IN",
  isPartOf: WEB,
  publisher: ORG,
  dateModified: CONTENT_UPDATED,
  speakable: SPEAKABLE,
  ...extra,
});

export const itemListLd = (items) => ({
  "@type": "ItemList",
  numberOfItems: items.length,
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, url: SITE_URL + path })),
});

// A page that is mainly a list of other pages (areas, journal guides, services in an area).
export const collectionLd = ({ path, name, description, items, extra = {} }) =>
  pageLd({ type: "CollectionPage", path, name, description, extra: { mainEntity: itemListLd(items), ...extra } });

export const placeLd = (a) => ({
  "@type": "Place",
  name: `${a.name}, Bengaluru`,
  address: { "@type": "PostalAddress", addressLocality: a.name, addressRegion: "Karnataka", addressCountry: "IN" },
  containedInPlace: CITY,
});

// Journal article. `service` and `area` (optional) say what and where it is about.
export function articleLd(p, { url, wordCount, service, area, image }) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    dateModified: p.updated || p.date,
    author: { "@type": "Organization", name: p.author, url: SITE_URL },
    publisher: ORG,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    isPartOf: { "@type": "Blog", "@id": `${SITE_URL}/blog#blog`, name: "The Little Heaven Journal", url: `${SITE_URL}/blog` },
    image, inLanguage: "en-IN", wordCount,
    articleSection: p.section,
    keywords: p.keywords,
    speakable: SPEAKABLE,
    ...(service ? { about: { "@type": "Service", name: service.title, url: `${SITE_URL}/guide/${service.slug}`, provider: ORG, ...(area ? { areaServed: placeLd(area) } : {}) } } : {}),
    ...(area ? { spatialCoverage: placeLd(area) } : {}),
    ...(p.sources?.length ? { citation: p.sources.map(([name, u]) => ({ "@type": "CreativeWork", name, url: u })) } : {}),
  };
}

// Age guide: an article for parents, citing its sources.
export const ageLd = (s, services) => pageLd({
  type: "Article", path: `/ages/${s.slug}`, name: s.metaTitle, description: s.metaDescription,
  extra: {
    headline: s.metaTitle, datePublished: "2026-12-26", author: { "@type": "Organization", name: "Little Heaven Team", url: SITE_URL },
    audience: { "@type": "PeopleAudience", audienceType: "Parents of children aged " + s.label },
    about: { "@type": "Thing", name: `Child development, ${s.label}` },
    mentions: services.map((x) => ({ "@type": "Service", name: x.title, url: `${SITE_URL}/guide/${x.slug}` })),
    citation: s.sources.map(([name, u]) => ({ "@type": "CreativeWork", name, url: u })),
  },
});

export const howToLd = (name, steps) => ({
  "@context": "https://schema.org", "@type": "HowTo", name,
  step: steps.map((x, i) => ({ "@type": "HowToStep", position: i + 1, name: x.title, text: x.detail || x.short })),
});
