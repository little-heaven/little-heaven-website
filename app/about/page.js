import { pageMeta } from "@/lib/seo";
import { PageHero, AboutStory, GrowsWithYou, Feel, CTA } from "@/components/Sections";

export const metadata = pageMeta("about");

export default function Page() {
  return (
    <>
      <PageHero image="about" title="About" em="Little Heaven" text="We are not just building a service platform. We are building a world around parenthood." crumbs={[["About us", "/about"]]} />
      <AboutStory />
      <GrowsWithYou />
      <Feel />
      <CTA />
    </>
  );
}
