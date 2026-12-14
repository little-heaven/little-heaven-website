import { renderOg, OG_SIZE } from "@/lib/ogImage";

export const size = OG_SIZE;
export const alt = "About Little Heaven | Little Heaven";
export const contentType = "image/png";

export default function Image() {
  return renderOg({ title: "About Little Heaven", sub: "The parenthood company: care, wellness, growth and community for families." });
}
