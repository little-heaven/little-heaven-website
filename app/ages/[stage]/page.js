import Link from "next/link";
import { notFound } from "next/navigation";
import { refreshCatalogue } from "@/lib/catalogue";
import { OPEN_CITY, wa } from "@/lib/data";
import { getService } from "@/lib/audience";
import { AGE_STAGES, getStage } from "@/lib/ages";
import { AREA_PAGES } from "@/lib/areas";
import { getPost, fmtDate } from "@/lib/blog";
import { buildMeta, faqLd } from "@/lib/seo";
import { ageLd } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/Icon";
import { PageHero, Head, CTA, AddonScroller } from "@/components/Sections";

export const revalidate = 60;
export const dynamicParams = false;
export const generateStaticParams = () => AGE_STAGES.map((s) => ({ stage: s.slug }));

export async function generateMetadata({ params }) {
  const s = getStage((await params).stage);
  if (!s) return {};
  return buildMeta({ title: s.metaTitle, description: s.metaDescription, path: `/ages/${s.slug}` });
}

export default async function Page({ params }) {
  await refreshCatalogue();
  const s = getStage((await params).stage);
  if (!s) notFound();
  const services = s.services.map(getService).filter(Boolean);
  const posts = s.posts.map(getPost).filter(Boolean);
  const others = AGE_STAGES.filter((x) => x.slug !== s.slug);
  const msg = wa(`Hi Little Heaven, my child is ${s.label.toLowerCase()} old. I'd like to know what care fits.`);

  return (
    <>
      <JsonLd data={faqLd(s.faqs)} />
      <JsonLd data={ageLd(s, services)} />
      <PageHero eyebrow={`${s.label} · ${OPEN_CITY}`} title={`${s.name}: ${s.label}`} text={s.hero} crumbs={[["By age", "/ages"], [s.label, `/ages/${s.slug}`]]} />
      <div className="container area-cta-row">
        <a className="btn btn-primary" href={msg} target="_blank" rel="noopener noreferrer">ASK US ON WHATSAPP</a>
        <Link className="link-btn" href="/packages">See all packages</Link>
      </div>

      <section className="section">
        <div className="container">
          <p className="lede" style={{ maxWidth: "46rem", marginBottom: "1.5rem" }}>{s.intro}</p>
          <Head eyebrow="At this age" title="What is happening" />
          <div className="area-split">
            <div>
              <ul className="area-points">
                {s.happening.map((x) => <li key={x}><span className="mk yes"><Icon name="check" size={12} stroke={3} /></span>{x}</li>)}
              </ul>
            </div>
            <aside className="area-points">
              <p className="kicker">Good to know</p>
              {s.facts.map(([k, v]) => <p key={k}><b>{k}.</b> {v}</p>)}
              <p className="muted">Ages are a guide. Every child grows at their own pace.</p>
            </aside>
          </div>
        </div>
      </section>

      {s.play && (
        <section className="section tint">
          <div className="container">
            <Head eyebrow="Play and learn" title={`Simple ways to play at ${s.label}`} />
            <ul className="area-points" style={{ background: "#fff" }}>
              {s.play.map((x) => <li key={x}><span className="mk yes"><Icon name="check" size={12} stroke={3} /></span>{x}</li>)}
            </ul>
          </div>
        </section>
      )}

      {s.rhythm && (
        <section className="section">
          <div className="container narrow">
            <Head eyebrow="Daily rhythm" title="What a good day can look like" />
            <ol className="area-steps">{s.rhythm.map((x) => <li key={x}>{x}</li>)}</ol>
            {s.mom && <p className="muted" style={{ marginTop: "1.25rem" }}>{s.mom}</p>}
          </div>
        </section>
      )}

      {s.safety && (
        <section className="section tint">
          <div className="container">
            <Head eyebrow="Safety" title={`Keeping your child safe at ${s.label}`} />
            <ul className="area-points" style={{ background: "#fff" }}>
              {s.safety.map((x) => <li key={x}><span className="mk yes"><Icon name="check" size={12} stroke={3} /></span>{x}</li>)}
            </ul>
          </div>
        </section>
      )}

      {s.doctor && (
        <section className="section">
          <div className="container narrow">
            <Head eyebrow="When to talk to a doctor" title="Things worth checking with your paediatrician" />
            <ul className="area-points">
              {s.doctor.map((x) => <li key={x}><span className="mk yes"><Icon name="check" size={12} stroke={3} /></span>{x}</li>)}
            </ul>
            <p className="muted" style={{ marginTop: "1rem" }}>This is general guidance, not a diagnosis. If you are worried about your child, speak to your doctor. In an emergency, call 112. You can also book a Paediatrician consultation with us.</p>
          </div>
        </section>
      )}

      {services.length > 0 && (
        <section className="section tint">
          <div className="container">
            <Head eyebrow="Care at home" title={`Care that fits ${s.label}`} />
            <AddonScroller items={services} />
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="section">
          <div className="container narrow">
            <Head eyebrow="From the Journal" title="Worth reading at this age" />
            <ul className="plain">
              {posts.map((p) => <li key={p.slug}><Link className="src" href={`/blog/${p.slug}`}>{p.title}</Link> <small className="muted">{fmtDate(p.date)}</small></li>)}
            </ul>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container narrow">
          <Head eyebrow="Near you" title={`Care for ${s.label} in your area`} />
          <ul className="chips">{AREA_PAGES.map((a) => <li key={a.slug}><Link href={`/areas/${a.slug}`}>{a.name}</Link></li>)}</ul>
        </div>
      </section>

      <section className="section tint">
        <div className="container narrow">
          <Head eyebrow="FAQs" title={`Questions about ${s.label}`} />
          {s.faqs.map(([q, a]) => <details key={q}><summary>{q}<Icon name="plus" size={20} /></summary><p>{a}</p></details>)}
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <Head eyebrow="Sources" title="Research behind this page" />
          <ul className="plain">{s.sources.map(([t, u]) => <li key={u}><a className="src" href={u} target="_blank" rel="noopener">{t} ↗</a></li>)}</ul>
          <p className="fine-print">Little Heaven is not a medical provider. This page is general information and does not replace advice from your doctor. In an emergency, call 112.</p>
        </div>
      </section>

      <CTA />

      <section className="section tint">
        <div className="container narrow">
          <Head eyebrow="Other ages" title="Guides for other stages" />
          <ul className="chips">{others.map((o) => <li key={o.slug}><Link href={`/ages/${o.slug}`}>{o.label}</Link></li>)}</ul>
        </div>
      </section>
    </>
  );
}
