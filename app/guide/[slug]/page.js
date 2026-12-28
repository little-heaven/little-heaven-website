import PriceTag from "@/components/PriceTag";
import { refreshCatalogue } from "@/lib/catalogue";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OPEN_CITY, wa } from "@/lib/data";
import { SERVICES, KIND_LABEL, servicesFor, getService, getAudience, faqsFor, serviceLd, serviceTitle, servicePhoto, hasPrice, priceLine, durationBadges, actionOf, planOf, ACTION_LABEL } from "@/lib/audience";
import { buildMeta, faqLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { Head, CTA, AddonScroller } from "@/components/Sections";
import Breadcrumbs from "@/components/Breadcrumbs";
import NavOffset from "@/components/NavOffset";
import { PlanButton } from "@/components/BookForm";
import Icon from "@/components/Icon";
import ServiceArt from "@/components/ServiceArt";
import RelatedLinks from "@/components/RelatedLinks";
import { AREA_PAGES } from "@/lib/areas";
import { agesFor } from "@/lib/links";
import { relatedByNeed } from "@/lib/needs";
import { publishedPosts } from "@/lib/blog";
import CompareTable from "@/components/CompareTable";


export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  await refreshCatalogue();
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  await refreshCatalogue();
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  // Every service and package gets its own title and description. Override with metaTitle / metaDescription in data/services.json.
  const priceBit = hasPrice(s) ? ` ${priceLine(s)}.` : s.status === "soon" ? " Coming soon." : "";
  const description = s.metaDescription || `${s.short.replace(/\.$/, "")}.${priceBit} At home in ${OPEN_CITY}. See what is included.`;
  const descShort = `${s.short.replace(/\.$/, "")}.${priceBit} At home in ${OPEN_CITY}.`;
  const photo = servicePhoto(s.slug);
  const chosen = !s.metaDescription && description.length > 158 && descShort.length <= 158 ? descShort : description;
  const finalDesc = chosen.length > 158 ? chosen.slice(0, 157).replace(/\s+\S*$/, "") + "…" : chosen;
  return buildMeta({ title: s.metaTitle || serviceTitle(s), description: finalDesc, path: `/guide/${s.slug}`, image: photo?.src });
}

const TICK = <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>;

