import { PageHero, Trial, Packages, How, CTA } from "@/components/Sections";

export const metadata = { title: "Nanny Packages & 4-Day Trial in Bengaluru", description: "4-day day or 24-hr nanny trial from ₹3,499 in Bengaluru, plus child care, child & mom care and baby hydrotherapy packages.", alternates: { canonical: "/packages" } };

export default function Page() {
  return (
    <>
      <PageHero title="Trials &" em="care packages" text="Start with a 4-day trial, then choose the package that fits your family." />
      <Trial />
      <Packages />
      <How />
      <CTA />
    </>
  );
}
