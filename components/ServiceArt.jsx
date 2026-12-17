import Icon from "./Icon";
import { serviceArt } from "@/lib/audience";

// Unique artwork for a service: its own colour and icon. Sizes: "sm" (menu thumbnail),
// "card" (wide card top), "banner" (service page header).
export default function ServiceArt({ slug, size = "card" }) {
  const { hue, icon } = serviceArt(slug);
  const glyph = size === "sm" ? 26 : size === "banner" ? 72 : 44;
  return (
    <span className={`svc-art svc-art-${size}`} style={{ "--h": hue }} aria-hidden="true">
      <span className="svc-art-glyph"><Icon name={icon} size={glyph} stroke={1.8} /></span>
    </span>
  );
}
