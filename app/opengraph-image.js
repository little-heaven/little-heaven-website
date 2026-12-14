import { renderOg, OG_SIZE, OG_ALT } from "@/lib/ogImage";

export const size = OG_SIZE;
export const alt = OG_ALT;
export const contentType = "image/png";

export default function Image() {
  return renderOg();
}
