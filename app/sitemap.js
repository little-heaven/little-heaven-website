import { SITE_URL, CONTENT_UPDATED } from "@/lib/data";
import { refreshCatalogue } from "@/lib/catalogue";
import { publishedPosts } from "@/lib/blog";
import { AUDIENCES, SERVICES } from "@/lib/audience";
import { AREA_PAGES } from "@/lib/areas";

export const revalidate = 60;

export default async function sitemap() {
  await refreshCatalogue();
  const now = new Date(CONTENT_UPDATED);
  const entry = (path, priority, changeFrequency = "monthly") => ({ url: SITE_URL + path, lastModified: now, changeFrequency, priority });
  return [
    entry("", 1, "weekly"),
    ...AUDIENCES.map((a) => entry(`/for/${a.slug}`, 0.85)),
    ...SERVICES.map((s) => entry(`/guide/${s.slug}`, 0.75)),
    entry("/areas", 0.8),
    ...AREA_PAGES.map((a) => entry(`/areas/${a.slug}`, 0.8)),
    entry("/blog", 0.8, "weekly"),
    ...publishedPosts().map((p) => ({ ...entry(`/blog/${p.slug}`, 0.7), lastModified: new Date(p.updated || p.date) })),
    entry("/how-it-works", 0.7),
    entry("/about", 0.7),
    entry("/faq", 0.7),
    entry("/contact", 0.7),
    entry("/book", 0.8),
    entry("/packages", 0.9),
  ]; // privacy and terms are noindex until their real text is added
}
