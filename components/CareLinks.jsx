import Link from "next/link";
import { AUDIENCES, servicesFor } from "@/lib/audience";

// Quick way into the care groups and their services from anywhere (Journal list, articles).
// `highlight` puts one group first and marks it. `compact` shows only each group and its packages.
export default function CareLinks({ highlight, compact = false, title = "Explore our care" }) {
  const groups = [...AUDIENCES].sort((a, b) => (a.slug === highlight ? -1 : b.slug === highlight ? 1 : 0));
  return (
    <div className={"cl" + (compact ? " compact" : "")}>
      {!compact && <h2 className="cl-title">{title}</h2>}
      <div className="cl-grid">
        {groups.map((a) => {
          const all = servicesFor(a.slug).filter((s) => s.status !== "soon");
          const pk = all.filter((s) => s.kind === "package");
          const more = all.filter((s) => s.kind !== "package");
          return (
            <div key={a.slug} className={"cl-g" + (a.slug === highlight ? " on" : "")}>
              <Link href={`/for/${a.slug}`} className="cl-h">{a.title} <span>→</span></Link>
              <ul>{pk.map((s) => <li key={s.slug}><Link href={`/guide/${s.slug}`}>{s.title}</Link></li>)}</ul>
              {!compact && more.length > 0 && (
                <>
                  <p className="cl-sub">Add-ons &amp; consultations</p>
                  <ul className="light">{more.map((s) => <li key={s.slug}><Link href={`/guide/${s.slug}`}>{s.title}</Link></li>)}</ul>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
