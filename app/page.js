import { Hero, Gallery, Trial, Packages, Addons, How, Why, Testimonials, CTA, More } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Gallery />
      <Trial />
      <Packages />
      <More href="/packages">VIEW ALL PACKAGES</More>
      <Addons />
      <How />
      <Why />
      <Testimonials />
      <CTA />
    </>
  );
}
