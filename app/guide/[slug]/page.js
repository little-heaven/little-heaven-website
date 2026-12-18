import Link from "next/link";
import { notFound } from "next/navigation";
import { OPEN_CITY } from "@/lib/data";
import { SERVICES, getService, getAudience, serviceLd, serviceTitle, priceFrom, actionOf, planOf, ACTION_LABEL } from "@/lib/audience";
import { buildMeta, faqLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { PageHero, Head, CTA, NannyCare } from "@/components/Sections";
import { PlanButton } from "@/components/BookForm";
import Icon from "@/components/Icon";
import ServiceArt from "@/components/ServiceArt";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  const description = `${s.short} What's included, what's not, and how it works. ${OPEN_CITY}.`;
  return buildMeta({ title: serviceTitle(s), description: description.slice(0, 158).replace(/\s+\S*$/, "") + "…", path: `/guide/${s.slug}` });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const audiences = s.audiences.map(getAudience);
  const first = audiences[0];
  const isSoon = s.status === "soon";

  return (
    <>
      <JsonLd data={serviceLd(s)} />
      {s.faqs && <JsonLd data={faqLd(s.faqs)} />}

      <PageHero eyebrow={audiences.map((a) => a.title).join(" · ")} title={s.title} text={s.short} price={priceFrom(s.slug)} crumbs={[[first.title, `/for/${first.slug}`], [s.title, `/guide/${s.slug}`]]} />

      <section className="section guide-meta-band">
        <div className="container"><ServiceArt slug={s.slug} size="banner" /></div>
      </section>

      <section className="section guide-meta-band" style={{ paddingTop: 0 }}>
        <div className="container guide-meta">
          {isSoon ? <span className="badge soon">Coming soon</span> : <span className="badge">Available</span>}
          {s.ages && <span className="chip-line"><Icon name="spark" size={16} stroke={2} />{s.ages}</span>}
          {s.price && !/^(Pricing on enquiry|Free|Coming soon)/.test(s.price) && <span className="chip-line"><Icon name="gift" size={16} stroke={2} />{s.price}</span>}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="inc-grid">
            <div className="inc-card yes">
              <h2>What's included</h2>
              <ul className="plain">{s.included.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="inc-card no">
              <h2>What's not included</h2>
              <ul className="plain">{s.excluded.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
          {s.care && <p className="care-note"><b>Safety note.</b> {s.care}</p>}
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <Head eyebrow="Process" title="How it works" />
          <ol className="steps-list">
            {s.how.map((x, i) => <li key={x}><span className="step-n">{i + 1}</span>{x}</li>)}
          </ol>
          <div className="guide-cta">
            <PlanButton plan={planOf(s)} mode={isSoon ? "enquire" : actionOf(s)} className="btn">{ACTION_LABEL[actionOf(s)]}</PlanButton>
            <Link className="btn btn-ghost" href="/faq">VIEW FAQS</Link>
          </div>
        </div>
      </section>

      {s.slug === "nanny-care" && <div id="trials-and-packages"><NannyCare /></div>}

      {s.providers.length > 0 && (
        <section className="section tint">
          <div className="container">
            <Head eyebrow="Market reference" title="How others offer this" text="Public listings we reviewed. Offers, prices and availability change, so always check with the provider." />
            <div className="grid guide-grid">
              {s.providers.map(([name, url, note]) => (
                <article key={name} className="card">
                  <h3>{name}</h3>
                  <p className="muted">{note}</p>
                  {url && <a className="src" href={url} target="_blank" rel="noopener">View listing ↗</a>}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {s.faqs && (
        <section className="section">
          <div className="container narrow">
            <Head eyebrow="FAQs" title="Common questions" />
            {s.faqs.map(([q, a]) => (
              <details key={q}><summary>{q}<Icon name="plus" size={20} /></summary><p>{a}</p></details>
            ))}
          </div>
        </section>
      )}

      <section className="section">
        <div className="container narrow">
          <Head eyebrow="Sources" title="Research behind this page" />
          <ul className="plain">
            {s.sources.map(([t, url]) => (
              <li key={url}><a className="src" href={url} target="_blank" rel="noopener">{t} ↗</a></li>
            ))}
          </ul>
          <p className="fine-print">Little Heaven is not a medical provider. Our services support everyday parenting and do not replace advice from your doctor. In an emergency, call 112.</p>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <p className="muted">Also in: {audiences.map((a, i) => (
            <span key={a.slug}>{i > 0 && " · "}<Link className="src" href={`/for/${a.slug}`}>{a.title}</Link></span>
          ))}</p>
        </div>
      </section>

      <CTA />
    </>
  );
}
