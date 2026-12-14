import { PageHero, AboutStory, Why, Testimonials, CTA } from "@/components/Sections";

export const metadata = { title: "About Little Heaven – Bengaluru Nanny Service", description: "Who we are and why Bengaluru families trust Little Heaven for newborn, mom and baby care.", alternates: { canonical: "/about" } };

export default function Page() {
  return (
    <>
      <PageHero title="About" em="Little Heaven" text="Trusted nanny and mom care, at home." />
      <AboutStory />
      <Why />
      <Testimonials />
      <CTA />
    </>
  );
}
