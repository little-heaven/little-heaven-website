import Link from "next/link";
import { notFound } from "next/navigation";
import { OPEN_CITY } from "@/lib/data";
import { AUDIENCES, getAudience, servicesFor } from "@/lib/audience";
import { buildMeta, faqLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { PageHero, Head, CTA } from "@/components/Sections";
import { PlanButton } from "@/components/BookForm";
import Icon from "@/components/Icon";
import ServiceArt from "@/components/ServiceArt";

export function generateStaticParams() {
  return AUDIENCES.map((a) => ({ audience: a.slug }));
}

export async function generateMetadata({ params }) {
  const { audience } = await params;
  const a = getAudience(audience);
  if (!a) return {};
  return buildMeta({
    title: `Services for ${a.title} in Bengaluru`,
    description: `${a.intro} Every service lists what is included and what is not, in ${OPEN_CITY}.`.slice(0, 158).replace(/\s+\S*$/, "") + "…",
    path: `/for/${a.slug}`,
  });
}

export default async function Page({ params }) {
  const { audience } = await params;
  const a = getAudience(audience);
  if (!a) notFound();
  const items = servicesFor(a.slug);
  const shared = items.filter((s) => s.audiences.length > 1);
  const own = items.filter((s) => s.audiences.length === 1);
  return (
    <>
      <JsonLd data={faqLd(a.faqs)} />
      <PageHero eyebrow={`Little Heaven · ${OPEN_CITY}`} title={a.heading} text={a.intro} crumbs={[[a.title, `/for/${a.slug}`]]} />

      <section className="section">
        <div className="container narrow">
          <Head eyebrow="How this page works" title="What is in, and what is not" text={`${a.rule} Each service below opens a full page with its inclusions, exclusions, how it works and how other providers offer it.`} />
          <ul className="plain">
            <li>Services marked <b>Shared</b> also serve other audiences, so you'll find them on more than one page.</li>
            <li>A service marked <b>Coming soon</b> is not yet bookable. We'll tell you when it launches.</li>
            <li>Prices are shown only where we have confirmed them. Otherwise, you can ask for a quote.</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {own.length > 0 && (
            <>
              <Head eyebrow={a.title} title={`Services for ${a.title.toLowerCase()}`} />
              <ServiceCards items={own} />
            </>
          )}
          {shared.length > 0 && (
            <>
              <Head eyebrow="Shared" title="Services for baby and mom together" />
              <ServiceCards items={shared} />
            </>
          )}
        </div>
      </section>

      <section className="section tint">
        <div className="container narrow">
          <Head eyebrow="FAQs" title={`Questions about ${a.title.toLowerCase()} services`} />
          {a.faqs.map(([q, ans]) => (
            <details key={q}><summary>{q}<Icon name="plus" size={20} /></summary><p>{ans}</p></details>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}

function ServiceCards({ items }) {
  return (
    <div className="grid guide-grid">
      {items.map((s) => (
        <article key={s.slug} className="card">
          <ServiceArt slug={s.slug} size="card" />
          <div className="guide-tags">
            {s.status === "soon" ? <span className="badge soon">Coming soon</span> : <span className="badge">Available</span>}
            {s.audiences.length > 1 && <span className="badge">Shared</span>}
          </div>
          <h3>{s.title}</h3>
          <p className="muted">{s.short}</p>
          <ul className="plain">
            {s.included.slice(0, 3).map((x) => <li key={x}>{x}</li>)}
          </ul>
          <div className="guide-actions">
            <Link className="btn btn-ghost" href={`/guide/${s.slug}`}>SEE FULL DETAILS</Link>
            {s.status !== "soon" && <PlanButton plan={`Little Heaven – ${s.title}`} mode="enquire" className="btn">ENQUIRE</PlanButton>}
          </div>
        </article>
      ))}
    </div>
  );
}
