import Link from "next/link";
import { notFound } from "next/navigation";
import { refreshCatalogue } from "@/lib/catalogue";
import { buildMeta } from "@/lib/seo";
import { AREA_PAGES, getArea } from "@/lib/areas";
import { areaPostsFor } from "@/lib/blogAreaPosts";
import { CTA, PageHero, Head } from "@/components/Sections";
import JsonLd from "@/components/JsonLd";
import { collectionLd, placeLd } from "@/lib/schema";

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
  groups.splice(1, 0, ["Individual services", posts.filter((p) => !used.has(p.slug))]);
  return (
    <>
      <JsonLd data={collectionLd({ path: `/blog/areas/${a.slug}`, name: `Care guides for ${a.name}, Bengaluru`, description: `Guides to every service, care package and add-on for families in ${a.name}.`, items: posts.map((p) => [p.title, `/blog/${p.slug}`]), extra: { about: placeLd(a), spatialCoverage: placeLd(a) } })} />
      <PageHero eyebrow="The Journal" title={`Care guides for ${a.name}`} text={`Every service, package and add-on, written for families in ${a.name}.`} crumbs={[["The Journal", "/blog"], ["By area", "/blog/areas"], [a.name, `/blog/areas/${a.slug}`]]} />
      <section className="section">
        <div className="container narrow">
          {groups.map(([title, items]) => items.length > 0 && (
            <div key={title} style={{ marginBottom: "2rem" }}>
              <Head eyebrow={`${items.length} guides`} title={title} />
              <ul className="chips">{items.map((p) => <li key={p.slug}><Link href={`/blog/${p.slug}`}>{p.svcTitle}</Link></li>)}</ul>
            </div>
          ))}
          <p className="related">Care at home in this area: <Link href={`/areas/${a.slug}`}>{a.name}</Link></p>
        </div>
      </section>
      <CTA />
    </>
  );
}