export default async function Page({ params }) {
  await refreshCatalogue();
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const audiences = s.audiences.map(getAudience);
  const first = audiences[0];
  const isSoon = s.status === "soon";
  const isPkg = s.kind === "package";
  const faqs = faqsFor(s);
  const photo = servicePhoto(s.slug);
  const showPrice = hasPrice(s);

  // Add-ons that are not already inside this package.
  const addonGroups = isPkg
    ? ["service", "expert"].map((k) => ({
        k,
        list: audiences.flatMap((a) => servicesFor(a.slug)).filter((x, i, arr) => x.kind === k && x.status !== "soon" && !(s.coversAddons || []).includes(x.slug) && arr.findIndex((y) => y.slug === x.slug) === i),
      })).filter((g) => g.list.length)
    : [];
  // Packages that already include this service.
  const inPackages = isPkg ? [] : SERVICES.filter((x) => x.kind === "package" && (x.coversAddons || []).includes(s.slug));
  // More from the same care group.
  const related = servicesFor(first.slug).filter((x) => x.slug !== s.slug && x.status !== "soon" && (isPkg ? x.kind === "package" : x.kind !== "package"));

  const tabs = [
    ["overview", "Overview"],
    ["included", "What's included"],
    ...(addonGroups.length ? [["addons", "Add-ons"]] : []),
    ...(inPackages.length ? [["packages", "In packages"]] : []),
    ...(s.compare?.length ? [["compare", "Compare"]] : []),
    ["faqs", "FAQs"],
  ];
  const facts = [
    ["Care group", audiences.map((a) => a.title).join(", ")],
    ["Type", isPkg ? "Core care package" : s.kind === "expert" ? "Expert consultation" : s.kind === "soon" ? "Coming soon" : "Individual service or add-on"],
    durationBadges(s).length > 0 && ["Duration", durationBadges(s).join(", ")],
    s.booking && ["Booked", s.booking],
    s.ages && ["Ages", s.ages],
    ["Where", `At your home in ${OPEN_CITY}`],
    ["Pricing", showPrice ? priceLine(s) : s.status === "soon" ? "Announced at launch" : "On enquiry, shared on WhatsApp"],
  ].filter(Boolean);

  return (
    <>
      <JsonLd data={serviceLd(s)} />
      <JsonLd data={faqLd(faqs)} />
      <NavOffset />

      {/* ---------- Product-style top: photo left, buy box right ---------- */}
      <section className="pdp-top">
        <div className="container">
          <Breadcrumbs items={[[first.title, `/for/${first.slug}`], [s.title, `/guide/${s.slug}`]]} />
          <div className="pdp">
            <div className="pdp-media">
              {photo && <img src={photo.src} alt={photo.alt} width="900" height="675" fetchPriority="high" decoding="async" />}
              <ul className="pdp-trust">
                <li><Icon name="check" size={16} stroke={3} />Verified, trained professionals</li>
                <li><Icon name="check" size={16} stroke={3} />Easy replacement if it is not the right fit</li>
                <li><Icon name="check" size={16} stroke={3} />A WhatsApp care coordinator, 8 am to 8 pm</li>
              </ul>
            </div>

            <div className="pdp-buy">
              <p className="kicker">{isPkg ? "Care package" : s.kind === "expert" ? "Expert consultation" : isSoon ? "Coming soon" : "Service"} · {audiences.map((a) => a.title).join(" · ")}</p>
              <h1>{s.title}</h1>
              <p className="pdp-short">{s.short}</p>

              <ul className="pdp-pills">
                {isSoon ? <li className="soon">Coming soon</li> : <li className="ok">Available in {OPEN_CITY}</li>}
                {!s.plans?.length && durationBadges(s).map((x) => <li key={x} className="dur-b">{x}</li>)}
                {s.booking && <li>{s.booking}</li>}
                {s.ages && <li>{s.ages}</li>}
              </ul>

              <div className="pdp-price">
                {showPrice ? <PriceTag slug={s.slug} className="big" /> : <b>{isSoon ? "Price at launch" : "Pricing on enquiry"}</b>}
                {s.plans?.length > 0 && <ul className="pdp-plans" style={{ "--n": s.plans.length }}>{s.plans.map((o) => <li key={o.label}><span>{o.label}</span><b>{o.price}</b>{s.priceUnit && s.plans[0].label !== "Single session" && !/session|days/.test(o.label) && <small>{s.priceUnit}</small>}</li>)}</ul>}
                <span>{isSoon ? "Tell us you are interested and we will message you at launch." : s.priceNote ? s.priceNote.replace(/\.$/, "") + ". We confirm the final price when you enquire." : "We confirm the final price when you enquire."}</span>
              </div>

              <div className="pdp-incl">
                <p>{isPkg ? "What you get" : "Includes"}</p>
                <ul>
                  {s.included.slice(0, 4).map((x) => <li key={x}><span className="mk yes"><Icon name="check" size={12} stroke={3} /></span><span>{x}</span></li>)}
                </ul>
                {s.included.length > 4 && <a className="pdp-more" href="#included">See all {s.included.length} included →</a>}
              </div>

              <div className="pdp-cta">
                <PlanButton plan={planOf(s)} mode={isSoon ? "enquire" : actionOf(s)} className="btn btn-primary">{ACTION_LABEL[actionOf(s)]}</PlanButton>
                <a className="pdp-wa" href={wa(`Hi Little Heaven, I would like to know more about ${s.title}.`)} target="_blank" rel="noopener" aria-label={`Ask about ${s.title} on WhatsApp`} title="Ask on WhatsApp"><Icon name="whatsapp" size={22} /></a>
              </div>
              {isPkg && <p className="pdp-note">Want extras? <a href="#addons">Add-ons are below</a>, or choose them while you enquire.</p>}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Sticky section tabs ---------- */}
      <nav className="pdp-tabs" aria-label="On this page">
        <div className="container">
          <ul>{tabs.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
        </div>
      </nav>

      {/* ---------- Overview: quick answer + key facts ---------- */}
      <section className="section pdp-sec" id="overview">
        <div className="container pdp-overview">
          <div>
            <h2>What is {s.title}?</h2>
            <p className="pdp-answer">
              <b>{s.title}</b> is {isPkg ? "a core care package" : s.kind === "expert" ? "an expert consultation" : s.kind === "soon" ? "an upcoming service" : "an individual service you can book on its own or add to a package"} from Little Heaven, delivered at home in {OPEN_CITY}. {s.short}
              {s.duration ? ` Duration: ${s.duration}.` : ""}{s.booking ? ` Booked ${s.booking.toLowerCase()}.` : ""}
            </p>
            {s.about && <p>{s.about}</p>}
            {s.care && <p className="care-note"><b>Safety note.</b> {s.care}</p>}
          </div>
          <dl className="pdp-facts">
            {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      </section>

      {/* ---------- Included / not included ---------- */}
      <section className="section tint pdp-sec" id="included">
        <div className="container">
          <Head eyebrow="Details" title={`What does ${s.title} include?`} text="Exactly what you get, and what is not part of it, so there are no surprises." />
          <div className="inc2">
            <section className="inc2-card yes" aria-labelledby="inc-yes">
              <header>
                <span className="inc2-ico"><Icon name="check" size={22} stroke={3} /></span>
                <div><h3 id="inc-yes">Included</h3><p>{s.included.length} {s.included.length === 1 ? "thing" : "things"} you get</p></div>
              </header>
              <ul>{s.included.map((x) => <li key={x}><span className="mk yes"><Icon name="check" size={13} stroke={3} /></span><span>{x}</span></li>)}</ul>
            </section>
            <section className="inc2-card no" aria-labelledby="inc-no">
              <header>
                <span className="inc2-ico">{TICK}</span>
                <div><h3 id="inc-no">Not included</h3><p>So there are no surprises</p></div>
              </header>
              <ul>{s.excluded.map((x) => <li key={x}><span className="mk no">{TICK}</span><span>{x}</span></li>)}</ul>
            </section>
          </div>
          {s.canBeAdded?.length > 0 && (
            <section className="inc2-add" aria-labelledby="inc-add">
              <span className="inc2-ico"><Icon name="plus" size={22} stroke={3} /></span>
              <div className="inc2-addt">
                <h3 id="inc-add">Can be added</h3>
                <ul>{s.canBeAdded.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
              <PlanButton plan={planOf(s)} mode="custom" className="btn btn-ghost">ASK FOR A CUSTOM PLAN</PlanButton>
            </section>
          )}
        </div>
      </section>

      {/* ---------- Add-ons (packages) ---------- */}
      {addonGroups.length > 0 && (
        <section className="section pdp-sec" id="addons">
          <div className="container">
            <Head eyebrow="Add-ons" title={`What can be added to ${s.title}?`} text="Extras that are not already in this package. Add any of them, or book them on their own." />
            {addonGroups.map((g) => (
              <div key={g.k} style={{ marginTop: "1.25rem" }}>
                <h3>{KIND_LABEL[g.k]}</h3>
                <AddonScroller items={g.list} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ---------- Which packages already include this service ---------- */}
      {inPackages.length > 0 && (
        <section className="section pdp-sec" id="packages">
          <div className="container">
            <Head eyebrow="Packages" title={`Which packages include ${s.title}?`} text="Already part of these packages, so you do not need to add it again." />
            <ul className="pdp-pk">
              {inPackages.map((x) => (
                <li key={x.slug}>
                  <Link href={`/guide/${x.slug}`}>
                    <b>{x.title}</b>
                    <span>{durationBadges(x).join(" · ") || x.booking}</span>
                    <i aria-hidden="true">View details</i>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ---------- Compare ---------- */}
      {s.compare?.length > 0 && (
        <section className="section tint pdp-sec" id="compare">
          <div className="container narrow">
            <Head eyebrow="Compare" title={`${s.title}: Little Heaven vs a typical clinic`} text="What you get with Little Heaven, next to a typical hospital or clinic programme. Programmes differ, so confirm details with whoever you book." />
            <CompareTable rows={s.compare} plan={s.title} />
          </div>
        </section>
      )}

      {/* ---------- FAQs ---------- */}
      <section className="section pdp-sec" id="faqs">
        <div className="container narrow">
          <Head eyebrow="FAQs" title={`Questions about ${s.title}`} />
          {faqs.map(([q, a]) => (
            <details key={q}><summary>{q}<Icon name="plus" size={20} /></summary><p>{a}</p></details>
          ))}
        </div>
      </section>

      {/* ---------- More like this ---------- */}
      {related.length > 0 && (
        <section className="section tint pdp-sec">
          <div className="container">
            <Head eyebrow={first.title} title={isPkg ? "Other care packages" : `More from ${first.title}`} />
            <AddonScroller items={related} />
          </div>
        </section>
      )}

      {s.sources?.length > 0 && (
        <section className="section pdp-sec" id="sources">
          <div className="container narrow">
            <Head eyebrow="Sources" title="Research behind this page" />
            <ul className="plain">
              {s.sources.map(([t, url]) => (
                <li key={url}><a className="src" href={url} target="_blank" rel="noopener">{t} ↗</a></li>
              ))}
            </ul>
            <p className="fine-print">Little Heaven is not a medical provider. Our services support everyday parenting and do not replace advice from your doctor. In an emergency, call 112. Last reviewed December 2026.</p>
          </div>
        </section>
      )}

      {s.status !== "soon" && (
        <RelatedLinks groups={[
          { eyebrow: "Same need", title: `Care that goes with ${s.title.toLowerCase()}`, links: relatedByNeed(s.slug, 8).map((k) => getService(k)).filter(Boolean).map((x) => [x.title, `/guide/${x.slug}`]) },
          { eyebrow: "At your door", title: `${s.title} in your area`, links: AREA_PAGES.map((x) => [`${s.title} in ${x.name}`, `/areas/${x.slug}/${s.slug}`]) },
          ...(s.kind === "service" ? [{ eyebrow: "Add it to a package", title: `${s.title} as an add-on`, links: AREA_PAGES.slice(0, 6).map((x) => [`${x.name}`, `/areas/${x.slug}/add-ons/${s.slug}`]) }] : []),
          { eyebrow: "From the Journal", title: `Reading about ${s.title.toLowerCase()}`, links: [...publishedPosts().filter((x) => (x.related || []).includes(s.slug) && !x.generated).slice(0, 6).map((x) => [x.title, `/blog/${x.slug}`]), [`Guides for ${s.title} by area`, `/blog/areas`]] },
          { eyebrow: "By age", title: "Care by your child's age", links: agesFor(s.slug).map((x) => [`${x.name}: ${x.label}`, `/ages/${x.slug}`]) },
        ]} />
      )}

      <CTA />

      {/* Phone: always-visible enquiry bar */}
      <div className="pdp-bar">
        <div><b>{s.title}</b><span>{priceLine(s)}</span></div>
        <PlanButton plan={planOf(s)} mode={isSoon ? "enquire" : actionOf(s)} className="btn btn-primary">{ACTION_LABEL[actionOf(s)]}</PlanButton>
      </div>
    </>
  );
}
