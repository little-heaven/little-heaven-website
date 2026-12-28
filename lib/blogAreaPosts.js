import { SERVICES, hasPrice, priceLine } from "@/lib/audience";
import { AREA_PAGES } from "@/lib/areas";
import { bookable } from "@/lib/areaServices";
import { addonServices, packagesFor, addonFaqs } from "@/lib/addonPages";
import { getPost } from "@/lib/blog";

// Journal articles for every area combination: each service, package and expert in each area, and each add-on in
// each area (504 in all). They are written from the same catalogue facts and area facts as the area pages, in a
// question-led article style, with their own title, description, section order and FAQs.
// They do not crowd the main Journal list: they live under /blog/areas and in their own sitemap file.
// INDEX_AREA_POSTS = false marks them noindex and removes them from the sitemap (a quick way back).
export const INDEX_AREA_POSTS = true;
const DATE = "2026-12-28";

const lc = (t) => (t ? t.charAt(0).toLowerCase() + t.slice(1) : t);
const end = (t) => (/[.!?]$/.test(t) ? t : t + ".");
const pick = (arr, n) => arr[n % arr.length];
const list = (a) => (a.length > 1 ? `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}` : a[0] || "");
const topicOf = (s) => (s.audiences?.includes("mom") && !s.audiences.includes("baby") ? "moms" : s.audiences?.includes("baby") && !s.audiences.includes("mom") && !s.audiences.includes("baby-and-mom") ? "little-ones" : "together");
const fitTitle = (cands, fallback) => cands.find((t) => t.length <= 46) || fallback;

const KIND_FIT = {
  package: "A package suits families who want steady help over days or weeks, instead of a single visit.",
  service: "A single session suits families who would like to try something once before they commit to more.",
  expert: "A consultation suits a specific question you want a qualified person to answer.",
};
const KIND_WORD = { package: "care package", service: "service", expert: "expert consultation" };

function slugOf(a, s, addon) { return addon ? `${s.slug}-add-on-in-${a.slug}-guide` : `${s.slug}-in-${a.slug}-guide`; }

