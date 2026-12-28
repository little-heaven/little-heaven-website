import Link from "next/link";
import { notFound } from "next/navigation";
import { refreshCatalogue } from "@/lib/catalogue";
import { wa, OPEN_CITY } from "@/lib/data";
import { getService, planOf, actionOf, ACTION_LABEL, hasPrice } from "@/lib/audience";
import { AREA_PAGES, getArea } from "@/lib/areas";
import { areaServiceLd } from "@/lib/areaServices";
import { addonMeta, addonCopy, addonFaqs, addonParams, addonServices, packagesFor } from "@/lib/addonPages";
import { buildMeta, faqLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/Icon";
import PriceTag from "@/components/PriceTag";
import ServiceArt from "@/components/ServiceArt";
import RelatedLinks from "@/components/RelatedLinks";
import { agesFor, guideSlug } from "@/lib/links";
import { relatedByNeed } from "@/lib/needs";
import { addonExtra, rotate } from "@/lib/pageExtras";
import { publishedPosts } from "@/lib/blog";
import DurationBadges from "@/components/DurationBadges";
import { PlanButton } from "@/components/BookForm";
import { PageHero, Head, CTA } from "@/components/Sections";

export const revalidate = 60;
export const dynamicParams = true;
export const generateStaticParams = async () => { await refreshCatalogue(); return addonParams(); };

async function load(params) {
  await refreshCatalogue();
  const p = await params;
  const a = getArea(p.area), s = getService(p.service);
  if (!a || !s || s.kind !== "service" || s.status === "soon" || s.enabled === false) return {};
  return { a, s };
}

export async function generateMetadata({ params }) {
  const { a, s } = await load(params);
  if (!a) return {};
  return buildMeta({ ...addonMeta(a, s), path: `/areas/${a.slug}/add-ons/${s.slug}` });
}

export default async function Page({ params }) {
  const { a, s } = await load(params);
  if (!a) notFound();
  const x = addonExtra(a, s);
  const faqs = [...addonFaqs(a, s), ...(x.faq ? [x.faq] : []), ...(x.faq2 ? [x.faq2] : [])];
  const c = addonCopy(a, s);
  const { includedIn, canAddTo } = packagesFor(s);
  const msg = wa(`Hi Little Heaven, I'm in ${a.name}, Bengaluru. I'd like to add ${s.title} to my care plan.`);
  const others = addonServices().filter((x) => x.slug !== s.slug).slice(0, 8);
  const otherAreas = AREA_PAGES.filter((x) => x.slug !== a.slug);

  return (
    <>
      <JsonLd data={faqLd(faqs)} />
      <JsonLd data={areaServiceLd(a, s, `/areas/${a.slug}/add-ons/${s.slug}`, true)} />
      <PageHero
        eyebrow={`Add-on · ${a.name}, ${OPEN_CITY}`}
        title={c.hero}
        text={s.short}
        crumbs={[["Areas we serve", "/areas"], [a.name, `/areas/${a.slug}`], [`${s.title} add-on`, `/areas/${a.slug}/add-ons/${s.slug}`]]}
      />
      <div className="container area-cta-row">
        <PlanButton plan={planOf(s)} mode={actionOf(s)} className="btn btn-primary">{ACTION_LABEL[actionOf(s)]}</PlanButton>
        <a className="btn btn-ghost" href={msg} target="_blank" rel="noopener noreferrer">ADD IT FROM {a.name.toUpperCase()}</a>
        <Link className="link-btn" href={`/areas/${a.slug}/${s.slug}`}>Book it on its own</Link>
      </div>

      <section className="section">
        <div className="container">
          <div className="area-banner" style={{ marginBottom: "1.75rem" }}><ServiceArt slug={s.slug} size="banner" /></div>
          <p className="lede" style={{ maxWidth: "46rem", marginBottom: "1.5rem" }}>{c.lede}</p>
          <Head eyebrow="Add-on" title={c.what} />
          <div className="area-split">
            <div>
              <ul className="area-points">
                {s.included.slice(0, 6).map((x) => <li key={x}><span className="mk yes"><Icon name="check" size={12} stroke={3} /></span>{x}</li>)}
              </ul>
              {s.excluded.length > 0 && <p className="muted" style={{ marginTop: "1rem" }}><b>Not included:</b> {s.excluded.slice(0, 2).join(" · ")}</p>}
            </div>
            <aside className="area-points">
              <p className="kicker">Add-on price</p>
              <p className="card-price">{hasPrice(s) ? <PriceTag slug={s.slug} /> : <small>Pricing on enquiry</small>}</p>
              <DurationBadges s={s} />
              {s.booking && <p className="muted">Booked {s.booking.toLowerCase()}</p>}
              <p className="muted">Same price across Bengaluru. We serve {a.name}, {c.near.join(" and ")} and nearby.</p>
            </aside>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <Head eyebrow={`In ${a.name}`} title={`Adding ${s.title.toLowerCase()} in ${a.name}`} />
          {x.pairs && <p className="sub">{x.pairs}</p>}
          <p className="sub">{x.nearby}</p>
          {x.pairedLine && <p className="sub">{x.pairedLine}</p>}
          {x.story.map((t) => <p key={t} className="sub">{t}</p>)}
          {x.steps && (
            <>
              <p className="kicker" style={{ marginTop: "1.25rem" }}>What it adds up to</p>
              <ul className="area-points">{x.steps.rows.map(([k, v]) => <li key={k}><b>{k}</b>: {v}</li>)}</ul>
            </>
          )}
        </div>
      </section>

      <section className="section tint">
        <div className="container narrow">
          <Head eyebrow="Packages" title={includedIn.length ? "Already included in" : "Add it to any package"} />
          {includedIn.length > 0 && (
            <>
              <p className="muted" style={{ marginBottom: "1rem" }}>These packages already include it, so you do not need to add it again.</p>
              <ul className="chips">{includedIn.map((p) => <li key={p.slug}><Link href={`/areas/${a.slug}/${p.slug}`}>{p.title}</Link></li>)}</ul>
            </>
          )}
          {canAddTo.length > 0 && (
            <>
              <p className="muted" style={{ margin: includedIn.length ? "1.5rem 0 1rem" : "0 0 1rem" }}>{includedIn.length ? "You can add it on top of" : "You can add it on top of"}</p>
              <ul className="chips">{canAddTo.map((p) => <li key={p.slug}><Link href={`/areas/${a.slug}/${p.slug}`}>{p.title}</Link></li>)}</ul>
            </>
          )}
        </div>
      </section>

      {s.how?.length > 0 && (
        <section className="section">
          <div className="container narrow">
            <Head eyebrow="How it works" title={c.how} />
            <ol className="area-steps">{s.how.map((h) => <li key={h}>{h}</li>)}</ol>
          </div>
        </section>
      )}

      <section className="section tint">
        <div className="container narrow">
          <Head eyebrow="FAQs" title={c.faq} />
          {faqs.map(([q, ans]) => <details key={q}><summary>{q}<Icon name="plus" size={20} /></summary><p>{ans}</p></details>)}
        </div>
      </section>

      <RelatedLinks groups={[
        { eyebrow: "Read more", title: `${s.title} in ${a.name}: the guide`, links: [[`Read the ${a.name} guide to ${s.title}`, `/blog/${guideSlug(s.slug, a.slug, true)}`], [`${s.title} on its own in ${a.name}`, `/areas/${a.slug}/${s.slug}`], [`${s.title}, full details`, `/guide/${s.slug}`], [`All care in ${a.name}`, `/areas/${a.slug}`]] },
        { eyebrow: "Same need", title: `Other add-ons for the same need in ${a.name}`, links: relatedByNeed(s.slug, 8).map((k) => getService(k)).filter((x) => x && x.kind === "service" && x.status !== "soon").map((x) => [`${x.title} as an add-on in ${a.name}`, `/areas/${a.slug}/add-ons/${x.slug}`]) },
        { eyebrow: "Packages", title: `Care packages in ${a.name}`, links: relatedByNeed(s.slug, 12).map((k) => getService(k)).filter((x) => x && x.kind !== "service" && x.status !== "soon").map((x) => [`${x.title} in ${a.name}`, `/areas/${a.slug}/${x.slug}`]) },
        { eyebrow: s.title, title: "Other areas we serve", links: AREA_PAGES.filter((x) => x.slug !== a.slug).map((x) => [`${s.title} as an add-on in ${x.name}`, `/areas/${x.slug}/add-ons/${s.slug}`]) },
        { eyebrow: "From the Journal", title: `Reading about ${s.title.toLowerCase()}`, links: rotate(publishedPosts().filter((x) => (x.related || []).includes(s.slug)), AREA_PAGES.findIndex((z) => z.slug === a.slug) * 5).slice(0, 5).map((x) => [x.title, `/blog/${x.slug}`]) },
        { eyebrow: "By age", title: "Care by your child's age", links: agesFor(s.slug).map((x) => [`${x.name}: ${x.label}`, `/ages/${x.slug}`]) },
      ]} />

      <CTA />

      <section className="section">
        <div className="container narrow">
          <Head eyebrow={`More add-ons in ${a.name}`} title="Other add-ons here" />
          <ul className="chips">{others.map((x) => <li key={x.slug}><Link href={`/areas/${a.slug}/add-ons/${x.slug}`}>{x.title}</Link></li>)}</ul>
          <div style={{ height: "2.25rem" }} />
          <Head eyebrow={`${s.title} add-on`} title="Also in these areas" />
          <ul className="chips">{otherAreas.map((o) => <li key={o.slug}><Link href={`/areas/${o.slug}/add-ons/${s.slug}`}>{o.name}</Link></li>)}</ul>
        </div>
      </section>
    </>
  );
}
