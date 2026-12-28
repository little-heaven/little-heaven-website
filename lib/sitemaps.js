import { SITE_URL, CONTENT_UPDATED } from "@/lib/data";
import { refreshCatalogue } from "@/lib/catalogue";
import { publishedPosts } from "@/lib/blog";
import { AUDIENCES, SERVICES } from "@/lib/audience";
import { AREA_PAGES } from "@/lib/areas";
import { indexedCombos } from "@/lib/areaServices";
import { addonParams } from "@/lib/addonPages";
import { areaPosts, INDEX_AREA_POSTS } from "@/lib/blogAreaPosts";
import { AGE_STAGES } from "@/lib/ages";

// The sitemap is split by type: /sitemap.xml lists these four files.
// A page needs its own line here, in the right group.
export const SITEMAP_NAMES = ["pages", "services", "areas", "area-services", "add-ons", "journal-areas", "ages", "blog"];

export async function sitemapGroups() {
  await refreshCatalogue();
  const now = CONTENT_UPDATED;
  const e = (path, priority, changefreq = "monthly", lastmod = now) => ({ path, priority, changefreq, lastmod });
  return {
    pages: [
      e("", 1, "weekly"),
      e("/packages", 0.9),
      ...AUDIENCES.map((a) => e(`/for/${a.slug}`, 0.85)),
      e("/book", 0.8), e("/how-it-works", 0.7), e("/about", 0.7), e("/faq", 0.7), e("/contact", 0.7),
      e("/privacy", 0.3, "yearly"), e("/terms", 0.3, "yearly"),
    ],
    // Switched-off (disabled) services are never listed.
    services: SERVICES.filter((s) => s.enabled !== false).map((s) => e(`/guide/${s.slug}`, 0.75)),
    areas: [e("/areas", 0.8), ...AREA_PAGES.map((a) => e(`/areas/${a.slug}`, 0.8))],
    // Only the combinations open to search (see INDEXED_SERVICES / INDEXED_AREAS in lib/areaServices.js).
    "area-services": indexedCombos().map((c) => e(`/areas/${c.area}/${c.service}`, 0.7)),
    "add-ons": addonParams().map((c) => e(`/areas/${c.area}/add-ons/${c.service}`, 0.65)),
    "journal-areas": INDEX_AREA_POSTS ? [e("/blog/areas", 0.6), ...AREA_PAGES.map((a) => e(`/blog/areas/${a.slug}`, 0.55)), ...areaPosts().map((p) => e(`/blog/${p.slug}`, 0.5))] : [],
    ages: [e("/ages", 0.8), ...AGE_STAGES.map((a) => e(`/ages/${a.slug}`, 0.75))],
    blog: [e("/blog", 0.8, "weekly"), ...publishedPosts().map((p) => e(`/blog/${p.slug}`, 0.7, "monthly", new Date(p.updated || p.date).toISOString().slice(0, 10)))],
  };
}

const XML = { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } };
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

export async function sitemapFile(name) {
  const items = (await sitemapGroups())[name] || [];
  const body = items.map((i) => `<url><loc>${esc(SITE_URL + i.path)}</loc><lastmod>${i.lastmod}</lastmod><changefreq>${i.changefreq}</changefreq><priority>${i.priority}</priority></url>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`, XML);
}

export async function sitemapIndex() {
  const groups = await sitemapGroups();
  const body = SITEMAP_NAMES.filter((n) => groups[n].length).map((n) => `<sitemap><loc>${SITE_URL}/sitemap-${n}.xml</loc><lastmod>${CONTENT_UPDATED}</lastmod></sitemap>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</sitemapindex>`, XML);
}
