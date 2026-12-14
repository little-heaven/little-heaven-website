import { renderOg, OG_SIZE } from "@/lib/ogImage";
import { getCategory, categories } from "@/lib/data";

export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateImageMetadata({ params }) {
  const { slug } = await params;
  const c = getCategory(slug);
  return [{ id: "card", size: OG_SIZE, alt: `${c ? c.title : "Services"} | Little Heaven`, contentType: "image/png" }];
}

export default async function Image({ params }) {
  const { slug } = await params;
  const c = getCategory(slug);
  return renderOg({ title: c.title, sub: c.short });
}
