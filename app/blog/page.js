import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { CTA } from "@/components/Sections";
import Photo, { hasPhoto } from "@/components/Photo";
import JournalFilter from "@/components/JournalFilter";
import CareLinks from "@/components/CareLinks";
import { photoAlt } from "@/lib/photos";
import { publishedPosts, TOPICS } from "@/lib/blog";

export const metadata = pageMeta("blog");

const searchText = (p) => `${p.title} ${p.description} ${TOPICS[p.topic]?.title || ""}`.toLowerCase();

export default function Page() {
  const posts = publishedPosts();
  const topics = Object.entries(TOPICS); // every topic gets a filter, even before it has posts
  const counts = Object.fromEntries(topics.map(([k]) => [k, posts.filter((p) => p.topic === k).length]));
  const aside = (
    <>
      <h3>About the Journal</h3>
      <p className="jm-about">Gentle, practical reading for moms, dads and little ones, written by the Little Heaven team in Bengaluru.</p>
      <h3>Our care</h3>
      <CareLinks compact />
      <p className="jm-more"><Link href="/how-it-works">How it works →</Link></p>
    </>
  );
  return (
    <>
      <section className="jr-strip">
        <div className="container">
          <h1>The Journal</h1>
          <p>Gentle, practical reading for moms, dads and little ones.</p>
        </div>
      </section>

      <section className="section jr-main">
        <div className="container">
          <JournalFilter topics={topics} counts={counts} total={posts.length} aside={aside}>
            {posts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="jm-row" data-post data-topic={p.topic} data-search={searchText(p)}>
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
