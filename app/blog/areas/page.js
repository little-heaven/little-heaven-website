import Link from "next/link";
import { buildMeta } from "@/lib/seo";
import { AREA_PAGES } from "@/lib/areas";
import { CTA, PageHero } from "@/components/Sections";
import JsonLd from "@/components/JsonLd";
import { collectionLd } from "@/lib/schema";

export const metadata = buildMeta({
  title: "Journal by Area: Care Guides for Bengaluru",
  description: "Read a guide for every service, care package and add-on in your part of Bengaluru, from Indiranagar to Electronic City.",
  path: "/blog/areas",
});

export default function Page() {
  return (
    <>
      <JsonLd data={collectionLd({ path: "/blog/areas", name: "Journal by area", description: "A guide for every service, care package and add-on in your part of Bengaluru.", items: AREA_PAGES.map((a) => [`Care guides for ${a.name}`, `/blog/areas/${a.slug}`]) })} />
      <PageHero eyebrow="The Journal" title="Journal by area" text="A guide for every service, care package and add-on, written for your part of Bengaluru." crumbs={[["The Journal", "/blog"], ["By area", "/blog/areas"]]} />
      <section className="section">
        <div className="container narrow">
          <ul className="chips">{AREA_PAGES.map((a) => <li key={a.slug}><Link href={`/blog/areas/${a.slug}`}>{a.name}</Link></li>)}</ul>
        </div>
      </section>
      <CTA />
    </>
  );
}
