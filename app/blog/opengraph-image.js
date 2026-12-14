import { renderOg, OG_SIZE } from "@/lib/ogImage";

export const size = OG_SIZE;
export const alt = "The Journal | Little Heaven";
export const contentType = "image/png";

export default function Image() {
  return renderOg({ title: "The Little Heaven Journal", sub: "Warm, practical reading for mums and dads." });
}
