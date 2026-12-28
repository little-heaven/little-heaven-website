import Link from "next/link";
import { notFound } from "next/navigation";
import { refreshCatalogue } from "@/lib/catalogue";
import { buildMeta } from "@/lib/seo";
import { AREA_PAGES, getArea } from "@/lib/areas";
import { areaPostsFor } from "@/lib/blogAreaPosts";
import { CTA, PageHero, Head } from "@/components/Sections";
import JsonLd from "@/components/JsonLd";
import { collectionLd, placeLd } from "@/lib/schema";
import { faqLd } from "@/lib/seo";
import { areaExtra } from "@/lib/pageExtras";

export const revalidate = 60;
export const generateStaticParams = () => AREA_PAGES.map((a) => ({ area: a.slug }));

export async function generateMetadata({ params }) {
  const a = getArea((await params).area);
  if (!a) return {};
  return buildMeta({ title: `Care Guides for ${a.name}, Bengaluru`, description: `Guides to every service, care package and add-on for families in ${a.name}: what is included, how it works and what it costs.`, path: `/blog/areas/${a.slug}` });
}

export default async function Page({ params }) {
  await refreshCatalogue();
  const a = getArea((await params).area);
  if (!a) notFound();
  const posts = areaPostsFor(a.slug);
  const groups = [
    ["Care packages", posts.filter((p) => !p.slug.includes("-add-on-") && p.related[0] && /^(newborn|toddler|postnatal-mother|baby-and-mom|personalised)/.test(p.related[0]))],
    ["Expert consultations", posts.filter((p) => /^(paediatrician|gynaecologist|lactation-consultant|nutritionist|physiotherapist)-in-/.test(p.slug))],
    ["Add-ons", posts.filter((p) => p.slug.includes("-add-on-"))],
  ];
  const used = new Set(groups.flatMap(([, l]) => l.map((p) => p.slug)));
  const feat = new Set(a.featured);
  const byFeat = (l) => [...l.filter((p) => feat.has(p.related[0])), ...l.filter((p) => !feat.has(p.related[0]))];
  groups.splice(1, 0, ["Individual services", posts.filter((p) => !used.has(p.slug))]);
  groups.forEach((g) => { g[1] = byFeat(g[1]); });
  const x = areaExtra(a);
  return (
    <>
      <JsonLd data={collectionLd({ path: `/blog/areas/${a.slug}`, name: `Care guides for ${a.name}, Bengaluru`, description: `Guides to every service, care package and add-on for families in ${a.name}.`, items: posts.map((p) => [p.title, `/blog/${p.slug}`]), extra: { about: placeLd(a), spatialCoverage: placeLd(a) } })} />
      <PageHero eyebrow="The Journal" title={`Care guides for ${a.name}`} text={`Every service, package and add-on, written for families in ${a.name}.`} crumbs={[["The Journal", "/blog"], ["By area", "/blog/areas"], [a.name, `/blog/areas/${a.slug}`]]} />
      <JsonLd data={faqLd(a.faqs)} />
      <section className="section">
        <div className="container narrow">
          <Head eyebrow={a.name} title={a.storyTitle} />
          {a.story.map((s) => <p key={s} className="sub">{s}</p>)}
          <p className="sub">Most asked for in {a.name}: {x.rows.map((r) => `${r.s.title} (${r.price})`).join(", ")}. We serve {a.name}, {x.nearby.join(", ")} and nearby.</p>
        </div>
      </section>
      <section className="section tint">
        <div className="container narrow">
          {groups.map(([title, items]) => items.length > 0 && (
            <div key={title} style={{ marginBottom: "2rem" }}>
              <Head eyebrow={`${items.length} guides`} title={title} />
              <ul className="chips">{items.map((p) => <li key={p.slug}><Link href={`/blog/${p.slug}`}>{p.svcTitle}</Link></li>)}</ul>
            </div>
          ))}
          <Head eyebrow={`${a.name} questions`} title="Asked by local families" />
          {a.faqs.map(([q, ans]) => <details key={q}><summary>{q}</summary><p>{ans}</p></details>)}
          <p className="related">Care at home in this area: <Link href={`/areas/${a.slug}`}>{a.name}</Link></p>
        </div>
      </section>
      <CTA />
    </>
  );
}
