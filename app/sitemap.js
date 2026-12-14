import { SITE_URL } from "@/lib/data";
export default function sitemap() {
  return ["", "/packages", "/addons", "/about", "/faq", "/contact", "/privacy", "/terms"].map((p) => ({
    url: SITE_URL + p, lastModified: new Date(), priority: p === "" ? 1 : 0.7,
  }));
}
