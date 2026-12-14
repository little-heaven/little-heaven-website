import { PageHero, ContactInfo, Book } from "@/components/Sections";

export const metadata = { title: "Contact – Book a Nanny in Bengaluru", description: "Book a call or chat on WhatsApp to arrange a nanny in Bengaluru.", alternates: { canonical: "/contact" } };

export default function Page() {
  return (
    <>
      <PageHero title="Get in" em="touch" text="Talk to our care team or leave your details and we'll reach out on WhatsApp." />
      <ContactInfo />
      <Book />
    </>
  );
}
