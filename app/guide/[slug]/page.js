import Link from "next/link";
import { notFound } from "next/navigation";
import { OPEN_CITY } from "@/lib/data";
import { SERVICES, KIND_LABEL, servicesFor, getService, getAudience, serviceLd, serviceTitle, priceFrom, actionOf, planOf, ACTION_LABEL } from "@/lib/audience";
import { buildMeta, faqLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { PageHero, Head, CTA } from "@/components/Sections";
import { PlanButton } from "@/components/BookForm";
import Icon from "@/components/Icon";
import ServiceArt from "@/components/ServiceArt";

const V = "Varies. Ask before booking.";
function compareRows(s) {
  const home = s.kind === "expert" ? "Online or at home, as you prefer" : "At home in Bengaluru";
  return [
    ["Where it happens", home, V, "Usually at the clinic or hospital"],
    ["What is included", `${s.included.length} items listed on this page`, V, V],
    ["What is not included", `${s.excluded.length} limits stated up front`, V, V],
    ["Who delivers it", s.kind === "expert" ? "A matched expert" : "Verified, trained professionals", V, "Hospital staff"],
    ["Booking and support", "One enquiry, then WhatsApp with a care coordinator", V, "Appointment-based"],
    ["Pricing", "Shared on enquiry, matched to your need", V, V],
  ];
}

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
          {s.duration && <span className="chip-line"><Icon name="spark" size={16} stroke={2} />{s.duration}</span>}
          {s.booking && <span className="chip-line"><Icon name="spark" size={16} stroke={2} />{s.booking}</span>}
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

      {s.kind === "package" && (
        <section className="section tint" id="addons">
          <div className="container">
            <Head eyebrow="Add-ons" title="Add to this package" text="Add any of these to your package, or book them on their own." />
            {["service", "expert"].map((k) => {
              const list = audiences.flatMap((a) => servicesFor(a.slug)).filter((x, i, arr) => x.kind === k && x.status !== "soon" && arr.findIndex((y) => y.slug === x.slug) === i);
              return list.length ? (
                <div key={k} style={{ marginTop: "1.25rem" }}>
                  <h3>{KIND_LABEL[k]}</h3>
                  <ul className="chips">{list.map((x) => <li key={x.slug}><Link href={`/guide/${x.slug}`}>{x.title}</Link></li>)}</ul>
                </div>
              ) : null;
            })}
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

      <section className="section">
        <div className="container narrow">
          <p className="muted">Also in: {audiences.map((a, i) => (
            <span key={a.slug}>{i > 0 && " · "}<Link className="src" href={`/for/${a.slug}`}>{a.title}</Link></span>
          ))}</p>
        </div>
      </section>

      <section className="section tint" id="compare">
        <div className="container">
          <Head eyebrow="Compare" title={`${s.title}: Little Heaven vs other options`} text="What to look for when you compare providers. Other options vary a lot, so confirm each point with whoever you book." />
          <div className="cmp-wrap">
            <table className="cmp">
              <thead><tr><th scope="col">What to compare</th><th scope="col" className="lh">Little Heaven</th><th scope="col">Other brands and apps</th><th scope="col">Hospital or clinic programmes</th></tr></thead>
              <tbody>
                {compareRows(s).map(([k, lh, ob, hc]) => (
                  <tr key={k}><th scope="row">{k}</th><td className="lh">{lh}</td><td>{ob}</td><td>{hc}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
