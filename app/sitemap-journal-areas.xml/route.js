import { sitemapFile } from "@/lib/sitemaps";
export const revalidate = 60;
export const GET = () => sitemapFile("journal-areas");
