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
  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    dateModified: p.updated || p.date,
    author: { "@type": "Organization", name: p.author },
    publisher: { "@type": "Organization", name: "Little Heaven", url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/blog/${p.slug}`,
    image: `${SITE_URL}/blog/${p.slug}/opengraph-image/card`,
    inLanguage: "en-IN",
  };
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
      <section className="section tint">
        <div className="container">
          <CareLinks highlight={TOPIC_GROUP[p.topic]} title="Care that goes with this article" />
        </div>
      </section>
      <CTA />
    </>
  );
}
