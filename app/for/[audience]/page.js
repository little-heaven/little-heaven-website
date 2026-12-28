import Link from "next/link";
import { refreshCatalogue } from "@/lib/catalogue";
import { notFound } from "next/navigation";
import { OPEN_CITY } from "@/lib/data";
import PriceTag from "@/components/PriceTag";
import DurationBadges from "@/components/DurationBadges";
import CardActions from "@/components/CardActions";
import { AUDIENCES, KIND_LABEL, PACKAGE_COMPARISON, getService, getAudience, servicesFor, priceFrom, actionOf, planOf, ACTION_LABEL } from "@/lib/audience";
import { buildMeta, faqLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { PageHero, Head, CTA } from "@/components/Sections";
import { PlanButton } from "@/components/BookForm";
import Icon from "@/components/Icon";
import ServiceArt from "@/components/ServiceArt";
import { PackageTable } from "@/components/CompareTable";

export const revalidate = 60;

export function generateStaticParams() {
  return AUDIENCES.map((a) => ({ audience: a.slug }));
}

export async function generateMetadata({ params }) {
  await refreshCatalogue();
  const { audience } = await params;
  const a = getAudience(audience);
  if (!a) return {};
  return buildMeta({
    title: `${a.title} in Bengaluru`,
    description: `${a.intro} Every service lists what is included and what is not, in ${OPEN_CITY}.`.slice(0, 158).replace(/\s+\S*$/, "") + "…",
    path: `/for/${a.slug}`,
  });
}

const KINDS = ["package", "service", "expert", "soon"];
const KIND_TEXT = {
  package: "Complete care, bundled with a set duration.",
  service: "Book on their own, or add to a care package.",
  expert: "Add a consultation to any package, or book one on its own.",
  soon: "Not yet bookable. Tell us you are interested and we will let you know.",
};

export default async function Page({ params }) {
  await refreshCatalogue();
  const { audience } = await params;
  const a = getAudience(audience);
  if (!a) notFound();
  const items = servicesFor(a.slug);
  return (
    <>
      <JsonLd data={faqLd(a.faqs)} />
      <PageHero eyebrow={`Little Heaven · ${OPEN_CITY}`} title={a.heading} text={a.intro} art={<ServiceArt slug={items[0].slug} size="hero" />} crumbs={[[a.title, `/for/${a.slug}`]]} />

      {KINDS.filter((k) => items.some((s) => s.kind === k)).map((k, i) => (
        <section key={k} className={"section" + (i % 2 ? " tint" : "")} id={k}>
          <div className="container">
            <Head eyebrow={a.title} title={KIND_LABEL[k]} text={KIND_TEXT[k]} />
            {k === "package" ? <PackageCards items={items.filter((s) => s.kind === k)} /> : <ServiceCards items={items.filter((s) => s.kind === k)} />}
          </div>
        </section>
      ))}

      {PACKAGE_COMPARISON[a.slug] && (
        <section className="section" id="compare">
          <div className="container narrow">
            <Head eyebrow="Compare" title="Which package is right for you?" text="Side by side. A cross means it is not part of the standard package. Ask us if you would like it added." />
            <PackageTable packages={PACKAGE_COMPARISON[a.slug].packages.map((sl) => ({ slug: sl, title: getService(sl).title }))} rows={PACKAGE_COMPARISON[a.slug].rows} />
          </div>
        </section>
      )}

      <section className="section tint">
        <div className="container narrow">
          <Head eyebrow="FAQs" title={`${a.title} questions`} />
          {a.faqs.map(([q, ans]) => (
            <details key={q}><summary>{q}<Icon name="plus" size={20} /></summary><p>{ans}</p></details>
          ))}
        </div>
      </section>

      <CTA />

      <section className="section">
        <div className="container narrow">
          <Head eyebrow="How this page works" title="What is in, and what is not" text={`${a.rule} Each service above opens a full page with its inclusions, exclusions, how it works and how other providers offer it.`} />
          <ul className="plain">
            <li>A service marked <b>Coming soon</b> is not yet bookable. We'll tell you when it launches.</li>
            <li>Pricing is shared when you enquire, so we can match it to the care you need.</li>
          </ul>
        </div>
      </section>
    </>
  );
}

// Care packages: name, duration, what is included (first four), and two clear buttons.
function PackageCards({ items }) {
  return (
    <div className="pkg-grid">
      {items.map((p) => (
        <article key={p.slug} className="pkg-card">
          <header>
            <h3><Link href={`/guide/${p.slug}`}>{p.title}</Link></h3>
            <DurationBadges s={p} />
          </header>
          <p className="pkg-short">{p.short}</p>
          <ul>
            {p.included.slice(0, 4).map((x) => <li key={x}><span className="mk yes"><Icon name="check" size={12} stroke={3} /></span>{x}</li>)}
          </ul>
          {p.included.length > 4 && <p className="pkg-more">+ {p.included.length - 4} more included</p>}
          <p className="pkg-price"><PriceTag slug={p.slug} /></p>
          <CardActions href={`/guide/${p.slug}`} plan={planOf(p)} />
        </article>
      ))}
    </div>
  );
}

function ServiceCards({ items }) {
  return (
    <div className="grid svc-grid compact">
      {items.map((s) => (
        <article key={s.slug} className="card">
          <ServiceArt slug={s.slug} size="card" />
          <div className="guide-tags">
            {s.status === "soon" ? <span className="badge soon">Coming soon</span> : <span className="badge">Available</span>}
          </div>
          <h3>{s.title}</h3>
          <p className="muted">{s.short}</p>
          <div className="card-meta">
            <DurationBadges s={s} />
          </div>
          {s.status !== "soon" && <p className="card-price">{priceFrom(s.slug) ? <PriceTag slug={s.slug} /> : <small>Pricing on enquiry</small>}</p>}
          <CardActions href={`/guide/${s.slug}`} plan={planOf(s)} mode={actionOf(s) === "notify" ? "enquire" : actionOf(s)} label={ACTION_LABEL[actionOf(s)]} />
        </article>
      ))}
    </div>
  );
}
