import { PageHero, ContactInfo, Book } from "@/components/Sections";

export const metadata = { title: "Contact & Enquiries", description: "Book a call or chat on WhatsApp to book or ask about any Little Heaven service.", alternates: { canonical: "/contact" } };

export default function Page() {
  return (
    <>
      <PageHero title="Get in" em="touch" text="All services are open in Bengaluru, Karnataka. Talk to our team or leave your details and we'll reach out on WhatsApp." />
      <ContactInfo />
      <Book />
    </>
  );
}
