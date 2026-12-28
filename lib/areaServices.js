import { SERVICES, hasPrice, priceLine } from "@/lib/audience";
import { SITE_URL } from "@/lib/data";
import { AREA_PAGES } from "@/lib/areas";
import { SERVICE_AREA_COPY } from "@/lib/areaServiceCopy";

// Service-in-area pages: /areas/<area>/<service>. Every enabled, bookable service gets one in every area,
// all with the same layout but their own text and FAQs (built from the service's facts and the area's facts).
//
// SEARCH GATE: only the pages listed below go into the sitemap and may be indexed. Every other combination still
// works for visitors but carries "noindex", so hundreds of near-similar pages do not dilute the site.
// OPEN_ALL = true opens every bookable service in every area. Set it to false to go back to the two lists below.
export const OPEN_ALL = true;
export const INDEXED_SERVICES = ["postnatal-massage", "breastfeeding", "night-nanny-support", "postpartum-physiotherapy", "newborn-infant-care", "postnatal-mother-care", "paediatrician", "gynaecologist", "lactation-consultant", "nutritionist", "physiotherapist"];
export const INDEXED_AREAS = ["indiranagar", "koramangala", "hsr-layout", "whitefield", "sarjapur-road", "bellandur", "hebbal", "jp-nagar"];

export const isIndexed = (area, service) => OPEN_ALL || INDEXED_AREAS.includes(area) && INDEXED_SERVICES.includes(service);
// Structured data for a service in an area: the service, who provides it, where, and the price.
export const areaServiceLd = (a, s, path, addon = false) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage", "@id": `${SITE_URL}${path}#webpage`, url: `${SITE_URL}${path}`,
      name: addon ? `${s.title} add-on in ${a.name}` : `${s.title} in ${a.name}`, description: s.short, inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE_URL}/#website` }, about: { "@id": `${SITE_URL}${path}#service` }, mainEntity: { "@id": `${SITE_URL}${path}#service` },
    },
    {
      "@type": "Service", "@id": `${SITE_URL}${path}#service`,
      name: addon ? `${s.title} add-on in ${a.name}` : `${s.title} in ${a.name}`,
      description: s.short,
      serviceType: addon ? "Add-on to a care package" : s.kind === "expert" ? "Expert consultation" : s.kind === "package" ? "Care package" : "Parenting care service",
      url: `${SITE_URL}${path}`,
      provider: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Little Heaven" },
      areaServed: [{ "@type": "Place", name: `${a.name}, Bengaluru` }, ...a.nearby.slice(0, 3).map((n) => ({ "@type": "Place", name: `${n}, Bengaluru` }))],
      isSimilarTo: { "@type": "Service", name: s.title, url: `${SITE_URL}/guide/${s.slug}` },
      ...(hasPrice(s) ? { offers: { "@type": "Offer", price: s.priceAmount, priceCurrency: "INR", availability: "https://schema.org/InStock", url: `${SITE_URL}/guide/${s.slug}` } } : {}),
    },
  ],
});
export const bookable = () => SERVICES.filter((s) => s.status !== "soon" && s.enabled !== false);
export const comboParams = () => AREA_PAGES.flatMap((a) => bookable().map((s) => ({ area: a.slug, service: s.slug })));
export const indexedCombos = () => comboParams().filter((c) => isIndexed(c.area, c.service));

const lc = (t) => (t ? t.charAt(0).toLowerCase() + t.slice(1) : t);
const end = (t) => (/[.!?]$/.test(t) ? t : t + ".");
const list = (a) => (a.length > 1 ? `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}` : a[0] || "");

// Three nearby localities, rotated so neighbouring pages name different ones.
const nearby = (a, si) => Array.from({ length: 3 }, (_, i) => a.nearby[(si + i) % a.nearby.length]);

// Every page gets its own wording: the title, description and headings rotate through several templates,
// chosen from the area and the service, so neighbouring pages do not read the same.
const pick = (arr, n) => arr[n % arr.length];
const seed = (a, s) => {
  const ai = Math.max(0, AREA_PAGES.findIndex((x) => x.slug === a.slug));
  const si = Math.max(0, SERVICES.findIndex((x) => x.slug === s.slug));
  return { ai, si, n: ai * 7 + si * 3 + ai * si };
};

