import { Hero, StartHere, Services, PopularList, HowItWorks, Pillars, CityBand, Discovery, QuickAnswers, homeFaqs, JournalTeaser, CTA } from "@/components/Sections";
import JsonLd from "@/components/JsonLd";
import { faqLd } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <JsonLd data={faqLd(homeFaqs())} />
      <Hero />
      <StartHere />
      <Services />
      <PopularList />
      <HowItWorks />
      <Pillars />
      <CityBand />
      <Discovery />
      <QuickAnswers />
      <JournalTeaser />
      <CTA />
    </>
  );
}
