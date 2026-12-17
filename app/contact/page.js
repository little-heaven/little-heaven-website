import { pageMeta } from "@/lib/seo";
import { PageHero, ContactInfo, Book } from "@/components/Sections";

export const metadata = pageMeta("contact");

export default function Page() {
  return (
    <>
      <PageHero title="Get in" em="touch" text="All services are open in Bengaluru, Karnataka. Talk to our team or leave your details and we'll reach out on WhatsApp." crumbs={[["Contact", "/contact"]]} />
      <ContactInfo />
      <Book />
    </>
  );
}
