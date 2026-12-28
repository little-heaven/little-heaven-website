import Link from "next/link";
import { OPEN_CITY } from "@/lib/data";
import { AREA_PAGES } from "@/lib/areas";
import { buildMeta } from "@/lib/seo";
import { PageHero, Head, CTA } from "@/components/Sections";
import JsonLd from "@/components/JsonLd";
import { collectionLd } from "@/lib/schema";

export const metadata = buildMeta({
  title: "Areas We Serve in Bengaluru",
  description: "Little Heaven brings baby care, postnatal mother care and expert consultations to your home in Indiranagar, Koramangala, HSR Layout, Whitefield and more.",
  path: "/areas",
});

export default function Page() {
  return (
    <>
      <JsonLd data={collectionLd({ path: "/areas", name: "Areas we serve in Bengaluru", description: "Care at home in Indiranagar, Koramangala, HSR Layout, Whitefield and more.", items: AREA_PAGES.map((a) => [`Care at home in ${a.name}`, `/areas/${a.slug}`]) })} />
      <PageHero eyebrow={`Little Heaven · ${OPEN_CITY}`} title="Areas we serve in Bengaluru" text="Care comes to your home. Choose your area to see packages, popular services and answers for your neighbourhood." crumbs={[["Areas we serve", "/areas"]]} />
      <section className="section">
        <div className="container">
          <Head eyebrow="Bengaluru" title="Find your area" />
          <div className="grid svc-grid compact">
            {AREA_PAGES.map((a) => (
              <article key={a.slug} className="card">
                <h3><Link href={`/areas/${a.slug}`}>{a.name}</Link></h3>
                <p className="muted">{a.hero}</p>
                <p className="area-near">Also: {a.nearby.slice(0, 3).join(", ")}</p>
                <Link className="link-btn" href={`/areas/${a.slug}`}>See care in {a.name}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
