import Link from "next/link";
import { notFound } from "next/navigation";
import { refreshCatalogue } from "@/lib/catalogue";
import { wa, OPEN_CITY } from "@/lib/data";
import { SERVICES, getService, planOf, actionOf, ACTION_LABEL, hasPrice } from "@/lib/audience";
import { AREA_PAGES, getArea } from "@/lib/areas";
import { comboMeta, comboCopy, comboFaqs, areaServiceLd, comboParams, isIndexed, bookable } from "@/lib/areaServices";
import { buildMeta, faqLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/Icon";
import PriceTag from "@/components/PriceTag";
import ServiceArt from "@/components/ServiceArt";
import RelatedLinks from "@/components/RelatedLinks";
import { agesFor, guideSlug, siblingAreas } from "@/lib/links";
import { relatedByNeed, needsFor } from "@/lib/needs";
import { publishedPosts } from "@/lib/blog";
import DurationBadges from "@/components/DurationBadges";
import { PlanButton } from "@/components/BookForm";
import { PageHero, Head, CTA } from "@/components/Sections";

export const revalidate = 60;
export const dynamicParams = true;
export const generateStaticParams = async () => { await refreshCatalogue(); return comboParams(); };

async function load(params) {
  await refreshCatalogue();
  const p = await params;
  const a = getArea(p.area), s = getService(p.service);
  if (!a || !s || s.status === "soon") return {};
  return { a, s };
}

export async function generateMetadata({ params }) {
  const { a, s } = await load(params);
  if (!a) return {};
  const m = comboMeta(a, s);
  return buildMeta({ ...m, path: `/areas/${a.slug}/${s.slug}`, noindex: !isIndexed(a.slug, s.slug) });
}

export default async function Page({ params }) {
  const { a, s } = await load(params);
  if (!a) notFound();
  const faqs = comboFaqs(a, s);
  const c = comboCopy(a, s);
  const msg = wa(`Hi Little Heaven, I'm in ${a.name}, Bengaluru. I'd like to know about ${s.title}.`);
  const otherServices = bookable().filter((x) => x.slug !== s.slug && x.kind === s.kind).slice(0, 6);
  const otherAreas = AREA_PAGES.filter((x) => x.slug !== a.slug);
  const isPkg = s.kind === "package";

  return (
    <>
      <JsonLd data={faqLd(faqs)} />
      <JsonLd data={areaServiceLd(a, s, `/areas/${a.slug}/${s.slug}`)} />
      <PageHero
        eyebrow={`Little Heaven · ${a.name}, ${OPEN_CITY}`}
        title={c.hero}
        text={s.short}
        crumbs={[["Areas we serve", "/areas"], [a.name, `/areas/${a.slug}`], [s.title, `/areas/${a.slug}/${s.slug}`]]}
      />
      <div className="container area-cta-row">
        <PlanButton plan={planOf(s)} mode={actionOf(s)} className="btn btn-primary">{ACTION_LABEL[actionOf(s)]}</PlanButton>
        <a className="btn btn-ghost" href={msg} target="_blank" rel="noopener noreferrer">MESSAGE US FROM {a.name.toUpperCase()}</a>
        <Link className="link-btn" href={`/guide/${s.slug}`}>Full details</Link>
        {s.kind === "service" && <Link className="link-btn" href={`/areas/${a.slug}/add-ons/${s.slug}`}>Add it to a package</Link>}
      </div>

      <section className="section">
        <div className="container">
          <div className="area-banner" style={{ marginBottom: "1.75rem" }}><ServiceArt slug={s.slug} size="banner" /></div>
          <p className="lede" style={{ maxWidth: "46rem", marginBottom: "1.5rem" }}>{c.lede}</p>
          <Head eyebrow={isPkg ? "Care package" : "Service"} title={c.what} />
          <div className="area-split">
            <div>
              <ul className="area-points">
                {s.included.slice(0, 6).map((x) => <li key={x}><span className="mk yes"><Icon name="check" size={12} stroke={3} /></span>{x}</li>)}
              </ul>
              {s.excluded.length > 0 && (
                <p className="muted" style={{ marginTop: "1rem" }}><b>Not included:</b> {s.excluded.slice(0, 2).join(" · ")}</p>
              )}
            </div>
            <aside className="area-points">
              <p className="kicker">Price</p>
              <p className="card-price">{hasPrice(s) ? <PriceTag slug={s.slug} /> : <small>Pricing on enquiry</small>}</p>
              <DurationBadges s={s} />
              {s.booking && <p className="muted">Booked {s.booking.toLowerCase()}</p>}
              <p className="muted">Same price across Bengaluru. We serve {a.name} and nearby {a.nearby.slice(0, 3).join(", ")}.</p>
            </aside>
          </div>
        </div>
      </section>

      {s.how?.length > 0 && (
        <section className="section tint">
          <div className="container narrow">
            <Head eyebrow="How it works" title={c.how} />
            <ol className="area-steps">{s.how.map((h) => <li key={h}>{h}</li>)}</ol>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container narrow">
          <Head eyebrow="FAQs" title={c.faq} />
          {faqs.map(([q, ans]) => (
            <details key={q}><summary>{q}<Icon name="plus" size={20} /></summary><p>{ans}</p></details>
          ))}
        </div>
      </section>

      <RelatedLinks groups={[
        { eyebrow: "Read more", title: `${s.title} in ${a.name}: the guide`, links: [[`Read the ${a.name} guide to ${s.title}`, `/blog/${guideSlug(s.slug, a.slug, false)}`], ...(s.kind === "service" ? [[`${s.title} as an add-on in ${a.name}`, `/areas/${a.slug}/add-ons/${s.slug}`]] : []), [`${s.title}, full details`, `/guide/${s.slug}`], [`All care in ${a.name}`, `/areas/${a.slug}`], [`All care guides for ${a.name}`, `/blog/areas/${a.slug}`]] },
        { eyebrow: "Same need", title: `Care that goes with ${s.title.toLowerCase()} in ${a.name}`, links: relatedByNeed(s.slug, 8).map((k) => getService(k)).filter((x) => x && x.status !== "soon").map((x) => [`${x.title} in ${a.name}`, `/areas/${a.slug}/${x.slug}`]) },
        { eyebrow: s.title, title: "Other areas we serve", links: AREA_PAGES.filter((x) => x.slug !== a.slug).map((x) => [`${s.title} in ${x.name}`, `/areas/${x.slug}/${s.slug}`]) },
        { eyebrow: "From the Journal", title: `Reading about ${s.title.toLowerCase()}`, links: publishedPosts().filter((x) => (x.related || []).includes(s.slug)).slice(0, 5).map((x) => [x.title, `/blog/${x.slug}`]) },
        { eyebrow: "By age", title: "Care by your child's age", links: agesFor(s.slug).map((x) => [`${x.name}: ${x.label}`, `/ages/${x.slug}`]) },
      ]} />

      <CTA />

      <section className="section tint">
        <div className="container narrow">
          <Head eyebrow={`More in ${a.name}`} title={isPkg ? "Other care packages here" : "Other services here"} />
          <ul className="chips">{otherServices.map((x) => <li key={x.slug}><Link href={`/areas/${a.slug}/${x.slug}`}>{x.title}</Link></li>)}</ul>
          <div style={{ height: "2.25rem" }} />
          <Head eyebrow={s.title} title="Also in these areas" />
          <ul className="chips">{otherAreas.map((o) => <li key={o.slug}><Link href={`/areas/${o.slug}/${s.slug}`}>{o.name}</Link></li>)}</ul>
        </div>
      </section>
    </>
  );
}
