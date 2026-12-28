import Link from "next/link";
import { OPEN_CITY } from "@/lib/data";
import { AGE_STAGES } from "@/lib/ages";
import { buildMeta } from "@/lib/seo";
import { PageHero, Head, CTA } from "@/components/Sections";

export const metadata = buildMeta({
  title: "Care Guides by Age: Newborn to 5 Years",
  description: "Simple guides to every stage from newborn to 5 years: sleep, feeding, play and milestones, with matching home care in Bengaluru.",
  path: "/ages",
});

export default function Page() {
  return (
    <>
      <PageHero eyebrow={`Little Heaven · ${OPEN_CITY}`} title="Care guides by your child's age" text="Pick your child's age to see what to expect, what helps, and which Little Heaven care fits that stage." crumbs={[["By age", "/ages"]]} />
      <section className="section">
        <div className="container">
          <Head eyebrow="Newborn to 5 years" title="Find your child's stage" />
          <div className="narrow" style={{ marginBottom: "1.75rem" }}>
            <p className="sub">Babies and young children change quickly, and what helps in the first weeks is not what helps at three. Each guide below covers one stage, from newborn to 5 years: what many children are doing, how sleep, feeding and play usually look, and where a little extra help at home makes the days easier.</p>
            <p className="sub">Every guide also shows which Little Heaven care fits that stage, with what is included and the price, so you can decide what you need and what you do not. Children grow at their own pace, so use the ages as a guide, not a deadline.</p>
          </div>
          <div className="grid svc-grid compact">
            {AGE_STAGES.map((s) => (
              <article key={s.slug} className="card">
                <p className="kicker">{s.label}</p>
                <h3><Link href={`/ages/${s.slug}`}>{s.name}</Link></h3>
                <p className="muted">{s.hero}</p>
                <Link className="link-btn" href={`/ages/${s.slug}`}>See the {s.label} guide</Link>
              </article>
            ))}
          </div>
          <p className="fine-print">Ages are a guide. Every child grows at their own pace. If you are worried about your child, talk to your paediatrician.</p>
        </div>
      </section>
      <CTA />
    </>
  );
}
