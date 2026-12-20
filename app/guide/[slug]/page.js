import Link from "next/link";
import { notFound } from "next/navigation";
import { OPEN_CITY } from "@/lib/data";
import { SERVICES, KIND_LABEL, servicesFor, getService, getAudience, faqsFor, serviceLd, serviceTitle, priceFrom, actionOf, planOf, ACTION_LABEL } from "@/lib/audience";
import { buildMeta, faqLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { PageHero, Head, CTA, AddonScroller } from "@/components/Sections";
import { PlanButton } from "@/components/BookForm";
import Icon from "@/components/Icon";
import ServiceArt from "@/components/ServiceArt";
import CompareTable from "@/components/CompareTable";

const STEP_ICONS = ["chat", "check", "home", "heart"];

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
      <JsonLd data={faqLd(faqsFor(s))} />

      <PageHero eyebrow={audiences.map((a) => a.title).join(" · ")} title={s.title} text={s.short} price={priceFrom(s.slug)} art={<ServiceArt slug={s.slug} size="hero" />} crumbs={[[first.title, `/for/${first.slug}`], [s.title, `/guide/${s.slug}`]]} />

      <section className="section guide-meta-band" style={{ paddingTop: 0 }}>
        <div className="container guide-meta">
          {isSoon ? <span className="badge soon">Coming soon</span> : <span className="badge">Available</span>}
          {s.duration && <span className="chip-line"><Icon name="spark" size={16} stroke={2} />{s.duration}</span>}
          {s.booking && <span className="chip-line"><Icon name="spark" size={16} stroke={2} />{s.booking}</span>}
          {s.ages && <span className="chip-line"><Icon name="spark" size={16} stroke={2} />{s.ages}</span>}
          {s.price && !/^(Pricing on enquiry|Free|Coming soon)/.test(s.price) && <span className="chip-line"><Icon name="gift" size={16} stroke={2} />{s.price}</span>}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="inc2">
            <section className="inc2-card yes" aria-labelledby="inc-yes">
              <header>
                <span className="inc2-ico"><Icon name="check" size={22} stroke={3} /></span>
                <div><h2 id="inc-yes">What's included</h2><p>{s.included.length} {s.included.length === 1 ? "thing" : "things"} you get</p></div>
              </header>
              <ul>{s.included.map((x) => <li key={x}><span className="mk yes"><Icon name="check" size={13} stroke={3} /></span><span>{x}</span></li>)}</ul>
            </section>
            <section className="inc2-card no" aria-labelledby="inc-no">
              <header>
                <span className="inc2-ico"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></span>
                <div><h2 id="inc-no">What's not included</h2><p>So there are no surprises</p></div>
              </header>
              <ul>{s.excluded.map((x) => <li key={x}><span className="mk no"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></span><span>{x}</span></li>)}</ul>
            </section>
          </div>
          {s.canBeAdded?.length > 0 && (
            <section className="inc2-add" aria-labelledby="inc-add">
              <span className="inc2-ico"><Icon name="plus" size={22} stroke={3} /></span>
              <div className="inc2-addt">
                <h2 id="inc-add">Can be added</h2>
                <ul>{s.canBeAdded.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
              <PlanButton plan={planOf(s)} mode="enquire" className="btn btn-ghost">ASK FOR A CUSTOM PLAN</PlanButton>
            </section>
          )}
          {s.care && <p className="care-note"><b>Safety note.</b> {s.care}</p>}
        </div>
      </section>

      <section className="section how-band">
        <div className="container">
          <Head eyebrow="Process" title={`How ${s.title} works`} text={`${s.how.length} simple steps, from first message to care.`} />
          <ol className="hs" style={{ "--n": s.how.length }}>
            {s.how.map((x, i) => (
              <li key={x}>
                <span className="hs-num" aria-hidden="true">0{i + 1}</span>
                <span className="hs-ico"><Icon name={STEP_ICONS[Math.min(i, STEP_ICONS.length - 1)]} size={24} stroke={2} /></span>
                <p>{x}</p>
                <span className="hs-tag">{i === 0 ? "Start here" : i === s.how.length - 1 ? "Done" : `Step ${i + 1}`}</span>
              </li>
            ))}
          </ol>
          <div className="guide-cta">
            <PlanButton plan={planOf(s)} mode={isSoon ? "enquire" : actionOf(s)} className="btn btn-light">{ACTION_LABEL[actionOf(s)]}</PlanButton>
            <Link className="btn btn-ghost light" href="/faq">VIEW FAQS</Link>
          </div>
        </div>
      </section>

      {s.kind === "package" && (
        <section className="section tint" id="addons">
          <div className="container">
            <Head eyebrow="Add-ons" title="Add to this package" text="Extras that are not already in this package. Add any of them, or book them on their own." />
            {["service", "expert"].map((k) => {
              const list = audiences.flatMap((a) => servicesFor(a.slug)).filter((x, i, arr) => x.kind === k && x.status !== "soon" && !(s.coversAddons || []).includes(x.slug) && arr.findIndex((y) => y.slug === x.slug) === i);
              return list.length ? (
                <div key={k} style={{ marginTop: "1.25rem" }}>
                  <h3>{KIND_LABEL[k]}</h3>
                  <AddonScroller items={list} />
                </div>
              ) : null;
            })}
          </div>
        </section>
      )}

      {s.compare?.length > 0 && (
        <section className="section tint" id="compare">
          <div className="container narrow">
            <Head eyebrow="Compare" title={`${s.title}: Little Heaven vs a typical clinic`} text="What you get with Little Heaven, next to a typical hospital or clinic programme. Programmes differ, so confirm details with whoever you book." />
            <CompareTable rows={s.compare} plan={s.title} />
          </div>
        </section>
      )}

      {(
        <section className="section">
          <div className="container narrow">
            <Head eyebrow="FAQs" title="Common questions" />
            {faqsFor(s).map(([q, a]) => (
              <details key={q}><summary>{q}<Icon name="plus" size={20} /></summary><p>{a}</p></details>
            ))}
          </div>
        </section>
      )}

      <section className="section">
        <div className="container narrow">
          <p className="muted">Also in: {audiences.map((a, i) => (
            <span key={a.slug}>{i > 0 && " · "}<Link className="src" href={`/for/${a.slug}`}>{a.title}</Link></span>
          ))}</p>
        </div>
      </section>

      {s.sources?.length > 0 && <section className="section">
        <div className="container narrow">
          <Head eyebrow="Sources" title="Research behind this page" />
          <ul className="plain">
            {s.sources.map(([t, url]) => (
              <li key={url}><a className="src" href={url} target="_blank" rel="noopener">{t} ↗</a></li>
            ))}
          </ul>
          <p className="fine-print">Little Heaven is not a medical provider. Our services support everyday parenting and do not replace advice from your doctor. In an emergency, call 112.</p>
        </div>
      </section>}

      <CTA />
    </>
  );
}
