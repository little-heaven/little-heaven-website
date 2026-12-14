import { PageHero, FAQ, CTA } from "@/components/Sections";

export const metadata = { title: "Nanny Service FAQs, Bengaluru", description: "Answers about nanny verification, trials, packages and add-ons for families in Bengaluru.", alternates: { canonical: "/faq" } };

export default function Page() {
  return (
    <>
      <PageHero title="Frequently asked" em="questions" text="Everything you need to know before you start." />
      <FAQ />
      <CTA />
    </>
  );
}
