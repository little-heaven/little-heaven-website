import { servicePhoto } from "@/lib/audience";

// Photo for a service. Sizes: "sm" (menu thumbnail), "card" (wide card top), "banner" (service page header).
// Photos are decorative on cards and menus (the title sits next to them) and described on the service page.
export default function ServiceArt({ slug, size = "card" }) {
  const p = servicePhoto(slug);
  if (!p) return null;
  return (
    <span className={`svc-art svc-art-${size}`}>
      <img src={p.src} alt={size === "banner" ? p.alt : ""} loading={size === "banner" ? "eager" : "lazy"} decoding="async" />
    </span>
  );
}
