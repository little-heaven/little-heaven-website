import { pageMeta } from "@/lib/seo";
import BookForm from "@/components/BookForm";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = pageMeta("book");

export default function Page() {
  return (
    <section className="section tint book-page">
      <div className="container">
        <Breadcrumbs items={[["Book", "/book"]]} />
        <h1 className="book-h1">Book your care</h1>
        <p className="book-sub">Choose a care group and a package, add any extras, and send it to us on WhatsApp. We reply with availability and pricing.</p>
        <BookForm />
      </div>
    </section>
  );
}
