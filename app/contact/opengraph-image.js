import { renderOg, OG_SIZE } from "@/lib/ogImage";

export const size = OG_SIZE;
export const alt = "Book or Enquire | Little Heaven";
export const contentType = "image/png";

export default function Image() {
  return renderOg({ title: "Book or Enquire", sub: "Book a service or send an enquiry on WhatsApp. All services open in Bengaluru." });
}
