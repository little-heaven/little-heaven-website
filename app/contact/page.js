import JsonLd from "@/components/JsonLd";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { PageHero, ContactInfo } from "@/components/Sections";

import { pageLd } from "@/lib/schema";
import { SITE_URL } from "@/lib/data";
import { AREA_PAGES } from "@/lib/areas";
import { Head } from "@/components/Sections";
export const metadata = pageMeta("contact");

export default function Page() {
  return (
    <>
      <JsonLd data={pageLd({ type: "ContactPage", path: "/contact", name: "Contact Little Heaven", description: "Talk to the Little Heaven team on WhatsApp, phone or email.", extra: { mainEntity: { "@id": `${SITE_URL}/#organization` } } })} />
      <PageHero title="Get in" em="touch" text="All services are open in Bengaluru, Karnataka. Talk to our team on WhatsApp, phone or email." crumbs={[["Contact", "/contact"]]} />
      <ContactInfo />
      <section className="section">
        <div className="container narrow">
          <Head eyebrow="Before you message" title="What helps us reply faster" />
          <ul className="area-points">
            <li>Your locality in Bengaluru, so we can confirm a caregiver or expert near you.</li>
            <li>What you need: a package, a single service such as baby massage, or an expert consultation.</li>
            <li>Your baby's age, or your due date or delivery date, and whether you had a C-section. This helps us suggest the right care.</li>
            <li>Your preferred days and times.</li>
          </ul>
          <p className="sub" style={{ marginTop: "1rem" }}>We reply with availability and pricing, and a care coordinator continues the conversation on WhatsApp. Prices are the same across Bengaluru and are shown on every service page.</p>
          <p className="sub">We serve {AREA_PAGES.map((a) => a.name).join(", ")} and nearby. For medical emergencies, call 112, not us.</p>
          <p className="muted"><Link href="/how-it-works">How it works</Link> · <Link href="/faq">Questions and answers</Link> · <Link href="/areas">Areas we serve</Link></p>
        </div>
      </section>
      <section className="section tint">
        <div className="container narrow" style={{ textAlign: "center" }}>
          <h2>Ready to book?</h2>
          <p className="muted">Choose your care group and package, add extras, and send it to us in a minute.</p>
          <p style={{ marginTop: "1.25rem" }}><Link className="btn btn-primary" href="/book">BOOK YOUR CARE</Link></p>
        </div>
      </section>
    </>
  );
}
