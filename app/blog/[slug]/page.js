import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMeta, breadcrumbLd, faqLd } from "@/lib/seo";
import { SITE_URL, getCategory } from "@/lib/data";
import JsonLd from "@/components/JsonLd";
import { CTA } from "@/components/Sections";
import Photo, { hasPhoto } from "@/components/Photo";
import { photoAlt } from "@/lib/photos";
import { publishedPosts, getPost, TOPICS, fmtDate } from "@/lib/blog";

export function generateStaticParams() {
  return publishedPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return buildMeta({ title: p.title, description: p.description, path: `/blog/${p.slug}`, image: `/blog/${p.slug}/opengraph-image/card` });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const related = (p.related || []).map(getCategory).filter(Boolean);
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
      <JsonLd data={breadcrumbLd([["Home", "/"], ["Journal", "/blog"], [p.title, `/blog/${p.slug}`]])} />
      {p.faqs?.length > 0 && <JsonLd data={faqLd(p.faqs)} />}
      <article className="section">
        <div className="container prose">
          <p className="crumbs"><Link href="/blog">← The Journal</Link></p>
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
          {related.length > 0 && (
            <p className="related">Related: {related.map((c, i) => <span key={c.slug}>{i > 0 && " · "}<Link href={`/services/${c.slug}`}>{c.title}</Link></span>)}</p>
          )}
          {p.sources?.length > 0 && (
            <p className="sources">Sources: {p.sources.map(([l, u], i) => <span key={u}>{i > 0 && " · "}<a href={u} target="_blank" rel="noopener">{l}</a></span>)}</p>
          )}
          <p className="disclaimer">This article is general information, not medical advice. Please speak to your doctor about your own or your child's health.</p>
        </div>
      </article>
      <CTA />
    </>
  );
}
