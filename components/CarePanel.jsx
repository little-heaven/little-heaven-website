import Link from "next/link";
import Icon from "./Icon";

// One care group at a glance, shared by the header dropdown and the home tabs.
// Left: care packages, each with its included services ticked. Right: the add-ons you can put on top.
export default function CarePanel({ audience, packages, addons }) {
  const groups = [
    ["service", "Add-on services"],
    ["expert", "Expert consultations"],
    ["soon", "Coming soon"],
  ].map(([k, label]) => [label, addons.filter((s) => (k === "soon" ? s.status === "soon" : s.kind === k && s.status !== "soon"))]).filter(([, l]) => l.length);
  return (
    <div className="cp">
      <div className="cp-grid" style={{ "--pk": `${Math.max(1, packages.length) * 1.15}fr` }}>
        <section className="cp-pk" aria-label="Care packages">
          <div className="cp-cols" style={{ "--n": packages.length }}>
            {packages.map((p) => (
              <Link key={p.slug} href={`/guide/${p.slug}`} className="cp-col">
                <span className="cp-head"><b>{p.title}</b>{p.duration && <em>{p.duration}</em>}</span>
                <span className="cp-short">{p.short}</span>
                <ul style={{ "--rows": Math.ceil(p.included.length / 2) }}>{p.included.map((x) => <li key={x}><Icon name="check" size={13} stroke={3} />{x}</li>)}</ul>
                {p.included.length > 4 && <span className="cp-more">+ {p.included.length - 4} more included</span>}
                <span className="cp-btn">View package details →</span>
                <span className="cp-go">View package →</span>
              </Link>
            ))}
          </div>
        </section>
        <section className="cp-ad" aria-label="Add-ons">
          <div className="cp-adcols">
            {groups.map(([label, list]) => (
              <div key={label}>
                <p className="cp-sub">{label}</p>
                <ul>{list.map((s) => <li key={s.slug}><Link href={`/guide/${s.slug}`}><Icon name="plus" size={13} stroke={3} />{s.title}</Link></li>)}</ul>
              </div>
            ))}
          </div>
        </section>
      </div>
      <Link className="cp-all" href={`/for/${audience.slug}`}>VIEW ALL {audience.title.toUpperCase()} →</Link>
    </div>
  );
}
