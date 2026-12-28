import Link from "next/link";
import PriceTag from "./PriceTag";
import DurationBadges from "./DurationBadges";
import CardActions from "./CardActions";
import Icon from "./Icon";
import ServiceArt from "./ServiceArt";
import { priceFrom, actionOf, planOf, ACTION_LABEL } from "@/lib/audience";

export function PackageCards({ items }) {
  return (
    <div className="pkg-grid">
      {items.map((p) => (
        <article key={p.slug} className="pkg-card">
          <header>
            <h3><Link href={`/guide/${p.slug}`}>{p.title}</Link></h3>
            <DurationBadges s={p} />
          </header>
          <p className="pkg-short">{p.short}</p>
          <ul>{p.included.slice(0, 3).map((x) => <li key={x}><span className="mk yes"><Icon name="check" size={12} stroke={3} /></span>{x}</li>)}</ul>
          <p className="pkg-price"><PriceTag slug={p.slug} /></p>
          <CardActions href={`/guide/${p.slug}`} plan={planOf(p)} />
        </article>
      ))}
    </div>
  );
}

export function ServiceCards({ items }) {
  return (
    <div className="grid svc-grid compact">
      {items.map((s) => (
        <article key={s.slug} className="card">
          <ServiceArt slug={s.slug} size="card" />
          <h3>{s.title}</h3>
          <p className="muted">{s.short}</p>
          <div className="card-meta"><DurationBadges s={s} /></div>
          <p className="card-price">{priceFrom(s.slug) ? <PriceTag slug={s.slug} /> : <small>Pricing on enquiry</small>}</p>
          <CardActions href={`/guide/${s.slug}`} plan={planOf(s)} mode={actionOf(s) === "notify" ? "enquire" : actionOf(s)} label={ACTION_LABEL[actionOf(s)]} />
        </article>
      ))}
    </div>
  );
}
