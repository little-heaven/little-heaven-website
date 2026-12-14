import Link from "next/link";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { PageHero, CTA } from "@/components/Sections";
import Photo, { hasPhoto } from "@/components/Photo";
import { photoAlt } from "@/lib/photos";
import { publishedPosts, TOPICS, fmtDate } from "@/lib/blog";

export const metadata = pageMeta("blog");

export default function Page() {
  const posts = publishedPosts();
  return (
    <>
      <JsonLd data={breadcrumbLd([["Home", "/"], ["Journal", "/blog"]])} />
      <PageHero eyebrow="THE JOURNAL" title="For mums, for dads," em="for the little one" text="Gentle, practical reading for the whole family. New posts are added regularly." />
      <section className="section">
        <div className="container">
          <div className="topic-row" role="list">
            {Object.entries(TOPICS).map(([k, t]) => <span key={k} className="chip" role="listitem" title={t.blurb}>{t.title}</span>)}
          </div>
          <div className="post-grid">
            {posts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="post-card">
                {p.image && hasPhoto(p.image) && <div className="post-img"><Photo name={p.image} alt={photoAlt(p.image)} ratio="16 / 10" sizes="(min-width:768px) 33vw, 100vw" /></div>}
                <div className="post-body">
                  <span className="badge">{TOPICS[p.topic]?.title}</span>
                  <h2>{p.title}</h2>
                  <p>{p.description}</p>
                  <small>{fmtDate(p.date)} · {p.readMins} min read</small>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
