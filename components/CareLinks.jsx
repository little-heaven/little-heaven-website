import Link from "next/link";
import DurationBadges from "./DurationBadges";
import { AUDIENCES, servicesFor } from "@/lib/audience";

const SUB = { baby: "Newborn to 5 years", mom: "Recovery and wellbeing", "baby-and-mom": "Care for both of you" };

// A way into the care groups from anywhere (Journal list, articles).
// compact: sidebar tiles (name, package names, arrow). full: cards with packages, add-ons and a button.
// `highlight` puts one group first and marks it as the best match.
export default function CareLinks({ highlight, compact = false, title = "Explore our care" }) {
  const groups = [...AUDIENCES].sort((a, b) => (a.slug === highlight ? -1 : b.slug === highlight ? 1 : 0));
  const data = groups.map((a) => {
    const all = servicesFor(a.slug).filter((s) => s.status !== "soon");
    return { a, pk: all.filter((s) => s.kind === "package"), more: all.filter((s) => s.kind !== "package") };
  });

  if (compact) {
    return (
      <div className="cl compact">
        {data.map(({ a, pk }) => (
          <div key={a.slug} className="clt">
            <div className="clt-text">
              <Link href={`/for/${a.slug}`} className="clt-h">{a.title}</Link>
              <p>{pk.map((s, i) => <span key={s.slug}>{i > 0 && " · "}<Link href={`/guide/${s.slug}`}>{s.title}</Link></span>)}</p>
            </div>
            <Link href={`/for/${a.slug}`} className="clt-go" aria-label={`See ${a.title}`}>→</Link>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="cl">
      <h2 className="cl-title">{title}</h2>
      <div className="clc-grid">
        {data.map(({ a, pk, more }) => {
          const on = a.slug === highlight;
          return (
            <article key={a.slug} className={"clc" + (on ? " on" : "")}>
              {on && <span className="clc-tag">Best match for this article</span>}
              <h3><Link href={`/for/${a.slug}`}>{a.title}</Link></h3>
              <p className="clc-sub">{SUB[a.slug]}</p>
              <p className="clc-l">Care packages</p>
              <ul>
                {pk.map((s) => <li key={s.slug}><Link href={`/guide/${s.slug}`}><span>{s.title}</span><DurationBadges s={s} /></Link></li>)}
              </ul>
              {more.length > 0 && <p className="clc-more">+ {more.length} add-ons and consultations</p>}
              <Link href={`/for/${a.slug}`} className="clc-btn">See {a.title} <span>→</span></Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
