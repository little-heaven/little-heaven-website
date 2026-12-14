import { PageHero } from "@/components/Sections";
import { COMPANY } from "@/lib/data";

export const metadata = { title: "Terms of service", robots: { index: true } };

export default function Page() {
  return (
    <>
      <PageHero title="Terms" em="of service" />
      <section className="section"><div className="container narrow prose legal">
        <p className="muted">Draft placeholder text. Have this reviewed by a lawyer before launch.</p>
        <h2>Who we are</h2><p>{COMPANY.legal}, {COMPANY.address}. GSTIN {COMPANY.gst}.</p>
        <h2>Summary</h2><p>Add your terms of service here.</p>
      </div></section>
    </>
  );
}
