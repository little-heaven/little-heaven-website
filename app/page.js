import { Hero, FamilyDoors, PopularList, HowItWorks, CityBand, Discovery, QuickAnswers, homeFaqs, JournalTeaser, CTA } from "@/components/Sections";
import JsonLd from "@/components/JsonLd";
import { faqLd } from "@/lib/seo";

// Home: who you are caring for (baby, mom, baby & mom) comes first, then the popular bookings,
// how it works, growing up (sports, arts and skills), where we operate, the short FAQ and the Journal.
export default function Home() {
  return (
    <>
      <JsonLd data={faqLd(homeFaqs())} />
      <Hero />
      <FamilyDoors />
      <PopularList />
      <HowItWorks />
      <Discovery />
      <CityBand />
      <QuickAnswers />
      <JournalTeaser />
      <CTA />
    </>
  );
}
