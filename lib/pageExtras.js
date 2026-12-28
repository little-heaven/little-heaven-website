import { getService, hasPrice, priceLine } from "@/lib/audience";
import { AREA_PAGES } from "@/lib/areas";
import { relatedByNeed } from "@/lib/needs";

// Extra, page-specific content built only from our own data (area featured services, nearby localities,
// prices and durations). No made-up local facts.
const inr = (n) => "₹" + Number(n).toLocaleString("en-IN");
const list = (a) => (a.length > 1 ? `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}` : a[0] || "");
const UNIT = { "per session": "session", "per hour": "hour", "per night": "night", "per day": "day", "per visit": "visit" };

export const rotate = (arr, n) => (arr.length ? arr.slice(n % arr.length).concat(arr.slice(0, n % arr.length)) : arr);

// Price table for 1, 2, 4 and 8 units, only when the price is a plain amount per unit.
export function priceSteps(s) {
  const unit = UNIT[s.priceUnit];
  if (!unit || !s.priceAmount || s.priceFrom) return null;
  return { unit, rows: [1, 2, 4, 8].map((n) => [`${n} ${unit}${n > 1 ? "s" : ""}`, inr(s.priceAmount * n)]) };
}

export function addonExtra(a, s) {
  const ai = AREA_PAGES.findIndex((x) => x.slug === a.slug);
  const feat = a.featured.map(getService).filter((x) => x && x.slug !== s.slug && x.status !== "soon").slice(0, 3);
  const pairs = feat.length ? `Families in ${a.name} most often start with ${list(feat.map((x) => x.title))}. Add ${s.title} to any of these and ask us to schedule the visits together.` : "";
  const nearby = `We serve ${a.name}, ${list(a.nearby)} and nearby. Send your locality when you message and we confirm the caregiver and timing.`;
  const own = a.faqs[(ai + s.slug.length) % a.faqs.length];
  const own2 = a.faqs[(ai + s.slug.length + 1) % a.faqs.length];
  const paired = rotate(relatedByNeed(s.slug, 8), ai * 2).slice(0, 4).map(getService).filter((x) => x && x.status !== "soon").map((x) => `${x.title} (${hasPrice(x) ? priceLine(x) : "on enquiry"})`);
  const pairedLine = paired.length ? `Often added alongside it for the same need: ${list(paired)}.` : "";
  return { pairs, nearby, steps: priceSteps(s), faq: own, faq2: own2 !== own ? own2 : null, feat, story: a.story || [], pairedLine };
}

export function areaExtra(a) {
  const feat = a.featured.map(getService).filter((x) => x && x.status !== "soon");
  const rows = feat.map((s, i) => ({ s, price: hasPrice(s) ? priceLine(s) : "On enquiry", locality: a.nearby[i % a.nearby.length] }));
  const priced = rows.filter((r) => r.s.priceAmount && !r.s.priceFrom);
  const starter = priced.reduce((t, r) => t + r.s.priceAmount, 0);
  return { rows, nearby: a.nearby, starter: priced.length > 1 ? { n: priced.length, total: inr(starter) } : null };
}
