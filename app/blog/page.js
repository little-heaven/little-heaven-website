import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { CTA } from "@/components/Sections";
import Photo, { hasPhoto } from "@/components/Photo";
import JournalFilter from "@/components/JournalFilter";
import CareLinks from "@/components/CareLinks";
import { photoAlt } from "@/lib/photos";
import { publishedPosts, TOPICS } from "@/lib/blog";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/data";

export const metadata = pageMeta("blog");

export default function Page() {
  const posts = publishedPosts();
  const topics = Object.entries(TOPICS); // every topic gets a filter, even before it has posts
  const counts = Object.fromEntries(topics.map(([k]) => [k, posts.filter((p) => p.topic === k).length]));
  const aside = (
    <>
      <h3>Our care</h3>
      <CareLinks compact />
    </>
  );
  const blogLd = {
    "@context": "https://schema.org", "@type": "Blog", "@id": `${SITE_URL}/blog#blog`, url: `${SITE_URL}/blog`, name: "The Little Heaven Journal",
    description: "Gentle, practical reading for moms, dads and little ones in Bengaluru.", inLanguage: "en-IN", publisher: { "@id": `${SITE_URL}/#organization` },
    blogPost: posts.slice(0, 30).map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE_URL}/blog/${p.slug}`, datePublished: p.date, description: p.description })),
  };
  return (
    <>
      <JsonLd data={blogLd} />
      <section className="jr-strip">
        <div className="container">
          <h1>The Journal</h1>
          <p>Gentle, practical reading for moms, dads and little ones. <Link href="/blog/areas" style={{ textDecoration: "underline" }}>Guides by area</Link></p>
        </div>
      </section>

      <section className="section jr-main">
        <div className="container">
          <JournalFilter topics={topics} counts={counts} total={posts.length} aside={aside}>
            {posts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="jm-row" data-post data-topic={p.topic}>
                <div className="jm-text">
                  <span className="jm-topic">{TOPICS[p.topic]?.title}</span>
                  <h2>{p.title}</h2>
                  <p>{p.description}</p>
                </div>
                {p.image && hasPhoto(p.image) && (
                  <div className="jm-thumb"><Photo name={p.image} alt={photoAlt(p.image)} ratio="1 / 1" sizes="160px" /></div>
                )}
              </Link>
            ))}
          </JournalFilter>
        </div>
      </section>
      <CTA />
    </>
  );
}
