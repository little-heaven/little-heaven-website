import Link from "next/link";
import { refreshCatalogue } from "@/lib/catalogue";
import { pageMeta } from "@/lib/seo";
import { SITE_URL } from "@/lib/data";
import { AUDIENCES, SERVICES, priceFrom } from "@/lib/audience";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/Icon";
import PriceTag from "@/components/PriceTag";
import DurationBadges from "@/components/DurationBadges";
import CardActions from "@/components/CardActions";
import { PageHero, Head, AddOnsBand, CTA } from "@/components/Sections";

export const metadata = pageMeta("packages");

export const revalidate = 60;

export default async function Page() {
  await refreshCatalogue();
  // Each package is listed once, under its first care group.
  const groups = AUDIENCES.map((a) => ({ a, list: SERVICES.filter((s) => s.kind === "package" && s.audiences[0] === a.slug && s.status !== "soon") })).filter((g) => g.list.length);
  const all = groups.flatMap((g) => g.list);
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Little Heaven care packages",
    itemListElement: all.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: `${SITE_URL}/guide/${s.slug}` })),
  };
  return (
    <>
      <JsonLd data={itemList} />
      <PageHero eyebrow="Care packages" title="All care packages" text={`${all.length} core packages for babies, moms and families. Each one lists exactly what is included. Add extras on top, or book services on their own.`} crumbs={[["Packages", "/packages"]]} />

      {groups.map(({ a, list }) => (
        <section key={a.slug} className="section pkgs-sec" id={a.slug}>
          <div className="container">
            <Head eyebrow={a.title} title={`${a.title} packages`} />
            <div className="pkg-grid">
              {list.map((p) => (
                <article key={p.slug} className="pkg-card">
                  <header>
                    <h3><Link href={`/guide/${p.slug}`}>{p.title}</Link></h3>
                    <DurationBadges s={p} />
                  </header>
                  <p className="pkg-short">{p.short}</p>
                  <ul>
                    {p.included.slice(0, 4).map((x) => <li key={x}><span className="mk yes"><Icon name="check" size={12} stroke={3} /></span>{x}</li>)}
                  </ul>
                  {p.included.length > 4 && <p className="pkg-more">+ {p.included.length - 4} more included</p>}
                  <p className="pkg-price"><PriceTag slug={p.slug} /></p>
                  <CardActions href={`/guide/${p.slug}`} plan={p.title} />
                </article>
              ))}
            </div>
            <p className="more"><Link className="src" href={`/for/${a.slug}`}>See everything in {a.title} →</Link></p>
          </div>
        </section>
      ))}

      <AddOnsBand />
      <CTA />
    </>
  );
}
