import Link from "next/link";
import { refreshCatalogue } from "@/lib/catalogue";
import { notFound } from "next/navigation";
import { buildMeta, faqLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/data";
import { getService } from "@/lib/audience";
import { AREA_PAGES } from "@/lib/areas";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import { CTA } from "@/components/Sections";
import CareLinks from "@/components/CareLinks";
import Photo, { hasPhoto } from "@/components/Photo";
import { photoAlt } from "@/lib/photos";
import { publishedPosts, TOPICS, fmtDate } from "@/lib/blog";
import { areaPosts, getAnyPost as getPost, INDEX_AREA_POSTS } from "@/lib/blogAreaPosts";
import { articleLd } from "@/lib/schema";
import { agesFor, agesForPost, guideSlug, siblingAreas } from "@/lib/links";
import RelatedLinks from "@/components/RelatedLinks";

// Which care group an article topic leads to first.
const TOPIC_GROUP = { moms: "mom", dads: "baby-and-mom", together: "baby-and-mom", "little-ones": "baby" };

export function generateStaticParams() {
  return [...publishedPosts(), ...areaPosts()].map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return buildMeta({ title: p.title, description: p.description, path: `/blog/${p.slug}`, noindex: !!p.generated && !INDEX_AREA_POSTS, image: `/blog/${p.slug}/opengraph-image/card` });
}

export default async function Page({ params }) {
  await refreshCatalogue();
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const related = (p.related || []).map(getService).filter(Boolean);
  const area = p.area ? AREA_PAGES.find((a) => a.slug === p.area) : null;
  const words = [p.answer, ...p.body.map((b) => b.p || b.h || b.quote || (b.list || []).join(" ")), ...(p.faqs || []).flat()].filter(Boolean).join(" ").split(/\s+/).length;
  const article = articleLd(
    { ...p, section: TOPICS[p.topic]?.title, keywords: [...related.map((r) => r.title), ...(area ? [area.name, "Bengaluru"] : ["Bengaluru"]), "baby care", "mom care"].join(", ") },
    { url: `${SITE_URL}/blog/${p.slug}`, wordCount: words, service: related[0], area, image: `${SITE_URL}/blog/${p.slug}/opengraph-image/card` },
  );
  const ages = p.generated ? agesFor(p.related[0]) : agesForPost(p.slug);
  const isAddon = p.slug.includes("-add-on-in-");
  const popular = ["indiranagar", "koramangala", "hsr-layout", "whitefield"].map((s) => AREA_PAGES.find((a) => a.slug === s)).filter(Boolean);
  const guides = p.generated ? areaPosts() : [];
  const svc = related[0];
  const ageLinks = ages.map((s) => [`${s.name}: ${s.label}`, `/ages/${s.slug}`]);
  const linkGroups = p.generated && svc && area ? [
    { eyebrow: svc.title, title: "The same guide for nearby areas", links: siblingAreas(area.slug, 5).map((x) => [`${svc.title} in ${x.name}`, `/blog/${guideSlug(svc.slug, x.slug, isAddon)}`]) },
    { eyebrow: area.name, title: `More guides for ${area.name}`, links: guides.filter((g) => g.area === area.slug && g.slug !== p.slug).filter((g, k) => (k + svc.slug.length) % 4 === 0).slice(0, 8).map((g) => [g.svcTitle + (g.slug.includes("-add-on-") ? " (add-on)" : ""), `/blog/${g.slug}`]) },
    { eyebrow: "By age", title: "Care by your child's age", links: ageLinks },
  ] : [
    { eyebrow: "Near you", title: "Get this care at home in Bengaluru", links: related.slice(0, 2).flatMap((r) => popular.map((a) => [`${r.title} in ${a.name}`, `/areas/${a.slug}/${r.slug}`])) },
    { eyebrow: "By age", title: "Guides by your child's age", links: ageLinks },
    { eyebrow: "The Journal", title: "Journal guides by area", links: [["All guides by area", "/blog/areas"]] },
  ];
  return (
    <>
      <JsonLd data={article} />
      {p.faqs?.length > 0 && <JsonLd data={faqLd(p.faqs)} />}
      <article className="section">
        <div className="container prose">
          <Breadcrumbs items={p.generated ? [["The Journal", "/blog"], ["By area", "/blog/areas"], [p.title, `/blog/${p.slug}`]] : [["The Journal", "/blog"], [p.title, `/blog/${p.slug}`]]} />
          <span className="badge">{TOPICS[p.topic]?.title}</span>
          <h1>{p.title}</h1>
          <p className="meta">By {p.author} · {fmtDate(p.date)} · {p.readMins} min read</p>
          {p.image && hasPhoto(p.image) && <div className="prose-img"><Photo name={p.image} alt={photoAlt(p.image)} ratio="16 / 9" priority sizes="(min-width:900px) 720px, 100vw" /></div>}
          {p.answer && <p className="answer">{p.answer}</p>}
          {p.body.map((b, i) =>
            b.h ? <h2 key={i}>{b.h}</h2>
            : b.list ? <ul key={i}>{b.list.map((x, j) => <li key={j}>{x}</li>)}</ul>
            : b.quote ? <blockquote key={i}>{b.quote}</blockquote>
            : <p key={i}>{b.p}</p>)}
          {p.faqs?.length > 0 && (
            <>
              <h2>Quick answers</h2>
              {p.faqs.map(([q, a]) => <details key={q} className="faq-item"><summary>{q}</summary><p>{a}</p></details>)}
            </>
          )}
          {p.links?.length > 0 && (
            <>
              <h2>Book or read more</h2>
              <ul>{p.links.map(([l, h]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul>
            </>
          )}
          {p.area && AREA_PAGES.find((a) => a.slug === p.area) && (
            <p className="related">Care at home in this area: <Link href={`/areas/${p.area}`}>{AREA_PAGES.find((a) => a.slug === p.area).name}</Link></p>
          )}
          {related.length > 0 && (
            <p className="related">Related: {related.map((c, i) => <span key={c.slug}>{i > 0 && " · "}<Link href={`/guide/${c.slug}`}>{c.title}</Link></span>)}</p>
          )}
          {p.sources?.length > 0 && (
            <p className="sources">Sources: {p.sources.map(([l, u], i) => <span key={u}>{i > 0 && " · "}<a href={u} target="_blank" rel="noopener">{l}</a></span>)}</p>
          )}
          <p className="disclaimer">This article is general information, not medical advice. Please speak to your doctor about your own or your child's health.</p>
        </div>
      </article>
      <RelatedLinks groups={linkGroups} />
      <section className="section">
        <div className="container">
          <CareLinks highlight={TOPIC_GROUP[p.topic]} title="Care that goes with this article" />
        </div>
      </section>
      <CTA />
    </>
  );
}
