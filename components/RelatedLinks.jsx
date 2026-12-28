import Link from "next/link";
import { Head } from "@/components/Sections";

// A block of grouped internal links. groups: [{ eyebrow, title, links: [[label, href], ...] }]
export default function RelatedLinks({ groups, tint = true }) {
  const g = groups.filter((x) => x.links?.length);
  if (!g.length) return null;
  return (
    <section className={`section${tint ? " tint" : ""}`}>
      <div className="container narrow">
        {g.map((x, i) => (
          <div key={x.title} style={i ? { marginTop: "2.25rem" } : undefined}>
            <Head eyebrow={x.eyebrow} title={x.title} />
            <ul className="chips">{x.links.map(([l, h]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
