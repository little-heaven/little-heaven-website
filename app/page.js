import { Hero, FamilyDoors, AddOnsBand, HowItWorks, CityBand, QuickAnswers, homeFaqs, JournalTeaser, CTA } from "@/components/Sections";
import JsonLd from "@/components/JsonLd";
import { faqLd } from "@/lib/seo";

// Home: who you are caring for (baby, mom, baby & mom) comes first, then the add-ons,
// how it works, where we operate, the short FAQ and the Journal.
export default function Home() {
  return (
    <>
      <JsonLd data={faqLd(homeFaqs())} />
      <Hero />
      <FamilyDoors />
      <AddOnsBand />
      <HowItWorks />
      <CityBand />
      <QuickAnswers />
      <JournalTeaser />
      <CTA />
    </>
  );
}
