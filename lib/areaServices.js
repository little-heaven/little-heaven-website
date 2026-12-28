import { SERVICES, hasPrice, priceLine } from "@/lib/audience";
import { AREA_PAGES } from "@/lib/areas";

// Service-in-area pages: /areas/<area>/<service>. Every enabled, bookable service gets one in every area,
// all with the same layout but their own text and FAQs (built from the service's facts and the area's facts).
//
// SEARCH GATE: only the pages listed below go into the sitemap and may be indexed. Every other combination still
// works for visitors but carries "noindex", so hundreds of near-similar pages do not dilute the site.
// To open the gate wider, add slugs here once the first pages show impressions in Search Console.
export const INDEXED_SERVICES = ["postnatal-massage", "breastfeeding", "night-nanny-support", "postpartum-physiotherapy", "newborn-infant-care", "postnatal-mother-care"];
export const INDEXED_AREAS = ["indiranagar", "koramangala", "hsr-layout", "whitefield", "sarjapur-road", "bellandur", "hebbal", "jp-nagar"];

export const isIndexed = (area, service) => INDEXED_AREAS.includes(area) && INDEXED_SERVICES.includes(service);
export const bookable = () => SERVICES.filter((s) => s.status !== "soon" && s.enabled !== false);
export const comboParams = () => AREA_PAGES.flatMap((a) => bookable().map((s) => ({ area: a.slug, service: s.slug })));
export const indexedCombos = () => comboParams().filter((c) => isIndexed(c.area, c.service));

const lc = (t) => (t ? t.charAt(0).toLowerCase() + t.slice(1) : t);
const end = (t) => (/[.!?]$/.test(t) ? t : t + ".");
const list = (a) => (a.length > 1 ? `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}` : a[0] || "");

// Three nearby localities, rotated so neighbouring pages name different ones.
const nearby = (a, si) => Array.from({ length: 3 }, (_, i) => a.nearby[(si + i) % a.nearby.length]);

export function comboMeta(a, s) {
  const title = `${s.title} in ${a.name}`;
  const price = hasPrice(s) ? ` ${priceLine(s)}.` : "";
  const base = `${s.short.replace(/\.$/, "")}.`;
  let description = `${base}${price} At home in ${a.name}, Bengaluru. See what is included and book on WhatsApp.`;
  if (description.length > 158) description = `${base}${price} At home in ${a.name}, Bengaluru.`;
  if (description.length > 158) description = description.slice(0, 157).replace(/\s+\S*$/, "") + "…";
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
  return out.filter(([q, an], i, arr) => q && an && arr.findIndex((x) => x[0] === q) === i).slice(0, 5);
}
