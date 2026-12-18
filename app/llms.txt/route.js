import { SITE_URL, BRAND, OPEN_CITY, CONTACT, trials, packages, inr, faqs } from "@/lib/data";
import { publishedPosts } from "@/lib/blog";
import { AUDIENCES, SERVICES } from "@/lib/audience";

// /llms.txt: a plain-text summary for AI assistants and answer engines.
// Built from the same data as the site, so it never goes out of date.
export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# Little Heaven",
    "",
    `> ${BRAND.tagline} Little Heaven is a parenthood company, not just a nanny service: three care groups (Baby Care, Mom Care, and Baby & Mom Care) with one page per service, plus a parent community, in one trusted place.`,
    "",
    "## Key facts",
    `- Where we operate: city by city. All services are open in ${OPEN_CITY}.`,
    `- Brand promise: ${BRAND.motto}`,
    `- Contact: WhatsApp and phone ${CONTACT.phone}, email ${CONTACT.email}`,
    `- Booking: fixed-price services can be booked directly; others start with an enquiry. Both continue on WhatsApp.`,
    `- Nanny care: 4-day trials from ${inr(Math.min(...trials.map((t) => t.price)))} (${trials.map((t) => `${t.name} ${inr(t.price)}`).join(", ")}), then ${packages.length} care packages (quote on request).`,
    `- Consultations: Nutrition and online paediatric or gynaecologist consultations are ${inr(1999)} each.`,
    "- Mom & Baby Essentials (products) is coming soon and is not yet available.",
    "",
    "## Care groups",
    ...AUDIENCES.map((a) => `- [${a.title}](${SITE_URL}/for/${a.slug}): ${a.intro}`),
    "",
    "## Service details (what is included and not included)",
    ...SERVICES.map((s) => `- [${s.title}](${SITE_URL}/guide/${s.slug})${s.status === "soon" ? " (coming soon)" : ""}: ${s.short}`),
    "",
    "## Company",
    `- [About](${SITE_URL}/about): story, vision and philosophy`,
    `- [FAQs](${SITE_URL}/faq): booking, cities, nanny care and consultations`,
    `- [Book or enquire](${SITE_URL}/contact): book a service or send an enquiry`,
    "",
    "## The Journal (blog for moms and dads)",
    ...publishedPosts().map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`),
    "",
    "## Frequently asked questions",
    ...faqs.flatMap(([q, a]) => [`### ${q}`, a, ""]),
    "## Notes",
    "- Health information on this site is general and sourced from public guidance (WHO, CDC, AAP and others). It is not medical advice.",
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
