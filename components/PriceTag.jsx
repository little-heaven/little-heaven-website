import { priceFrom } from "@/lib/audience";

// One price format for the whole site: "From ₹549 per visit", amount always bold.
export default function PriceTag({ slug, className = "" }) {
  const p = priceFrom(slug);
  if (!p) return null;
  return <span className={`ptag ${className}`.trim()}>{p.from && <i>From</i>} <b>{p.value}</b>{p.unit && <small> {p.unit}</small>}</span>;
}
