import { SITE_URL, categories } from "@/lib/data";
export default function sitemap() {
  const paths = ["", ...categories.map((c) => `/services/${c.slug}`), "/about", "/faq", "/contact", "/privacy", "/terms"];
  return paths.map((p) => ({ url: SITE_URL + p, lastModified: new Date(), priority: p === "" ? 1 : 0.7 }));
}
