import { PageHero, AboutStory, CTA } from "@/components/Sections";

export const metadata = { title: "About Little Heaven – The Parenthood Company", description: "Little Heaven is a parenthood company: care, wellness, development, experiences and community for families in Bengaluru.", alternates: { canonical: "/about" } };

export default function Page() {
  return (
    <>
      <PageHero title="About" em="Little Heaven" text="We are not just building a service platform. We are building a world around parenthood." />
      <AboutStory />
      <CTA />
    </>
  );
}
