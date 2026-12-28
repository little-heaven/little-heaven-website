import JsonLd from "@/components/JsonLd";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { PageHero, ContactInfo } from "@/components/Sections";

import { pageLd } from "@/lib/schema";
import { SITE_URL } from "@/lib/data";
export const metadata = pageMeta("contact");

export default function Page() {
  return (
    <>
      <JsonLd data={pageLd({ type: "ContactPage", path: "/contact", name: "Contact Little Heaven", description: "Talk to the Little Heaven team on WhatsApp, phone or email.", extra: { mainEntity: { "@id": `${SITE_URL}/#organization` } } })} />
      <PageHero title="Get in" em="touch" text="All services are open in Bengaluru, Karnataka. Talk to our team on WhatsApp, phone or email." crumbs={[["Contact", "/contact"]]} />
      <ContactInfo />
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
