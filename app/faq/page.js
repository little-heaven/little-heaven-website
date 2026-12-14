import { pageMeta, faqLd, breadcrumbLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { faqs } from "@/lib/data";
import { PageHero, FAQ, CTA } from "@/components/Sections";

export const metadata = pageMeta("faq");

export default function Page() {
  return (
    <>
      <JsonLd data={faqLd(faqs)} />
      <JsonLd data={breadcrumbLd([["Home", "/"], ["FAQs", "/faq"]])} />
      <PageHero title="Frequently asked" em="questions" text="Everything you need to know before you start." />
      <FAQ />
      <CTA />
    </>
  );
}
