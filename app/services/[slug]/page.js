import { notFound } from "next/navigation";
import { categories, getCategory, OPEN_CITY } from "@/lib/data";
import { PageHero, ServiceRows, NannyCare, Discovery, EssentialsSoon, Guide, Milestones, HowItWorks, CategoryFAQ, CTA } from "@/components/Sections";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) return {};
  return { title: `${c.title} in Bengaluru`, description: c.short + " " + c.intro, alternates: { canonical: `/services/${c.slug}` } };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) notFound();
  return (
    <>
      <PageHero eyebrow={`Little Heaven · ${OPEN_CITY}`} title={c.title} text={c.intro} />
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
