import { sitemapIndex } from "@/lib/sitemaps";
export const revalidate = 60;
export const GET = () => sitemapIndex();
