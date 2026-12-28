import Link from "next/link";
import { notFound } from "next/navigation";
import { refreshCatalogue } from "@/lib/catalogue";
import { wa, OPEN_CITY } from "@/lib/data";
import { SERVICES, getService } from "@/lib/audience";
import { AREA_PAGES, getArea } from "@/lib/areas";
import { buildMeta, faqLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/Icon";
import { PageHero, Head, CTA } from "@/components/Sections";
import { PackageCards, ServiceCards } from "@/components/AreaCards";
import { bookable } from "@/lib/areaServices";
import { addonServices } from "@/lib/addonPages";
import PriceTag from "@/components/PriceTag";
import ServiceArt from "@/components/ServiceArt";
import { collectionLd, placeLd } from "@/lib/schema";
import RelatedLinks from "@/components/RelatedLinks";
import { AGE_STAGES } from "@/lib/ages";
import { areaExtra } from "@/lib/pageExtras";

export const revalidate = 60;
export const dynamicParams = false;
export const generateStaticParams = () => AREA_PAGES.map((a) => ({ area: a.slug }));

export async function generateMetadata({ params }) {
  const a = getArea((await params).area);
  if (!a) return {};
  return buildMeta({ title: a.metaTitle, description: a.metaDescription, path: `/areas/${a.slug}` });
}

export default async function Page({ params }) {
  await refreshCatalogue();
  const a = getArea((await params).area);
  if (!a) notFound();

  const packages = SERVICES.filter((s) => s.kind === "package");
  const featured = a.featured.map(getService).filter((s) => s && s.status !== "soon");
  const others = AREA_PAGES.filter((x) => x.slug !== a.slug);
  const msg = wa(`Hi Little Heaven, I'm in ${a.name}, Bengaluru. I'd like to know about care at home.`);

  const live = bookable();
  const groups = [
    ["Care packages", "Complete care for a set time", live.filter((s) => s.kind === "package"), (s) => `/areas/${a.slug}/${s.slug}`],
    ["Individual services", "Book one on its own", live.filter((s) => s.kind === "service"), (s) => `/areas/${a.slug}/${s.slug}`],
    ["Add-ons", "Add any of these to a care package", addonServices(), (s) => `/areas/${a.slug}/add-ons/${s.slug}`],
    ["Expert consultations", "Doctors and specialists", live.filter((s) => s.kind === "expert"), (s) => `/areas/${a.slug}/${s.slug}`],
  ].filter(([, , items]) => items.length > 0);
  const soon = SERVICES.filter((s) => s.status === "soon");

  const x = areaExtra(a);
  const faqs = [
    ...a.faqs,
    [`How do I book care in ${a.name}?`, `Choose a care package or service, tap Enquire, and send your enquiry on WhatsApp with your locality. We confirm the caregiver and the time with you.`],
    [`Is the price different in ${a.name}?`, `No. Prices are the same across Bengaluru and are shown on each package and service page.`],
  ];

  const blocks = {
    packages: packages.length > 0 && (
      <section key="packages" className="section" id="packages">
        <div className="container">
          <Head eyebrow={`Care packages in ${a.name}`} title="Complete care, at home" text="Packages bundle the care you need for a set time. Each lists what is included and what is not." />
          <PackageCards items={packages} />
        </div>
      </section>
    ),
    services: featured.length > 0 && (
      <section key="services" className="section tint" id="services">
        <div className="container">
          <Head eyebrow={`Popular in ${a.name}`} title="Book one service, or add to a package" text="Each service has its own page with inclusions, exclusions and how it works." />
          <ServiceCards items={featured} />
        </div>
      </section>
    ),
    story: (
      <section key="story" className="section" id="about-area">
        <div className="container">
          {a.style === "split" && (
            <div className="area-split">
              <div>
                <Head eyebrow={a.name} title={a.storyTitle} />
                {a.story.map((t) => <p key={t} className="sub">{t}</p>)}
              </div>
              <ul className="area-points">{a.points.map((p) => <li key={p}><span className="mk yes"><Icon name="check" size={12} stroke={3} /></span>{p}</li>)}</ul>
            </div>
          )}
          {a.style === "stacked" && (
            <div className="narrow">
              <Head eyebrow={a.name} title={a.storyTitle} />
              {a.story.map((t) => <p key={t} className="sub">{t}</p>)}
            </div>
          )}
          {a.style === "steps" && (
            <div className="narrow">
              <Head eyebrow={a.name} title={a.storyTitle} text={a.story[0]} />
              <ol className="area-steps">{a.points.map((p) => <li key={p}>{p}</li>)}</ol>
            </div>
          )}
        </div>
      </section>
    ),
  };

  return (
    <>
      <JsonLd data={faqLd(faqs)} />
      <JsonLd data={collectionLd({ path: `/areas/${a.slug}`, name: a.metaTitle, description: a.metaDescription, items: [...live, ...addonServices()].map((s) => [s.title, `/areas/${a.slug}/${s.slug}`]), extra: { about: placeLd(a), spatialCoverage: placeLd(a) } })} />
      <PageHero
        eyebrow={`Little Heaven · ${a.name}, ${OPEN_CITY}`}
        title={`Baby and mom care at home in ${a.name}`}
        text={a.hero}
        crumbs={[["Areas we serve", "/areas"], [a.name, `/areas/${a.slug}`]]}
      />
      <div className="container area-cta-row">
        <a className="btn btn-primary" href={msg} target="_blank" rel="noopener noreferrer">MESSAGE US FROM {a.name.toUpperCase()}</a>
        <Link className="link-btn" href="/packages">Compare packages</Link>
      </div>

      <section className="section tint" id="start-here">
        <div className="container narrow">
          <Head eyebrow={`Start here in ${a.name}`} title={`What families in ${a.name} usually book first`} />
          <ul className="area-points">
            {x.rows.map((r) => <li key={r.s.slug}><span className="mk yes"><Icon name="check" size={12} stroke={3} /></span><span><Link href={`/areas/${a.slug}/${r.s.slug}`}><b>{r.s.title}</b></Link>: {r.price}. {r.s.short} Available in {a.name} and around {r.locality}.</span></li>)}
          </ul>
          {x.starter && <p className="sub" style={{ marginTop: "1rem" }}>One session of each of these {x.starter.n} comes to {x.starter.total} in total, with prices shown before you book.</p>}
          <p className="sub">We serve {a.name} and {x.nearby.slice(0, -1).join(", ")} and {x.nearby[x.nearby.length - 1]}. Send your locality and we confirm the caregiver and timing.</p>
        </div>
      </section>

      <section className="section" id="everything">
        <div className="container">
          <Head eyebrow={`Everything available in ${a.name}`} title="All our care, by type" text={`${live.length + addonServices().length} pages for ${a.name}. Prices are the same across Bengaluru.`} />
          {groups.map(([title, sub, items, href]) => (
            <div key={title} className="area-all">
              <h3>{title} <small>{items.length} · {sub}</small></h3>
              {title === "Add-ons" ? (
                <ul className="chips">{items.map((s) => <li key={s.slug}><Link href={href(s)}>{s.title}</Link></li>)}</ul>
              ) : (
                <ul>
                  {items.map((s) => (
                    <li key={s.slug}><Link href={href(s)}><ServiceArt slug={s.slug} size="card" /><b>{s.title}</b><PriceTag slug={s.slug} /></Link></li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          {soon.length > 0 && <p className="muted" style={{ marginTop: "1rem" }}>Coming soon: {soon.map((s) => s.title).join(", ")}.</p>}
        </div>
      </section>

      {a.order.map((k) => blocks[k])}

      <section className="section tint">
        <div className="container narrow">
          <Head eyebrow="Nearby" title={`Also covering around ${a.name}`} text="Tell us your exact locality when you message, and we confirm availability and timing." />
          <ul className="chips">{a.nearby.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
      </section>

      <section className="section tint">
        <div className="container narrow">
          <Head eyebrow="FAQs" title={`Care in ${a.name}: questions`} />
          {faqs.map(([q, ans]) => (
            <details key={q}><summary>{q}<Icon name="plus" size={20} /></summary><p>{ans}</p></details>
          ))}
        </div>
      </section>

      <RelatedLinks groups={[
        { eyebrow: a.name, title: `Journal guides for ${a.name}`, links: [[`All care guides for ${a.name}`, `/blog/areas/${a.slug}`], ...live.slice(0, 5).map((s) => [`${s.title}: guide for ${a.name}`, `/blog/${s.slug}-in-${a.slug}-guide`])] },
        { eyebrow: "By age", title: "Care by your child's age", links: AGE_STAGES.map((s) => [`${s.name}: ${s.label}`, `/ages/${s.slug}`]) },
      ]} />

      <CTA />

      <section className="section tint">
        <div className="container narrow">
          <Head eyebrow="Other areas" title="We also serve" />
          <ul className="chips">{others.map((o) => <li key={o.slug}><Link href={`/areas/${o.slug}`}>{o.name}</Link></li>)}</ul>
        </div>
      </section>
    </>
  );
}
