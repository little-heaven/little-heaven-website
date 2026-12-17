import { SITE_URL, categories } from "@/lib/data";
import { publishedPosts } from "@/lib/blog";
import { AUDIENCES, SERVICES } from "@/lib/audience";

export default function sitemap() {
  const now = new Date();
  const entry = (path, priority, changeFrequency = "monthly") => ({ url: SITE_URL + path, lastModified: now, changeFrequency, priority });
  return [
    entry("", 1, "weekly"),
    ...categories.map((c) => entry(`/services/${c.slug}`, 0.9)),
    ...AUDIENCES.map((a) => entry(`/for/${a.slug}`, 0.85)),
    ...SERVICES.map((s) => entry(`/guide/${s.slug}`, 0.75)),
    entry("/blog", 0.8, "weekly"),
    ...publishedPosts().map((p) => ({ ...entry(`/blog/${p.slug}`, 0.7), lastModified: new Date(p.updated || p.date) })),
    entry("/about", 0.7),
    entry("/faq", 0.7),
    entry("/contact", 0.8),
  ]; // privacy and terms are noindex until their real text is added
}
