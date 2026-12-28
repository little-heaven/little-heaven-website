import { durationBadges } from "@/lib/audience";

// Duration chips: one per package option (2 hours, 4 hours...) or the single length of a service.
export default function DurationBadges({ s, className = "" }) {
  const list = durationBadges(s);
  if (!list.length) return null;
  return <span className={`dur ${className}`.trim()}>{list.map((x) => <em key={x}>{x}</em>)}</span>;
}
