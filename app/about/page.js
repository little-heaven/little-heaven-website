import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { PageHero, AboutStory, GrowsWithYou, Feel, CTA } from "@/components/Sections";

import { pageLd } from "@/lib/schema";

export const metadata = pageMeta("about");

export default function Page() {
  return (
    <>
      <JsonLd data={pageLd({ type: "AboutPage", path: "/about", name: "About Little Heaven", description: "Little Heaven is a parenthood company in Bengaluru: care, discovery, nurture and growth in one place." })} />
      <PageHero image="about" title="About" em="Little Heaven" text="We are not just building a service platform. We are building a world around parenthood." crumbs={[["About us", "/about"]]} />
      <AboutStory />
      <GrowsWithYou />
      <Feel />
      <CTA />
    </>
  );
}
