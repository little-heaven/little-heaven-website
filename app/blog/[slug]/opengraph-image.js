import { renderOg, OG_SIZE } from "@/lib/ogImage";
import { publishedPosts } from "@/lib/blog";
import { getAnyPost as getPost } from "@/lib/blogAreaPosts";

export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return publishedPosts().map((p) => ({ slug: p.slug }));
}

export async function generateImageMetadata({ params }) {
  const { slug } = await params;
  const p = getPost(slug);
  return [{ id: "card", size: OG_SIZE, alt: `${p ? p.title : "Journal"} | Little Heaven`, contentType: "image/png" }];
}

export default async function Image({ params }) {
  const { slug } = await params;
  const p = getPost(slug);
  return renderOg({ title: p.title, sub: p.description });
}
