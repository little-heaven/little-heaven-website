import { renderOg, OG_SIZE } from "@/lib/ogImage";

export const size = OG_SIZE;
export const alt = "Questions, answered | Little Heaven";
export const contentType = "image/png";

export default function Image() {
  return renderOg({ title: "Questions, answered", sub: "Booking, cities, nanny care, trials, consultations and more." });
}
