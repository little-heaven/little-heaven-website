import { PageHero, FAQ, CTA } from "@/components/Sections";

export const metadata = { title: "FAQs", description: "Answers about Little Heaven services, booking, nanny care, trials and consultations.", alternates: { canonical: "/faq" } };

export default function Page() {
  return (
    <>
      <PageHero title="Frequently asked" em="questions" text="Everything you need to know before you start." />
      <FAQ />
      <CTA />
    </>
  );
}