export function comboCopy(a, s) {
  const { ai, si, n } = seed(a, s);
  const T = s.title, A = a.name, [n1, n2] = nearby(a, si);
  const hero = pick([`${T} at home in ${A}`, `${T}, at your door in ${A}`, `${T} for ${A} families`, `${T} in ${A}, made easy`], n);
  const what = pick([`What you get in ${A}`, `What is included in ${A}`, `Inside ${T} in ${A}`, `What ${A} families receive`], n + 1);
  const how = pick([`Getting ${T.toLowerCase()} in ${A}`, `How booking works in ${A}`, `From message to visit in ${A}`, `Your first step in ${A}`], n + 2);
  const faq = pick([`${T} in ${A}: questions`, `Asked by families in ${A}`, `Before you book in ${A}`, `${A} questions, answered`], n + 3);
  // Individual services have hand-written copy for every area (lib/areaServiceCopy.js).
  const hand = SERVICE_AREA_COPY[s.slug]?.[a.slug];
  const lede = hand ? hand[0] : a.story?.[(ai + si) % (a.story.length || 1)] || a.hero;
  return { hero, what, how, faq, lede, n1, n2, n };
}

export function comboMeta(a, s) {
  const { n, n1, n2 } = comboCopy(a, s);
  const T = s.title, A = a.name;
  const titles = [`${T} in ${A}`, `${T} at Home in ${A}, Bengaluru`, `${A}: ${T} at Home`, `Book ${T} in ${A}`, `${T} for ${A} Families`, `${T} Near ${A}, Bengaluru`];
  const title = [pick(titles, n), ...titles].find((t) => t.length <= 44) || titles.reduce((x, y) => (y.length < x.length ? y : x));
  const price = hasPrice(s) ? ` ${priceLine(s)}.` : "";
  const base = `${s.short.replace(/\.$/, "")}.`;
  const tails = [
    `At home in ${A}, Bengaluru. See what is included and book on WhatsApp.`,
    `Available in ${A}, ${n1} and ${n2}. Message us to confirm timing.`,
    `A trained team that comes to your door in ${A}. Clear details, then book on WhatsApp.`,
    `Serving ${A} and around. Check what is included and chat with us on WhatsApp.`,
    `Care at home for ${A} families, with the price shown up front. Book in a few taps.`,
    `Booking now in ${A}, Bengaluru. Ask us anything on WhatsApp.`,
  ];
  let description = "";
  for (let k = 0; k < tails.length && (!description || description.length > 158); k++) description = `${base}${price} ${pick(tails, n + k)}`;
  if (description.length > 158) description = `${base}${price} At home in ${A}, Bengaluru.`;
  if (description.length > 158) {
    // Keep the area name: shorten the service text, not the ending.
    const tail = ` At home in ${A}, Bengaluru.`;
    const room = 158 - tail.length - price.length;
    description = `${base.slice(0, Math.max(40, room - 1)).replace(/\s+\S*$/, "")}…${price}${tail}`;
  }
  return { title, description };
}

// Five FAQs. Which ones, and how they open, depends on the service and the area, so pages differ from each other.
export function comboFaqs(a, s) {
  const ai = AREA_PAGES.findIndex((x) => x.slug === a.slug);
  const si = Math.max(0, SERVICES.findIndex((x) => x.slug === s.slug));
  const near = nearby(a, si);
  const opener = [
    `Yes. We serve families in ${a.name}, including ${list(near)}.`,
    `We do. ${s.title} is open to families in ${a.name} and around, such as ${list(near)}.`,
    `Yes, ${a.name} is one of the areas we serve, along with ${list(near)}.`,
  ][(ai + si) % 3];
  const out = [];
  out.push([`Is ${s.title} available in ${a.name}?`, `${opener}${s.booking ? ` It is booked ${lc(s.booking)}.` : ""} Message us your locality and preferred time, and we confirm availability.`]);
  out.push([`How much does ${s.title} cost in ${a.name}?`, hasPrice(s)
    ? `${priceLine(s)}. Prices are the same across Bengaluru, so ${a.name} costs no more than anywhere else. The service page shows the full details.`
    : `Pricing is shared when you enquire. Message us from ${a.name} and we will confirm it with you.`]);
  const inc = s.included.slice(0, 3).map(lc);
  if (inc.length) out.push([`What does ${s.title} include in ${a.name}?`, `${end(`It includes ${list(inc)}`)}${s.excluded[0] ? ` Not included: ${lc(end(s.excluded[0]))}` : ""}`]);
  if (s.faqs?.length) { const f = s.faqs[(ai + si) % s.faqs.length]; out.push([f[0] || f.q, f[1] || f.a]); }
  if (a.faqs?.length) { const f = a.faqs[si % a.faqs.length]; out.push([f[0], f[1]]); }
  const hand = SERVICE_AREA_COPY[s.slug]?.[a.slug];
  if (hand) out.unshift([hand[1], hand[2]]);
  return out.filter(([q, an], i, arr) => q && an && arr.findIndex((x) => x[0] === q) === i).slice(0, 5);
}
