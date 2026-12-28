import { SITE_URL, BRAND, OPEN_CITY, CONTACT, faqs } from "@/lib/data";
import { refreshCatalogue } from "@/lib/catalogue";
import { publishedPosts } from "@/lib/blog";
import { AUDIENCES, SERVICES } from "@/lib/audience";

// /llms.txt: a plain-text summary for AI assistants and answer engines.
// Built from the same data as the site, so it never goes out of date.
export const revalidate = 60;

export async function GET() {
  await refreshCatalogue();
  const lines = [
    "# Little Heaven",
    "",
    `> ${BRAND.tagline} Little Heaven is a parenthood company, not just a caregiving service: three care groups (Baby Care, Mom Care, and Baby & Mom Care) with one page per service, plus a parent community, in one trusted place.`,
    "",
    "## Key facts",
    `- Where we operate: city by city. All services are open in ${OPEN_CITY}.`,
    `- Brand promise: ${BRAND.motto}`,
    `- Contact: WhatsApp and phone ${CONTACT.phone}, email ${CONTACT.email}`,
    `- Booking: every service starts with an enquiry. Prices are listed on each service page and confirmed on enquiry, and we continue on WhatsApp.`,
    "- Offerings: 5 core care packages, 17 individual services and add-ons, 5 expert consultations, and 2 coming soon (Parent & Baby Workshops, Mom & Baby Essentials).",
    "",
    "## Care groups",
    ...AUDIENCES.map((a) => `- [${a.title}](${SITE_URL}/for/${a.slug}): ${a.intro}`),
    "",
    "## Service details (what is included and not included)",
    ...SERVICES.map((s) => `- [${s.title}](${SITE_URL}/guide/${s.slug})${s.status === "soon" ? " (coming soon)" : ""}: ${s.short}`),
    "",
    "## Company",
    `- [About](${SITE_URL}/about): story, vision and philosophy`,
    `- [FAQs](${SITE_URL}/faq): booking, cities, care packages and consultations`,
    `- [All care packages](${SITE_URL}/packages): every Little Heaven care package, with what is included`,
    `- [Book or enquire](${SITE_URL}/book): choose a care group and package, then send an enquiry`,
    `- [Contact](${SITE_URL}/contact): WhatsApp, phone and email`,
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
