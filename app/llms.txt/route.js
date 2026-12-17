import { SITE_URL, BRAND, categories, OPEN_CITY, CONTACT, trials, packages, addons, inr, faqs } from "@/lib/data";
import { serviceSeo } from "@/lib/seo";
import { publishedPosts } from "@/lib/blog";
import { AUDIENCES, SERVICES } from "@/lib/audience";

// /llms.txt: a plain-text summary for AI assistants and answer engines.
// Built from the same data as the site, so it never goes out of date.
export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# Little Heaven",
    "",
    `> ${BRAND.tagline} Little Heaven is a parenthood company, not just a nanny service: baby care, mother wellness, expert consultations, child development, children's interests, family experiences, products and a parent community, in one trusted place.`,
    "",
    "## Key facts",
    `- Where we operate: city by city. All services are open in ${OPEN_CITY}.`,
    `- Brand promise: ${BRAND.motto}`,
    `- Contact: WhatsApp and phone ${CONTACT.phone}, email ${CONTACT.email}`,
    `- Booking: fixed-price services can be booked directly; others start with an enquiry. Both continue on WhatsApp.`,
    `- Nanny care: 4-day trials from ${inr(Math.min(...trials.map((t) => t.price)))} (${trials.map((t) => `${t.name} ${inr(t.price)}`).join(", ")}), then ${packages.length} care packages (quote on request).`,
    `- Consultations: ${addons.map((a) => `${a.title} ${inr(a.price)}`).join("; ")}.`,
    "- Mother & Baby Essentials (products) is coming soon and is not yet available.",
    "",
    "## Services for your family",
    ...AUDIENCES.map((a) => `- [For ${a.title}](${SITE_URL}/for/${a.slug}): ${a.intro}`),
    "",
    "## Service details (what is included and not included)",
    ...SERVICES.map((s) => `- [${s.title}](${SITE_URL}/guide/${s.slug})${s.status === "soon" ? " (coming soon)" : ""}: ${s.short}`),
    "",
    "## Service categories",
    ...categories.map((c) => `- [${c.title}](${SITE_URL}/services/${c.slug}): ${serviceSeo(c.slug).description}`),
    "",
    "## Company",
    `- [About](${SITE_URL}/about): story, vision and philosophy`,
    `- [FAQs](${SITE_URL}/faq): booking, cities, nanny care and consultations`,
    `- [Book or enquire](${SITE_URL}/contact): book a service or send an enquiry`,
    "",
    "## The Journal (blog for mums and dads)",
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
