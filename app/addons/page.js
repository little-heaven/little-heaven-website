import { PageHero, Addons, CTA } from "@/components/Sections";

export const metadata = { title: "Nutrition & Online Doctor Consults, Bengaluru", description: "Nutrition consultation and online paediatrician and gynaecologist consultations for Bengaluru families, ₹1,999 each.", alternates: { canonical: "/addons" } };

export default function Page() {
  return (
    <>
      <PageHero title="Expert" em="add-ons" text="Nutrition and online doctor consultations to go with any trial or package." />
      <Addons />
      <CTA />
    </>
  );
}