function build(a, s, addon, idx) {
  const ai = AREA_PAGES.findIndex((x) => x.slug === a.slug);
  const n = ai * 5 + idx * 3 + ai * idx;
  const T = s.title, A = a.name;
  const near = [0, 1, 2].map((i) => a.nearby[(idx + i) % a.nearby.length]);
  const story = a.story?.[(ai + idx) % (a.story?.length || 1)] || a.hero;
  const price = hasPrice(s) ? priceLine(s) : null;
  const faqs = (addon ? addonFaqs(a, s) : null) || [];
  const kindWord = KIND_WORD[s.kind] || "service";
  const { includedIn, canAddTo } = addon ? packagesFor(s) : { includedIn: [], canAddTo: [] };

  const titles = addon
    ? [`Adding ${T} to your plan in ${A}`, `${T} as an add-on in ${A}: a guide`, `Should you add ${T} in ${A}?`, `${A} guide: ${T} as an add-on`, `Add ${T} in ${A}: what to know`]
    : [`${T} in ${A}: what to know before you book`, `${T} for ${A} families: a parent's guide`, `Thinking about ${T} in ${A}? Start here`, `${A} parents' guide to ${T}`, `${T} at home in ${A}: price, steps, FAQs`];
  const shorts = addon ? [`${T} add-on in ${A}: guide`, `${T} add-on, ${A}: guide`, `Add ${T}, ${A}: guide`] : [`${T} in ${A}: a guide`, `${T}, ${A}: a guide`, `${T}: ${A} guide`];
  const title = fitTitle([pick(titles, n), ...titles, ...shorts], shorts[shorts.length - 1]);
  const priceBit = price ? ` ${price}.` : "";
  const descs = addon
    ? [`How to add ${T} to your care plan in ${A}, Bengaluru: what you get, which packages include it and what it costs.${priceBit}`,
       `Is ${T} worth adding to a care package in ${A}? What it includes, how it works and the price.${priceBit}`,
       `A guide for ${A} families on adding ${T} to a plan: what is included, how to book and what it costs.${priceBit}`]
    : [`${T} in ${A}, Bengaluru: what is included, how it works and what it costs. A short guide for local parents.${priceBit}`,
       `Thinking about ${T} in ${A}? What you get, who it suits, how booking works and the price.${priceBit}`,
       `A guide for ${A} families to ${T}: what is included, the steps and the cost, plus answers to common questions.${priceBit}`];
  let description = pick(descs, n + 1);
  if (description.length > 156) description = [...descs, `${T} in ${A}, Bengaluru: what is included, how it works and the price.${priceBit}`].find((d) => d.length <= 156) || `${T} in ${A}, Bengaluru: what is included, how it works and the price.`;

  const answer = addon
    ? `Yes, ${T} can be added on top of a care package in ${A}. ${s.short}${price ? ` ${price}.` : ""}`
    : `${end(s.short)} Families in ${A} can ask for it through Little Heaven${price ? `. ${price}` : ""}, and we confirm the timing for your locality.`;

  const intro = [
    { h: pick(["The short version", "What it is", "What you are looking at"], n) },
    { p: addon
      ? `${T} is something many families add once a care package is in place. ${s.short} Families in ${A}, ${near[0]} and ${near[1]} can add it to the plan they already have, or book it on its own.`
      : `${s.short} ${A} families, including those in ${near[0]} and ${near[1]}, can book it through Little Heaven${s.kind === "expert" ? "" : " and have it come to the home"}. ${a.hero}` },
  ];
  const incl = [
    { h: pick([`What is included`, `What you get`, `Inside ${T}`], n + 1) },
    { list: s.included.slice(0, 6) },
    ...(s.excluded?.length ? [{ p: `What it does not cover: ${list(s.excluded.slice(0, 2).map((x) => lc(end(x))))}` }] : []),
  ];
  const who = [
    { h: pick([`Who books it in ${A}`, `Is it right for your family?`, `When families in ${A} choose it`], n + 2) },
    { p: `${addon ? "An add-on suits families who already have help and would like one more thing built in. " : KIND_FIT[s.kind] || ""}${story}` },
    { p: `${a.story?.[(ai + idx + 1) % (a.story?.length || 1)] && a.story.length > 1 ? a.story[(ai + idx + 1) % a.story.length] + " " : ""}${A} families also include those in ${list(a.nearby.slice(0, 4))}.` },
    ...(addon && includedIn.length ? [{ p: `${list(includedIn.map((p) => p.title))} already include ${T}, so you would not need to add it there.` }] : []),
    ...(addon && canAddTo.length ? [{ p: `It can be added on top of ${list(canAddTo.map((p) => p.title))}.` }] : []),
  ];
  const how = s.how?.length ? [{ h: pick([`How it works`, `The steps`, `From first message to your visit`], n + 3) }, { list: s.how }] : [];
  const cost = [
    { h: pick([`Price and booking`, `What it costs`, `Booking and price`], n + 4) },
    { p: `${price ? `${price}. ` : "Pricing is shared when you enquire. "}The price is the same across Bengaluru, so ${A} costs no more than anywhere else.${s.booking ? ` It is booked ${lc(s.booking)}.` : ""} Message us your locality and we confirm availability.` },
  ];
  const safety = s.safetyNote ? [{ h: "A note on safety" }, { p: s.safetyNote }] : [];
  const body = n % 2 ? [...intro, ...who, ...incl, ...how, ...cost, ...safety] : [...intro, ...incl, ...who, ...how, ...cost, ...safety];

  const own = (s.faqs || []).slice(0, 1).map((f) => [f.q || f[0], f.a || f[1]]);
  const af = (a.faqs || []).slice(0, 1).map((f) => [f[0], f[1]]);
  const general = [[`Do you serve ${A}?`, `Yes. We serve ${A} and nearby areas such as ${list(near)}. Message us your locality and preferred time and we confirm availability.`]];
  const allFaqs = [...(addon ? faqs : general), ...own, ...af].filter(([q, x]) => q && x);
  const seen = new Set();
  const outFaqs = allFaqs.filter(([q]) => (seen.has(q) ? false : seen.add(q))).slice(0, 5);

  const links = [[`${T} in ${A}`, `/areas/${a.slug}/${s.slug}`], [`All care in ${A}`, `/areas/${a.slug}`], [`${T}, full details`, `/guide/${s.slug}`]];
  if (addon) links[0] = [`${T} add-on page for ${A}`, `/areas/${a.slug}/add-ons/${s.slug}`], links.splice(1, 0, [`${T} on its own in ${A}`, `/areas/${a.slug}/${s.slug}`]);
  else if (s.kind === "service") links.splice(1, 0, [`Add ${T} to a package in ${A}`, `/areas/${a.slug}/add-ons/${s.slug}`]);

  return {
    slug: slugOf(a, s, addon), title, description, date: DATE, author: "Little Heaven Team", topic: topicOf(s), readMins: 4,
    image: s.photo, answer, body, faqs: outFaqs, area: a.slug, related: [s.slug], generated: true, svcTitle: T, links,
    sources: (s.sources || []).slice(0, 2).map((x) => [x.title, x.url]),
  };
}

export function areaPosts() {
  const out = [];
  const svcs = bookable();
  AREA_PAGES.forEach((a) => {
    svcs.forEach((s, i) => out.push(build(a, s, false, i)));
    addonServices().forEach((s, i) => out.push(build(a, s, true, i)));
  });
  return out;
}
export const areaPostsFor = (area) => areaPosts().filter((p) => p.area === area);
export const getAreaPost = (slug) => areaPosts().find((p) => p.slug === slug);
export const getAnyPost = (slug) => getPost(slug) || getAreaPost(slug);
