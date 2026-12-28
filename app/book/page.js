import { pageMeta } from "@/lib/seo";
import { slimCatalogue } from "@/lib/audience";
import { refreshCatalogue } from "@/lib/catalogue";
import BookForm from "@/components/BookForm";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";

export const metadata = pageMeta("book");

export const revalidate = 60;

export default async function Page() {
  await refreshCatalogue();
  return (
    <section className="section tint book-page">
      <div className="container">
        <Breadcrumbs items={[["Book", "/book"]]} />
        <h1 className="book-h1">Book your care</h1>
        <p className="book-sub">Choose a care group and a package, add any extras, and send it to us on WhatsApp. We reply with availability and pricing.</p>
        <BookForm catalogue={slimCatalogue()} />
        <div className="narrow" style={{ marginTop: "2.5rem" }}>
          <h2>How booking works</h2>
          <ol className="area-steps">
            <li>Choose a care group, then a package or a single service, and add any extras. Prices are shown as you go.</li>
            <li>Send your enquiry on WhatsApp with your locality in Bengaluru.</li>
            <li>We reply with availability and pricing, and match a trained, verified caregiver or expert.</li>
            <li>Care starts at home, and your coordinator stays in touch.</li>
          </ol>
          <p className="muted">Not sure what you need? Read <Link href="/how-it-works">how it works</Link>, browse the <Link href="/packages">packages</Link> or <Link href="/faq">common questions</Link>. For medical emergencies, call 112.</p>
        </div>
      </div>
    </section>
  );
}
