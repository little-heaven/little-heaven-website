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
          <p className="sub">Care is easier to choose when it is explained for where you live. For each of the {AREA_PAGES.length} Bengaluru areas we serve, there is a guide to every Little Heaven service, care package, expert consultation and add-on: what is included, how a visit works, what it costs and the questions local families ask.</p>
          <p className="sub">Prices are the same across Bengaluru, and every guide links to the booking page for that area. Pick your area to see all of its guides, or read the main <Link href="/blog">Journal</Link> for articles on feeding, sleep, recovery and development.</p>
          <p className="sub">Each guide has the same plain structure, so you can find what you need quickly:</p>
          <ul className="area-points" style={{ marginBottom: "1.5rem" }}>
            <li>A short answer at the top, in one or two sentences.</li>
            <li>What is included, and what is not.</li>
            <li>Who it suits and how families in your area use it.</li>
            <li>The steps from your first message to the visit.</li>
            <li>The price, which is the same across Bengaluru, and answers to common questions.</li>
          </ul>
          <ul className="chips">{AREA_PAGES.map((a) => <li key={a.slug}><Link href={`/blog/areas/${a.slug}`}>{a.name}</Link></li>)}</ul>
        </div>
      </section>
      <CTA />
    </>
  );
}
