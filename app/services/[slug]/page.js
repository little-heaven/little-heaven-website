import { notFound } from "next/navigation";
import { categories, getCategory, OPEN_CITY } from "@/lib/data";
import { serviceMeta, serviceLd, faqLd, breadcrumbLd } from "@/lib/seo";
import { content } from "@/lib/content";
import JsonLd from "@/components/JsonLd";
import { PageHero, ServiceRows, NannyCare, Discovery, EssentialsSoon, Guide, Milestones, HowItWorks, CategoryFAQ, CTA } from "@/components/Sections";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  if (!getCategory(slug)) return {};
  return serviceMeta(slug);
}

export default async function Page({ params }) {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) notFound();
  return (
    <>
      <JsonLd data={serviceLd(c)} />
      <JsonLd data={breadcrumbLd([["Home", "/"], [c.title, `/services/${c.slug}`]])} />
      {content[c.slug]?.faqs && <JsonLd data={faqLd(content[c.slug].faqs)} />}
      <PageHero eyebrow={`Little Heaven · ${OPEN_CITY}`} title={c.title} text={c.intro} image={`cat-${c.slug}`} />
      <ServiceRows category={c} />
      {c.slug === "baby-care" && <NannyCare />}
      {c.discovery && <Discovery compact />}
      {c.slug === "products" && <EssentialsSoon />}
      <Guide slug={c.slug} />
      <Milestones slug={c.slug} />
      <HowItWorks />
      <CategoryFAQ slug={c.slug} />
      <CTA />
    </>
  );
}
